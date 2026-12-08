/* Registro e inicio de sesión.
   Las cuentas se guardan SOLO en este navegador (localStorage).
   La contraseña nunca se guarda: se guarda un hash PBKDF2-SHA256 con sal aleatoria. */
'use strict';

const Auth = (() => {
  const USERS_KEY = 'fi.users';
  const SESSION_KEY = 'fi.session';
  const FAILS_KEY = 'fi.fails';
  const ITERATIONS = 150000;

  const POPULAR = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'yahoo.com.mx', 'live.com', 'icloud.com', 'outlook.es', 'hotmail.es', 'live.com.mx', 'protonmail.com'];
  const DISPOSABLE = ['mailinator.com', 'yopmail.com', '10minutemail.com', 'guerrillamail.com', 'tempmail.com', 'temp-mail.org', 'trashmail.com', 'sharklasers.com', 'getnada.com', 'dispostable.com'];

  const users = () => Store.get(USERS_KEY, []);
  const findUser = (id) => {
    const key = String(id || '').trim().toLowerCase();
    return users().find((u) => u.user.toLowerCase() === key || u.email === key) || null;
  };

  /* Distancia de Levenshtein para sugerir correcciones de dominio */
  function distance(a, b) {
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    return dp[a.length][b.length];
  }

  function suggestEmail(email) {
    const at = email.lastIndexOf('@');
    if (at < 1) return '';
    const domain = email.slice(at + 1).toLowerCase();
    if (POPULAR.includes(domain)) return '';
    let best = '', bestD = 3;
    POPULAR.forEach((p) => {
      const d = distance(domain, p);
      if (d > 0 && d < bestD) { best = p; bestD = d; }
    });
    return best ? email.slice(0, at + 1) + best : '';
  }

  function validateEmail(raw) {
    const v = String(raw || '').trim().toLowerCase();
    if (!v) return 'Escribe tu correo electrónico.';
    if (/\s/.test(v)) return 'El correo no puede tener espacios.';
    if (v.length > 254) return 'El correo es demasiado largo.';
    const parts = v.split('@');
    if (parts.length !== 2) return 'El correo debe tener exactamente una @.';
    const [local, domain] = parts;
    if (!local) return 'Falta la parte antes de la @.';
    if (local.length > 64) return 'La parte antes de la @ es demasiado larga.';
    if (!/^[a-z0-9._%+-]+$/.test(local)) return 'Antes de la @ solo se permiten letras, números y . _ % + -';
    if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) return 'Revisa los puntos antes de la @ (no al inicio, al final ni dobles).';
    if (!domain) return 'Falta el dominio después de la @ (por ejemplo gmail.com).';
    const labels = domain.split('.');
    if (labels.length < 2) return 'El dominio debe tener un punto (por ejemplo gmail.com).';
    for (const l of labels) {
      if (!l || l.length > 63 || !/^[a-z0-9-]+$/.test(l) || l.startsWith('-') || l.endsWith('-')) return 'El dominio después de la @ no es válido.';
    }
    if (!/^[a-z]{2,24}$/.test(labels[labels.length - 1])) return 'La terminación del dominio no es válida (.com, .mx, .edu…).';
    if (DISPOSABLE.includes(domain)) return 'Usa un correo real, no uno temporal.';
    if (findUser(v)) return 'Este correo ya está registrado. Inicia sesión.';
    return '';
  }

  function validateUser(raw) {
    const v = String(raw || '').trim();
    if (!v) return 'Escribe un nombre de usuario.';
    if (v.length < 3 || v.length > 20) return 'Debe tener entre 3 y 20 caracteres.';
    if (!/^[A-Za-z]/.test(v)) return 'Debe empezar con una letra.';
    if (!/^[A-Za-z][A-Za-z0-9._]*$/.test(v)) return 'Solo letras sin acentos, números, punto y guion bajo.';
    if (v.endsWith('.')) return 'No puede terminar en punto.';
    if (findUser(v)) return 'Ese usuario ya existe, elige otro.';
    return '';
  }

  function passwordScore(p) {
    let s = 0;
    if (p.length >= 8) s++;
    if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
    if (/\d/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    if (p.length >= 12) s++;
    return Math.min(4, s);
  }

  function validatePass(p, user) {
    if (!p) return 'Escribe una contraseña.';
    if (p.length < 8) return 'Mínimo 8 caracteres.';
    if (p.length > 64) return 'Máximo 64 caracteres.';
    if (!/[a-z]/.test(p)) return 'Agrega al menos una letra minúscula.';
    if (!/[A-Z]/.test(p)) return 'Agrega al menos una letra MAYÚSCULA.';
    if (!/\d/.test(p)) return 'Agrega al menos un número.';
    if (user && user.length >= 3 && p.toLowerCase().includes(user.toLowerCase())) return 'No incluyas tu nombre de usuario en la contraseña.';
    return '';
  }

  const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  async function derive(pass, salt) {
    if (!window.crypto || !crypto.subtle) throw new Error('Tu navegador no permite cifrar la contraseña. Abre la página con https.');
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' }, key, 256);
    return toB64(bits);
  }

  async function register({ user, email, email2, pass, pass2 }) {
    const errors = {};
    const u = String(user || '').trim();
    const e = String(email || '').trim().toLowerCase();
    errors.user = validateUser(u);
    errors.email = validateEmail(e);
    errors.email2 = e && e !== String(email2 || '').trim().toLowerCase() ? 'Los correos no coinciden.' : '';
    errors.pass = validatePass(pass, u);
    errors.pass2 = pass !== pass2 ? 'Las contraseñas no coinciden.' : '';
    if (Object.values(errors).some(Boolean)) return { ok: false, errors };
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await derive(pass, salt);
    const list = users();
    list.push({ user: u, email: e, salt: toB64(salt), hash, created: Date.now() });
    Store.set(USERS_KEY, list);
    Store.set(SESSION_KEY, u);
    return { ok: true };
  }

  async function login(id, pass) {
    const fails = Store.get(FAILS_KEY, { n: 0, until: 0 });
    if (fails.until > Date.now()) {
      const s = Math.ceil((fails.until - Date.now()) / 1000);
      return { ok: false, msg: `Demasiados intentos. Espera ${s} s.` };
    }
    const u = findUser(id);
    const okPass = u ? (await derive(pass || '', fromB64(u.salt))) === u.hash : false;
    if (!okPass) {
      const n = fails.n + 1;
      Store.set(FAILS_KEY, { n: n >= 5 ? 0 : n, until: n >= 5 ? Date.now() + 30000 : 0 });
      return { ok: false, msg: 'Usuario/correo o contraseña incorrectos.' };
    }
    Store.set(FAILS_KEY, { n: 0, until: 0 });
    Store.set(SESSION_KEY, u.user);
    return { ok: true };
  }

  function current() {
    const name = Store.get(SESSION_KEY, null);
    const u = name ? findUser(name) : null;
    return u ? { user: u.user, email: u.email, created: u.created } : null;
  }

  function logout() { Store.remove(SESSION_KEY); }

  return { register, login, current, logout, validateEmail, validateUser, validatePass, passwordScore, suggestEmail };
})();

/* ---------- Interfaz de la pantalla de acceso ---------- */
function renderAuth(root, onDone) {
  root.innerHTML = `
  <section class="gate">
    <div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="gate-art">
      <div class="gate-photos" aria-hidden="true">${TEMAS.map((t, i) => `<span style="--i:${i};${temaVars(t)}">${UI.photo('t' + t.id, 'kb')}</span>`).join('')}</div>
      <div class="gate-intro">
        <span class="pill"><i class="dot"></i> Curso de Física General</span>
        <h1>Física <span class="grad-t">Interactiva</span></h1>
        <p class="lead">Fotos reales, simulaciones, videos en español, ${PB.items.length} problemas con solución paso a paso y un examen por tema.</p>
        <ol class="gate-temas">${TEMAS.map((t) => `<li style="${temaVars(t)}"><i></i>${t.nombre}</li>`).join('')}</ol>
        <p class="credit">Créditos de creación: <b>Profra. Georgina Hernández Barrera</b></p>
      </div>
    </div>
    <div class="gate-card" role="region" aria-label="Acceso">
      <h2 class="gate-title">Accede a tu curso</h2>
      <div class="tabs" role="tablist">
        <button role="tab" id="tab-reg" aria-selected="true">Crear cuenta</button>
        <button role="tab" id="tab-log" aria-selected="false">Iniciar sesión</button>
      </div>
      <form id="f-reg" novalidate>
        <p class="hint">Regístrate para guardar tus avances y calificaciones.</p>
        <label for="r-user">Nombre de usuario</label>
        <input id="r-user" autocomplete="username" maxlength="20" placeholder="ana_fisica">
        <small class="err" data-for="user"></small>
        <label for="r-email">Correo electrónico</label>
        <input id="r-email" type="email" autocomplete="email" maxlength="254" placeholder="nombre@correo.com">
        <small class="err" data-for="email"></small>
        <button type="button" class="suggest" hidden></button>
        <label for="r-email2">Confirma tu correo</label>
        <input id="r-email2" type="email" autocomplete="off" maxlength="254">
        <small class="err" data-for="email2"></small>
        <label for="r-pass">Contraseña</label>
        <div class="pw"><input id="r-pass" type="password" autocomplete="new-password" maxlength="64">
          <button type="button" class="eye" aria-label="Mostrar contraseña">ver</button></div>
        <div class="meter" aria-hidden="true"><i></i></div>
        <small class="meter-t">Mínimo 8 caracteres, con mayúscula, minúscula y número.</small>
        <small class="err" data-for="pass"></small>
        <label for="r-pass2">Repite la contraseña</label>
        <input id="r-pass2" type="password" autocomplete="new-password" maxlength="64">
        <small class="err" data-for="pass2"></small>
        <button class="btn big block" type="submit">Crear cuenta</button>
        <p class="fine">Tu cuenta se guarda solo en este navegador y dispositivo. La contraseña se guarda cifrada.</p>
      </form>
      <form id="f-log" novalidate hidden>
        <label for="l-id">Usuario o correo</label>
        <input id="l-id" autocomplete="username" maxlength="254">
        <label for="l-pass">Contraseña</label>
        <div class="pw"><input id="l-pass" type="password" autocomplete="current-password" maxlength="64">
          <button type="button" class="eye" aria-label="Mostrar contraseña">ver</button></div>
        <small class="err" id="l-err"></small>
        <button class="btn big block" type="submit">Iniciar sesión</button>
      </form>
    </div>
  </section>`;

  const fReg = $('#f-reg', root), fLog = $('#f-log', root);
  const setErr = (field, msg) => {
    const el = $(`.err[data-for="${field}"]`, fReg);
    el.textContent = msg || '';
    const input = { user: '#r-user', email: '#r-email', email2: '#r-email2', pass: '#r-pass', pass2: '#r-pass2' }[field];
    $(input, fReg).classList.toggle('bad', !!msg);
    $(input, fReg).classList.toggle('good', !msg && !!$(input, fReg).value);
  };

  $$('[role=tab]', root).forEach((tab) => tab.addEventListener('click', () => {
    const reg = tab.id === 'tab-reg';
    $('#tab-reg', root).setAttribute('aria-selected', reg);
    $('#tab-log', root).setAttribute('aria-selected', !reg);
    fReg.hidden = !reg; fLog.hidden = reg;
  }));

  $$('.eye', root).forEach((b) => b.addEventListener('click', () => {
    const inp = b.previousElementSibling;
    inp.type = inp.type === 'password' ? 'text' : 'password';
    b.textContent = inp.type === 'password' ? 'ver' : 'ocultar';
  }));

  const sug = $('.suggest', fReg);
  $('#r-user', fReg).addEventListener('blur', (e) => setErr('user', Auth.validateUser(e.target.value)));
  $('#r-email', fReg).addEventListener('input', (e) => {
    const s = Auth.suggestEmail(e.target.value.trim().toLowerCase());
    sug.hidden = !s;
    sug.textContent = s ? `¿Quisiste decir ${s}?` : '';
    sug.dataset.v = s;
  });
  sug.addEventListener('click', () => {
    $('#r-email', fReg).value = sug.dataset.v;
    sug.hidden = true;
    setErr('email', Auth.validateEmail(sug.dataset.v));
  });
  $('#r-email', fReg).addEventListener('blur', (e) => setErr('email', Auth.validateEmail(e.target.value)));
  $('#r-email2', fReg).addEventListener('blur', (e) => {
    const same = e.target.value.trim().toLowerCase() === $('#r-email', fReg).value.trim().toLowerCase();
    setErr('email2', e.target.value && !same ? 'Los correos no coinciden.' : '');
  });
  const labels = ['Muy débil', 'Débil', 'Regular', 'Buena', 'Excelente'];
  $('#r-pass', fReg).addEventListener('input', (e) => {
    const s = Auth.passwordScore(e.target.value);
    const m = $('.meter i', fReg);
    m.style.width = (e.target.value ? (s + 1) * 20 : 0) + '%';
    m.dataset.s = s;
    $('.meter-t', fReg).textContent = e.target.value ? `Seguridad: ${labels[s]}` : 'Mínimo 8 caracteres, con mayúscula, minúscula y número.';
  });
  $('#r-pass', fReg).addEventListener('blur', (e) => setErr('pass', Auth.validatePass(e.target.value, $('#r-user', fReg).value)));
  $('#r-pass2', fReg).addEventListener('blur', (e) => setErr('pass2', e.target.value && e.target.value !== $('#r-pass', fReg).value ? 'Las contraseñas no coinciden.' : ''));

  fReg.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('button[type=submit]', fReg);
    btn.disabled = true; btn.textContent = 'Creando cuenta…';
    try {
      const res = await Auth.register({
        user: $('#r-user', fReg).value, email: $('#r-email', fReg).value, email2: $('#r-email2', fReg).value,
        pass: $('#r-pass', fReg).value, pass2: $('#r-pass2', fReg).value
      });
      if (!res.ok) {
        Object.entries(res.errors).forEach(([k, v]) => setErr(k, v));
        const first = $('.bad', fReg);
        if (first) first.focus();
        return;
      }
      toast('Cuenta creada correctamente.', 'ok');
      onDone();
    } catch (err) {
      setErr('pass', err.message);
    } finally {
      btn.disabled = false; btn.textContent = 'Crear cuenta';
    }
  });

  fLog.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('button[type=submit]', fLog);
    btn.disabled = true; btn.textContent = 'Verificando…';
    try {
      const res = await Auth.login($('#l-id', fLog).value, $('#l-pass', fLog).value);
      if (!res.ok) { $('#l-err', fLog).textContent = res.msg; return; }
      toast('Sesión iniciada.', 'ok');
      onDone();
    } catch (err) {
      $('#l-err', fLog).textContent = err.message;
    } finally {
      btn.disabled = false; btn.textContent = 'Iniciar sesión';
    }
  });

  /* fondo animado: cielo de estrellas global (Motion.sky) */
}

/* Aplicación: rutas por hash, encabezado con XP, portada, progreso y créditos */
'use strict';

const App = (() => {
  const view = () => $('#view');
  const videosOf = (t) => t.subtemas.reduce((n, s) => n + s.v.length, 0);
  const totalSubs = () => TEMAS.reduce((n, t) => n + t.subtemas.length, 0);
  const totalVideos = () => TEMAS.reduce((n, t) => n + videosOf(t), 0);
  let pendingScroll = null;

  /* ---------- Encabezado y pie ---------- */
  function xpPill() {
    const r = Progress.rango(Progress.load().xp || 0);
    return `<span class="xp-rank">Nv ${r.i}</span><span class="xp-txt"><b>${r.name}</b><small>${r.xp} XP</small></span><span class="xp-bar"><i style="width:${r.pct}%"></i></span>`;
  }
  const refreshXP = () => { const p = $('#xp-pill'); if (p) p.innerHTML = xpPill(); };

  function shell() {
    const u = Auth.current();
    document.body.innerHTML = `
      <button class="skip" id="skip">Saltar al contenido</button>
      <header class="top">
        <a class="brand" href="#inicio" aria-label="Física Interactiva, inicio">${MARK}<span class="b-txt">Física <em>Interactiva</em></span></a>
        <nav class="mainnav" aria-label="Principal">
          <a href="#inicio" data-r="inicio">Inicio</a>
          <div class="dd"><button class="dd-btn" aria-expanded="false">Temas ${ICON.down}</button>
            <div class="dd-menu mega" hidden>${TEMAS.map((t) => `<a href="#tema-${t.id}" style="${temaVars(t)}">${UI.photo('t' + t.id)}<span><small>Tema ${t.id}</small>${t.nombre}</span></a>`).join('')}</div></div>
          <a href="#progreso" data-r="progreso">Mi progreso</a>
        </nav>
        <a class="xp-pill" id="xp-pill" href="#progreso" title="Tu experiencia">${xpPill()}</a>
        <button class="icon-btn" id="snd" aria-label="Sonido">${Motion.soundOn() ? ICON.sound : ICON.mute}</button>
        <div class="dd user"><button class="dd-btn acct" aria-expanded="false" aria-label="Cuenta"><span class="ini">${esc(u.user[0].toUpperCase())}</span>${ICON.down}</button>
          <div class="dd-menu right" hidden><p><b>${esc(u.user)}</b><small>${esc(u.email)}</small></p>
            <a href="#progreso">${ICON.trophy} Mi progreso</a><a href="#creditos">${ICON.doc} Créditos</a><button id="logout">${ICON.logout} Cerrar sesión</button></div></div>
      </header>
      <main id="view" tabindex="-1"></main>
      <footer class="foot">
        <div class="foot-in">
          <div><p class="foot-brand">Física <em>Interactiva</em></p><p>Curso de Física General: siete temas con teoría, videos, laboratorios, problemas y exámenes.</p>
            <p class="credit-f">Créditos de creación<br><b>Profra. Georgina Hernández Barrera</b></p></div>
          <div><p class="foot-h">Temas</p><ul>${TEMAS.map((t) => `<li><a href="#tema-${t.id}" style="${temaVars(t)}"><i></i>${t.nombre}</a></li>`).join('')}</ul></div>
          <div><p class="foot-h">Acerca de</p><p class="fine">Los videos pertenecen a sus canales de YouTube y las fotografías a sus autores en Wikimedia Commons, con licencias libres. Tu cuenta y tu progreso se guardan solo en este navegador.</p>
            <a class="btn ghost sm" href="#creditos">Ver créditos de imágenes</a></div>
        </div>
      </footer>`;
    wireShell();
  }

  function wireShell() {
    $('#skip').addEventListener('click', () => view().focus());
    const closeAll = () => { $$('.dd-menu').forEach((x) => { x.hidden = true; }); $$('.dd-btn').forEach((x) => x.setAttribute('aria-expanded', 'false')); };
    $$('.dd').forEach((dd) => {
      const b = $('.dd-btn', dd), m = $('.dd-menu', dd);
      b.addEventListener('click', (e) => { e.stopPropagation(); const open = m.hidden; closeAll(); m.hidden = !open; b.setAttribute('aria-expanded', open); });
    });
    document.addEventListener('click', closeAll);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
    $('#logout').addEventListener('click', () => { Auth.logout(); location.hash = '#inicio'; start(); });
    $('#snd').addEventListener('click', (e) => { const on = Motion.toggleSound(); e.currentTarget.innerHTML = on ? ICON.sound : ICON.mute; toast(on ? 'Sonido activado' : 'Sonido desactivado'); });
    const top = $('.top');
    addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 20), { passive: true });
  }

  function nextStep() {
    const seen = Progress.load().seen;
    for (const t of TEMAS) for (const s of t.subtemas) if (!seen[s.id]) return { t, s };
    return null;
  }

  /* ---------- Portada ---------- */
  /* Figuras anotadas: posición en % del recuadro 4:3, fórmula y lectura de cada marca */
  const FIGS = {
    1: { lugar: 'Puente Golden Gate, San Francisco', a: [[18, 42, 'ΣF = 0', 'la torre no se traslada ni gira'], [41, 50, 'T', 'tensión en los tirantes']] },
    2: { lugar: 'Montaña rusa con curvas cerradas', a: [[57, 10, 'a = v² / r', 'aceleración hacia el centro'], [37, 62, 'N', 'la estructura empuja hacia arriba']] },
    3: { lugar: 'Géiser Castle, Yellowstone', a: [[38, 50, 'n = c / v', 'el vapor refracta y separa la luz'], [9, 60, '≈ 42°', 'ángulo del arcoíris']] },
    4: { lugar: 'Locomotora de vapor JNR clase C62', a: [[66, 44, 'Q₁', 'calor que entra en la caldera'], [50, 78, 'W = Q₁ − Q₂', 'parte del calor mueve las ruedas']] },
    5: { lugar: 'Tormenta eléctrica nocturna', a: [[60, 25, 'q < 0', 'la base de la nube se carga'], [39, 62, 'E ≈ 3 MV/m', 'el aire deja de aislar']] },
    6: { lugar: 'Una ciudad vista de noche desde el avión', a: [[50, 48, 'P = V · I', 'potencia de cada luminaria'], [24, 72, 'I', 'corriente por la red de calles']] },
    7: { lugar: 'Aurora boreal sobre un lago helado', a: [[42, 33, 'F = q v × B', 'partículas desviadas por el campo'], [70, 14, 'B ≈ 50 μT', 'campo magnético terrestre']] }
  };
  const SLIDE_MS = 7000;

  function exhibit() {
    const slides = TEMAS.map((t, i) => `<div class="ex-slide${i ? '' : ' on'}" style="${temaVars(t)}">${UI.photo('t' + t.id)}
      ${FIGS[t.id].a.map(([x, y, f, d], k) => `<span class="ann${x > 58 ? ' l' : ''}" style="--x:${x}%;--y:${y}%;--k:${k}"><i></i><s></s><span><b>${f}</b><small>${d}</small></span></span>`).join('')}</div>`).join('');
    return `<figure class="ex" style="${temaVars(TEMAS[0])};--dur:${SLIDE_MS}ms" aria-roledescription="carrusel" aria-label="Figuras de los siete temas">
      <div class="ex-stage">${slides}<span class="ex-crop" aria-hidden="true"></span></div>
      <div class="ex-rule" aria-hidden="true"></div>
      <figcaption class="ex-cap"><span class="mono" id="ex-n">FIG. 01</span><span id="ex-t"></span><a class="tlink" id="ex-go" href="#tema-1">Abrir tema ${ICON.right}</a></figcaption>
      <div class="ex-idx">${TEMAS.map((t, i) => `<button type="button" style="${temaVars(t)}" class="${i ? '' : 'on'}" aria-label="${t.nombre}"><i></i>${String(t.id).padStart(2, '0')}</button>`).join('')}</div>
    </figure>`;
  }

  function topicIndex() {
    return `<div class="idx-wrap">
      <ol class="idx">${TEMAS.map((t, i) => { const sc = Progress.temaScore(t);
        return `<li class="rv" style="--d:${i * 50}ms"><a class="idx-row" href="#tema-${t.id}" style="${temaVars(t)}" data-i="${i}">
          <span class="idx-n">${String(t.id).padStart(2, '0')}</span>
          <span class="idx-name">${t.nombre}</span>
          <span class="idx-frase">${t.frase}</span>
          <span class="idx-meta"><span>${t.subtemas.length} subtemas · ${PB.ofTema(t.id).length} problemas</span><span>${sc.pct}% completado</span>${UI.bar(sc.pct)}</span>
          <span class="idx-go">${ICON.right}</span>
          <span class="idx-thumb">${UI.photo('t' + t.id)}</span></a></li>`; }).join('')}</ol>
      <div class="idx-float" aria-hidden="true">${TEMAS.map((t) => UI.photo('t' + t.id)).join('')}</div>
    </div>`;
  }

  function home() {
    const all = Progress.overall(), nx = nextStep();
    const photos = Object.keys(MEDIA).filter((k) => !k.startsWith('t'));
    const strip = (list) => list.map((k) => { const t = TEMAS.find((x) => x.id === +k.split('.')[0]); const s = t.subtemas.find((x) => x.id === k);
      return `<a class="m-card" href="#tema-${t.id}" data-sub="${k}" style="${temaVars(t)}">${UI.photo(k)}<span><small>${k}</small>${s ? s.t : ''}</span></a>`; }).join('');
    const half = Math.ceil(photos.length / 2);
    const goLabel = nx ? (all.seen ? `Seguir con ${nx.s.id} ${nx.s.t}` : `Empezar con ${nx.t.nombre}`) : '';
    view().innerHTML = `
      <section class="hero">
        <div class="hero-txt">
          <span class="kick">Curso de Física General</span>
          <h1>Todo lo que se mueve tiene una <span>explicación</span>.</h1>
          <p class="lead">Siete temas de física con fotografías reales anotadas, simulaciones que controlas tú, videos en español, problemas que cambian de datos cada vez y un examen por tema.</p>
          <div class="cta">${nx ? `<a class="btn big" href="#tema-${nx.t.id}" data-sub="${nx.s.id}" id="go-next">${goLabel} ${ICON.right}</a>` : '<a class="btn big" href="#progreso">Ver mi progreso</a>'}
            <a class="tlink" href="#temas" id="go-temas">Ver los ${TEMAS.length} temas ${ICON.down}</a></div>
          <dl class="spec">
            <div><dd>${totalSubs()}</dd><dt>subtemas</dt></div>
            <div><dd>${totalVideos()}</dd><dt>videos</dt></div>
            <div><dd>${PB.items.length}</dd><dt>problemas</dt></div>
            <div><dd>${TEMAS.length * 3}</dd><dt>minijuegos</dt></div>
          </dl>
          <p class="credit">Créditos de creación: <b>Profra. Georgina Hernández Barrera</b></p>
        </div>
        ${exhibit()}
      </section>
      <section class="marquee" aria-label="Fotografías de los subtemas">
        <div class="mq"><div class="mq-track">${strip(photos.slice(0, half))}${strip(photos.slice(0, half))}</div></div>
        <div class="mq rev"><div class="mq-track">${strip(photos.slice(half))}${strip(photos.slice(half))}</div></div>
      </section>
      <p class="film-cap"><span>${photos.length} fenómenos fotografiados · toca uno para ir a su subtema</span><span>Wikimedia Commons</span></p>
      <section class="band" id="temas">
        <div class="sec-h rv"><span class="kick">Índice</span><h2>Siete temas, en el orden del curso</h2>
          <p class="muted">Cada tema trae teoría con ejemplos resueltos, un laboratorio, un problemario, tres minijuegos y un examen.</p></div>
        ${topicIndex()}
      </section>
      <section class="band dash">
        <div class="dash-card glass rv">
          ${UI.ring(all.pct, 112, 6)}
          <div><span class="kick">Tu cuaderno</span><h2>${all.rango.name} <small>nivel ${all.rango.i}</small></h2>
            <p class="muted">${all.rango.xp} XP${all.rango.next ? ` · te faltan ${all.rango.next - all.rango.xp} XP para subir de nivel` : ''}</p>${UI.bar(all.rango.pct)}</div>
          ${nx ? `<div class="next"><span class="kick">Lo que sigue</span><p><small>Tema ${nx.t.id} · ${nx.t.nombre}</small><b>${nx.s.id} ${nx.s.t}</b></p>
            <a class="btn sm" href="#tema-${nx.t.id}" data-sub="${nx.s.id}">Ir al subtema ${ICON.right}</a></div>` : '<div class="next"><b>Estudiaste los 55 subtemas.</b></div>'}
        </div>
      </section>
      <section class="band how">
        <div class="sec-h rv"><span class="kick">Cómo se estudia cada tema</span><h2>Leer, mirar, probar, resolver y demostrar</h2></div>
        <ol class="steps-how">${[['Lee', 'Teoría con ideas clave, un ejemplo resuelto paso a paso y los errores más comunes.'], ['Mira', 'Videos en español dentro de cada subtema, sin salir de la página.'],
          ['Experimenta', 'Un laboratorio con controles y un reto que se comprueba solo.'], ['Practica', 'Problemas con pista y solución; cada vez salen datos nuevos.'], ['Demuestra', 'Diez preguntas al azar, con cronómetro y calificación de 0 a 10.']]
          .map(([h, p], i) => `<li class="rv" style="--d:${i * 80}ms"><b>${h}</b><p>${p}</p></li>`).join('')}</ol>
      </section>`;
    wireHome();
  }

  function wireHome() {
    wireExhibit();
    wireIndex();
    $$('[data-sub]', view()).forEach((a) => a.addEventListener('click', () => { pendingScroll = 's-' + a.dataset.sub.replace('.', '-'); }));
    $('#go-temas').addEventListener('click', (e) => { e.preventDefault(); $('#temas').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }); });
  }

  /* Visor: cambia de figura con un barrido cada SLIDE_MS; se pausa con el mouse encima */
  function wireExhibit() {
    const ex = $('.ex', view());
    if (!ex) return;
    const slides = $$('.ex-slide', ex), btns = $$('.ex-idx button', ex);
    let cur = 0, timer = 0;
    const caption = () => {
      const t = TEMAS[cur];
      $('#ex-n').textContent = `FIG. ${String(t.id).padStart(2, '0')}`;
      $('#ex-t').innerHTML = `<b>${t.nombre}.</b> ${FIGS[t.id].lugar}`;
      $('#ex-go').href = `#tema-${t.id}`;
      ex.setAttribute('style', `${temaVars(t)};--dur:${SLIDE_MS}ms`);
    };
    const schedule = () => { clearTimeout(timer); if (!REDUCED) timer = setTimeout(() => { if (ex.isConnected) show((cur + 1) % slides.length); }, SLIDE_MS); };
    const restartBar = () => { const b = btns[cur]; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); };
    function show(n) {
      if (n !== cur) {
        slides.forEach((s) => s.classList.remove('was'));
        slides[cur].classList.replace('on', 'was');
        cur = n;
        slides[cur].classList.add('on');
        btns.forEach((b, k) => b.classList.toggle('on', k === cur));
        caption();
      }
      restartBar();
      if (!ex.classList.contains('paused')) schedule();
    }
    btns.forEach((b, k) => b.addEventListener('click', () => show(k)));
    ex.addEventListener('pointerenter', () => { ex.classList.add('paused'); clearTimeout(timer); });
    ex.addEventListener('pointerleave', () => { ex.classList.remove('paused'); show(cur); });
    caption(); schedule();
  }

  /* Índice: la foto del tema sigue al cursor con un poco de inercia */
  function wireIndex() {
    const wrap = $('.idx-wrap', view());
    if (!wrap || REDUCED || matchMedia('(hover: none)').matches) return;
    const fl = $('.idx-float', wrap), imgs = $$('img', fl);
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const step = () => {
      const dx = tx - x; x += dx * 0.16; y += (ty - y) * 0.16;
      fl.style.setProperty('--fx', x.toFixed(1) + 'px'); fl.style.setProperty('--fy', y.toFixed(1) + 'px');
      fl.style.setProperty('--fr', Math.max(-7, Math.min(7, dx * 0.04)).toFixed(2) + 'deg');
      raf = Math.abs(dx) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    wrap.addEventListener('pointermove', (e) => {
      const b = wrap.getBoundingClientRect();
      tx = e.clientX - b.left + 90; ty = e.clientY - b.top - 112;
      if (!fl.classList.contains('on')) { x = tx; y = ty; }
      if (!raf) raf = requestAnimationFrame(step);
    });
    $$('.idx-row', wrap).forEach((r) => r.addEventListener('pointerenter', () => {
      fl.classList.add('on'); imgs.forEach((im, k) => im.classList.toggle('on', k === +r.dataset.i));
    }));
    wrap.addEventListener('pointerleave', () => fl.classList.remove('on'));
  }

  /* ---------- Progreso y logros ---------- */
  function logros(all) {
    const sc = all.scores;
    return [
      [ICON.read, 'Primer paso', 'Estudia tu primer subtema', all.seen >= 1],
      [ICON.calc, 'Calculista', 'Resuelve 10 problemas', all.solved >= 10],
      [ICON.fire, 'En racha', 'Logra una racha de 5 aciertos', all.best >= 5],
      [ICON.lab, 'Científico de laboratorio', 'Completa 3 laboratorios', all.labs >= 3],
      [ICON.trophy, 'Examen perfecto', 'Saca 10 en un examen', sc.some((s) => s.exam === 100)],
      [ICON.star, 'Maestro de un tema', 'Llega a nivel Maestro en un tema', sc.some((s) => s.pct >= 90)],
      [ICON.game, 'Jugador', 'Termina los 3 minijuegos de un tema', sc.some((s) => ['memo', 'vf', 'clasif'].every((k) => s.g[k]))],
      [ICON.bolt, 'Curso completo', 'Estudia los 55 subtemas', all.seen >= totalSubs()]
    ];
  }

  function progressView() {
    const u = Auth.current(), all = Progress.overall();
    view().innerHTML = `
      <section class="p-hero band">
        <div class="glass p-main" style="--c1:#f2c14e">
          ${UI.ring(all.pct, 150, 12)}
          <div><span class="kick">Tu cuaderno de avance</span><h1>${esc(u.user)}</h1>
            <p class="lead">${all.nivel.d}</p>
            <div class="p-rank"><span class="xp-rank big">Nv ${all.rango.i}</span><div><b>${all.rango.name}</b><small>${all.rango.xp} XP${all.rango.next ? ` de ${all.rango.next}` : ''}</small>${UI.bar(all.rango.pct)}</div></div></div>
        </div>
        <dl class="p-stats">
          <div class="glass"><dd data-count="${all.seen}">${all.seen}</dd><dt>subtemas estudiados</dt></div>
          <div class="glass"><dd data-count="${all.solved}">${all.solved}</dd><dt>problemas resueltos</dt></div>
          <div class="glass"><dd data-count="${all.labs}">${all.labs}</dd><dt>laboratorios</dt></div>
          <div class="glass"><dd data-count="${all.best}">${all.best}</dd><dt>mejor racha</dt></div>
        </dl>
      </section>
      <section class="band"><div class="sec-h"><span class="kick">Por tema</span><h2>Tu avance en cada tema</h2>
        <p class="muted">El avance combina el mejor examen (40 %), los minijuegos (20 %), el problemario (20 %) y los subtemas estudiados (20 %).</p></div>
        <div class="p-temas">${TEMAS.map((t, k) => { const s = all.scores[k];
          return `<a class="p-t glass rv" href="#tema-${t.id}" style="${temaVars(t)}">
            <span class="pt-img">${UI.photo('t' + t.id)}</span>
            <div class="pt-h">${UI.ring(s.pct, 64, 6)}<div><small>Tema ${t.id}</small><b>${t.nombre}</b><span style="color:${s.nivel.c}">${s.nivel.n}</span></div></div>
            <ul>${[['Examen', s.exam], ['Juegos', s.games], ['Problemario', s.prac], ['Subtemas', s.subs]].map(([l, v]) => `<li><span>${l}</span>${UI.bar(v)}<b>${v}%</b></li>`).join('')}</ul>
            <p class="pt-f">${s.lab ? `${ICON.check} Laboratorio completado` : 'Laboratorio pendiente'} · ${s.attempts} intento${s.attempts === 1 ? '' : 's'} de examen</p></a>`; }).join('')}</div>
      </section>
      <section class="band"><div class="sec-h"><span class="kick">Logros</span><h2>Medallas</h2></div>
        <div class="badges">${logros(all).map(([ic, n, d, ok]) => `<div class="badge glass ${ok ? 'got' : ''}"><span class="bi">${ic}</span><b>${n}</b><small>${d}</small></div>`).join('')}</div>
      </section>
      <section class="band"><div class="sec-h"><span class="kick">Escala</span><h2>Niveles por tema</h2></div>
        <dl class="lv">${Progress.NIVELES.slice(0, 4).reverse().map((n) => `<div class="glass" style="--c:${n.c}"><dt>${n.n}</dt><dd class="rng">${n.min} % o más</dd><dd>${n.d}</dd></div>`).join('')}</dl>
        <button class="btn ghost" id="reset">Borrar mi progreso</button>
      </section>`;
    $('#reset').addEventListener('click', async () => {
      const ok = await modal('<h3>¿Borrar tu progreso?</h3><p>Se eliminarán tus exámenes, juegos, problemas, XP y subtemas marcados. Tu cuenta se conserva.</p>', { ok: 'Borrar progreso', cancel: 'Cancelar' });
      if (ok) { Progress.reset(); progressView(); refreshXP(); toast('Progreso borrado'); }
    });
  }

  function creditsView() {
    const name = (k) => { if (k.startsWith('t')) return 'Portada: ' + TEMAS.find((t) => t.id === +k.slice(1)).nombre;
      const t = TEMAS.find((x) => x.id === +k.split('.')[0]); const s = t && t.subtemas.find((x) => x.id === k); return `${k} ${s ? s.t : ''}`; };
    view().innerHTML = `<section class="band"><div class="sec-h"><span class="kick">Créditos</span><h1>Créditos</h1>
        <p class="lead">Créditos de creación: <b>Profra. Georgina Hernández Barrera</b>.</p>
        <p class="muted">Fotografías de Wikimedia Commons, usadas bajo sus licencias libres. Los videos pertenecen a sus canales de YouTube y se muestran con el reproductor oficial.</p></div>
      <div class="cred-grid">${Object.keys(MEDIA).map((k) => `<a class="cred glass" href="${esc(MEDIA[k].u)}" target="_blank" rel="noopener">${UI.photo(k)}<span><b>${esc(name(k))}</b><small>${esc(MEDIA[k].a)} · ${esc(MEDIA[k].l)}</small></span></a>`).join('')}</div></section>`;
  }

  /* ---------- Rutas ---------- */
  function route() {
    if (!Auth.current()) return start();
    const h = (location.hash || '#inicio').slice(1);
    const m = h.match(/^(tema|examen)-(\d)$/);
    let ok = false;
    if (m && m[1] === 'tema') ok = TemaView.render(+m[2]);
    else if (m && m[1] === 'examen') ok = TemaView.exam(+m[2]);
    else if (h === 'progreso') { progressView(); ok = true; } else if (h === 'creditos') { creditsView(); ok = true; }
    if (!ok) home();
    $$('.mainnav > a').forEach((a) => a.classList.toggle('on', a.dataset.r === h || (!m && !['progreso', 'creditos'].includes(h) && a.dataset.r === 'inicio')));
    const tb = $('.mainnav .dd-btn'); if (tb) tb.classList.toggle('on', !!m);
    const target = pendingScroll && document.getElementById(pendingScroll);
    pendingScroll = null;
    if (target) setTimeout(() => target.scrollIntoView({ block: 'start' }), 80); else window.scrollTo(0, 0);
    view().classList.remove('enter'); void view().offsetWidth; view().classList.add('enter');
    FX.reveal(view()); Motion.counters(view()); Motion.parallax(view());
  }

  function onVideoClick(e) {
    const b = e.target.closest('.vplay');
    if (!b) return;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1&rel=0&hl=es&cc_lang_pref=es`;
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.className = 'vframe';
    b.replaceWith(f);
    const sec = f.closest('.sub');
    if (sec) TemaView.markSeen(sec.dataset.sub, TEMAS.find((t) => t.subtemas.some((s) => s.id === sec.dataset.sub)));
  }

  function start() {
    if (!Auth.current()) {
      document.body.innerHTML = '<main id="gate"></main>';
      renderAuth($('#gate'), start);
      return;
    }
    shell();
    route();
  }

  function init() {
    prepareTemas();
    Progress.onChange((gain) => { refreshXP(); Motion.xpPop(gain); });
    document.addEventListener('click', onVideoClick);
    document.addEventListener('error', (e) => { if (e.target.classList && e.target.classList.contains('vthumb')) e.target.remove(); }, true);
    window.addEventListener('hashchange', () => {
      if (!Auth.current()) return;
      if (document.startViewTransition && !REDUCED) document.startViewTransition(route); else route();
    });
    start();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', App.init);

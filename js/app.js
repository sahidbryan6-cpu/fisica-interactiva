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
      <div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
      <header class="top">
        <a class="brand" href="#inicio" aria-label="Física Interactiva, inicio">
          <span class="logo"><i></i><i></i><i></i><b></b></span><span class="b-txt">Física <em>Interactiva</em></span></a>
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
  function heroOrbit() {
    return `<div class="orbit" aria-hidden="true">
      <div class="core"><canvas id="atom"></canvas></div>
      <div class="ring-o"></div><div class="ring-o r2"></div>
      <div class="spin">${TEMAS.map((t, i) => `<a class="bubble" href="#tema-${t.id}" style="--i:${i};--n:${TEMAS.length};${temaVars(t)}" tabindex="-1">
        <span class="bub-in">${UI.photo('t' + t.id, 'kb')}<em>${t.nombre}</em></span></a>`).join('')}</div>
    </div>`;
  }

  function home() {
    const all = Progress.overall(), nx = nextStep();
    const photos = Object.keys(MEDIA).filter((k) => !k.startsWith('t'));
    const strip = (list) => list.map((k) => { const t = TEMAS.find((x) => x.id === +k.split('.')[0]); const s = t.subtemas.find((x) => x.id === k);
      return `<a class="m-card" href="#tema-${t.id}" data-sub="${k}" style="${temaVars(t)}">${UI.photo(k)}<span><small>${k}</small>${s ? s.t : ''}</span></a>`; }).join('');
    const half = Math.ceil(photos.length / 2);
    view().innerHTML = `
      <section class="hero">
        <div class="hero-txt">
          <span class="pill"><i class="dot"></i> Curso de Física General · ${TEMAS.length} temas</span>
          <h1>La física que <span class="rot-wrap"><span class="rot grad-t">mueve</span></span><br>tu mundo</h1>
          <p class="lead">Aprende estática, dinámica, óptica, termodinámica, electricidad y magnetismo con fotos reales, simulaciones que puedes controlar, videos en español, problemas con datos nuevos cada vez y exámenes con calificación.</p>
          <div class="cta">${nx ? `<a class="btn glow big" href="#tema-${nx.t.id}" data-sub="${nx.s.id}" id="go-next">${all.seen ? 'Continuar' : 'Empezar ahora'} ${ICON.right}</a>` : '<a class="btn glow big" href="#progreso">Ver mi progreso</a>'}
            <a class="btn ghost big" href="#temas" id="go-temas">Explorar temas</a></div>
          <dl class="stats">
            <div><dd data-count="${totalSubs()}">${totalSubs()}</dd><dt>subtemas</dt></div>
            <div><dd data-count="${totalVideos()}">${totalVideos()}</dd><dt>videos</dt></div>
            <div><dd data-count="${PB.items.length}">${PB.items.length}</dd><dt>problemas</dt></div>
            <div><dd data-count="${TEMAS.length * 3}">${TEMAS.length * 3}</dd><dt>minijuegos</dt></div>
          </dl>
          <p class="credit">Créditos de creación: <b>Profra. Georgina Hernández Barrera</b></p>
        </div>
        ${heroOrbit()}
      </section>
      <section class="marquee" aria-label="Galería de fenómenos">
        <div class="mq"><div class="mq-track">${strip(photos.slice(0, half))}${strip(photos.slice(0, half))}</div></div>
        <div class="mq rev"><div class="mq-track">${strip(photos.slice(half))}${strip(photos.slice(half))}</div></div>
      </section>
      <section class="band dash">
        <div class="dash-card glass rv" style="--c1:#7c5cff">
          ${UI.ring(all.pct, 120, 10)}
          <div><span class="kick">Tu avance general</span><h2>${all.rango.name} <small>· Nivel ${all.rango.i}</small></h2>
            <p class="muted">${all.rango.xp} XP${all.rango.next ? ` · faltan ${all.rango.next - all.rango.xp} XP para el siguiente nivel` : ''}</p>${UI.bar(all.rango.pct)}</div>
          ${nx ? `<div class="next"><span class="kick">Siguiente paso</span><p><small>Tema ${nx.t.id} · ${nx.t.nombre}</small><b>${nx.s.id} ${nx.s.t}</b></p>
            <a class="btn sm" href="#tema-${nx.t.id}" data-sub="${nx.s.id}">Continuar ${ICON.right}</a></div>` : '<div class="next"><b>¡Estudiaste todos los subtemas!</b></div>'}
        </div>
      </section>
      <section class="band" id="temas">
        <div class="sec-h rv"><span class="kick">7 temas</span><h2>Elige tu siguiente aventura</h2><p class="muted">Cada tema combina teoría ampliada, un laboratorio, un problemario, tres minijuegos y un examen.</p></div>
        <div class="bento">${TEMAS.map((t, i) => { const sc = Progress.temaScore(t);
          return `<a class="tcard rv" href="#tema-${t.id}" style="${temaVars(t)};--d:${i * 60}ms" data-tilt>
            <span class="tc-img">${UI.photo('t' + t.id)}</span><span class="glare"></span>
            <span class="tc-num">${String(t.id).padStart(2, '0')}</span>
            <span class="tc-ring">${UI.ring(sc.pct, 56, 5)}</span>
            <span class="tc-body"><h3>${t.nombre}</h3><p>${t.frase}</p>
              <span class="tc-meta"><span>${t.subtemas.length} subtemas</span><span>${videosOf(t)} videos</span><span>${PB.ofTema(t.id).length} problemas</span></span>
              <span class="tc-go">Entrar ${ICON.right}</span></span></a>`; }).join('')}</div>
      </section>
      <section class="band how">
        <div class="sec-h rv"><span class="kick">Método</span><h2>Así aprendes en cada tema</h2></div>
        <ol class="steps-how">${[[ICON.read, 'Lee', 'Teoría con ideas clave, ejemplos y errores comunes.'], [ICON.video, 'Mira', 'Videos en español dentro de cada subtema.'],
          [ICON.lab, 'Experimenta', 'Simulaciones con retos que puedes controlar.'], [ICON.calc, 'Practica', 'Problemas con pista y solución paso a paso.'], [ICON.trophy, 'Demuestra', 'Examen con calificación y retroalimentación.']]
          .map(([ic, h, p], i) => `<li class="rv" style="--d:${i * 90}ms"><span class="hi">${ic}</span><b>${h}</b><p>${p}</p></li>`).join('')}</ol>
      </section>`;
    wireHome();
  }

  function wireHome() {
    Motion.rotator($('.rot'), ['mueve', 'ilumina', 'calienta', 'electriza', 'magnetiza', 'equilibra']);
    atom($('#atom'));
    $$('[data-sub]', view()).forEach((a) => a.addEventListener('click', () => { pendingScroll = 's-' + a.dataset.sub.replace('.', '-'); }));
    $('#go-temas').addEventListener('click', (e) => { e.preventDefault(); $('#temas').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }); });
  }

  /* Átomo animado en el centro de la órbita de fotos */
  function atom(c) {
    if (!c) return;
    FX.loop(c, (ctx, W, H, t) => {
      const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.42;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.5);
      g.addColorStop(0, 'rgba(255,214,102,.95)'); g.addColorStop(1, 'rgba(255,107,53,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 0.5, 0, 6.283); ctx.fill();
      ['#6ee7ff', '#f472b6', '#a3e635'].forEach((col, i) => {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * Math.PI / 3 + t * 0.15);
        ctx.strokeStyle = col; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, 0, R, R * 0.36, 0, 0, 6.283); ctx.stroke();
        const a = t * (1.6 + i * 0.4) + i * 2;
        ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.arc(Math.cos(a) * R, Math.sin(a) * R * 0.36, 5, 0, 6.283); ctx.fill();
        ctx.restore();
      });
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, 6.283); ctx.fill();
    });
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
        <div class="glass p-main" style="--c1:#7c5cff">
          ${UI.ring(all.pct, 150, 12)}
          <div><span class="kick">Reporte de aprendizaje</span><h1>${esc(u.user)}</h1>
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
          return `<a class="p-t glass rv" href="#tema-${t.id}" style="${temaVars(t)}" data-tilt>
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
    FX.reveal(view()); Motion.tilt(view()); Motion.counters(view()); Motion.parallax(view());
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
      Motion.sky();
      renderAuth($('#gate'), start);
      return;
    }
    shell();
    Motion.sky();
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

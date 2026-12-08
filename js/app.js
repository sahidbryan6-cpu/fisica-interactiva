/* Aplicación: rutas por hash, encabezado, portada, páginas de tema, examen y progreso */
'use strict';

const App = (() => {
  const view = () => $('#view');
  const tema = (id) => TEMAS.find((t) => t.id === id);
  const short = { 1: 'Estática', 2: 'Dinámica', 3: 'Óptica', 4: 'Termodinámica', 5: 'Electrostática', 6: 'Electrodinámica', 7: 'Electromagnetismo' };

  /* ---------- Piezas reutilizables ---------- */
  function videoCard(key) {
    const v = VIDEOS[key];
    if (!v) return '';
    return `<figure class="video">
      <button class="vplay" data-id="${esc(v.id)}" data-key="${esc(key)}" aria-label="Reproducir video: ${esc(v.t)}">
        <img class="vthumb" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy">
        <span class="play" aria-hidden="true"></span>${v.d ? `<span class="vlen">${esc(v.d)}</span>` : ''}
      </button>
      <figcaption><b>${esc(v.t)}</b><span>${esc(v.c)} · <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">abrir en YouTube</a></span></figcaption>
    </figure>`;
  }

  function ring(pct, color, size = 64) {
    return `<span class="mini-ring" style="--p:${pct};--c:${color};--s:${size}px"><b>${pct}%</b></span>`;
  }

  function formula(f) {
    return `<div class="formula">
      <p class="fname">${f.n}</p>
      <div class="fbig">${f.f}</div>
      ${f.vars.length ? `<div class="scroll"><table class="vars stack"><thead><tr><th>Símbolo</th><th>¿Qué significa?</th><th>Unidad</th></tr></thead>
      <tbody>${f.vars.map(([s, m, u]) => `<tr><td class="sym" data-l="Símbolo">${s}</td><td data-l="Significado">${m}</td><td class="unit" data-l="Unidad">${u}</td></tr>`).join('')}</tbody></table></div>` : ''}
    </div>`;
  }

  function subtema(s, seen) {
    const sid = 's-' + s.id.replace('.', '-');
    return `<article class="sub rv" id="${sid}" data-sub="${s.id}">
      <header class="sub-h"><span class="num">${s.id}</span><h3>${s.t}</h3>${seen ? '<span class="seen">estudiado</span>' : ''}</header>
      <div class="sub-grid">
        <div class="sub-text">${s.intro}
          <div class="prop"><h4>Propósito: ¿para qué sirve?</h4><p>${s.prop}</p></div>
        </div>
        <div class="sub-media">${s.v.map(videoCard).join('')}</div>
      </div>
      <div class="vida"><h4>Cómo se aplica en la vida cotidiana</h4><ul>${s.vida.map((v) => `<li>${v}</li>`).join('')}</ul></div>
      <div class="formulas"><h4>Fórmulas y qué significa cada símbolo</h4><div class="fgrid">${s.formulas.map(formula).join('')}</div></div>
      ${s.ej ? `<div class="ej"><h4>Ejemplo resuelto paso a paso</h4><p class="ej-p">${s.ej.p}</p>
        <ol class="steps">${s.ej.s.map((x) => `<li>${x}</li>`).join('')}</ol>
        <p class="res">Resultado: <b>${s.ej.r}</b></p>
        <button class="btn ghost step-btn">Mostrar siguiente paso</button></div>` : ''}
      <p class="dato"><b>¿Sabías que…?</b> ${s.dato}</p>
      <button class="btn ghost mark" data-sub="${s.id}">${seen ? 'Estudiado ✓' : 'Marcar como estudiado'}</button>
    </article>`;
  }

  /* ---------- Encabezado y pie ---------- */
  function shell() {
    const u = Auth.current();
    document.body.innerHTML = `
      <canvas id="bg" aria-hidden="true"></canvas>
      <button class="skip" id="skip">Saltar al contenido</button>
      <header class="top">
        <a class="brand" href="#inicio" aria-label="Física Interactiva, inicio">
          <svg viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke-width="2.4"><ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="#2F6FDB"/><ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="#E0432F" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="#E0A800" transform="rotate(120 20 20)"/></g><circle cx="20" cy="20" r="3.6" fill="#D6338A"/></svg>
          <span>Física <b>Interactiva</b></span></a>
        <nav class="scroll" aria-label="Temas">${TEMAS.map((t) => `<a href="#tema-${t.id}" style="--c:${t.color}" data-r="tema-${t.id}" title="${t.nombre}"><i>${t.id}</i>${short[t.id]}</a>`).join('')}
          <a href="#progreso" data-r="progreso" class="prog-link">Mi progreso</a></nav>
        <div class="user">
          <button class="avatar" aria-haspopup="true" aria-expanded="false" title="${esc(u.user)}">${esc(u.user[0].toUpperCase())}</button>
          <div class="menu" hidden><p><b>${esc(u.user)}</b><br><small>${esc(u.email)}</small></p>
            <a href="#progreso">Mi progreso</a><button id="logout">Cerrar sesión</button></div>
        </div>
      </header>
      <main id="view" tabindex="-1"></main>
      <footer class="foot">
        <div><p class="brandline">Física Interactiva</p>
        <p>Créditos de creación: <b>Profra. Georgina Hernández Barrera</b>.</p></div>
        <div><p>Temas: ${TEMAS.map((t) => `<a href="#tema-${t.id}">${short[t.id]}</a>`).join(' · ')}</p>
        <p class="fine">Los videos pertenecen a sus canales de YouTube, citados en cada tarjeta. Tu cuenta y tu progreso se guardan solo en este navegador.</p></div>
      </footer>`;
    FX.particles($('#bg'), 22);
    $('#skip').addEventListener('click', () => view().focus());
    const av = $('.avatar'), menu = $('.menu');
    av.addEventListener('click', (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; av.setAttribute('aria-expanded', !menu.hidden); });
    document.addEventListener('click', () => { menu.hidden = true; av.setAttribute('aria-expanded', 'false'); });
    $('#logout').addEventListener('click', () => { Auth.logout(); location.hash = '#inicio'; start(); });
  }

  /* ---------- Vistas ---------- */
  function home() {
    const u = Auth.current(), all = Progress.overall();
    view().innerHTML = `
      <section class="hero band">
        <div class="hero-txt">
          <p class="hand">Hola, ${esc(u.user)}</p>
          <h1>Física Interactiva</h1>
          <p class="lead">Estática, dinámica, óptica, termodinámica, electrostática, electrodinámica y electromagnetismo explicados a fondo: propósito de cada tema, aplicaciones en tu vida, fórmulas con cada símbolo explicado, videos, laboratorios virtuales, minijuegos y un examen por tema.</p>
          <div class="cta"><a class="btn big" href="#tema-1">Empezar con Estática</a><a class="btn ghost big" href="#progreso">Mi progreso: ${all.pct}%</a></div>
          <p class="credit">Creado para la <b>Profra. Georgina Hernández Barrera</b></p>
        </div>
        <div class="orbit" aria-label="Mapa de los 7 temas">
          <canvas aria-hidden="true"></canvas>
          ${TEMAS.map((t) => `<button class="planet" data-id="${t.id}" style="--c:${t.color}" aria-label="Ir al tema ${t.id}: ${t.nombre}"><b>${t.id}</b><span>${short[t.id]}</span></button>`).join('')}
        </div>
      </section>
      <section class="band temas">
        <h2>Los 7 temas</h2>
        <div class="tgrid">${TEMAS.map((t) => {
          const sc = Progress.temaScore(t);
          return `<a class="tcard tilt rv" href="#tema-${t.id}" style="--c:${t.color}">
            <span class="tnum">${t.id}</span>
            <h3>${t.nombre}</h3><p>${t.frase}</p>
            <div class="tmeta"><span>${t.subtemas.length} subtemas · ${t.subtemas.reduce((n, s) => n + s.v.length, 0)} videos</span>${ring(sc.pct, t.color, 52)}</div>
            <span class="tlevel" style="color:${sc.nivel.c}">${sc.nivel.n}</span></a>`;
        }).join('')}</div>
      </section>
      <section class="band how">
        <h2>Cómo aprender aquí</h2>
        <ol class="steps4">
          <li class="rv"><b>Lee</b><span>Cada subtema explica la idea, su propósito y su uso en la vida diaria.</span></li>
          <li class="rv"><b>Mira</b><span>Un video en español por subtema, elegido por ser claro y llamativo.</span></li>
          <li class="rv"><b>Experimenta</b><span>Un laboratorio virtual por tema y tres minijuegos que miden tu avance.</span></li>
          <li class="rv"><b>Demuéstralo</b><span>Un examen de 10 preguntas por tema, con calificación y explicación.</span></li>
        </ol>
      </section>`;
    FX.orbit($('.orbit'), (id) => { location.hash = '#tema-' + id; });
  }

  function temaView(id) {
    const t = tema(id);
    if (!t) return home();
    const p = Progress.load(), sc = Progress.temaScore(t);
    const prev = tema(id - 1), next = tema(id + 1);
    view().innerHTML = `
      <section class="thead" style="--c:${t.color}">
        <div class="thead-txt">
          <p class="tag">Tema ${t.id} de 7</p>
          <h1>${t.nombre}</h1>
          <p class="lead">${t.frase}</p>
          <div class="tstats"><span>${t.subtemas.length} subtemas</span><span>Nivel: <b>${sc.nivel.n}</b></span><span>Avance ${sc.pct}%</span></div>
        </div>
        <div class="thead-fig"><canvas aria-hidden="true"></canvas></div>
      </section>
      <nav class="subnav scroll" aria-label="Subtemas">${t.subtemas.map((s) => `<button data-go="s-${s.id.replace('.', '-')}" class="${p.seen[s.id] ? 'done' : ''}">${s.id} ${s.t.split(':')[0]}</button>`).join('')}
        <button data-go="lab">Laboratorio</button><button data-go="juegos">Minijuegos</button><a href="#examen-${t.id}">Examen</a></nav>
      <section class="band purpose" style="--c:${t.color}">
        <div class="pgrid">
          <div><h2>Propósito del tema</h2><p>${t.proposito}</p></div>
          <div class="obj"><h3>Al terminar podrás</h3><ul>${t.objetivos.map((o) => `<li>${o}</li>`).join('')}</ul></div>
        </div>
      </section>
      <section class="band subs" style="--c:${t.color}">${t.subtemas.map((s) => subtema(s, !!p.seen[s.id])).join('')}</section>
      <section class="band lab-band" id="lab" style="--c:${t.color}"><h2>Laboratorio virtual</h2><div id="lab-box"></div></section>
      <section class="band games" id="juegos" style="--c:${t.color}">
        <h2>Minijuegos: pon a prueba lo aprendido</h2>
        <div class="gtabs" role="tablist">
          <button role="tab" data-g="memo" aria-selected="true">Memorama de fórmulas <small>${(sc.g.memo || 0)}%</small></button>
          <button role="tab" data-g="vf" aria-selected="false">Verdadero o falso relámpago <small>${(sc.g.vf || 0)}%</small></button>
          <button role="tab" data-g="clasif" aria-selected="false">Clasifica <small>${(sc.g.clasif || 0)}%</small></button>
        </div>
        <div id="game-box" class="game-box"></div>
      </section>
      <section class="band exam-cta" style="--c:${t.color}">
        <div><h2>¿Listo para el examen de ${t.nombre}?</h2><p>10 preguntas, calificación del 0 al 10 y explicación de cada respuesta.</p></div>
        <a class="btn big light" href="#examen-${t.id}">Presentar examen</a>
      </section>
      <nav class="pager band">${prev ? `<a href="#tema-${prev.id}" style="--c:${prev.color}">← ${prev.nombre}</a>` : '<span></span>'}${next ? `<a href="#tema-${next.id}" style="--c:${next.color}">${next.nombre} →</a>` : '<a href="#progreso">Ver mi progreso →</a>'}</nav>`;

    FX.scene(id, $('.thead-fig canvas'));
    Sims[id]($('#lab-box'));
    Games.memo($('#game-box'), t);
    $$('.gtabs button').forEach((b) => b.addEventListener('click', () => {
      $$('.gtabs button').forEach((x) => x.setAttribute('aria-selected', x === b));
      Games[b.dataset.g]($('#game-box'), t);
    }));
    $$('.subnav button').forEach((b) => b.addEventListener('click', () => {
      const el = document.getElementById(b.dataset.go);
      if (el) el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    }));
    $$('.ej').forEach((ej) => {
      const steps = $$('.steps li', ej), res = $('.res', ej), btn = $('.step-btn', ej);
      let shown = 0;
      steps.forEach((s) => s.classList.add('hide')); res.classList.add('hide');
      btn.addEventListener('click', () => {
        if (shown < steps.length) { steps[shown++].classList.remove('hide'); }
        else { res.classList.remove('hide'); btn.hidden = true; }
        if (shown === steps.length && !res.classList.contains('hide')) btn.hidden = true;
        else if (shown === steps.length) btn.textContent = 'Mostrar resultado';
      });
    });
    $$('.mark').forEach((b) => b.addEventListener('click', () => markSeen(b.dataset.sub, t)));
  }

  function markSeen(subId, t) {
    Progress.markSeen(subId);
    const art = document.querySelector(`[data-sub="${subId}"].sub`);
    if (art) {
      const b = $('.mark', art); b.textContent = 'Estudiado ✓';
      if (!$('.seen', art)) $('.sub-h', art).insertAdjacentHTML('beforeend', '<span class="seen">estudiado</span>');
    }
    const chip = $(`.subnav button[data-go="s-${subId.replace('.', '-')}"]`);
    if (chip) chip.classList.add('done');
    if (t && t.subtemas.every((s) => Progress.load().seen[s.id])) toast(`¡Estudiaste todos los subtemas de ${t.nombre}!`, 'ok');
  }

  function examView(id) {
    const t = tema(id);
    if (!t) return home();
    view().innerHTML = `
      <section class="thead slim" style="--c:${t.color}"><div class="thead-txt"><p class="tag">Tema ${t.id}</p><h1>Examen de ${t.nombre}</h1></div></section>
      <section class="band" style="--c:${t.color}"><div id="exam-box" class="exam-box"></div></section>`;
    Quiz.intro($('#exam-box'), t);
  }

  function progressView() {
    const u = Auth.current(), all = Progress.overall();
    view().innerHTML = `
      <section class="band prog-head">
        <div class="big-ring" style="--p:${all.pct};--c:${all.nivel.c}"><span>${all.pct}%</span><small>${all.nivel.n}</small></div>
        <div><p class="hand">Catálogo de aprendizaje de</p><h1>${esc(u.user)}</h1>
          <p class="lead">${all.nivel.d}</p>
          <p class="fine">El avance de cada tema combina examen (50%), minijuegos (30%) y subtemas estudiados (20%).</p></div>
      </section>
      <section class="band">
        <h2>Avance por tema</h2>
        <div class="prog-list">${TEMAS.map((t, k) => {
          const s = all.scores[k];
          return `<a class="prow rv" href="#tema-${t.id}" style="--c:${t.color}">
            <span class="tnum">${t.id}</span>
            <div class="pname"><b>${t.nombre}</b><span style="color:${s.nivel.c}">${s.nivel.n}</span></div>
            <div class="bars">
              <p><span>Examen</span><i><em style="width:${s.exam}%"></em></i><b>${s.exam}%</b></p>
              <p><span>Juegos</span><i><em style="width:${s.games}%"></em></i><b>${s.games}%</b></p>
              <p><span>Subtemas</span><i><em style="width:${s.subs}%"></em></i><b>${s.subs}%</b></p>
            </div>
            ${ring(s.pct, t.color, 58)}
            <span class="badges">${s.lab ? '<i title="Laboratorio completado">Lab ✓</i>' : ''}${s.attempts ? `<i>${s.attempts} ${s.attempts === 1 ? 'intento' : 'intentos'}</i>` : ''}</span>
          </a>`;
        }).join('')}</div>
      </section>
      <section class="band levels">
        <h2>Niveles de aprendizaje</h2>
        <div class="lv">${Progress.NIVELES.slice(0, 4).map((n) => `<div style="--c:${n.c}"><b>${n.n}</b><span>${n.min}% o más</span><p>${n.d}</p></div>`).join('')}</div>
        <button class="btn ghost" id="reset">Borrar mi progreso</button>
      </section>`;
    $('#reset').addEventListener('click', async () => {
      const ok = await modal('<h3>¿Borrar tu progreso?</h3><p>Se eliminarán tus exámenes, juegos y subtemas marcados. Tu cuenta se conserva.</p>', { ok: 'Sí, borrar', cancel: 'Cancelar' });
      if (ok) { Progress.reset(); progressView(); toast('Progreso borrado'); }
    });
  }

  /* ---------- Rutas ---------- */
  function route() {
    if (!Auth.current()) return start();
    const h = (location.hash || '#inicio').slice(1);
    const m = h.match(/^(tema|examen)-(\d)$/);
    const render = () => {
      if (m && m[1] === 'tema') temaView(+m[2]);
      else if (m && m[1] === 'examen') examView(+m[2]);
      else if (h === 'progreso') progressView();
      else home();
      $$('.top nav a').forEach((a) => a.classList.toggle('on', a.dataset.r === h));
      window.scrollTo(0, 0);
      view().classList.remove('enter'); void view().offsetWidth; view().classList.add('enter');
      FX.reveal(view()); FX.tilt(view());
    };
    render();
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
    const art = f.closest('.sub');
    if (art) markSeen(art.dataset.sub, TEMAS.find((t) => t.subtemas.some((s) => s.id === art.dataset.sub)));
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

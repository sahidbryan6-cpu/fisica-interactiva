/* Aplicación: rutas por hash, encabezado, portada, páginas de tema, examen y progreso */
'use strict';

const ICON = {
  check: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  right: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  left: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H5M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  down: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  read: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h7a2 2 0 012 2v12a2 2 0 00-2-2H3zM21 5h-7a2 2 0 00-2 2v12a2 2 0 012-2h7z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
  lab: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 006 21h12a1.7 1.7 0 001.5-2.5L14 9V3M7 15h10" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  exam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4H6a2 2 0 00-2 2v13a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2M8 4a2 2 0 012-2h4a2 2 0 012 2v0a2 2 0 01-2 2h-4a2 2 0 01-2-2zM8 12l2.5 2.5L16 9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
};

const App = (() => {
  const view = () => $('#view');
  const tema = (id) => TEMAS.find((t) => t.id === id);
  const FIG = {
    1: 'Palanca en equilibrio: los torques W₁·d₁ y W₂·d₂ se igualan.',
    2: 'Proyectil: la velocidad se descompone en vₓ (constante) y v_y (cambia por la gravedad).',
    3: 'Diagrama de rayos de una lente convergente: la imagen real se forma invertida.',
    4: 'Diagrama P–V de un ciclo de Carnot entre las temperaturas T₁ y T₂; el área encerrada es el trabajo W.',
    5: 'Líneas de campo de un dipolo eléctrico: salen de la carga positiva y entran en la negativa.',
    6: 'Circuito en serie: la fuente V impulsa la corriente I a través de R₁ y R₂.',
    7: 'Campo de un imán de barra: cada brújula se orienta tangente a las líneas de campo.'
  };
  const videosOf = (t) => t.subtemas.reduce((n, s) => n + s.v.length, 0);

  /* ---------- Piezas reutilizables ---------- */
  function videoCard(key) {
    const v = VIDEOS[key];
    if (!v) return '';
    return `<figure class="video">
      <button class="vplay" data-id="${esc(v.id)}" aria-label="Reproducir video: ${esc(v.t)}">
        <img class="vthumb" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy">
        <span class="play" aria-hidden="true"></span>${v.d ? `<span class="vlen">${esc(v.d)}</span>` : ''}
      </button>
      <figcaption><span class="vsrc">Video · ${esc(v.c)}</span><b>${esc(v.t)}</b>
        <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">Abrir en YouTube</a></figcaption>
    </figure>`;
  }

  const bar = (pct) => `<span class="bar" role="img" aria-label="${pct}%"><i style="width:${pct}%"></i></span>`;

  function equation(f, no) {
    return `<div class="eq">
      <p class="eq-name">${f.n}</p>
      <div class="eq-row"><div class="eq-math">${f.f}</div><span class="eq-no">(${no})</span></div>
      ${f.vars.length ? `<p class="eq-where">donde</p><dl class="eq-vars">${f.vars.map(([s, m, u]) => `<div><dt>${s}</dt><dd>${m}</dd><dd class="u">${u}</dd></div>`).join('')}</dl>` : ''}
    </div>`;
  }

  function subtema(s, seen) {
    const sid = 's-' + s.id.replace('.', '-');
    return `<section class="sub" id="${sid}" data-sub="${s.id}">
      <header class="sub-h"><span class="sub-n">${s.id}</span><h2>${s.t}</h2></header>
      <div class="sub-body">
        <div class="prose">${s.intro}</div>
        <aside class="sub-aside">${s.v.map(videoCard).join('')}</aside>
      </div>
      <blockquote class="purpose-q"><p class="lbl">Propósito</p><p>${s.prop}</p></blockquote>
      <h3 class="h-sec">En la vida cotidiana</h3>
      <ol class="apps">${s.vida.map((v) => `<li>${v}</li>`).join('')}</ol>
      <h3 class="h-sec">Ecuaciones</h3>
      <div class="eqs">${s.formulas.map((f, i) => equation(f, `${s.id}.${i + 1}`)).join('')}</div>
      ${s.ej ? `<div class="example"><p class="ex-h">Ejemplo ${s.id}</p><p class="ex-p">${s.ej.p}</p>
        <ol class="steps">${s.ej.s.map((x) => `<li>${x}</li>`).join('')}</ol>
        <p class="res"><span>Resultado</span>${s.ej.r}</p>
        <button class="btn ghost sm step-btn">Ver siguiente paso</button></div>` : ''}
      <p class="note"><b>Dato</b>${s.dato}</p>
      <label class="study"><input type="checkbox" data-sub="${s.id}" ${seen ? 'checked disabled' : ''}><span>${seen ? 'Subtema estudiado' : 'Marcar como estudiado'}</span></label>
    </section>`;
  }

  /* ---------- Encabezado y pie ---------- */
  function shell() {
    const u = Auth.current();
    document.body.innerHTML = `
      <button class="skip" id="skip">Saltar al contenido</button>
      <header class="top">
        <a class="brand" href="#inicio" aria-label="Física Interactiva, inicio">
          <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 22 Q16 2 26 22" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="12" r="2.6" fill="currentColor"/></svg>
          <span>Física Interactiva</span></a>
        <nav class="mainnav" aria-label="Principal">
          <a href="#inicio" data-r="inicio">Inicio</a>
          <div class="dd"><button class="dd-btn" aria-expanded="false">Temas ${ICON.down}</button>
            <div class="dd-menu" hidden>${TEMAS.map((t) => `<a href="#tema-${t.id}" style="--a:${t.color}"><span>Tema ${t.id}</span>${t.nombre}</a>`).join('')}</div></div>
          <a href="#progreso" data-r="progreso">Mi progreso</a>
        </nav>
        <div class="dd user"><button class="dd-btn acct" aria-expanded="false"><span class="ini">${esc(u.user[0].toUpperCase())}</span><span class="uname">${esc(u.user)}</span>${ICON.down}</button>
          <div class="dd-menu right" hidden><p><b>${esc(u.user)}</b><small>${esc(u.email)}</small></p>
            <a href="#progreso">Mi progreso</a><button id="logout">Cerrar sesión</button></div></div>
      </header>
      <main id="view" tabindex="-1"></main>
      <footer class="foot">
        <div class="foot-in">
          <div><p class="foot-brand">Física Interactiva</p><p>Curso de Física General en siete temas.</p>
            <p class="credit-f">Créditos de creación: <b>Profra. Georgina Hernández Barrera</b></p></div>
          <div><p class="foot-h">Temas</p><ul>${TEMAS.map((t) => `<li><a href="#tema-${t.id}">${t.id}. ${t.nombre}</a></li>`).join('')}</ul></div>
          <div><p class="foot-h">Acerca de</p><p class="fine">Los videos pertenecen a sus canales de YouTube, citados en cada ficha. Tu cuenta y tu progreso se guardan solo en este navegador.</p></div>
        </div>
      </footer>`;
    $('#skip').addEventListener('click', () => view().focus());
    $$('.dd').forEach((dd) => {
      const b = $('.dd-btn', dd), m = $('.dd-menu', dd);
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = m.hidden;
        $$('.dd-menu').forEach((x) => { x.hidden = true; }); $$('.dd-btn').forEach((x) => x.setAttribute('aria-expanded', 'false'));
        m.hidden = !open; b.setAttribute('aria-expanded', open);
      });
    });
    document.addEventListener('click', () => { $$('.dd-menu').forEach((x) => { x.hidden = true; }); $$('.dd-btn').forEach((x) => x.setAttribute('aria-expanded', 'false')); });
    $('#logout').addEventListener('click', () => { Auth.logout(); location.hash = '#inicio'; start(); });
  }

  /* Siguiente subtema sin estudiar, para "continuar" */
  function nextStep() {
    const seen = Progress.load().seen;
    for (const t of TEMAS) for (const s of t.subtemas) if (!seen[s.id]) return { t, s };
    return null;
  }

  /* ---------- Vistas ---------- */
  function home() {
    const all = Progress.overall(), nx = nextStep();
    const totals = [
      [TEMAS.length, 'temas'], [TEMAS.reduce((n, t) => n + t.subtemas.length, 0), 'subtemas'],
      [TEMAS.reduce((n, t) => n + videosOf(t), 0), 'videos en español'], [TEMAS.length, 'laboratorios'],
      [TEMAS.length * 3, 'minijuegos'], [TEMAS.length, 'exámenes']
    ];
    view().innerHTML = `
      <section class="masthead">
        <div class="mh-txt">
          <p class="kicker">Curso de Física General</p>
          <h1>Física Interactiva</h1>
          <p class="lead">Estática, dinámica, óptica, termodinámica, electrostática, electrodinámica y electromagnetismo. Cada tema explica el propósito de cada idea, cómo se aplica en la vida cotidiana y qué significa cada símbolo de sus ecuaciones.</p>
          <dl class="totals">${totals.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join('')}</dl>
          <p class="credit">Créditos de creación: Profra. Georgina Hernández Barrera</p>
        </div>
        <aside class="mh-panel">
          <p class="panel-h">Tu avance</p>
          <p class="big-pct">${all.pct}<span>%</span></p>
          ${bar(all.pct)}
          <p class="lvl">Nivel general: <b style="color:${all.nivel.c}">${all.nivel.n}</b></p>
          ${nx ? `<div class="next"><p class="panel-h">Siguiente paso</p>
            <p><span class="muted">Tema ${nx.t.id} · ${nx.t.nombre}</span><br><b>${nx.s.id} ${nx.s.t}</b></p>
            <a class="btn block" href="#tema-${nx.t.id}" data-sub="${nx.s.id}">Continuar ${ICON.right}</a></div>`
            : '<p>Estudiaste todos los subtemas. Revisa tus exámenes en Mi progreso.</p>'}
        </aside>
      </section>
      <section class="band">
        <div class="sec-h"><h2>Temas del curso</h2><p class="muted">Elige un tema. Cada lámina muestra el fenómeno central del tema en movimiento.</p></div>
        <div class="plates">${TEMAS.map((t) => {
          const sc = Progress.temaScore(t);
          return `<a class="plate rv" href="#tema-${t.id}" style="--a:${t.color}">
            <div class="plate-fig"><canvas data-scene="${t.id}" aria-hidden="true"></canvas></div>
            <div class="plate-body">
              <p class="kicker">Tema ${t.id}</p>
              <h3>${t.nombre}</h3>
              <p class="muted">${t.frase}</p>
              <div class="plate-meta"><span>${t.subtemas.length} subtemas · ${videosOf(t)} videos</span><span class="pm-r">${bar(sc.pct)}<b>${sc.pct}%</b></span></div>
            </div></a>`;
        }).join('')}</div>
      </section>
      <section class="band method">
        <div class="sec-h"><h2>Cómo está organizado cada tema</h2></div>
        <div class="method-grid">
          <div class="rv">${ICON.read}<h3>Lectura guiada</h3><p>Concepto, propósito, aplicaciones cotidianas y ecuaciones con cada símbolo explicado, más un ejemplo resuelto paso a paso.</p></div>
          <div class="rv">${ICON.video}<h3>Videos</h3><p>Al menos un video en español por subtema, elegido por su claridad. Se reproduce dentro de la página.</p></div>
          <div class="rv">${ICON.lab}<h3>Laboratorio y juegos</h3><p>Una simulación con un reto por tema y tres minijuegos que miden lo aprendido.</p></div>
          <div class="rv">${ICON.exam}<h3>Evaluación</h3><p>Diez preguntas por tema con calificación de 0 a 10 y la explicación de cada respuesta.</p></div>
        </div>
      </section>`;
    $$('.plate canvas').forEach((c) => FX.scene(+c.dataset.scene, c, 'light'));
    const nb = $('.next .btn');
    if (nb) nb.addEventListener('click', () => { pendingScroll = 's-' + nb.dataset.sub.replace('.', '-'); });
  }

  let pendingScroll = null;

  function temaView(id) {
    const t = tema(id);
    if (!t) return home();
    const p = Progress.load(), sc = Progress.temaScore(t);
    const prev = tema(id - 1), next = tema(id + 1);
    view().innerHTML = `
      <header class="opener" style="--deep:${t.deep};--lite:${t.lite}">
        <div class="opener-in">
          <div class="opener-txt">
            <p class="kicker">Tema ${t.id} de ${TEMAS.length}</p>
            <h1>${t.nombre}</h1>
            <p class="lead">${t.frase}</p>
            <dl class="facts">
              <div><dt>Subtemas</dt><dd>${t.subtemas.length}</dd></div>
              <div><dt>Videos</dt><dd>${videosOf(t)}</dd></div>
              <div><dt>Tu avance</dt><dd>${sc.pct}%</dd></div>
              <div><dt>Nivel</dt><dd>${sc.nivel.n}</dd></div>
            </dl>
          </div>
          <figure class="opener-fig"><div class="fig-box"><canvas aria-hidden="true"></canvas></div>
            <figcaption>Figura ${t.id}. ${FIG[t.id]}</figcaption></figure>
        </div>
      </header>
      <div class="doc" style="--a:${t.color};--acc:var(--acc-${t.id})">
        <aside class="toc" aria-label="Contenido del tema">
          <p class="toc-h">Contenido</p>
          <ol>
            <li><a href="#" data-go="intro">Propósito del tema</a></li>
            ${t.subtemas.map((s) => `<li><a href="#" data-go="s-${s.id.replace('.', '-')}" class="${p.seen[s.id] ? 'done' : ''}"><span class="n">${s.id}</span><span class="tt">${s.t}</span><i>${ICON.check}</i></a></li>`).join('')}
            <li class="sep"><a href="#" data-go="lab">Laboratorio virtual</a></li>
            <li><a href="#" data-go="juegos">Minijuegos</a></li>
            <li><a href="#examen-${t.id}">Examen del tema</a></li>
          </ol>
          <div class="toc-prog"><span>Subtemas estudiados</span><b id="toc-count">${sc.subs}%</b>${bar(sc.subs)}</div>
        </aside>
        <div class="doc-main">
          <section id="intro" class="intro">
            <h2 class="h-big">Propósito del tema</h2>
            <p class="lede">${t.proposito}</p>
            <h3 class="h-sec">Al terminar este tema podrás</h3>
            <ul class="objs">${t.objetivos.map((o) => `<li>${ICON.check}<span>${o}</span></li>`).join('')}</ul>
          </section>
          ${t.subtemas.map((s) => subtema(s, !!p.seen[s.id])).join('')}
          <section id="lab" class="part">
            <h2 class="h-big">Laboratorio virtual</h2>
            <p class="muted">Cambia los parámetros y observa el resultado. Completa el reto para registrarlo en tu progreso.</p>
            <div id="lab-box"></div>
          </section>
          <section id="juegos" class="part">
            <h2 class="h-big">Minijuegos</h2>
            <div class="seg-tabs" role="tablist">
              <button role="tab" data-g="memo" aria-selected="true">Memorama de ecuaciones <small>${sc.g.memo || 0}%</small></button>
              <button role="tab" data-g="vf" aria-selected="false">Verdadero o falso <small>${sc.g.vf || 0}%</small></button>
              <button role="tab" data-g="clasif" aria-selected="false">Clasificación <small>${sc.g.clasif || 0}%</small></button>
            </div>
            <div id="game-box" class="game-box"></div>
          </section>
          <section class="exam-cta">
            <div><p class="kicker">Evaluación</p><h2>Examen de ${t.nombre}</h2><p>Diez preguntas, calificación de 0 a 10 y explicación de cada respuesta.</p></div>
            <a class="btn light" href="#examen-${t.id}">Presentar examen ${ICON.right}</a>
          </section>
          <nav class="pager">
            ${prev ? `<a href="#tema-${prev.id}">${ICON.left}<span><small>Tema anterior</small>${prev.nombre}</span></a>` : '<span></span>'}
            ${next ? `<a class="nx" href="#tema-${next.id}"><span><small>Tema siguiente</small>${next.nombre}</span>${ICON.right}</a>` : `<a class="nx" href="#progreso"><span><small>Final del curso</small>Ver mi progreso</span>${ICON.right}</a>`}
          </nav>
        </div>
      </div>`;

    FX.scene(id, $('.opener canvas'), 'dark');
    Sims[id]($('#lab-box'));
    Games.memo($('#game-box'), t);
    $$('.seg-tabs button').forEach((b) => b.addEventListener('click', () => {
      $$('.seg-tabs button').forEach((x) => x.setAttribute('aria-selected', x === b));
      Games[b.dataset.g]($('#game-box'), t);
    }));
    $$('.toc a[data-go]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      const el = document.getElementById(a.dataset.go);
      if (el) el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    }));
    $$('.example').forEach((ex) => {
      const steps = $$('.steps li', ex), res = $('.res', ex), btn = $('.step-btn', ex);
      let shown = 0;
      steps.forEach((s) => s.classList.add('hide')); res.classList.add('hide');
      btn.addEventListener('click', () => {
        if (shown < steps.length) {
          steps[shown++].classList.remove('hide');
          if (shown === steps.length) btn.textContent = 'Ver resultado';
        } else { res.classList.remove('hide'); btn.hidden = true; }
      });
    });
    $$('.study input').forEach((c) => c.addEventListener('change', () => { if (c.checked) markSeen(c.dataset.sub, t); }));
    spy();
    if (pendingScroll) {
      const el = document.getElementById(pendingScroll); pendingScroll = null;
      if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60);
    }
  }

  /* Resalta en el índice la sección visible */
  function spy() {
    const links = $$('.toc a[data-go]');
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('on', l.dataset.go === e.target.id));
    }), { rootMargin: '-30% 0px -60% 0px' });
    links.forEach((l) => { const el = document.getElementById(l.dataset.go); if (el) io.observe(el); });
  }

  function markSeen(subId, t) {
    Progress.markSeen(subId);
    const sec = document.querySelector(`.sub[data-sub="${subId}"]`);
    if (sec) {
      const c = $('.study input', sec); c.checked = true; c.disabled = true;
      $('.study span', sec).textContent = 'Subtema estudiado';
    }
    const link = $(`.toc a[data-go="s-${subId.replace('.', '-')}"]`);
    if (link) link.classList.add('done');
    if (t) {
      const sc = Progress.temaScore(t);
      const cnt = $('#toc-count'); if (cnt) { cnt.textContent = sc.subs + '%'; $('.toc-prog .bar i').style.width = sc.subs + '%'; }
      if (sc.subs === 100) toast(`Completaste todos los subtemas de ${t.nombre}.`, 'ok');
    }
  }

  function examView(id) {
    const t = tema(id);
    if (!t) return home();
    view().innerHTML = `
      <header class="opener slim" style="--deep:${t.deep};--lite:${t.lite}"><div class="opener-in"><div class="opener-txt">
        <p class="kicker"><a href="#tema-${t.id}">Tema ${t.id} · ${t.nombre}</a></p><h1>Examen</h1></div></div></header>
      <div class="exam-wrap" style="--a:${t.color};--acc:var(--acc-${t.id})"><div id="exam-box"></div></div>`;
    Quiz.intro($('#exam-box'), t);
  }

  function progressView() {
    const u = Auth.current(), all = Progress.overall();
    view().innerHTML = `
      <section class="report-h">
        <div><p class="kicker">Reporte de aprendizaje</p><h1>${esc(u.user)}</h1>
          <p class="lead">${all.nivel.d}</p>
          <p class="fine">El avance de cada tema combina el mejor examen (50%), los minijuegos (30%) y los subtemas estudiados (20%).</p></div>
        <div class="report-score"><p class="big-pct">${all.pct}<span>%</span></p>${bar(all.pct)}<p>Nivel general: <b style="color:${all.nivel.c}">${all.nivel.n}</b></p></div>
      </section>
      <section class="band">
        <div class="scroll"><table class="report stack">
          <thead><tr><th>Tema</th><th class="num">Examen</th><th class="num">Juegos</th><th class="num">Subtemas</th><th>Laboratorio</th><th class="num">Intentos</th><th>Avance</th><th>Nivel</th></tr></thead>
          <tbody>${TEMAS.map((t, k) => {
            const s = all.scores[k];
            return `<tr><td data-l="Tema"><a href="#tema-${t.id}"><span class="tdot" style="background:${t.color}"></span>${t.id}. ${t.nombre}</a></td>
              <td class="num" data-l="Examen">${s.exam}%</td><td class="num" data-l="Juegos">${s.games}%</td><td class="num" data-l="Subtemas">${s.subs}%</td>
              <td data-l="Laboratorio">${s.lab ? 'Completado' : '—'}</td><td class="num" data-l="Intentos">${s.attempts}</td>
              <td data-l="Avance"><span class="cell-bar">${bar(s.pct)}<b>${s.pct}%</b></span></td>
              <td data-l="Nivel"><b style="color:${s.nivel.c}">${s.nivel.n}</b></td></tr>`;
          }).join('')}</tbody></table></div>
      </section>
      <section class="band levels">
        <div class="sec-h"><h2>Escala de niveles</h2></div>
        <dl class="lv">${Progress.NIVELES.slice(0, 4).reverse().map((n) => `<div style="--c:${n.c}"><dt>${n.n}</dt><dd class="rng">${n.min}% o más</dd><dd>${n.d}</dd></div>`).join('')}</dl>
        <button class="btn ghost" id="reset">Borrar mi progreso</button>
      </section>`;
    $('#reset').addEventListener('click', async () => {
      const ok = await modal('<h3>¿Borrar tu progreso?</h3><p>Se eliminarán tus exámenes, juegos y subtemas marcados. Tu cuenta se conserva.</p>', { ok: 'Borrar progreso', cancel: 'Cancelar' });
      if (ok) { Progress.reset(); progressView(); toast('Progreso borrado'); }
    });
  }

  /* ---------- Rutas ---------- */
  function route() {
    if (!Auth.current()) return start();
    const h = (location.hash || '#inicio').slice(1);
    const m = h.match(/^(tema|examen)-(\d)$/);
    if (m && m[1] === 'tema') temaView(+m[2]);
    else if (m && m[1] === 'examen') examView(+m[2]);
    else if (h === 'progreso') progressView();
    else home();
    $$('.mainnav > a').forEach((a) => a.classList.toggle('on', a.dataset.r === h || (!m && h !== 'progreso' && a.dataset.r === 'inicio')));
    const tb = $('.mainnav .dd-btn'); if (tb) tb.classList.toggle('on', !!m);
    if (!pendingScroll) window.scrollTo(0, 0);
    view().classList.remove('enter'); void view().offsetWidth; view().classList.add('enter');
    FX.reveal(view());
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
    if (sec) markSeen(sec.dataset.sub, TEMAS.find((t) => t.subtemas.some((s) => s.id === sec.dataset.sub)));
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

/* Vista de tema: portada con foto en movimiento, mapa de subtemas, teoría ampliada,
   laboratorio, problemario, minijuegos y acceso al examen. También la vista de examen. */
'use strict';

const TemaView = (() => {
  const FIG = {
    1: 'Palanca en equilibrio: W₁·d₁ = W₂·d₂', 2: 'Proyectil: vₓ constante, v_y cambia con g',
    3: 'Lente convergente: imagen real invertida', 4: 'Ciclo de Carnot en el diagrama P–V',
    5: 'Líneas de campo de un dipolo eléctrico', 6: 'Circuito en serie: V = I·R',
    7: 'Brújulas alineadas con el campo de un imán'
  };
  const sid = (s) => 's-' + s.id.replace('.', '-');
  const videosOf = (t) => t.subtemas.reduce((n, s) => n + s.v.length, 0);

  function equation(f, no) {
    return `<div class="eq" data-tilt>
      <div class="eq-top"><span class="eq-name">${f.n}</span><span class="eq-no">Ec. ${no}</span></div>
      <div class="eq-math">${f.f}</div>
      ${f.vars.length ? `<dl class="eq-vars">${f.vars.map(([s, m, u]) => `<div><dt>${s}</dt><dd>${m}</dd><dd class="u">${u}</dd></div>`).join('')}</dl>` : ''}
    </div>`;
  }

  function example(s) {
    if (!s.ej) return '';
    return `<div class="example">
      <div class="ex-h">${ICON.calc}<div><span class="kick">Ejemplo resuelto ${s.id}</span><p class="ex-p">${s.ej.p}</p></div></div>
      <div class="ex-dots">${s.ej.s.map(() => '<i></i>').join('')}<i class="r"></i></div>
      <ol class="steps">${s.ej.s.map((x) => `<li>${x}</li>`).join('')}</ol>
      <p class="res"><span>Resultado</span>${s.ej.r}</p>
      <button class="btn sm step-btn">Ver paso 1 ${ICON.right}</button></div>`;
  }

  function subtema(s, t, seen) {
    const x = EXTRA[s.id] || { k: [], e: [] };
    return `<section class="sub" id="${sid(s)}" data-sub="${s.id}">
      <header class="sub-banner">
        <div class="sb-img">${UI.photo(s.id, '', 50)}</div>
        <div class="sb-txt rv"><span class="sub-n">${s.id}</span><h2>${s.t}</h2><p>${s.prop}</p></div>
        <span class="sb-credit">${UI.credit(s.id)}</span>
      </header>
      <div class="sub-body">
        <div class="prose rv">${s.intro}</div>
        <aside class="sub-aside rv">${s.v.map(UI.videoCard).join('')}</aside>
      </div>
      ${x.k.length ? `<h3 class="h-sec">${ICON.key} Ideas clave</h3>
      <div class="keys">${x.k.map((k, i) => `<div class="key rv" style="--d:${i * 90}ms"><b>${i + 1}</b><p>${k}</p></div>`).join('')}</div>` : ''}
      <h3 class="h-sec">${ICON.globe} En la vida cotidiana</h3>
      <div class="apps">${s.vida.map((v, i) => `<div class="app rv" style="--d:${i * 70}ms" data-tilt><span>${String(i + 1).padStart(2, '0')}</span><p>${v}</p></div>`).join('')}</div>
      <h3 class="h-sec">${ICON.calc} Ecuaciones y qué significa cada símbolo</h3>
      <div class="eqs">${s.formulas.map((f, i) => equation(f, `${s.id}.${i + 1}`)).join('')}</div>
      ${example(s)}
      ${x.e.length ? `<h3 class="h-sec">${ICON.warn} Errores comunes</h3>
      <div class="errs">${x.e.map((e) => `<div class="err-c rv">${ICON.x}<p>${e}</p></div>`).join('')}</div>` : ''}
      <div class="quick" data-quick="${s.id}"></div>
      <div class="fact rv">${ICON.bulb}<div><b>¿Sabías que…?</b><p>${s.dato}</p></div></div>
      <button class="study ${seen ? 'done' : ''}" data-sub="${s.id}" ${seen ? 'disabled' : ''}>
        <span class="tick">${ICON.check}</span><span class="st-l">${seen ? 'Subtema estudiado' : 'Marcar como estudiado'}</span>${seen ? '' : '<small>+10 XP</small>'}</button>
    </section>`;
  }

  function hero(t, sc) {
    return `<header class="t-hero" style="${temaVars(t)}">
      <div class="th-img">${UI.photo('t' + t.id, 'kb', 90)}</div>
      <div class="th-in">
        <div class="th-txt">
          <a class="crumb" href="#inicio">${ICON.left} Todos los temas</a>
          <span class="pill">Tema ${t.id} de ${TEMAS.length}</span>
          <h1 class="grad-t">${t.nombre}</h1>
          <p class="lead">${t.frase}</p>
          <div class="th-chips"><span>${ICON.read}${t.subtemas.length} subtemas</span><span>${ICON.video}${videosOf(t)} videos</span><span>${ICON.calc}${PB.ofTema(t.id).length} problemas</span><span>${ICON.lab}1 laboratorio</span></div>
          <div class="th-cta"><a class="btn glow" href="#" data-go="intro">Empezar a estudiar ${ICON.right}</a><a class="btn ghost" href="#" data-go="problemario">Ir al problemario</a></div>
        </div>
        <div class="th-side">
          <div class="th-fig glass" data-tilt><canvas aria-hidden="true"></canvas><p>${FIG[t.id]}</p></div>
          <div class="th-score glass">${UI.ring(sc.pct, 84, 8)}<div><span>Tu avance</span><b style="color:${sc.nivel.c}">${sc.nivel.n}</b></div></div>
        </div>
      </div>
      <span class="th-credit">${UI.credit('t' + t.id)}</span>
    </header>`;
  }

  function tabs() {
    return `<nav class="tabs" aria-label="Secciones del tema">
      <a href="#" data-go="intro" class="on">${ICON.read}<span>Teoría</span></a><a href="#" data-go="lab">${ICON.lab}<span>Laboratorio</span></a>
      <a href="#" data-go="problemario">${ICON.calc}<span>Problemario</span></a><a href="#" data-go="juegos">${ICON.game}<span>Juegos</span></a>
      <a href="#" data-go="evaluacion">${ICON.exam}<span>Examen</span></a></nav>`;
  }

  function map(t, p, sc) {
    return `<aside class="map" aria-label="Mapa del tema">
      <p class="map-h">Mapa del tema</p>
      <ol>${t.subtemas.map((s) => `<li><a href="#" data-go="${sid(s)}" class="${p.seen[s.id] ? 'done' : ''}"><i>${ICON.check}</i><span class="n">${s.id}</span><span class="tt">${s.t}</span></a></li>`).join('')}</ol>
      <div class="map-prog"><span>Subtemas estudiados</span><b id="map-count">${sc.subs}%</b>${UI.bar(sc.subs)}</div>
    </aside>`;
  }

  function render(id) {
    const t = TEMAS.find((x) => x.id === id);
    if (!t) return false;
    const p = Progress.load(), sc = Progress.temaScore(t);
    const prev = TEMAS.find((x) => x.id === id - 1), next = TEMAS.find((x) => x.id === id + 1);
    $('#view').innerHTML = `${hero(t, sc)}
      <div class="t-wrap" style="${temaVars(t)}">${tabs()}
        <div class="t-grid">${map(t, p, sc)}
          <div class="t-main">
            <section id="intro" class="intro">
              <span class="kick">Propósito del tema</span>
              <p class="lede rv">${t.proposito}</p>
              <h3 class="h-sec">${ICON.target} Al terminar este tema podrás</h3>
              <div class="objs">${t.objetivos.map((o, i) => `<div class="obj rv" style="--d:${i * 80}ms"><span>${i + 1}</span><p>${o}</p></div>`).join('')}</div>
            </section>
            ${t.subtemas.map((s) => subtema(s, t, !!p.seen[s.id])).join('')}
            <section id="lab" class="part"><span class="kick">${ICON.lab} Experimenta</span><h2 class="h-big">Laboratorio virtual</h2>
              <p class="muted">Mueve los controles, observa qué cambia y completa el reto para ganar <b>+40 XP</b>.</p><div id="lab-box"></div></section>
            <section id="problemario" class="part"><span class="kick">${ICON.calc} Practica</span><h2 class="h-big">Problemario de ${t.nombre}</h2>
              <p class="muted">Cada problema genera datos nuevos cuando quieres. Escribe tu respuesta, pide una pista o revisa la solución paso a paso. Las respuestas se aceptan con un margen del 2 %.</p>
              <div id="pset"></div></section>
            <section id="juegos" class="part"><span class="kick">${ICON.game} Juega</span><h2 class="h-big">Minijuegos</h2>
              <div class="seg-tabs" role="tablist">
                <button role="tab" data-g="memo" aria-selected="true">Memorama <small>${sc.g.memo || 0}%</small></button>
                <button role="tab" data-g="vf" aria-selected="false">Verdadero o falso <small>${sc.g.vf || 0}%</small></button>
                <button role="tab" data-g="clasif" aria-selected="false">Clasifica <small>${sc.g.clasif || 0}%</small></button></div>
              <div id="game-box" class="game-box"></div></section>
            <section id="evaluacion" class="exam-cta">
              <div class="ec-img">${UI.photo('t' + t.id, '', 40)}</div>
              <div class="ec-txt"><span class="kick">${ICON.trophy} Evaluación</span><h2>Examen de ${t.nombre}</h2>
                <p>10 preguntas al azar, cronómetro, calificación de 0 a 10 y la explicación de cada respuesta.</p>
                <a class="btn glow" href="#examen-${t.id}">Presentar examen ${ICON.right}</a></div>
            </section>
            <nav class="pager">
              ${prev ? `<a href="#tema-${prev.id}" style="${temaVars(prev)}">${UI.photo('t' + prev.id)}<span><small>${ICON.left} Tema anterior</small>${prev.nombre}</span></a>` : '<span></span>'}
              ${next ? `<a class="nx" href="#tema-${next.id}" style="${temaVars(next)}">${UI.photo('t' + next.id)}<span><small>Tema siguiente ${ICON.right}</small>${next.nombre}</span></a>` : `<a class="nx" href="#progreso">${UI.photo('t7')}<span><small>Final del curso</small>Ver mi progreso</span></a>`}
            </nav>
          </div>
        </div>
      </div>`;
    wire(t);
    return true;
  }

  function wire(t) {
    FX.scene(t.id, $('.th-fig canvas'), 'dark');
    Sims[t.id]($('#lab-box'));
    Practice.set($('#pset'), t);
    $$('.quick').forEach((q) => Practice.quick(q, q.dataset.quick));
    Games.memo($('#game-box'), t);
    $$('.seg-tabs button').forEach((b) => b.addEventListener('click', () => {
      $$('.seg-tabs button').forEach((x) => x.setAttribute('aria-selected', x === b));
      Games[b.dataset.g]($('#game-box'), t);
    }));
    $$('[data-go]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      const el = document.getElementById(a.dataset.go);
      if (el) el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    }));
    $$('.example').forEach(stepper);
    $$('.study').forEach((b) => b.addEventListener('click', () => markSeen(b.dataset.sub, t)));
    spy();
  }

  function stepper(ex) {
    const steps = $$('.steps li', ex), res = $('.res', ex), btn = $('.step-btn', ex), dots = $$('.ex-dots i', ex);
    let shown = 0;
    steps.forEach((s) => s.classList.add('hide')); res.classList.add('hide');
    btn.addEventListener('click', () => {
      if (shown < steps.length) {
        steps[shown].classList.remove('hide'); dots[shown].classList.add('on'); shown++;
        btn.innerHTML = shown === steps.length ? `Ver resultado ${ICON.check}` : `Ver paso ${shown + 1} ${ICON.right}`;
      } else { res.classList.remove('hide'); dots[dots.length - 1].classList.add('on'); btn.hidden = true; Motion.beep('ok'); }
    });
  }

  /* Resalta la sección visible en el mapa y en las pestañas */
  function spy() {
    const links = $$('.map a[data-go]'), tabs = $$('.tabs a');
    const tabOf = (id) => (id.startsWith('s-') || id === 'intro' ? 'intro' : id);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('on', l.dataset.go === e.target.id));
      tabs.forEach((l) => l.classList.toggle('on', l.dataset.go === tabOf(e.target.id)));
    }), { rootMargin: '-35% 0px -55% 0px' });
    $$('.t-main > section').forEach((el) => io.observe(el));
  }

  function markSeen(subId, t) {
    const was = !!Progress.load().seen[subId];
    Progress.markSeen(subId);
    const b = $(`.study[data-sub="${subId}"]`);
    if (b) { b.classList.add('done'); b.disabled = true; $('.st-l', b).textContent = 'Subtema estudiado'; const s = $('small', b); if (s) s.remove(); }
    const link = $(`.map a[data-go="s-${subId.replace('.', '-')}"]`);
    if (link) link.classList.add('done');
    if (!t || was) return;
    Motion.beep('ok');
    const sc = Progress.temaScore(t);
    const cnt = $('#map-count'); if (cnt) { cnt.textContent = sc.subs + '%'; $('.map-prog .bar i').style.width = sc.subs + '%'; }
    if (sc.subs === 100) { Motion.confetti(); toast(`¡Completaste todos los subtemas de ${t.nombre}!`, 'ok'); }
  }

  function exam(id) {
    const t = TEMAS.find((x) => x.id === id);
    if (!t) return false;
    $('#view').innerHTML = `
      <header class="t-hero slim" style="${temaVars(t)}">
        <div class="th-img">${UI.photo('t' + t.id, 'kb', 60)}</div>
        <div class="th-in"><div class="th-txt"><a class="crumb" href="#tema-${t.id}">${ICON.left} Volver a ${t.nombre}</a>
          <span class="pill">${ICON.trophy} Evaluación · Tema ${t.id}</span><h1 class="grad-t">Examen de ${t.nombre}</h1></div></div>
      </header>
      <div class="exam-wrap" style="${temaVars(t)}"><div id="exam-box" class="glass"></div></div>`;
    Quiz.intro($('#exam-box'), t);
    return true;
  }

  return { render, exam, markSeen };
})();

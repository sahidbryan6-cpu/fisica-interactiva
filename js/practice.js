/* Práctica interactiva: tarjetas de problema con respuesta comprobada, pista, solución paso a paso
   y datos nuevos; el problemario agrupa todos los problemas del tema con filtro por nivel. */
'use strict';

const Practice = (() => {
  const LVL = { 1: 'Básico', 2: 'Intermedio', 3: 'Avanzado' };
  let streak = 0;

  const streakBadge = () => $$('.streak-n').forEach((el) => { el.textContent = streak; el.parentElement.classList.toggle('hot', streak >= 3); });

  function body(item, p, solved) {
    const ans = p.o
      ? `<div class="pmc">${p.o.map((o, i) => `<button class="opt-b" data-i="${i}"><span>${String.fromCharCode(65 + i)}</span>${o}</button>`).join('')}</div>`
      : `<form class="pin" autocomplete="off"><input inputmode="decimal" aria-label="Tu respuesta" placeholder="Tu respuesta">${p.u ? `<span class="unit">${p.u}</span>` : ''}<button class="btn sm">Comprobar</button></form>`;
    return `<header class="ph"><span class="lvl l${item.lvl}">${LVL[item.lvl]}</span><span class="ptitle">${item.t}</span>
        <span class="pdone" ${solved ? '' : 'hidden'}>${ICON.check} Resuelto</span></header>
      <p class="pq">${p.q}</p>${ans}
      <p class="pfb" aria-live="polite"></p>
      <div class="ptools">${p.h ? `<button class="tbtn" data-t="hint">${ICON.bulb} Pista</button>` : ''}<button class="tbtn" data-t="sol">${ICON.doc} Ver solución</button><button class="tbtn" data-t="new">${ICON.refresh} Nuevos datos</button></div>
      ${p.h ? `<p class="phint" hidden>${p.h}</p>` : ''}
      <ol class="psteps" hidden>${p.s.map((x) => `<li>${x}</li>`).join('')}${p.o ? '' : `<li class="pans">Respuesta: <b>${PB.fmt(p.a, 3)} ${p.u || ''}</b></li>`}</ol>`;
  }

  /* Monta una tarjeta en el elemento el; onSolved se llama al acertar */
  function card(el, item, onSolved) {
    let p = item.g(), helped = false, done = false;
    const render = () => {
      const solved = !!Progress.load().prac[item.id];
      el.className = 'pcard'; el.dataset.lvl = item.lvl;
      el.innerHTML = body(item, p, solved);
      helped = false; done = false;
      bind();
    };
    const win = () => {
      done = true;
      streak = helped ? 0 : streak + 1; streakBadge();
      const r = Progress.solve(item.id, helped ? 0 : item.lvl, streak);
      $('.pdone', el).hidden = false;
      el.classList.remove('shake'); el.classList.add('win');
      $('.pfb', el).innerHTML = `<b class="ok">¡Correcto!</b> ${r.gain ? `+${r.gain} XP` : ''} ${streak >= 2 ? `· racha de ${streak}` : ''}`;
      Motion.beep(streak && streak % 5 === 0 ? 'win' : 'ok');
      if (streak && streak % 5 === 0) Motion.confetti(90);
      $('.psteps', el).hidden = false;
      if (onSolved) onSolved();
    };
    const fail = (msg) => {
      streak = 0; streakBadge();
      el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
      $('.pfb', el).innerHTML = `<b class="no">Todavía no.</b> ${msg}`;
      Motion.beep('bad');
    };
    const bind = () => {
      const f = $('.pin', el);
      if (f) f.addEventListener('submit', (e) => {
        e.preventDefault();
        if (done) return;
        const raw = $('input', f).value.trim().replace(/\s/g, '').replace(',', '.');
        const v = Number(raw);
        if (!raw || !isFinite(v)) { $('.pfb', el).innerHTML = '<b class="no">Escribe un número.</b> Usa punto o coma para decimales.'; return; }
        if (PB.check(v, p.a)) win();
        else fail(Math.abs(v) > 0 && Math.abs(p.a / v - 1) < 0.15 ? 'Estás muy cerca: revisa el redondeo o las unidades.' : 'Revisa la fórmula y las unidades, o pide una pista.');
      });
      $$('.opt-b', el).forEach((b) => b.addEventListener('click', () => {
        if (done) return;
        if (+b.dataset.i === p.a) { b.classList.add('right'); win(); }
        else { b.classList.add('wrong'); b.disabled = true; fail('Esa opción no es. Intenta otra.'); }
      }));
      $$('.tbtn', el).forEach((b) => b.addEventListener('click', () => {
        const t = b.dataset.t;
        if (t === 'hint') { $('.phint', el).hidden = false; b.disabled = true; }
        if (t === 'sol') { $('.psteps', el).hidden = false; if (!done) helped = true; b.disabled = true; }
        if (t === 'new') { p = item.g(); el.classList.remove('win'); render(); el.classList.add('fresh'); setTimeout(() => el.classList.remove('fresh'), 500); }
      }));
    };
    render();
  }

  /* Ejercicio rápido dentro de un subtema: recorre los problemas del subtema */
  function quick(root, sid) {
    const items = PB.ofSub(sid);
    if (!items.length) { root.remove(); return; }
    let i = 0;
    root.innerHTML = `<div class="quick-h"><h4>${ICON.target} Ponte a prueba</h4><span class="qcount">${items.length} ${items.length > 1 ? 'ejercicios' : 'ejercicio'} · racha <b class="streak">${ICON.fire}<span class="streak-n">${streak}</span></b></span>
      ${items.length > 1 ? '<button class="tbtn next-q">Siguiente ejercicio →</button>' : ''}</div><article></article>`;
    const box = $('article', root);
    card(box, items[0]);
    const nb = $('.next-q', root);
    if (nb) nb.addEventListener('click', () => { i = (i + 1) % items.length; card(box, items[i]); });
  }

  /* Problemario completo del tema con filtros por nivel y contador */
  function set(root, tema, onChange) {
    const items = PB.ofTema(tema.id);
    const count = () => {
      const p = Progress.load().prac, s = items.filter((x) => p[x.id]).length;
      $('.ps-n', root).textContent = s;
      $('.ps-bar i', root).style.width = (s / items.length * 100) + '%';
      if (onChange) onChange();
    };
    root.innerHTML = `
      <div class="pset-top">
        <div class="pset-stat"><b><span class="ps-n">0</span>/${items.length}</b><span>problemas resueltos</span><span class="ps-bar"><i></i></span></div>
        <div class="chips" role="group" aria-label="Filtrar por nivel">
          <button class="chip-f on" data-f="0">Todos</button>${[1, 2, 3].map((l) => `<button class="chip-f" data-f="${l}">${LVL[l]} · ${items.filter((x) => x.lvl === l).length}</button>`).join('')}
        </div>
        <div class="pset-stat streak-box"><b class="streak">${ICON.fire}<span class="streak-n">${streak}</span></b><span>racha actual</span></div>
      </div>
      <div class="pgrid">${items.map((x, i) => `<article data-k="${i}"></article>`).join('')}</div>`;
    $$('.pgrid article', root).forEach((el) => card(el, items[+el.dataset.k], count));
    $$('.chip-f', root).forEach((b) => b.addEventListener('click', () => {
      $$('.chip-f', root).forEach((x) => x.classList.toggle('on', x === b));
      const f = +b.dataset.f;
      $$('.pgrid article', root).forEach((el) => { el.hidden = f && +el.dataset.lvl !== f; });
    }));
    count();
  }

  return { card, quick, set, LVL };
})();

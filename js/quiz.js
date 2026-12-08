/* Examen por tema: 10 preguntas al azar con opciones mezcladas, revisión y calificación */
'use strict';

const Quiz = (() => {
  const N = 10;

  function intro(root, tema) {
    const sc = Progress.temaScore(tema);
    root.innerHTML = `
      <div class="exam-intro rv">
        <span class="exam-ic">${ICON.trophy}</span><h2>¿Listo para demostrar lo que sabes?</h2>
        <ul class="rules">
          <li><b>${N} preguntas</b> elegidas al azar de un banco de ${tema.examen.length}.</li>
          <li>Las opciones cambian de orden en cada intento.</li>
          <li>Al terminar verás tu calificación (0 a 10), tu nivel y la explicación de cada respuesta.</li>
          <li>Se guarda tu mejor resultado. Intentos realizados: <b>${sc.attempts}</b>${sc.attempts ? ` · mejor: <b>${sc.exam}%</b>` : ''}.</li>
        </ul>
        <button class="btn glow big" id="go">Comenzar examen ${ICON.right}</button>
      </div>`;
    $('#go', root).addEventListener('click', () => run(root, tema));
  }

  function run(root, tema) {
    const qs = shuffle(tema.examen).slice(0, N).map((q) => {
      const order = shuffle(q.o.map((_, i) => i));
      return { q: q.q, o: order.map((i) => q.o[i]), a: order.indexOf(q.a), e: q.e };
    });
    const answers = new Array(qs.length).fill(null);
    const start = Date.now();
    let i = 0;
    const draw = () => {
      const q = qs[i];
      root.innerHTML = `
        <div class="exam">
          <div class="exam-top"><span>Pregunta ${i + 1} de ${qs.length}</span><span id="clock">0:00</span></div>
          <div class="segs">${qs.map((_, k) => `<i class="${k < i ? (answers[k] !== null ? 'done' : '') : k === i ? 'cur' : ''}"></i>`).join('')}</div>
          <h3 class="q">${q.q}</h3>
          <div class="opts" role="radiogroup">${q.o.map((o, k) => `<button class="opt ${answers[i] === k ? 'sel' : ''}" role="radio" aria-checked="${answers[i] === k}" data-k="${k}"><span class="lt">${'ABCD'[k]}</span>${o}</button>`).join('')}</div>
          <div class="exam-nav">
            <button class="btn ghost" id="prev" ${i === 0 ? 'disabled' : ''}>Anterior</button>
            <button class="btn" id="next" ${answers[i] === null ? 'disabled' : ''}>${i === qs.length - 1 ? 'Terminar y calificar' : 'Siguiente'}</button>
          </div>
        </div>`;
      $$('.opt', root).forEach((b) => b.addEventListener('click', () => {
        answers[i] = +b.dataset.k;
        $$('.opt', root).forEach((x) => { x.classList.toggle('sel', x === b); x.setAttribute('aria-checked', x === b); });
        $('#next', root).disabled = false;
      }));
      $('#prev', root).addEventListener('click', () => { i--; draw(); });
      $('#next', root).addEventListener('click', () => {
        if (i < qs.length - 1) { i++; draw(); } else grade(root, tema, qs, answers, start);
      });
    };
    const tick = setInterval(() => {
      const c = $('#clock', root);
      if (!c) { clearInterval(tick); return; }
      const s = Math.floor((Date.now() - start) / 1000);
      c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    }, 500);
    draw();
  }

  function grade(root, tema, qs, answers, start) {
    const good = qs.filter((q, k) => answers[k] === q.a).length;
    const rec = Progress.saveExam(tema.id, good, qs.length, null);
    const pct = Math.round((good / qs.length) * 100);
    const lvl = Progress.nivel(pct);
    const secs = Math.round((Date.now() - start) / 1000);
    root.innerHTML = `
      <div class="exam-res">
        <div class="score" style="--c:${lvl.c}">
          <div class="grade" style="--c1:${lvl.c}">${UI.ring(pct, 150, 12, false)}<span>${(good / qs.length * 10).toFixed(1)}</span><small>de 10</small></div>
          <div>
            <h2>${pct >= 60 ? 'Examen aprobado' : 'Examen no aprobado'}</h2>
            <p>Acertaste <b>${good} de ${qs.length}</b> en ${Math.floor(secs / 60)} min ${secs % 60} s.</p>
            <p>Nivel: <b style="color:${lvl.c}">${lvl.n}</b>. ${lvl.d}</p>
            <p>Mejor resultado en este tema: <b>${rec.best}%</b> (${rec.attempts} ${rec.attempts === 1 ? 'intento' : 'intentos'}).</p>
          </div>
        </div>
        <h3>Revisión de respuestas</h3>
        <ol class="review">${qs.map((q, k) => {
          const ok = answers[k] === q.a;
          return `<li class="${ok ? 'ok' : 'no'}"><p class="q">${q.q}</p>
            <p>Tu respuesta: <b>${q.o[answers[k]]}</b> <i class="mk ${ok ? 'ok' : 'no'}">${ok ? ICON.check : ICON.x}</i></p>
            ${ok ? '' : `<p>Correcta: <b>${q.o[q.a]}</b></p>`}
            <p class="why">${q.e}</p></li>`;
        }).join('')}</ol>
        <div class="exam-nav"><button class="btn" id="again">Repetir examen</button><a class="btn ghost" href="#tema-${tema.id}">Volver al tema</a><a class="btn ghost" href="#progreso">Ver mi progreso</a></div>
      </div>`;
    $('#again', root).addEventListener('click', () => run(root, tema));
    Motion.beep(pct >= 60 ? 'win' : 'bad');
    if (pct >= 60) Motion.confetti(pct >= 90 ? 200 : 110);
    window.scrollTo({ top: root.getBoundingClientRect().top + scrollY - 90, behavior: REDUCED ? 'auto' : 'smooth' });
  }

  return { intro };
})();

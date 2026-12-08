/* Minijuegos por tema: memorama de fórmulas, verdadero/falso relámpago y clasificación */
'use strict';

const Games = (() => {
  function finish(root, tema, game, pct, msg) {
    Progress.saveGame(tema.id, game, pct);
    Motion.beep(pct >= 60 ? 'win' : 'bad');
    if (pct >= 80) Motion.confetti(100);
    const lvl = Progress.nivel(pct);
    const box = document.createElement('div');
    box.className = 'game-end';
    box.innerHTML = `<p class="big">${pct}<span>%</span></p><p><b style="color:${lvl.c}">${lvl.n}</b>. ${esc(msg)}</p><button class="btn ghost">Jugar otra vez</button>`;
    root.appendChild(box);
    $('button', box).addEventListener('click', () => Games[game](root, tema));
  }

  /* Memorama: une cada fórmula con su nombre */
  function memo(root, tema) {
    const cards = shuffle(tema.memo.flatMap(([f, n], i) => [{ i, txt: f, k: 'f' }, { i, txt: n, k: 'n' }]));
    let open = [], found = 0, moves = 0, lock = false;
    root.innerHTML = `<div class="g-head"><span>Movimientos: <b id="mv">0</b></span><span>Parejas: <b id="pr">0</b>/${tema.memo.length}</span></div>
      <div class="memo">${cards.map((c, idx) => `<button class="mcard" data-idx="${idx}" aria-label="Carta ${idx + 1}">
        <span class="face back"></span><span class="face front ${c.k}">${esc(c.txt)}</span></button>`).join('')}</div>`;
    $$('.mcard', root).forEach((btn) => btn.addEventListener('click', () => {
      if (lock || btn.classList.contains('flip')) return;
      btn.classList.add('flip');
      open.push(btn);
      if (open.length < 2) return;
      moves++; $('#mv', root).textContent = moves;
      const [a, b] = open.map((x) => cards[+x.dataset.idx]);
      if (a.i === b.i && a.k !== b.k) {
        open.forEach((x) => x.classList.add('ok'));
        open = []; found++; $('#pr', root).textContent = found;
        if (found === tema.memo.length) {
          const pct = Math.round(clamp(100 - (moves - tema.memo.length) * 6, 30, 100));
          setTimeout(() => finish(root, tema, 'memo', pct, `Terminaste en ${moves} movimientos.`), 500);
        }
      } else {
        lock = true;
        setTimeout(() => { open.forEach((x) => x.classList.remove('flip')); open = []; lock = false; }, 850);
      }
    }));
  }

  /* Verdadero o falso relámpago: 8 s por pregunta, bono por racha */
  function vf(root, tema) {
    const qs = shuffle(tema.vf);
    let i = 0, good = 0, streak = 0, timer = null, left = 0;
    root.innerHTML = `<div class="g-head"><span>Pregunta <b id="qn">1</b>/${qs.length}</span><span>Racha: <b id="rk">0</b></span></div>
      <div class="vf"><div class="clock"><i></i></div><p class="vf-q" aria-live="polite"></p>
      <div class="vf-btns"><button class="btn tf t">Verdadero</button><button class="btn tf f">Falso</button></div>
      <p class="vf-why"></p></div>`;
    const bar = $('.clock i', root);
    const show = () => {
      if (!bar.isConnected) { clearInterval(timer); return; }
      if (i >= qs.length) {
        clearInterval(timer);
        const pct = Math.round((good / qs.length) * 100);
        finish(root, tema, 'vf', pct, `Acertaste ${good} de ${qs.length}.`);
        return;
      }
      $('#qn', root).textContent = i + 1;
      $('.vf-q', root).textContent = qs[i][0];
      $('.vf-why', root).textContent = '';
      $$('.tf', root).forEach((b) => { b.disabled = false; b.classList.remove('right', 'wrong'); });
      left = 8; bar.style.width = '100%';
      clearInterval(timer);
      timer = setInterval(() => {
        if (!bar.isConnected) { clearInterval(timer); return; }
        left -= 0.1; bar.style.width = (left / 8) * 100 + '%';
        if (left <= 0) answer(null);
      }, 100);
    };
    const answer = (val) => {
      clearInterval(timer);
      const [, truth, why] = qs[i];
      const ok = val === truth;
      if (ok) { good++; streak++; } else streak = 0;
      $('#rk', root).textContent = streak;
      $$('.tf', root).forEach((b) => {
        b.disabled = true;
        if (b.classList.contains(truth ? 't' : 'f')) b.classList.add('right');
        else if (val !== null && b.classList.contains(val ? 't' : 'f')) b.classList.add('wrong');
      });
      $('.vf-why', root).textContent = (val === null ? '¡Se acabó el tiempo! ' : ok ? '¡Correcto! ' : 'Incorrecto. ') + why;
      i++;
      setTimeout(show, 1900);
    };
    $('.tf.t', root).addEventListener('click', () => answer(true));
    $('.tf.f', root).addEventListener('click', () => answer(false));
    show();
  }

  /* Clasifica: toca una tarjeta y luego el grupo (o arrástrala) */
  function clasif(root, tema) {
    const c = tema.clasif;
    const items = shuffle(c.items.map(([txt, cat], i) => ({ txt, cat, i })));
    let picked = null, placed = 0, good = 0;
    root.innerHTML = `<p class="g-title">${esc(c.titulo)}</p>
      <p class="hint">Toca una tarjeta y después el grupo correcto, o arrástrala.</p>
      <div class="pool">${items.map((it) => `<button class="chip" draggable="true" data-i="${it.i}">${esc(it.txt)}</button>`).join('')}</div>
      <div class="bins" style="--n:${c.cats.length}">${c.cats.map((cat, k) => `<div class="bin" data-k="${k}" tabindex="0" role="button" aria-label="Grupo ${esc(cat)}"><h5>${esc(cat)}</h5><div class="drop"></div></div>`).join('')}</div>`;
    const place = (chip, bin) => {
      if (!chip || chip.disabled) return;
      const it = items.find((x) => x.i === +chip.dataset.i);
      const ok = it.cat === +bin.dataset.k;
      chip.disabled = true; chip.draggable = false; chip.classList.remove('sel');
      chip.classList.add(ok ? 'right' : 'wrong');
      if (!ok) chip.title = 'Era: ' + c.cats[it.cat];
      $('.drop', bin).appendChild(chip);
      placed++; if (ok) good++;
      picked = null;
      if (placed === items.length) {
        const pct = Math.round((good / items.length) * 100);
        setTimeout(() => finish(root, tema, 'clasif', pct, `Clasificaste bien ${good} de ${items.length}. Las rojas muestran el grupo correcto al pasar el cursor.`), 400);
      }
    };
    $$('.chip', root).forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.disabled) return;
        $$('.chip.sel', root).forEach((x) => x.classList.remove('sel'));
        picked = chip; chip.classList.add('sel');
      });
      chip.addEventListener('dragstart', (e) => { picked = chip; e.dataTransfer.setData('text/plain', chip.dataset.i); });
    });
    $$('.bin', root).forEach((bin) => {
      bin.addEventListener('click', () => place(picked, bin));
      bin.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); place(picked, bin); } });
      bin.addEventListener('dragover', (e) => { e.preventDefault(); bin.classList.add('over'); });
      bin.addEventListener('dragleave', () => bin.classList.remove('over'));
      bin.addEventListener('drop', (e) => { e.preventDefault(); bin.classList.remove('over'); place(picked, bin); });
    });
  }

  return { memo, vf, clasif };
})();

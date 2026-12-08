/* Movimiento e interacción visual: confeti, contadores, parallax de fotos,
   aviso de XP y sonidos cortos. */
'use strict';

const Motion = (() => {
  /* ---------- Confeti ---------- */
  function confetti(n = 120) {
    if (REDUCED) return;
    const c = document.createElement('canvas');
    c.className = 'confetti'; document.body.appendChild(c);
    const ctx = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const cols = ['#f2c14e', '#5b8def', '#ee8746', '#3dbaa6', '#d96b9e', '#e8eaed'];
    const ps = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 14 - 4,
      r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, w: 6 + Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
    let f = 0;
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach((p) => { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); ctx.restore(); });
      if (++f < 160) requestAnimationFrame(tick); else c.remove();
    })();
  }

  /* ---------- Números que cuentan al aparecer ---------- */
  function counters(root) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1300;
      if (REDUCED) { el.textContent = to; return; }
      (function tick(now) {
        const k = Math.min(1, Math.max(0, now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
        el.textContent = v; if (k < 1) requestAnimationFrame(tick);
      })(t0);
    }));
    $$('[data-count]', root).forEach((el) => { el.textContent = '0'; io.observe(el); });
  }

  /* ---------- Parallax de fotos al hacer scroll ---------- */
  let parEls = [], parOn = false;
  function parallax(root) {
    parEls = $$('[data-par]', root);
    if (REDUCED || parOn) return;
    parOn = true;
    let ticking = false;
    const upd = () => {
      ticking = false;
      for (const el of parEls) {
        if (!el.isConnected) continue;
        const b = el.parentElement.getBoundingClientRect();
        if (b.bottom < 0 || b.top > innerHeight) continue;
        const k = (b.top + b.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = `translate3d(0, ${(k * -(+el.dataset.par || 60)).toFixed(1)}px, 0) scale(1.15)`;
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    setTimeout(upd, 50);
  }
  const refreshParallax = (root) => { parEls = $$('[data-par]', root); if (parOn) dispatchEvent(new Event('scroll')); else parallax(root); };

  /* ---------- Aviso flotante de XP ganado ---------- */
  function xpPop(gain) {
    const pill = $('#xp-pill');
    if (!pill || !gain) return;
    const b = pill.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'xp-pop'; s.textContent = `+${gain} XP`;
    s.style.left = b.left + b.width / 2 + 'px'; s.style.top = b.bottom + 6 + 'px';
    document.body.appendChild(s);
    pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
    setTimeout(() => s.remove(), 1400);
  }

  /* ---------- Sonidos cortos con Web Audio (se pueden silenciar) ---------- */
  let ac = null;
  const soundOn = () => Store.get('fi.sound', true);
  function beep(kind) {
    if (!soundOn()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === 'ok' ? [660, 880, 1320] : kind === 'win' ? [523, 659, 784, 1047] : [220, 180];
      notes.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.09;
        o.type = kind === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.25);
      });
    } catch (e) { /* el navegador no permite audio: se ignora */ }
  }
  const toggleSound = () => { const v = !soundOn(); Store.set('fi.sound', v); return v; };

  return { confetti, counters, parallax: refreshParallax, xpPop, beep, soundOn, toggleSound };
})();

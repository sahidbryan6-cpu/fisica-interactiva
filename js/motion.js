/* Movimiento e interacción visual: cielo de estrellas, confeti, tarjetas 3D, contadores,
   parallax de fotos, palabras rotativas, aviso de XP y sonidos cortos. */
'use strict';

const Motion = (() => {
  /* ---------- Cielo de estrellas con parallax del mouse ---------- */
  function sky() {
    if ($('#sky')) return;
    const c = document.createElement('canvas');
    c.id = 'sky'; c.setAttribute('aria-hidden', 'true');
    document.body.prepend(c);
    const ctx = c.getContext('2d');
    let W, H, mx = 0, my = 0, tx = 0, ty = 0;
    const stars = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() * 0.8 + 0.2, p: Math.random() * 6.28 }));
    let shoot = null;
    const fit = () => { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    fit(); addEventListener('resize', fit);
    addEventListener('pointermove', (e) => { tx = (e.clientX / W - 0.5); ty = (e.clientY / H - 0.5); }, { passive: true });
    const draw = (t) => {
      mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
      ctx.clearRect(0, 0, W, H);
      const sy = scrollY * 0.05;
      for (const s of stars) {
        const x = ((s.x * W - mx * 40 * s.z) % W + W) % W;
        const y = ((s.y * H - my * 40 * s.z - sy * s.z) % H + H) % H;
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t / 1400 * s.z + s.p));
        ctx.globalAlpha = a * s.z; ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(x, y, s.z * 1.3, 0, 6.283); ctx.fill();
      }
      if (!shoot && Math.random() < 0.004) shoot = { x: Math.random() * W, y: Math.random() * H * 0.4, l: 0 };
      if (shoot) {
        shoot.l += 14; const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - 120, shoot.y - 50);
        g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = 1 - shoot.l / 500; ctx.strokeStyle = g; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x - 120, shoot.y - 50); ctx.stroke();
        shoot.x += 14; shoot.y += 6; if (shoot.l > 500) shoot = null;
      }
      ctx.globalAlpha = 1;
    };
    if (REDUCED) { draw(0); return; }
    (function tick(t) { if (!document.hidden) draw(t); requestAnimationFrame(tick); })(0);
  }

  /* ---------- Confeti ---------- */
  function confetti(n = 120) {
    if (REDUCED) return;
    const c = document.createElement('canvas');
    c.className = 'confetti'; document.body.appendChild(c);
    const ctx = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const cols = ['#ffd166', '#06d6a0', '#4cc9f0', '#f72585', '#b388ff', '#ff9f43'];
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

  /* ---------- Tarjetas con inclinación 3D y brillo que sigue al mouse ---------- */
  function tilt(root) {
    if (REDUCED || matchMedia('(hover: none)').matches) return;
    $$('[data-tilt]', root).forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        el.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - 0.5) * 12).toFixed(2) + 'deg');
        el.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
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

  /* ---------- Palabras que rotan en el titular ---------- */
  function rotator(el, words) {
    if (!el) return;
    let i = 0;
    const id = setInterval(() => {
      if (!el.isConnected) { clearInterval(id); return; }
      i = (i + 1) % words.length;
      el.classList.add('out');
      setTimeout(() => { el.textContent = words[i]; el.classList.remove('out'); }, 350);
    }, 2200);
  }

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

  return { sky, confetti, tilt, counters, parallax: refreshParallax, rotator, xpPop, beep, soundOn, toggleSound };
})();

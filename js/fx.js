/* Efectos visuales: fondo de partículas, órbita de temas, escenas animadas por tema,
   aparición al hacer scroll e inclinación 3D de tarjetas. */
'use strict';

const FX = (() => {
  /* Resuelve una variable CSS (incluso light-dark()) a un color que el canvas entienda */
  const cache = {};
  function css(name) {
    const now = performance.now(), c = cache[name];
    if (c && now - c.t < 800) return c.v;
    const probe = document.createElement('span');
    probe.style.cssText = `color:var(${name});display:none`;
    document.body.appendChild(probe);
    const v = getComputedStyle(probe).color || '#1b2a4a';
    probe.remove();
    cache[name] = { v, t: now };
    return v;
  }

  /* Bucle de animación ligado a un canvas: ajusta DPR y se detiene si el canvas sale del DOM */
  function loop(canvas, draw) {
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0;
    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.max(1, W * dpr); canvas.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    const t0 = performance.now();
    if (REDUCED) { draw(ctx, W, H, 2.2); ro.disconnect(); return; }
    (function tick(now) {
      if (!canvas.isConnected) { ro.disconnect(); return; }
      if (!document.hidden && W > 0) {
        ctx.clearRect(0, 0, W, H);
        draw(ctx, W, H, (now - t0) / 1000);
      }
      requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------- Fondo con figuras de física flotando ---------- */
  const PALETTE = ['#2F6FDB', '#F08A24', '#7B4DE0', '#E0432F', '#E0A800', '#0E9AA7', '#D6338A'];
  const SHAPES = ['atom', 'vector', 'wave', 'lens', 'magnet', 'bolt', 'prism', 'drop'];

  function shape(ctx, kind, s) {
    ctx.beginPath();
    switch (kind) {
      case 'atom':
        for (let i = 0; i < 3; i++) { ctx.ellipse(0, 0, s, s * 0.38, (i * Math.PI) / 3, 0, Math.PI * 2); }
        ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, s * 0.16, 0, Math.PI * 2); ctx.fill(); break;
      case 'vector':
        ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.moveTo(s * 0.55, -s * 0.4); ctx.lineTo(s, 0); ctx.lineTo(s * 0.55, s * 0.4); ctx.stroke(); break;
      case 'wave':
        for (let x = -s; x <= s; x += 2) ctx.lineTo(x, Math.sin((x / s) * Math.PI * 2) * s * 0.35);
        ctx.stroke(); break;
      case 'lens':
        ctx.ellipse(0, 0, s * 0.3, s, 0, 0, Math.PI * 2); ctx.stroke(); break;
      case 'magnet':
        ctx.lineWidth = s * 0.28; ctx.arc(0, 0, s * 0.6, Math.PI, 0); ctx.lineTo(s * 0.6, s * 0.7); ctx.moveTo(-s * 0.6, 0); ctx.lineTo(-s * 0.6, s * 0.7); ctx.stroke(); break;
      case 'bolt':
        ctx.moveTo(s * 0.2, -s); ctx.lineTo(-s * 0.4, s * 0.1); ctx.lineTo(0, s * 0.1); ctx.lineTo(-s * 0.2, s); ctx.lineTo(s * 0.4, -s * 0.1); ctx.lineTo(0, -s * 0.1); ctx.closePath(); ctx.fill(); break;
      case 'prism':
        ctx.moveTo(0, -s); ctx.lineTo(s * 0.9, s * 0.6); ctx.lineTo(-s * 0.9, s * 0.6); ctx.closePath(); ctx.stroke(); break;
      default:
        ctx.arc(0, 0, s * 0.5, 0, Math.PI * 2); ctx.stroke();
    }
  }

  function particles(canvas, count = 26) {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const items = Array.from({ length: count }, () => ({
      x: rnd(), y: rnd(), s: 10 + rnd() * 22, k: SHAPES[(rnd() * SHAPES.length) | 0],
      c: PALETTE[(rnd() * PALETTE.length) | 0], r: rnd() * 6, vr: (rnd() - 0.5) * 0.4,
      vx: (rnd() - 0.5) * 0.012, vy: (rnd() - 0.5) * 0.012, d: 0.4 + rnd() * 0.8
    }));
    let mx = 0, my = 0;
    window.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
    let last = 0;
    loop(canvas, (ctx, W, H, t) => {
      const dt = Math.min(0.05, t - last); last = t;
      items.forEach((p) => {
        p.x = (p.x + p.vx * dt + 1.1) % 1.1; p.y = (p.y + p.vy * dt + 1.1) % 1.1; p.r += p.vr * dt;
        ctx.save();
        ctx.translate((p.x - 0.05) * W - mx * 30 * p.d, (p.y - 0.05) * H - my * 30 * p.d);
        ctx.rotate(p.r);
        ctx.globalAlpha = 0.22;
        ctx.strokeStyle = ctx.fillStyle = p.c; ctx.lineWidth = 2;
        shape(ctx, p.k, p.s);
        ctx.restore();
      });
    });
  }

  /* ---------- Escenas animadas para el encabezado de cada tema ---------- */
  const scenes = {
    1(ctx, W, H, t, col, ink) { // Balancín en equilibrio con vectores de fuerza
      const cx = W / 2, cy = H * 0.62, L = Math.min(W * 0.4, 260);
      const ang = Math.sin(t * 1.2) * 0.12 * Math.exp(-((t % 8) / 6));
      ctx.fillStyle = ink; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 28, cy + 50); ctx.lineTo(cx + 28, cy + 50); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.fillStyle = col; ctx.fillRect(-L, -8, L * 2, 10);
      const box = (x, s, label) => {
        ctx.fillStyle = ink; ctx.fillRect(x - s / 2, -8 - s, s, s);
        ctx.fillStyle = '#fff'; ctx.font = '600 13px Nunito, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(label, x, -8 - s / 2 + 5);
        arrow(ctx, x, -8 - s / 2, x, -8 - s / 2 + 70 + s * 0.4, col, 3);
      };
      box(-L * 0.8, 46, '3 kg'); box(L * 0.6, 54, '4 kg');
      ctx.restore();
      ctx.fillStyle = ink; ctx.font = '700 15px Fredoka, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Στ = 0', cx, cy + 78);
    },
    2(ctx, W, H, t, col, ink) { // Tiro parabólico repetido
      const g = 9.81, v0 = 19, th = 0.95, period = 2 * v0 * Math.sin(th) / g;
      const scale = Math.min((W * 0.8) / ((v0 * v0 * Math.sin(2 * th)) / g), (H * 0.7) / ((v0 * v0 * Math.sin(th) ** 2) / (2 * g)));
      const ox = W * 0.1, oy = H * 0.86;
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.25; ctx.setLineDash([4, 6]); ctx.beginPath();
      for (let s = 0; s <= period; s += 0.05) {
        const x = ox + v0 * Math.cos(th) * s * scale, y = oy - (v0 * Math.sin(th) * s - 0.5 * g * s * s) * scale;
        s === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      const s = (t * 1.1) % period;
      const x = ox + v0 * Math.cos(th) * s * scale, y = oy - (v0 * Math.sin(th) * s - 0.5 * g * s * s) * scale;
      const vy = v0 * Math.sin(th) - g * s;
      arrow(ctx, x, y, x + v0 * Math.cos(th) * 3, y, '#0E9AA7', 2.5);
      arrow(ctx, x, y, x, y - vy * 3, '#D6338A', 2.5);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = ink; ctx.fillRect(0, oy, W, 3);
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(-th); ctx.fillRect(-6, -9, 46, 18); ctx.restore();
    },
    3(ctx, W, H, t, col, ink) { // Prisma que dispersa la luz
      const cx = W / 2, cy = H / 2, s = Math.min(W, H) * 0.32;
      ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 4;
      ctx.shadowColor = '#fff'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(0, cy + s * 0.25); ctx.lineTo(cx - s * 0.4, cy); ctx.stroke();
      ctx.shadowBlur = 0;
      const colors = ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#0a84ff', '#5856d6', '#af52de'];
      colors.forEach((c, i) => {
        const spread = (i - 3) * 0.06 + Math.sin(t * 1.5 + i) * 0.01;
        ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.globalAlpha = 0.9;
        ctx.beginPath(); ctx.moveTo(cx + s * 0.35, cy + s * 0.05);
        ctx.lineTo(W, cy + s * 0.05 + (W - cx) * (0.25 + spread)); ctx.stroke();
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.lineTo(cx + s * 0.85, cy + s * 0.55); ctx.lineTo(cx - s * 0.85, cy + s * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
    },
    4(ctx, W, H, t, col, ink, st) { // Partículas de un gas que se calienta
      const heat = 0.5 + 0.5 * Math.sin(t * 0.6);
      const bx = W * 0.25, by = H * 0.14, bw = W * 0.5, bh = H * 0.62;
      if (!st.p) st.p = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * 7 }));
      st.p.forEach((p) => {
        const v = 0.004 + heat * 0.012;
        p.x += Math.cos(p.a) * v; p.y += Math.sin(p.a) * v;
        if (p.x < 0 || p.x > 1) { p.a = Math.PI - p.a; p.x = clamp(p.x, 0, 1); }
        if (p.y < 0 || p.y > 1) { p.a = -p.a; p.y = clamp(p.y, 0, 1); }
        ctx.fillStyle = `hsl(${220 - heat * 220},90%,60%)`;
        ctx.beginPath(); ctx.arc(bx + p.x * bw, by + p.y * bh, 6, 0, Math.PI * 2); ctx.fill();
      });
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.strokeRect(bx - 8, by - 8, bw + 16, bh + 16);
      for (let i = 0; i < 5; i++) {
        const fx = bx + bw * (0.15 + i * 0.18), fh = 18 + heat * 26 + Math.sin(t * 9 + i) * 6;
        ctx.fillStyle = '#ffb703'; ctx.beginPath(); ctx.moveTo(fx - 10, by + bh + 34); ctx.quadraticCurveTo(fx, by + bh + 34 - fh * 2, fx + 10, by + bh + 34); ctx.fill();
      }
      ctx.fillStyle = '#fff'; ctx.font = '700 15px Fredoka, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(`T = ${Math.round(280 + heat * 120)} K`, bx + bw + 20, by + 20);
    },
    5(ctx, W, H, t, col, ink) { // Líneas de campo entre carga + y −
      const q = [{ x: W * 0.32, y: H / 2, s: 1 }, { x: W * 0.68, y: H / 2, s: -1 }];
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.6;
      const n = 14;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        let x = q[0].x + Math.cos(a) * 18, y = q[0].y + Math.sin(a) * 18;
        ctx.beginPath(); ctx.moveTo(x, y);
        const pts = [];
        for (let k = 0; k < 400; k++) {
          let ex = 0, ey = 0;
          q.forEach((c) => { const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r = Math.sqrt(r2); ex += c.s * dx / (r2 * r); ey += c.s * dy / (r2 * r); });
          const m = Math.hypot(ex, ey); x += (ex / m) * 4; y += (ey / m) * 4;
          pts.push([x, y]); ctx.lineTo(x, y);
          if (Math.hypot(x - q[1].x, y - q[1].y) < 16 || x < -50 || x > W + 50 || y < -50 || y > H + 50) break;
        }
        ctx.stroke();
        const idx = Math.floor(((t * 40 + i * 13) % pts.length));
        if (pts[idx]) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(pts[idx][0], pts[idx][1], 3.5, 0, Math.PI * 2); ctx.fill(); }
      }
      q.forEach((c) => {
        const r = 22 + Math.sin(t * 3) * 2;
        ctx.fillStyle = c.s > 0 ? '#E0432F' : '#2F6FDB'; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '700 26px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(c.s > 0 ? '+' : '−', c.x, c.y + 1);
      });
      ctx.textBaseline = 'alphabetic';
    },
    6(ctx, W, H, t, col, ink) { // Circuito con electrones y foco
      const x0 = W * 0.18, x1 = W * 0.82, y0 = H * 0.2, y1 = H * 0.8;
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      const per = 2 * (x1 - x0 + y1 - y0);
      for (let i = 0; i < 26; i++) {
        let d = ((t * 60 + (i * per) / 26) % per);
        let x, y;
        if (d < x1 - x0) { x = x0 + d; y = y0; } else if ((d -= x1 - x0) < y1 - y0) { x = x1; y = y0 + d; } else if ((d -= y1 - y0) < x1 - x0) { x = x1 - d; y = y1; } else { d -= x1 - x0; x = x0; y = y1 - d; }
        ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      const glow = 0.6 + 0.4 * Math.sin(t * 4);
      const g = ctx.createRadialGradient(W / 2, y0, 4, W / 2, y0, 70);
      g.addColorStop(0, `rgba(255,236,140,${glow})`); g.addColorStop(1, 'rgba(255,236,140,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, y0, 70, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff6c2'; ctx.beginPath(); ctx.arc(W / 2, y0, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = ink; ctx.fillRect(x0 - 22, H / 2 - 30, 44, 60);
      ctx.fillStyle = '#fff'; ctx.font = '700 15px Fredoka, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('+', x0, H / 2 - 8); ctx.fillText('−', x0, H / 2 + 20);
      ctx.fillText('V = I·R', W / 2, H / 2 + 6);
    },
    7(ctx, W, H, t, col, ink) { // Imán con brújulas que siguen el campo
      const mx = W / 2 + Math.sin(t * 0.7) * W * 0.12, my = H / 2, ml = Math.min(W * 0.18, 110);
      const field = (x, y) => {
        let bx = 0, by = 0;
        [[mx + ml / 2, 1], [mx - ml / 2, -1]].forEach(([px, s]) => {
          const dx = x - px, dy = y - my, r3 = Math.pow(dx * dx + dy * dy + 40, 1.5);
          bx += (s * dx) / r3; by += (s * dy) / r3;
        });
        return Math.atan2(by, bx);
      };
      const step = Math.max(46, W / 14);
      for (let x = step / 2; x < W; x += step) {
        for (let y = step / 2; y < H; y += step) {
          if (Math.abs(x - mx) < ml * 0.75 && Math.abs(y - my) < 26) continue;
          const a = field(x, y);
          ctx.save(); ctx.translate(x, y); ctx.rotate(a);
          ctx.fillStyle = '#ff5d73'; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(0, -4.5); ctx.lineTo(0, 4.5); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(0, -4.5); ctx.lineTo(0, 4.5); ctx.fill();
          ctx.restore();
        }
      }
      ctx.fillStyle = '#E0432F'; ctx.fillRect(mx, my - 18, ml / 2, 36);
      ctx.fillStyle = '#2F6FDB'; ctx.fillRect(mx - ml / 2, my - 18, ml / 2, 36);
      ctx.fillStyle = '#fff'; ctx.font = '700 18px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('N', mx + ml / 4, my + 1); ctx.fillText('S', mx - ml / 4, my + 1); ctx.textBaseline = 'alphabetic';
    }
  };

  function arrow(ctx, x1, y1, x2, y2, color, w = 2) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 9 + w * 2;
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4));
    ctx.lineTo(x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4));
    ctx.closePath(); ctx.fill();
  }

  function scene(id, canvas) {
    const tema = TEMAS.find((x) => x.id === id);
    const state = {};
    loop(canvas, (ctx, W, H, t) => scenes[id](ctx, W, H, t, '#fff', 'rgba(10,20,40,.85)', state, tema));
  }

  /* ---------- Órbita de temas en la portada ---------- */
  function orbit(box, onPick) {
    const canvas = $('canvas', box);
    const btns = $$('.planet', box);
    let paused = false, angle = 0, last = 0;
    btns.forEach((b) => {
      b.addEventListener('pointerenter', () => { paused = true; });
      b.addEventListener('pointerleave', () => { paused = false; });
      b.addEventListener('focus', () => { paused = true; });
      b.addEventListener('blur', () => { paused = false; });
      b.addEventListener('click', () => onPick(+b.dataset.id));
    });
    loop(canvas, (ctx, W, H, t) => {
      const dt = Math.min(0.05, t - last); last = t;
      if (!paused) angle += dt * 0.12;
      const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.4;
      const ink = css('--ink');
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.18; ctx.setLineDash([3, 7]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.92, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.55, R * 0.5, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
      for (let i = 0; i < 3; i++) {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate((i * Math.PI) / 3 + t * 0.2);
        ctx.strokeStyle = PALETTE[i * 2]; ctx.lineWidth = 2.5; ctx.globalAlpha = 0.8;
        ctx.beginPath(); ctx.ellipse(0, 0, R * 0.36, R * 0.13, 0, 0, Math.PI * 2); ctx.stroke();
        const e = t * (1.6 + i * 0.4);
        ctx.fillStyle = PALETTE[i * 2]; ctx.globalAlpha = 1;
        ctx.beginPath(); ctx.arc(Math.cos(e) * R * 0.36, Math.sin(e) * R * 0.13, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      const g = ctx.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 26);
      g.addColorStop(0, '#ffd36e'); g.addColorStop(1, '#E0432F');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
      btns.forEach((b, i) => {
        const a = angle + (i / btns.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R * 0.92;
        b.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      });
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  let io = null;
  function reveal(root) {
    if (REDUCED || !('IntersectionObserver' in window)) return;
    if (!io) {
      io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { rootMargin: '0px 0px -8% 0px' });
    }
    $$('.rv', root).forEach((el) => { el.classList.add('rv-wait'); io.observe(el); });
  }

  /* ---------- Inclinación 3D en tarjetas ---------- */
  function tilt(root) {
    if (REDUCED || !matchMedia('(hover: hover)').matches) return;
    $$('.tilt', root).forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  return { loop, particles, scene, orbit, reveal, tilt, arrow, css };
})();

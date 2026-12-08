/* Diagramas técnicos animados (estilo lámina de libro de texto), aparición al hacer scroll
   y utilidades de dibujo. Cada escena recibe colores ya resueltos: fg (línea), acc (acento), mute (guías). */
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
    const v = getComputedStyle(probe).color || '#111';
    probe.remove();
    cache[name] = { v, t: now };
    return v;
  }

  /* Bucle de animación ligado a un canvas; se detiene si el canvas sale del DOM o no está visible */
  function loop(canvas, draw) {
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, visible = true;
    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.max(1, W * dpr); canvas.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    const vis = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
    vis.observe(canvas);
    const t0 = performance.now();
    if (REDUCED) { requestAnimationFrame(() => { ctx.clearRect(0, 0, W, H); draw(ctx, W, H, 2.2); }); return; }
    (function tick(now) {
      if (!canvas.isConnected) { ro.disconnect(); vis.disconnect(); return; }
      if (visible && !document.hidden && W > 0) {
        ctx.clearRect(0, 0, W, H);
        draw(ctx, W, H, Math.max(0, now - t0) / 1000);
      }
      requestAnimationFrame(tick);
    })(t0);
  }

  function arrow(ctx, x1, y1, x2, y2, color, w = 1.5) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7 + w * 2;
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * h * 0.6, y2 - Math.sin(a) * h * 0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - h * Math.cos(a - 0.35), y2 - h * Math.sin(a - 0.35));
    ctx.lineTo(x2 - h * Math.cos(a + 0.35), y2 - h * Math.sin(a + 0.35));
    ctx.closePath(); ctx.fill();
  }

  function label(ctx, text, x, y, color, size = 13, align = 'center', italic = true) {
    ctx.fillStyle = color;
    ctx.font = `${italic ? 'italic ' : ''}${size}px "STIX Two Text", "Times New Roman", serif`;
    ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
    ctx.textBaseline = 'alphabetic';
  }

  function hatch(ctx, x1, x2, y, color) {
    ctx.strokeStyle = color; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
    ctx.beginPath();
    for (let x = x1; x < x2; x += 9) { ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 8); }
    ctx.stroke();
  }

  const scenes = {
    /* Palanca en equilibrio con cotas de distancia */
    1(ctx, W, H, t, c) {
      const cx = W / 2, cy = H * 0.56, L = Math.min(W * 0.38, 240);
      const ang = Math.sin(t * 0.9) * 0.05;
      hatch(ctx, cx - L * 1.2, cx + L * 1.2, cy + 52, c.mute);
      ctx.strokeStyle = c.fg; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx, cy + 4); ctx.lineTo(cx - 26, cy + 52); ctx.lineTo(cx + 26, cy + 52); ctx.closePath(); ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.strokeRect(-L, -4, 2 * L, 8);
      const d1 = L * 0.8, d2 = L * 0.6;
      ctx.strokeRect(-d1 - 20, -44, 40, 40); ctx.strokeRect(d2 - 24, -52, 48, 48);
      label(ctx, 'm₁', -d1, -24, c.fg, 15); label(ctx, 'm₂', d2, -28, c.fg, 15);
      arrow(ctx, -d1, 4, -d1, 64, c.acc, 1.8); arrow(ctx, d2, 4, d2, 78, c.acc, 1.8);
      label(ctx, 'W₁', -d1 + 16, 58, c.acc, 14, 'left'); label(ctx, 'W₂', d2 + 16, 70, c.acc, 14, 'left');
      ctx.strokeStyle = c.mute; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(-d1, -70); ctx.lineTo(0, -70); ctx.moveTo(0, -70); ctx.lineTo(d2, -70); ctx.stroke(); ctx.setLineDash([]);
      [-d1, 0, d2].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, -76); ctx.lineTo(x, -64); ctx.stroke(); });
      label(ctx, 'd₁', -d1 / 2, -82, c.fg, 14); label(ctx, 'd₂', d2 / 2, -82, c.fg, 14);
      ctx.restore();
      label(ctx, 'W₁·d₁ = W₂·d₂', cx, H - 18, c.fg, 15, 'center', false);
    },
    /* Tiro parabólico con componentes de velocidad */
    2(ctx, W, H, t, c) {
      const g = 9.81, v0 = 20, th = 0.9, T = 2 * v0 * Math.sin(th) / g;
      const R = v0 * v0 * Math.sin(2 * th) / g, Hm = (v0 * Math.sin(th)) ** 2 / (2 * g);
      const ox = W * 0.1, oy = H * 0.82, s = Math.min((W * 0.8) / R, (H * 0.62) / Hm);
      hatch(ctx, ox - 20, W - 10, oy, c.mute);
      ctx.strokeStyle = c.mute; ctx.setLineDash([2, 5]); ctx.lineWidth = 1.2; ctx.beginPath();
      for (let k = 0; k <= 60; k++) {
        const q = (k / 60) * T, x = ox + v0 * Math.cos(th) * q * s, y = oy - (v0 * Math.sin(th) * q - 0.5 * g * q * q) * s;
        k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = c.fg; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(ox, oy, 34, -th, 0); ctx.stroke();
      label(ctx, 'θ', ox + 44, oy - 14, c.fg, 15);
      const q = (t * 0.9) % T;
      const x = ox + v0 * Math.cos(th) * q * s, y = oy - (v0 * Math.sin(th) * q - 0.5 * g * q * q) * s;
      const vy = v0 * Math.sin(th) - g * q, k = 2.6;
      arrow(ctx, x, y, x + v0 * Math.cos(th) * k, y, c.fg, 1.5);
      arrow(ctx, x, y, x, y - vy * k, c.fg, 1.5);
      arrow(ctx, x, y, x + v0 * Math.cos(th) * k, y - vy * k, c.acc, 2);
      label(ctx, 'vₓ', x + v0 * Math.cos(th) * k + 14, y, c.fg, 14);
      label(ctx, 'v_y', x - 18, y - vy * k, c.fg, 14);
      ctx.fillStyle = c.acc; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = c.mute; ctx.beginPath(); ctx.moveTo(ox + R * s / 2, oy); ctx.lineTo(ox + R * s / 2, oy - Hm * s); ctx.stroke();
      label(ctx, 'H', ox + R * s / 2 + 12, oy - Hm * s / 2, c.fg, 14);
      label(ctx, 'R', ox + R * s / 2, oy + 20, c.fg, 14);
    },
    /* Lente convergente: diagrama de rayos principales */
    3(ctx, W, H, t, c) {
      const cx = W / 2, cy = H / 2, f = Math.min(W * 0.14, 90);
      const dO = f * (2.2 + 0.5 * Math.sin(t * 0.5)), hO = Math.min(H * 0.22, 60);
      const dI = 1 / (1 / f - 1 / dO), hI = -hO * dI / dO;
      ctx.strokeStyle = c.mute; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(W - 10, cy); ctx.stroke();
      ctx.strokeStyle = c.fg; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, 9, H * 0.38, 0, 0, Math.PI * 2); ctx.stroke();
      [-1, 1].forEach((sg) => { ctx.fillStyle = c.fg; ctx.beginPath(); ctx.arc(cx + sg * f, cy, 3, 0, Math.PI * 2); ctx.fill(); label(ctx, 'F', cx + sg * f, cy + 16, c.fg, 14); });
      const ox = cx - dO, ix = cx + dI;
      arrow(ctx, ox, cy, ox, cy - hO, c.fg, 2);
      arrow(ctx, ix, cy, ix, cy - hI, c.acc, 2);
      label(ctx, 'objeto', ox, cy + 18, c.fg, 13, 'center', false);
      label(ctx, 'imagen', ix, cy + (hI < 0 ? -12 : 18) - (hI < 0 ? 0 : 0) + 0, c.acc, 13, 'center', false);
      const rays = [
        [[ox, cy - hO], [cx, cy - hO], [ix, cy - hI]],
        [[ox, cy - hO], [cx, cy], [ix, cy - hI]],
        [[ox, cy - hO], [cx, cy - hI], [ix, cy - hI]]
      ];
      rays.forEach((r, i) => {
        ctx.strokeStyle = c.acc; ctx.globalAlpha = 0.75; ctx.lineWidth = 1.2;
        ctx.beginPath(); r.forEach(([a, b], k) => (k ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke(); ctx.globalAlpha = 1;
        const L1 = Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]), L2 = Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1]);
        let d = ((t * 90 + i * 60) % (L1 + L2));
        const [p, q] = d < L1 ? [r[0], r[1]] : [r[1], r[2]];
        const f2 = d < L1 ? d / L1 : (d - L1) / L2;
        ctx.fillStyle = c.acc; ctx.beginPath(); ctx.arc(p[0] + (q[0] - p[0]) * f2, p[1] + (q[1] - p[1]) * f2, 3, 0, Math.PI * 2); ctx.fill();
      });
      label(ctx, '1/f = 1/dₒ + 1/dᵢ', cx, H - 16, c.fg, 15, 'center', false);
    },
    /* Diagrama P–V de un ciclo de Carnot con el estado recorriendo el ciclo */
    4(ctx, W, H, t, c) {
      const x0 = W * 0.14, y0 = H * 0.86, x1 = W * 0.9, y1 = H * 0.1;
      arrow(ctx, x0, y0, x1, y0, c.fg, 1.3); arrow(ctx, x0, y0, x0, y1, c.fg, 1.3);
      label(ctx, 'V', x1, y0 + 16, c.fg, 15); label(ctx, 'P', x0 - 14, y1 + 4, c.fg, 15);
      const sx = (v) => x0 + (v / 5) * (x1 - x0) * 0.92, sy = (p) => y0 - (p / 5) * (y0 - y1) * 0.92;
      const Th = 6, Tc = 3, g = 1.6;
      ctx.strokeStyle = c.mute; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      [Tc, Th].forEach((T) => { ctx.beginPath(); for (let v = 0.9; v <= 5; v += 0.05) { const p = T / v; v === 0.9 ? ctx.moveTo(sx(v), sy(p)) : ctx.lineTo(sx(v), sy(p)); } ctx.stroke(); });
      ctx.setLineDash([]);
      const vA = 1.3, vB = 2.4, kB = (Th / vB) * vB ** g, vC = Math.pow(kB / Tc, 1 / (g - 1)), kA = (Th / vA) * vA ** g, vD = Math.pow(kA / Tc, 1 / (g - 1));
      const path = [];
      for (let v = vA; v <= vB; v += 0.02) path.push([v, Th / v]);
      for (let v = vB; v <= vC; v += 0.02) path.push([v, kB / v ** g]);
      for (let v = vC; v >= vD; v -= 0.02) path.push([v, Tc / v]);
      for (let v = vD; v >= vA; v -= 0.02) path.push([v, kA / v ** g]);
      ctx.fillStyle = c.acc; ctx.globalAlpha = 0.12; ctx.beginPath(); path.forEach(([v, p], i) => (i ? ctx.lineTo(sx(v), sy(p)) : ctx.moveTo(sx(v), sy(p)))); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = c.acc; ctx.lineWidth = 2; ctx.stroke();
      const k = Math.floor((t * 40) % path.length), [v, p] = path[k];
      ctx.fillStyle = c.fg; ctx.beginPath(); ctx.arc(sx(v), sy(p), 5, 0, Math.PI * 2); ctx.fill();
      label(ctx, 'T₁', sx(4.6) + 4, sy(Th / 4.6) - 12, c.fg, 14); label(ctx, 'T₂', sx(4.6) + 4, sy(Tc / 4.6) - 12, c.fg, 14);
      label(ctx, 'W', sx((vA + vC) / 2), sy(2.4), c.acc, 18);
    },
    /* Dipolo eléctrico: líneas de campo y cargas de prueba que las recorren */
    5(ctx, W, H, t, c) {
      const q = [{ x: W * 0.33, y: H / 2, s: 1 }, { x: W * 0.67, y: H / 2, s: -1 }];
      ctx.strokeStyle = c.mute; ctx.lineWidth = 1;
      [40, 80, 130].forEach((r) => q.forEach((p) => { ctx.setLineDash([2, 5]); ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.5, 0, Math.PI * 2); ctx.stroke(); }));
      ctx.setLineDash([]);
      const n = 16;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + 0.1;
        let x = q[0].x + Math.cos(a) * 16, y = q[0].y + Math.sin(a) * 16;
        const pts = [[x, y]];
        for (let k = 0; k < 500; k++) {
          let ex = 0, ey = 0;
          q.forEach((p) => { const dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy, r = Math.sqrt(r2); ex += p.s * dx / (r2 * r); ey += p.s * dy / (r2 * r); });
          const m = Math.hypot(ex, ey); x += (ex / m) * 3.5; y += (ey / m) * 3.5; pts.push([x, y]);
          if (Math.hypot(x - q[1].x, y - q[1].y) < 14 || x < -40 || x > W + 40 || y < -40 || y > H + 40) break;
        }
        ctx.strokeStyle = c.fg; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.1;
        ctx.beginPath(); pts.forEach(([a, b], k) => (k ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke(); ctx.globalAlpha = 1;
        const m = Math.floor(pts.length / 2); if (pts[m + 2]) arrow(ctx, pts[m][0], pts[m][1], pts[m + 2][0], pts[m + 2][1], c.fg, 1);
        const idx = Math.floor((t * 50 + i * 23) % pts.length);
        ctx.fillStyle = c.acc; ctx.beginPath(); ctx.arc(pts[idx][0], pts[idx][1], 2.6, 0, Math.PI * 2); ctx.fill();
      }
      q.forEach((p) => {
        ctx.fillStyle = c.bg; ctx.strokeStyle = c.fg; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(p.x, p.y, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        label(ctx, p.s > 0 ? '+' : '−', p.x, p.y + 1, c.fg, 20, 'center', false);
      });
    },
    /* Esquema de circuito con símbolos normalizados y corriente */
    6(ctx, W, H, t, c) {
      const x0 = W * 0.16, x1 = W * 0.84, y0 = H * 0.2, y1 = H * 0.8, mx = (x0 + x1) / 2;
      ctx.strokeStyle = c.fg; ctx.lineWidth = 1.5;
      const res = (xa, ya, xb, yb) => {
        const n = 6, dx = (xb - xa) / (n * 2), horiz = ya === yb;
        ctx.beginPath(); ctx.moveTo(xa, ya);
        for (let i = 0; i < n * 2; i++) { const s = i % 2 ? -1 : 1; horiz ? ctx.lineTo(xa + dx * (i + 0.5), ya + s * 8) : ctx.lineTo(xa + s * 8, ya + ((yb - ya) / (n * 2)) * (i + 0.5)); }
        ctx.lineTo(xb, yb); ctx.stroke();
      };
      ctx.beginPath(); ctx.moveTo(x0, H / 2 - 14); ctx.lineTo(x0, y0); ctx.lineTo(mx - 40, y0); ctx.moveTo(mx + 40, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, H / 2 - 30);
      ctx.moveTo(x1, H / 2 + 30); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.lineTo(x0, H / 2 + 14); ctx.stroke();
      res(mx - 40, y0, mx + 40, y0); res(x1, H / 2 - 30, x1, H / 2 + 30);
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 - 16, H / 2 - 14); ctx.lineTo(x0 + 16, H / 2 - 14); ctx.moveTo(x0 - 9, H / 2 + 14); ctx.lineTo(x0 + 9, H / 2 + 14); ctx.stroke();
      label(ctx, 'V', x0 - 30, H / 2, c.fg, 16); label(ctx, 'R₁', mx, y0 - 22, c.fg, 15); label(ctx, 'R₂', x1 + 26, H / 2, c.fg, 15);
      const per = 2 * (x1 - x0 + y1 - y0);
      for (let i = 0; i < 18; i++) {
        let d = (t * 45 + (i * per) / 18) % per, x, y;
        if (d < y1 - y0) { x = x0; y = y1 - d; } else if ((d -= y1 - y0) < x1 - x0) { x = x0 + d; y = y0; } else if ((d -= x1 - x0) < y1 - y0) { x = x1; y = y0 + d; } else { d -= y1 - y0; x = x1 - d; y = y1; }
        ctx.fillStyle = c.acc; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      arrow(ctx, mx - 10, y1 + 18, mx - 40, y1 + 18, c.acc, 1.6); label(ctx, 'I', mx + 4, y1 + 18, c.acc, 16);
      label(ctx, 'V = I·R', mx, H / 2, c.fg, 17, 'center', false);
    },
    /* Imán de barra, líneas de campo y brújulas orientadas */
    7(ctx, W, H, t, c) {
      const mx = W / 2 + Math.sin(t * 0.5) * W * 0.08, my = H / 2, ml = Math.min(W * 0.2, 120);
      const B = (x, y) => {
        let bx = 0, by = 0;
        [[mx + ml / 2, 1], [mx - ml / 2, -1]].forEach(([px, s]) => {
          const dx = x - px, dy = y - my, r3 = Math.pow(dx * dx + dy * dy + 30, 1.5); bx += (s * dx) / r3; by += (s * dy) / r3;
        });
        return [bx, by];
      };
      ctx.strokeStyle = c.fg; ctx.globalAlpha = 0.45; ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        if (i === 0) continue;
        let x = mx + ml / 2 + 4, y = my + i * 4;
        ctx.beginPath(); ctx.moveTo(x, y);
        for (let k = 0; k < 700; k++) {
          const [bx, by] = B(x, y), m = Math.hypot(bx, by); x += (bx / m) * 3; y += (by / m) * 3; ctx.lineTo(x, y);
          if ((Math.abs(x - (mx - ml / 2)) < 4 && Math.abs(y - my) < 18) || x < -50 || x > W + 50 || y < -50 || y > H + 50) break;
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      const step = Math.max(56, W / 11);
      for (let x = step / 2; x < W; x += step) {
        for (let y = step / 2; y < H; y += step) {
          if (Math.abs(x - mx) < ml * 0.8 && Math.abs(y - my) < 30) continue;
          const [bx, by] = B(x, y), a = Math.atan2(by, bx);
          ctx.save(); ctx.translate(x, y); ctx.rotate(a);
          ctx.strokeStyle = c.mute; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = c.acc; ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(0, -3); ctx.lineTo(0, 3); ctx.fill();
          ctx.fillStyle = c.fg; ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(0, -3); ctx.lineTo(0, 3); ctx.fill();
          ctx.restore();
        }
      }
      ctx.fillStyle = c.bg; ctx.strokeStyle = c.fg; ctx.lineWidth = 1.6;
      ctx.fillRect(mx - ml / 2, my - 16, ml, 32); ctx.strokeRect(mx - ml / 2, my - 16, ml, 32);
      ctx.fillStyle = c.acc; ctx.globalAlpha = 0.85; ctx.fillRect(mx, my - 16, ml / 2, 32); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.moveTo(mx, my - 16); ctx.lineTo(mx, my + 16); ctx.stroke();
      label(ctx, 'N', mx + ml / 4, my + 1, '#fff', 16, 'center', false); label(ctx, 'S', mx - ml / 4, my + 1, c.fg, 16, 'center', false);
    }
  };

  /* Dibuja la escena del tema id en un canvas. mode 'dark' = sobre fondo oscuro del tema, 'light' = sobre papel */
  function scene(id, canvas, mode = 'light') {
    const tema = TEMAS.find((x) => x.id === id);
    loop(canvas, (ctx, W, H, t) => {
      const dark = mode !== 'light';
      const colors = dark
        ? { fg: 'rgba(255,255,255,.9)', acc: mode === 'gate' ? '#f2c94c' : tema.lite, mute: 'rgba(255,255,255,.22)', bg: mode === 'gate' ? '#10131a' : tema.deep }
        : { fg: css('--ink'), acc: css('--acc-' + id), mute: css('--rule-strong'), bg: css('--paper') };
      scenes[id](ctx, W, H, t, colors);
    });
  }

  /* ---------- Aparición suave al hacer scroll ---------- */
  let io = null;
  function reveal(root) {
    if (REDUCED || !('IntersectionObserver' in window)) return;
    if (!io) {
      io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { rootMargin: '0px 0px -6% 0px' });
    }
    $$('.rv', root).forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('rv-wait'); io.observe(el);
    });
  }

  return { loop, scene, reveal, arrow, label, css };
})();

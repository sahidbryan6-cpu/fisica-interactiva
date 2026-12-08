/* Laboratorios virtuales: una simulación interactiva por tema */
'use strict';

const Sims = (() => {
  const slider = (id, label, min, max, step, val, unit) => `
    <div class="ctl"><label for="${id}">${label} <output id="${id}-o">${val} ${unit}</output></label>
    <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" data-unit="${unit}"></div>`;

  function bind(root, onChange) {
    $$('input[type=range], select', root).forEach((el) => el.addEventListener('input', () => {
      const o = $('#' + el.id + '-o', root);
      if (o) o.textContent = `${el.value} ${el.dataset.unit || ''}`;
      onChange();
    }));
  }
  const val = (root, id) => +$('#' + id, root).value;
  const fmt = (n, d = 2) => (Math.abs(n) >= 1e4 || (Math.abs(n) < 1e-2 && n !== 0) ? n.toExponential(2) : n.toFixed(d));

  function shell(root, title, goal, controls, readouts) {
    root.innerHTML = `
      <div class="lab">
        <div class="lab-stage"><canvas></canvas></div>
        <div class="lab-side">
          <h4>${title}</h4>
          <p class="goal">${goal}</p>
          ${controls}
          <div class="readouts">${readouts}</div>
        </div>
      </div>`;
    return $('canvas', root);
  }

  const done = (temaId, msg) => {
    const first = !Progress.load().lab[temaId];
    Progress.markLab(temaId);
    toast(msg, 'ok');
    if (first) { Motion.beep('win'); Motion.confetti(140); }
  };

  /* 1. Estática: balancín */
  function palanca(root) {
    let target = { m: 4, d: 1.5 };
    const canvas = shell(root, 'Balancín de torques', 'Reto: equilibra el balancín moviendo la masa azul. Del lado derecho hay una carga fija.',
      slider('m1', 'Masa izquierda', 1, 10, 0.5, 3, 'kg') + slider('d1', 'Distancia al pivote', 0.5, 3, 0.1, 1, 'm') +
      '<button class="btn ghost" id="nuevo">Nuevo reto</button>',
      '<p>τ izquierda = <b id="t1">0</b> N·m</p><p>τ derecha = <b id="t2">0</b> N·m</p><p class="state" id="st"></p>');
    let ang = 0, solved = false;
    const calc = () => {
      const t1 = val(root, 'm1') * 9.81 * val(root, 'd1'), t2 = target.m * 9.81 * target.d;
      $('#t1', root).textContent = fmt(t1, 1); $('#t2', root).textContent = fmt(t2, 1);
      const ok = Math.abs(t1 - t2) / t2 < 0.02;
      $('#st', root).textContent = ok ? '¡En equilibrio! Στ = 0' : t1 > t2 ? 'Gira a la izquierda (antihorario)' : 'Gira a la derecha (horario)';
      $('#st', root).className = 'state ' + (ok ? 'ok' : '');
      if (ok && !solved) { solved = true; done(1, '¡Balancín equilibrado!'); }
      return (t2 - t1);
    };
    bind(root, calc);
    $('#nuevo', root).addEventListener('click', () => {
      target = { m: [2, 3, 4, 5, 6, 8][(Math.random() * 6) | 0], d: [1, 1.5, 2, 2.5][(Math.random() * 4) | 0] };
      solved = false; calc();
    });
    calc();
    FX.loop(canvas, (ctx, W, H) => {
      const net = calc();
      ang += (clamp(net / 60, -0.3, 0.3) - ang) * 0.08;
      const cx = W / 2, cy = H * 0.6, L = Math.min(W * 0.42, 300), px = L / 3;
      const ink = FX.css('--ink');
      ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 26, cy + 46); ctx.lineTo(cx + 26, cy + 46); ctx.fill();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.fillStyle = '#9aa7bd'; ctx.fillRect(-L, -6, 2 * L, 8);
      for (let i = -3; i <= 3; i++) { ctx.fillStyle = ink; ctx.fillRect(i * px - 1, -6, 2, 12); }
      const block = (x, m, c) => {
        const s = 18 + m * 4;
        ctx.fillStyle = c; ctx.fillRect(x - s / 2, -6 - s, s, s);
        ctx.fillStyle = '#fff'; ctx.font = '700 13px Inter'; ctx.textAlign = 'center'; ctx.fillText(m + ' kg', x, -6 - s / 2 + 5);
      };
      block(-val(root, 'd1') * px, val(root, 'm1'), '#2B59C3');
      block(target.d * px, target.m, '#C92A2A');
      ctx.restore();
      ctx.fillStyle = ink; ctx.font = '600 13px Inter'; ctx.textAlign = 'center';
      ctx.fillText('marcas cada 1 m', cx, cy + 66);
    });
  }

  /* 2. Dinámica: cañón de tiro parabólico */
  function canon(root) {
    let target = 30 + Math.random() * 40, shot = null, hits = 0;
    const canvas = shell(root, 'Cañón parabólico', 'Reto: ajusta ángulo y velocidad para atinarle a la diana. Usa R = v₀² sen2θ / g.',
      slider('ang', 'Ángulo θ', 10, 80, 1, 45, '°') + slider('vel', 'Velocidad v₀', 5, 35, 0.5, 20, 'm/s') +
      '<button class="btn" id="fire">Disparar</button>',
      '<p>Diana a <b id="tg"></b> m</p><p>Alcance teórico R = <b id="r">0</b> m</p><p>Altura máx. H = <b id="h">0</b> m</p><p>Tiempo de vuelo = <b id="tv">0</b> s</p><p class="state" id="st">Aciertos: 0</p>');
    const calc = () => {
      const th = val(root, 'ang') * Math.PI / 180, v = val(root, 'vel');
      $('#tg', root).textContent = target.toFixed(1);
      $('#r', root).textContent = fmt(v * v * Math.sin(2 * th) / 9.81, 1);
      $('#h', root).textContent = fmt((v * Math.sin(th)) ** 2 / (2 * 9.81), 1);
      $('#tv', root).textContent = fmt(2 * v * Math.sin(th) / 9.81, 2);
    };
    bind(root, calc); calc();
    $('#fire', root).addEventListener('click', () => {
      shot = { th: val(root, 'ang') * Math.PI / 180, v: val(root, 'vel'), t0: performance.now(), trail: [] };
    });
    FX.loop(canvas, (ctx, W, H) => {
      const scale = (W - 60) / 80, ox = 30, oy = H - 40, ink = FX.css('--ink');
      ctx.fillStyle = '#d5dbe3'; ctx.fillRect(0, oy, W, 40);
      for (let m = 0; m <= 80; m += 10) { ctx.fillStyle = ink; ctx.font = '12px Inter'; ctx.textAlign = 'center'; ctx.fillText(m + ' m', ox + m * scale, oy + 26); }
      const tx = ox + target * scale;
      [16, 11, 6].forEach((r, i) => { ctx.fillStyle = i % 2 ? '#fff' : '#C92A2A'; ctx.beginPath(); ctx.ellipse(tx, oy, r * 1.6, r * 0.5, 0, 0, Math.PI * 2); ctx.fill(); });
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(-val(root, 'ang') * Math.PI / 180);
      ctx.fillStyle = ink; ctx.fillRect(-4, -8, 42, 16); ctx.restore();
      ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(ox, oy, 12, 0, Math.PI * 2); ctx.fill();
      if (shot) {
        const t = (performance.now() - shot.t0) / 1000 * 1.6;
        const x = shot.v * Math.cos(shot.th) * t, y = shot.v * Math.sin(shot.th) * t - 4.905 * t * t;
        if (y >= 0) {
          shot.trail.push([ox + x * scale, oy - y * scale]);
        } else if (!shot.end) {
          shot.end = true;
          const R = shot.v * shot.v * Math.sin(2 * shot.th) / 9.81;
          if (Math.abs(R - target) < 1.5) {
            hits++; $('#st', root).textContent = `¡Diana! Aciertos: ${hits}`; $('#st', root).className = 'state ok';
            if (hits === 1) done(2, '¡Le atinaste a la diana!');
            target = 20 + Math.random() * 55; calc();
          } else {
            $('#st', root).textContent = `Cayó a ${R.toFixed(1)} m (${R > target ? 'te pasaste' : 'te faltó'}). Aciertos: ${hits}`; $('#st', root).className = 'state';
          }
        }
        ctx.strokeStyle = '#D9480F'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
        shot.trail.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke(); ctx.setLineDash([]);
        const p = shot.trail[shot.trail.length - 1];
        if (p) { ctx.fillStyle = '#D9480F'; ctx.beginPath(); ctx.arc(p[0], p[1], 8, 0, Math.PI * 2); ctx.fill(); }
      }
    });
  }

  /* 3. Óptica: ley de Snell y reflexión total */
  function snell(root) {
    const MEDIOS = { Aire: 1.0, Agua: 1.33, Vidrio: 1.5, Diamante: 2.42 };
    const opts = (sel) => Object.keys(MEDIOS).map((k) => `<option ${k === sel ? 'selected' : ''}>${k}</option>`).join('');
    const canvas = shell(root, 'Rayo de luz entre dos medios', 'Reto: consigue una reflexión total interna (pista: de un medio denso a uno menos denso, con ángulo grande).',
      `<div class="ctl"><label for="m1">Medio de arriba</label><select id="m1">${opts('Aire')}</select></div>
       <div class="ctl"><label for="m2">Medio de abajo</label><select id="m2">${opts('Agua')}</select></div>` +
      slider('ai', 'Ángulo de incidencia θ₁', 0, 89, 1, 40, '°'),
      '<p>n₁ = <b id="n1"></b> · n₂ = <b id="n2"></b></p><p>θ₂ = <b id="a2"></b></p><p>Ángulo crítico: <b id="ac"></b></p><p class="state" id="st"></p>');
    let solved = false;
    const calc = () => {
      const n1 = MEDIOS[$('#m1', root).value], n2 = MEDIOS[$('#m2', root).value], a1 = val(root, 'ai') * Math.PI / 180;
      const s2 = n1 * Math.sin(a1) / n2;
      $('#n1', root).textContent = n1; $('#n2', root).textContent = n2;
      $('#ac', root).textContent = n1 > n2 ? (Math.asin(n2 / n1) * 180 / Math.PI).toFixed(1) + '°' : 'no existe (n₁ ≤ n₂)';
      const tir = s2 > 1;
      $('#a2', root).textContent = tir ? '— (no hay refracción)' : (Math.asin(s2) * 180 / Math.PI).toFixed(1) + '°';
      $('#st', root).textContent = tir ? '¡Reflexión total interna!' : s2 < Math.sin(a1) ? 'El rayo se acerca a la normal' : s2 > Math.sin(a1) ? 'El rayo se aleja de la normal' : 'No se desvía';
      $('#st', root).className = 'state ' + (tir ? 'ok' : '');
      if (tir && !solved) { solved = true; done(3, '¡Lograste una reflexión total interna!'); }
      return { n1, n2, a1, s2, tir };
    };
    bind(root, calc); calc();
    FX.loop(canvas, (ctx, W, H, t) => {
      const { n1, n2, a1, s2, tir } = calc();
      const cx = W / 2, cy = H / 2, L = Math.hypot(W, H);
      ctx.fillStyle = `rgba(14,154,167,${0.06 + n1 * 0.06})`; ctx.fillRect(0, 0, W, cy);
      ctx.fillStyle = `rgba(14,154,167,${0.06 + n2 * 0.06})`; ctx.fillRect(0, cy, W, cy);
      ctx.strokeStyle = FX.css('--ink'); ctx.globalAlpha = 0.5; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, H - 10); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      const beam = (x1, y1, x2, y2, a) => {
        ctx.strokeStyle = `rgba(255,${180},0,${a})`; ctx.lineWidth = 5; ctx.shadowColor = '#ffb300'; ctx.shadowBlur = 12 * a;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.shadowBlur = 0;
      };
      beam(cx - Math.sin(a1) * L, cy - Math.cos(a1) * L, cx, cy, 1);
      beam(cx, cy, cx + Math.sin(a1) * L, cy - Math.cos(a1) * L, tir ? 1 : 0.25);
      if (!tir) { const a2 = Math.asin(s2); beam(cx, cy, cx + Math.sin(a2) * L, cy + Math.cos(a2) * L, 0.9); }
      const pulse = (t * 0.6) % 1;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx - Math.sin(a1) * (1 - pulse) * W * 0.5, cy - Math.cos(a1) * (1 - pulse) * W * 0.5, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = FX.css('--ink'); ctx.font = '600 14px Inter'; ctx.textAlign = 'left';
      ctx.fillText(`${$('#m1', root).value} (n = ${n1})`, 12, 22); ctx.fillText(`${$('#m2', root).value} (n = ${n2})`, 12, H - 12);
    });
  }

  /* 4. Termodinámica: gas ideal en un pistón */
  function gas(root) {
    const n = 0.1, R = 8.314;
    const canvas = shell(root, 'Gas ideal en un pistón', 'Mueve la temperatura y el volumen: observa cómo cambian la rapidez de las moléculas y la presión (PV = nRT, n = 0.1 mol).',
      slider('T', 'Temperatura', 100, 800, 10, 300, 'K') + slider('V', 'Volumen', 1, 5, 0.1, 2.5, 'L'),
      '<p>P = nRT / V = <b id="P"></b> kPa</p><p>Rapidez media ∝ √T: <b id="vrms"></b> m/s (aire)</p><p class="state" id="st"></p>');
    let touched = false;
    const calc = () => {
      const T = val(root, 'T'), V = val(root, 'V') / 1000;
      const P = n * R * T / V / 1000;
      $('#P', root).textContent = P.toFixed(1);
      $('#vrms', root).textContent = Math.round(Math.sqrt(3 * R * T / 0.029));
      $('#st', root).textContent = P > 300 ? '¡Presión muy alta!' : 'Presión estable';
      return { T, V: val(root, 'V'), P };
    };
    bind(root, () => { calc(); if (!touched) { touched = true; Progress.markLab(4); } });
    calc();
    const parts = Array.from({ length: 50 }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * 7 }));
    FX.loop(canvas, (ctx, W, H) => {
      const { T, V, P } = calc();
      const bx = 30, by = 30, bh = H - 60, bwMax = W * 0.62, bw = (bwMax * V) / 5;
      const speed = 0.0012 * Math.sqrt(T) / (bw / 200);
      ctx.strokeStyle = FX.css('--ink'); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(bx + bw + 4, by - 4); ctx.lineTo(bx - 4, by - 4); ctx.lineTo(bx - 4, by + bh + 4); ctx.lineTo(bx + bw + 4, by + bh + 4); ctx.stroke();
      ctx.fillStyle = '#9aa7bd'; ctx.fillRect(bx + bw, by - 4, 14, bh + 8); ctx.fillRect(bx + bw + 14, by + bh / 2 - 6, 60, 12);
      parts.forEach((p) => {
        p.x += Math.cos(p.a) * speed; p.y += Math.sin(p.a) * speed * (bw / bh);
        if (p.x < 0 || p.x > 1) { p.a = Math.PI - p.a; p.x = clamp(p.x, 0, 1); }
        if (p.y < 0 || p.y > 1) { p.a = -p.a; p.y = clamp(p.y, 0, 1); }
        const h = clamp(240 - (T - 100) / 700 * 240, 0, 240);
        ctx.fillStyle = `hsl(${h},85%,55%)`; ctx.beginPath(); ctx.arc(bx + p.x * bw, by + p.y * bh, 5, 0, Math.PI * 2); ctx.fill();
      });
      const gx = W - Math.min(90, W * 0.15), gy = H / 2, gr = Math.min(60, W * 0.11);
      ctx.fillStyle = FX.css('--card'); ctx.strokeStyle = FX.css('--ink'); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const a = Math.PI * 0.75 + clamp(P / 400, 0, 1) * Math.PI * 1.5;
      FX.arrow(ctx, gx, gy, gx + Math.cos(a) * gr * 0.8, gy + Math.sin(a) * gr * 0.8, '#C92A2A', 3);
      ctx.fillStyle = FX.css('--ink'); ctx.font = '600 12px Inter'; ctx.textAlign = 'center'; ctx.fillText('kPa', gx, gy + gr * 0.55);
    });
  }

  /* 5. Electrostática: ley de Coulomb */
  function coulomb(root) {
    const canvas = shell(root, 'Dos cargas puntuales', 'Cambia las cargas y la distancia. Observa la fuerza: ¿qué pasa si duplicas la distancia?',
      slider('q1', 'Carga q₁', -10, 10, 1, 4, 'μC') + slider('q2', 'Carga q₂', -10, 10, 1, -3, 'μC') + slider('r', 'Distancia r', 0.1, 1, 0.05, 0.4, 'm'),
      '<p>F = k·|q₁q₂| / r² = <b id="F"></b> N</p><p class="state" id="st"></p>');
    let touched = false;
    const calc = () => {
      const q1 = val(root, 'q1') * 1e-6, q2 = val(root, 'q2') * 1e-6, r = val(root, 'r');
      const F = 9e9 * Math.abs(q1 * q2) / (r * r);
      $('#F', root).textContent = fmt(F, 3);
      const kind = q1 * q2 === 0 ? 'Sin fuerza (una carga es cero)' : q1 * q2 > 0 ? 'Repulsión: signos iguales' : 'Atracción: signos opuestos';
      $('#st', root).textContent = kind;
      return { q1, q2, r, F };
    };
    bind(root, () => { calc(); if (!touched) { touched = true; Progress.markLab(5); } });
    calc();
    FX.loop(canvas, (ctx, W, H, t) => {
      const { q1, q2, r, F } = calc();
      const cy = H / 2, sep = 40 + r * (W - 160), x1 = W / 2 - sep / 2, x2 = W / 2 + sep / 2;
      const len = clamp(Math.log10(F * 1000 + 1) * 28, 0, W * 0.28) * (1 + 0.04 * Math.sin(t * 6));
      const dir = q1 * q2 > 0 ? -1 : 1;
      if (q1 * q2 !== 0) {
        FX.arrow(ctx, x1, cy - 40, x1 + dir * len, cy - 40, '#A87A00', 4);
        FX.arrow(ctx, x2, cy - 40, x2 - dir * len, cy - 40, '#A87A00', 4);
      }
      [[x1, q1], [x2, q2]].forEach(([x, q]) => {
        const rad = 14 + Math.abs(q) * 1.4e6;
        ctx.fillStyle = q > 0 ? '#C92A2A' : q < 0 ? '#2B59C3' : '#9aa7bd';
        ctx.beginPath(); ctx.arc(x, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '700 18px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(q > 0 ? '+' : q < 0 ? '−' : '0', x, cy + 1); ctx.textBaseline = 'alphabetic';
      });
      ctx.strokeStyle = FX.css('--ink'); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x1, cy + 50); ctx.lineTo(x2, cy + 50); ctx.stroke();
      ctx.fillStyle = FX.css('--ink'); ctx.font = '600 14px Inter'; ctx.textAlign = 'center'; ctx.fillText(`r = ${r.toFixed(2)} m`, W / 2, cy + 70);
    });
  }

  /* 6. Electrodinámica: circuito serie / paralelo */
  function circuito(root) {
    let goal = 2;
    const canvas = shell(root, 'Circuito con tres focos', 'Reto: logra que la corriente total sea la indicada cambiando el voltaje, las resistencias o la conexión.',
      `<div class="ctl seg"><button class="on" data-m="s">Serie</button><button data-m="p">Paralelo</button></div>` +
      slider('V', 'Voltaje de la fuente', 1.5, 24, 0.5, 12, 'V') + slider('R1', 'R₁', 1, 50, 1, 10, 'Ω') + slider('R2', 'R₂', 1, 50, 1, 20, 'Ω') + slider('R3', 'R₃', 1, 50, 1, 30, 'Ω'),
      '<p>Meta: I = <b id="goal"></b> A</p><p>R equivalente = <b id="Req"></b> Ω</p><p>Corriente total = <b id="I"></b> A</p><p>Potencia total = <b id="P"></b> W</p><p class="state" id="st"></p>');
    let mode = 's', solved = false;
    $$('.seg button', root).forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.m; $$('.seg button', root).forEach((x) => x.classList.toggle('on', x === b)); calc();
    }));
    const calc = () => {
      const V = val(root, 'V'), Rs = [val(root, 'R1'), val(root, 'R2'), val(root, 'R3')];
      const Req = mode === 's' ? Rs[0] + Rs[1] + Rs[2] : 1 / (1 / Rs[0] + 1 / Rs[1] + 1 / Rs[2]);
      const I = V / Req;
      const P = Rs.map((R) => (mode === 's' ? I * I * R : V * V / R));
      $('#goal', root).textContent = goal.toFixed(2); $('#Req', root).textContent = fmt(Req, 2);
      $('#I', root).textContent = fmt(I, 3); $('#P', root).textContent = fmt(V * I, 2);
      const ok = Math.abs(I - goal) / goal < 0.03;
      $('#st', root).textContent = ok ? '¡Meta alcanzada!' : I > goal ? 'Demasiada corriente' : 'Falta corriente';
      $('#st', root).className = 'state ' + (ok ? 'ok' : '');
      if (ok && !solved) { solved = true; done(6, '¡Circuito calibrado!'); goal = [0.5, 1, 1.5, 2.4, 3, 4][(Math.random() * 6) | 0]; setTimeout(() => { solved = false; calc(); }, 1500); }
      return { I, P, Rs, V };
    };
    bind(root, calc); calc();
    let phase = 0;
    FX.loop(canvas, (ctx, W, H) => {
      const { I, P } = calc();
      phase += clamp(I, 0.05, 6) * 0.6;
      const ink = FX.css('--ink'), x0 = 40, x1 = W - 40, y0 = 40, y1 = H - 40;
      ctx.strokeStyle = ink; ctx.lineWidth = 4;
      const bulb = (x, y, p, i) => {
        const b = clamp(p / 15, 0.05, 1);
        const g = ctx.createRadialGradient(x, y, 2, x, y, 46);
        g.addColorStop(0, `rgba(255,220,90,${b})`); g.addColorStop(1, 'rgba(255,220,90,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 46, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255,${200 + 55 * b},${80 + 120 * b},1)`; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = ink; ctx.font = '600 12px Inter'; ctx.textAlign = 'center'; ctx.fillText(`R${i + 1}: ${p.toFixed(1)} W`, x, y + 32);
      };
      const dots = (pts) => {
        let total = 0; const segs = [];
        for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segs.push(l); total += l; }
        ctx.fillStyle = '#0B7285';
        for (let d = phase % 26; d < total; d += 26) {
          let k = 0, rem = d; while (rem > segs[k]) { rem -= segs[k]; k++; }
          const f = rem / segs[k];
          ctx.beginPath(); ctx.arc(pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f, 3.5, 0, Math.PI * 2); ctx.fill();
        }
      };
      if (mode === 's') {
        const path = [[x0, H / 2], [x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, H / 2]];
        ctx.beginPath(); path.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke();
        dots(path);
        [0.3, 0.7].forEach((f, i) => bulb(x0 + (x1 - x0) * f, y0, P[i], i));
        bulb(x1, H / 2, P[2], 2);
      } else {
        const xs = [0.35, 0.6, 0.85].map((f) => x0 + (x1 - x0) * f);
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xs[2], y0); ctx.moveTo(x0, y1); ctx.lineTo(xs[2], y1); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1);
        xs.forEach((x) => { ctx.moveTo(x, y0); ctx.lineTo(x, y1); }); ctx.stroke();
        xs.forEach((x) => dots([[x, y0], [x, y1]]));
        xs.forEach((x, i) => bulb(x, H / 2, P[i], i));
      }
      ctx.fillStyle = ink; ctx.fillRect(x0 - 16, H / 2 - 22, 32, 44);
      ctx.fillStyle = '#fff'; ctx.font = '700 13px Inter'; ctx.textAlign = 'center'; ctx.fillText(val(root, 'V') + 'V', x0, H / 2 + 5);
    });
  }

  /* 7. Electromagnetismo: inducción con imán y bobina */
  function induccion(root) {
    const canvas = shell(root, 'Imán y bobina (ley de Faraday)', 'Arrastra el imán hacia la bobina y aléjalo. Entre más rápido, más voltaje inducido. ¡Enciende el foco!',
      slider('N', 'Vueltas de la bobina N', 50, 500, 10, 200, '') + '<button class="btn ghost" id="auto">Mover solo</button>',
      '<p>Flujo Φ = <b id="phi"></b> mWb</p><p>fem inducida ε = <b id="emf"></b> V</p><p class="state" id="st">Mueve el imán</p>');
    let mx = 0.15, lastPhi = null, emf = 0, drag = false, auto = false, t0 = 0, lit = false;
    const phiAt = (x) => 2e-3 * Math.exp(-(((x - 0.68) / 0.13) ** 2));
    canvas.addEventListener('pointerdown', (e) => { drag = true; auto = false; canvas.setPointerCapture(e.pointerId); move(e); });
    canvas.addEventListener('pointermove', (e) => drag && move(e));
    canvas.addEventListener('pointerup', () => { drag = false; });
    function move(e) { const r = canvas.getBoundingClientRect(); mx = clamp((e.clientX - r.left) / r.width, 0.05, 0.95); }
    $('#auto', root).addEventListener('click', () => { auto = !auto; t0 = performance.now(); $('#auto', root).textContent = auto ? 'Detener' : 'Mover solo'; });
    bind(root, () => {});
    FX.loop(canvas, (ctx, W, H, t) => {
      if (auto) mx = 0.45 + 0.35 * Math.sin((performance.now() - t0) / 500);
      const phi = phiAt(mx);
      const dt = 1 / 60;
      const raw = lastPhi === null ? 0 : -val(root, 'N') * (phi - lastPhi) / dt;
      emf += (raw - emf) * 0.3; lastPhi = phi;
      $('#phi', root).textContent = (phi * 1000).toFixed(3);
      $('#emf', root).textContent = emf.toFixed(2);
      const st = $('#st', root);
      st.textContent = Math.abs(emf) < 0.05 ? 'Sin cambio de flujo: ε ≈ 0' : emf < 0 ? 'Acercando: la bobina repele al imán (Lenz)' : 'Alejando: la bobina atrae al imán (Lenz)';
      if (Math.abs(emf) > 1.5 && !lit) { lit = true; done(7, '¡Encendiste el foco con inducción!'); }
      const ink = FX.css('--ink'), cy = H / 2, cx = W * 0.68;
      for (let i = 0; i < 9; i++) {
        const x = cx - 60 + i * 15;
        ctx.strokeStyle = '#c97b2a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, cy, 8, 48, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 60, cy + 48); ctx.lineTo(cx - 60, H - 30); ctx.lineTo(cx + 60, H - 30); ctx.lineTo(cx + 60, cy + 48); ctx.stroke();
      const b = clamp(Math.abs(emf) / 3, 0, 1), bx = cx, by = H - 30;
      const g = ctx.createRadialGradient(bx, by, 2, bx, by, 60);
      g.addColorStop(0, `rgba(255,220,90,${b})`); g.addColorStop(1, 'rgba(255,220,90,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, 60, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgb(255,${180 + 75 * b},${90 + 140 * b})`; ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2); ctx.fill();
      const gx = W * 0.2, gy = H * 0.28, gr = Math.min(56, W * 0.1);
      ctx.fillStyle = FX.css('--card'); ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(gx, gy, gr, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      const a = -Math.PI / 2 + clamp(emf / 4, -1, 1) * 1.3;
      FX.arrow(ctx, gx, gy, gx + Math.cos(a) * gr * 0.85, gy + Math.sin(a) * gr * 0.85, '#A61E4D', 3);
      ctx.fillStyle = ink; ctx.font = '600 12px Inter'; ctx.textAlign = 'center'; ctx.fillText('galvanómetro', gx, gy + 18);
      const mX = mx * W, ml = Math.min(120, W * 0.2);
      ctx.fillStyle = '#C92A2A'; ctx.fillRect(mX, cy - 16, ml / 2, 32);
      ctx.fillStyle = '#2B59C3'; ctx.fillRect(mX - ml / 2, cy - 16, ml / 2, 32);
      ctx.fillStyle = '#fff'; ctx.font = '700 16px Inter'; ctx.textBaseline = 'middle';
      ctx.fillText('N', mX + ml / 4, cy + 1); ctx.fillText('S', mX - ml / 4, cy + 1); ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = ink; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 3); ctx.font = '600 13px Inter'; ctx.fillText('↔ arrastra', mX, cy + 36); ctx.globalAlpha = 1;
    });
  }

  return { 1: palanca, 2: canon, 3: snell, 4: gas, 5: coulomb, 6: circuito, 7: induccion };
})();

/* Núcleo: utilidades compartidas, almacenamiento seguro y registro de temas */
'use strict';

window.TEMAS = [];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* Escapa texto que viene del usuario antes de insertarlo en HTML */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}

/* Fracción para fórmulas: F('m·v²','2') */
function F(num, den) {
  return `<span class="fr"><span>${num}</span><span>${den}</span></span>`;
}

/* Raíz cuadrada para fórmulas */
function R(inner) {
  return `<span class="sq">√<span>${inner}</span></span>`;
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* localStorage con try/catch: si el navegador lo bloquea, se usa memoria */
const Store = (() => {
  const mem = {};
  let ok = true;
  try {
    localStorage.setItem('fi.test', '1');
    localStorage.removeItem('fi.test');
  } catch (e) {
    ok = false;
  }
  return {
    available: ok,
    get(key, fallback) {
      try {
        const raw = ok ? localStorage.getItem(key) : mem[key];
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      const raw = JSON.stringify(value);
      try {
        if (ok) localStorage.setItem(key, raw); else mem[key] = raw;
      } catch (e) {
        mem[key] = raw;
      }
    },
    remove(key) {
      try {
        if (ok) localStorage.removeItem(key); else delete mem[key];
      } catch (e) { /* sin acción */ }
    }
  };
})();

/* Aviso flotante breve */
function toast(msg, kind = 'info') {
  let box = $('#toasts');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toasts';
    box.setAttribute('aria-live', 'polite');
    document.body.appendChild(box);
  }
  const t = document.createElement('div');
  t.className = 'toast ' + kind;
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2600);
  setTimeout(() => t.remove(), 3200);
}

/* Lluvia de confeti para celebrar logros */
function confetti(count = 120) {
  if (REDUCED) return;
  const c = document.createElement('canvas');
  c.className = 'confetti';
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  const W = (c.width = innerWidth), H = (c.height = innerHeight);
  const colors = ['#2F6FDB', '#F08A24', '#7B4DE0', '#E0432F', '#E0A800', '#0E9AA7', '#D6338A'];
  const parts = Array.from({ length: count }, () => ({
    x: W / 2 + (Math.random() - 0.5) * 200, y: H * 0.35,
    vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4,
    r: Math.random() * 6 + 4, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3,
    col: colors[(Math.random() * colors.length) | 0]
  }));
  let frame = 0;
  (function tick() {
    ctx.clearRect(0, 0, W, H);
    parts.forEach((p) => {
      p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.a += p.va; p.vx *= 0.99;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
      ctx.fillStyle = p.col; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
      ctx.restore();
    });
    if (++frame < 180) requestAnimationFrame(tick); else c.remove();
  })();
}

/* Diálogo modal propio (alert/confirm del navegador se evitan) */
function modal(html, opts = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'modal-wrap';
  wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}
    <div class="modal-actions">
      ${opts.cancel ? `<button class="btn ghost" data-x="0">${esc(opts.cancel)}</button>` : ''}
      <button class="btn" data-x="1">${esc(opts.ok || 'Entendido')}</button>
    </div></div>`;
  document.body.appendChild(wrap);
  return new Promise((resolve) => {
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-x]');
      if (!b && e.target !== wrap) return;
      wrap.classList.add('out');
      setTimeout(() => wrap.remove(), 250);
      resolve(b ? b.dataset.x === '1' : false);
    });
    $('[data-x="1"]', wrap).focus();
  });
}

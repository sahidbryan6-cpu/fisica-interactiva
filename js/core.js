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

/* Mezcla dos colores hex: t = 0 devuelve a, t = 1 devuelve b */
function mixHex(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

/* Paleta neón de cada tema: c1 → c2 forman su degradado; deep es el fondo oscuro teñido */
const PALETA = {
  1: ['#4f8cff', '#6ee7ff'], 2: ['#ff6b35', '#ffc23d'], 3: ['#a855f7', '#f472b6'], 4: ['#ff4d4d', '#ff9f43'],
  5: ['#ffc800', '#a3e635'], 6: ['#14d9c5', '#38bdf8'], 7: ['#ec4899', '#8b5cf6']
};
function prepareTemas() {
  TEMAS.forEach((t) => {
    const [c1, c2] = PALETA[t.id] || [t.color, t.color];
    t.color = c1; t.c2 = c2;
    t.deep = mixHex(c1, '#070912', 0.82);
  });
}
/* Variables CSS del tema para un elemento */
const temaVars = (t) => `--c1:${t.color};--c2:${t.c2};--deep:${t.deep}`;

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

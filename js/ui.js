/* Piezas visuales compartidas: íconos SVG, anillos de progreso, fotos, videos y barras */
'use strict';

const sv = (d, w = 1.8) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.4),
  x: sv('<path d="M6 6l12 12M18 6L6 18"/>', 2.4),
  right: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  left: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  down: sv('<path d="M6 9l6 6 6-6"/>'),
  read: sv('<path d="M3 5h7a2 2 0 012 2v12a2 2 0 00-2-2H3zM21 5h-7a2 2 0 00-2 2v12a2 2 0 012-2h7z"/>'),
  video: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>'),
  lab: sv('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 006 21h12a1.7 1.7 0 001.5-2.5L14 9V3M7 15h10"/>'),
  exam: sv('<path d="M9 4H6a2 2 0 00-2 2v13a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-3M9 4a2 2 0 012-2h2a2 2 0 012 2 2 2 0 01-2 2h-2a2 2 0 01-2-2zM8.5 13l2.5 2.5L16 10"/>'),
  game: sv('<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 13.5h.01"/>', 2),
  calc: sv('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>', 2),
  bulb: sv('<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0012 2z"/>'),
  key: sv('<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3M16 7l3 3M14 9l2 2"/>'),
  warn: sv('<path d="M12 3l10 18H2zM12 10v5M12 18h.01"/>'),
  target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  globe: sv('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>'),
  fire: sv('<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8 0 4 3 7 7 7z"/>'),
  star: sv('<path d="M12 3l2.7 5.6 6.2.9-4.5 4.3 1.1 6.1L12 17l-5.5 2.9 1.1-6.1L3.1 9.5l6.2-.9z"/>'),
  trophy: sv('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>'),
  sound: sv('<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>'),
  mute: sv('<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>'),
  refresh: sv('<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>'),
  doc: sv('<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M8 13h8M8 17h5"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  bolt: sv('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  logout: sv('<path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 17l-5-5 5-5M5 12h11"/>'),
  user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>')
};

/* Marca: plano inclinado con una esfera (la primera figura de cualquier curso de física) */
const MARK = `<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#f2c14e"/>
  <path d="M5 25.5h22L5 12z" fill="#0e1014"/><circle class="ball" cx="17.9" cy="14.8" r="3" fill="#0e1014"/></svg>`;

const UI = (() => {
  /* Anillo de progreso: usa --c1 del contenedor para el color */
  function ring(pct, size = 64, stroke = 6, label = true) {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return `<span class="ring" style="--s:${size}px" role="img" aria-label="${pct}%">
      <svg viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-width="${stroke}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" style="--c:${c.toFixed(1)}"/></svg>
      ${label ? `<b>${pct}<small>%</small></b>` : ''}</span>`;
  }

  const bar = (pct) => `<span class="bar" role="img" aria-label="${pct}%"><i style="width:${pct}%"></i></span>`;

  /* Foto de Wikimedia; key = 't1' o '1.2' */
  function photo(key, cls = '', par = 0) {
    const m = MEDIA[key];
    if (!m) return '';
    return `<img class="${cls}" src="${m.src}" alt="" loading="lazy" decoding="async"${par ? ` data-par="${par}"` : ''}>`;
  }
  const credit = (key) => { const m = MEDIA[key]; return m ? `Foto: ${esc(m.a)} · ${esc(m.l)}` : ''; };

  function videoCard(key) {
    const v = VIDEOS[key];
    if (!v) return '';
    return `<figure class="video">
      <button class="vplay" data-id="${esc(v.id)}" aria-label="Reproducir video: ${esc(v.t)}">
        <img class="vthumb" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy">
        <span class="vshade"></span><span class="play">${ICON.play}</span>${v.d ? `<span class="vlen">${esc(v.d)}</span>` : ''}
        <span class="vbadge">Video · español</span>
      </button>
      <figcaption><b>${esc(v.t)}</b><span class="vsrc">${esc(v.c)} · <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">Abrir en YouTube</a></span></figcaption>
    </figure>`;
  }

  return { ring, bar, photo, credit, videoCard };
})();

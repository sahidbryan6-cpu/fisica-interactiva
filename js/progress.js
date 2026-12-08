/* Progreso del estudiante: guarda exámenes, juegos y subtemas vistos por usuario
   y cataloga el aprendizaje en niveles. */
'use strict';

const Progress = (() => {
  const key = () => 'fi.prog.' + ((Auth.current() || {}).user || 'invitado').toLowerCase();
  const empty = () => ({ exam: {}, games: {}, seen: {}, lab: {} });
  const load = () => Object.assign(empty(), Store.get(key(), {}));
  const save = (p) => Store.set(key(), p);

  const NIVELES = [
    { min: 90, n: 'Maestro', d: 'Dominas el tema y puedes explicarlo a otros.', c: '#2b8a3e' },
    { min: 70, n: 'Experto', d: 'Comprendes bien el tema; repasa los detalles.', c: '#1c5fb8' },
    { min: 40, n: 'Aprendiz', d: 'Vas por buen camino; practica más ejercicios.', c: '#b8590b' },
    { min: 1, n: 'Explorador', d: 'Estás comenzando; revisa los videos y fórmulas.', c: '#7d6608' },
    { min: 0, n: 'Sin iniciar', d: 'Aún no hay actividad en este tema.', c: '#868e96' }
  ];

  function nivel(pct) { return NIVELES.find((n) => pct >= n.min); }

  function saveExam(temaId, score, total, detail) {
    const p = load();
    const pct = Math.round((score / total) * 100);
    const prev = p.exam[temaId] || { best: 0, attempts: 0, history: [] };
    const history = prev.history.concat({ pct, at: Date.now() }).slice(-10);
    p.exam[temaId] = { best: Math.max(prev.best, pct), last: pct, attempts: prev.attempts + 1, history, detail };
    save(p);
    return p.exam[temaId];
  }

  function saveGame(temaId, game, pct) {
    const p = load();
    const g = p.games[temaId] || {};
    g[game] = Math.max(g[game] || 0, Math.round(pct));
    p.games[temaId] = g;
    save(p);
  }

  function markSeen(subId) {
    const p = load();
    if (p.seen[subId]) return;
    p.seen[subId] = Date.now();
    save(p);
  }

  function markLab(temaId) {
    const p = load();
    p.lab[temaId] = true;
    save(p);
  }

  /* Puntaje del tema: 50% examen, 30% juegos, 20% subtemas estudiados */
  function temaScore(tema) {
    const p = load();
    const exam = (p.exam[tema.id] || {}).best || 0;
    const g = p.games[tema.id] || {};
    const games = ['memo', 'vf', 'clasif'].reduce((s, k) => s + (g[k] || 0), 0) / 3;
    const subs = tema.subtemas.filter((s) => p.seen[s.id]).length / tema.subtemas.length * 100;
    const pct = Math.round(exam * 0.5 + games * 0.3 + subs * 0.2);
    return { pct, exam, games: Math.round(games), subs: Math.round(subs), g, lab: !!p.lab[tema.id], attempts: (p.exam[tema.id] || {}).attempts || 0, history: (p.exam[tema.id] || {}).history || [], nivel: nivel(pct) };
  }

  function overall() {
    const scores = TEMAS.map(temaScore);
    const pct = Math.round(scores.reduce((s, x) => s + x.pct, 0) / TEMAS.length);
    return { pct, nivel: nivel(pct), scores };
  }

  function reset() { save(empty()); }

  return { load, saveExam, saveGame, markSeen, markLab, temaScore, overall, nivel, NIVELES, reset };
})();

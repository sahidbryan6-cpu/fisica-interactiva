/* Progreso del estudiante: exámenes, juegos, subtemas, laboratorio, problemas resueltos y XP.
   Cataloga el aprendizaje en niveles por tema y en rangos por XP. */
'use strict';

const Progress = (() => {
  const key = () => 'fi.prog.' + ((Auth.current() || {}).user || 'invitado').toLowerCase();
  const empty = () => ({ exam: {}, games: {}, seen: {}, lab: {}, prac: {}, xp: 0, best: 0 });
  const load = () => Object.assign(empty(), Store.get(key(), {}));
  const save = (p) => Store.set(key(), p);
  const listeners = [];
  const emit = (gain) => listeners.forEach((f) => f(gain));

  const NIVELES = [
    { min: 90, n: 'Maestro', d: 'Dominas el tema y puedes explicarlo a otros.', c: '#4cc38a' },
    { min: 70, n: 'Experto', d: 'Comprendes bien el tema; repasa los detalles.', c: '#6fa0f0' },
    { min: 40, n: 'Aprendiz', d: 'Vas por buen camino; practica más ejercicios.', c: '#f0a04b' },
    { min: 1, n: 'Explorador', d: 'Estás comenzando; revisa los videos y fórmulas.', c: '#d8b53e' },
    { min: 0, n: 'Sin iniciar', d: 'Aún no hay actividad en este tema.', c: '#6f7580' }
  ];
  /* Rangos por experiencia acumulada */
  const RANGOS = [
    [0, 'Novato'], [100, 'Curioso'], [300, 'Experimentador'], [600, 'Investigador'],
    [1000, 'Científico'], [1600, 'Físico experto'], [2500, 'Leyenda de la física']
  ];

  function nivel(pct) { return NIVELES.find((n) => pct >= n.min); }

  function rango(xp) {
    let i = 0;
    while (i < RANGOS.length - 1 && xp >= RANGOS[i + 1][0]) i++;
    const [base, name] = RANGOS[i], next = RANGOS[i + 1];
    const pct = next ? Math.round(((xp - base) / (next[0] - base)) * 100) : 100;
    return { i: i + 1, name, xp, next: next ? next[0] : null, pct };
  }

  function gain(p, n) {
    if (n <= 0) return 0;
    p.xp = (p.xp || 0) + Math.round(n);
    return Math.round(n);
  }

  function saveExam(temaId, score, total, detail) {
    const p = load();
    const pct = Math.round((score / total) * 100);
    const prev = p.exam[temaId] || { best: 0, attempts: 0, history: [] };
    const g = gain(p, (Math.max(prev.best, pct) - prev.best) * 1.5);
    const history = prev.history.concat({ pct, at: Date.now() }).slice(-10);
    p.exam[temaId] = { best: Math.max(prev.best, pct), last: pct, attempts: prev.attempts + 1, history, detail };
    save(p); emit(g);
    return p.exam[temaId];
  }

  function saveGame(temaId, game, pct) {
    const p = load();
    const gm = p.games[temaId] || {};
    const old = gm[game] || 0;
    const g = gain(p, (Math.max(old, pct) - old) * 0.6);
    gm[game] = Math.max(old, Math.round(pct));
    p.games[temaId] = gm;
    save(p); emit(g);
  }

  function markSeen(subId) {
    const p = load();
    if (p.seen[subId]) return;
    p.seen[subId] = Date.now();
    const g = gain(p, 10);
    save(p); emit(g);
  }

  function markLab(temaId) {
    const p = load();
    if (p.lab[temaId]) return;
    p.lab[temaId] = true;
    const g = gain(p, 40);
    save(p); emit(g);
  }

  /* Problema resuelto: XP completo la primera vez y un poco en repeticiones */
  function solve(itemId, lvl, streak) {
    const p = load();
    const first = !p.prac[itemId];
    p.prac[itemId] = (p.prac[itemId] || 0) + 1;
    p.best = Math.max(p.best || 0, streak);
    const g = gain(p, (first ? 10 * lvl : 2) + Math.min(streak, 10));
    save(p); emit(g);
    return { first, gain: g };
  }

  /* Puntaje del tema: 40% examen, 20% juegos, 20% problemario, 20% subtemas */
  function temaScore(tema) {
    const p = load();
    const exam = (p.exam[tema.id] || {}).best || 0;
    const g = p.games[tema.id] || {};
    const games = ['memo', 'vf', 'clasif'].reduce((s, k) => s + (g[k] || 0), 0) / 3;
    const subs = tema.subtemas.filter((s) => p.seen[s.id]).length / tema.subtemas.length * 100;
    const items = PB.ofTema(tema.id);
    const solved = items.filter((it) => p.prac[it.id]).length;
    const prac = items.length ? solved / items.length * 100 : 0;
    const pct = Math.round(exam * 0.4 + games * 0.2 + prac * 0.2 + subs * 0.2);
    const ex = p.exam[tema.id] || {};
    return { pct, exam, games: Math.round(games), subs: Math.round(subs), prac: Math.round(prac), solved, totalProb: items.length,
      g, lab: !!p.lab[tema.id], attempts: ex.attempts || 0, history: ex.history || [], nivel: nivel(pct) };
  }

  function overall() {
    const scores = TEMAS.map(temaScore);
    const pct = Math.round(scores.reduce((s, x) => s + x.pct, 0) / TEMAS.length);
    const p = load();
    return { pct, nivel: nivel(pct), scores, xp: p.xp || 0, rango: rango(p.xp || 0), best: p.best || 0,
      solved: Object.keys(p.prac).length, seen: Object.keys(p.seen).length, labs: Object.keys(p.lab).length };
  }

  function reset() { save(empty()); emit(0); }
  const onChange = (f) => listeners.push(f);

  return { load, saveExam, saveGame, markSeen, markLab, solve, temaScore, overall, nivel, rango, NIVELES, RANGOS, reset, onChange };
})();

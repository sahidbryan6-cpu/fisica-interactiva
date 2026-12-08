/* Problemario: generadores de ejercicios con datos aleatorios y solución paso a paso.
   Cada generador devuelve { q, a, u, s:[pasos], h } (numérico) o { q, o:[opciones], a:índice, s } (opción múltiple). */
'use strict';

const PB = (() => {
  const G = 9.8, K = 9e9, C = 3e8, MU0 = 4 * Math.PI * 1e-7;
  const r = (a, b, st = 1) => +(a + Math.floor(Math.random() * ((b - a) / st + 1)) * st).toFixed(4);
  const pick = (l) => l[Math.floor(Math.random() * l.length)];
  const n = (x, d = 2) => String(+(+x).toFixed(d));
  const rad = (d) => d * Math.PI / 180, deg = (x) => x * 180 / Math.PI;
  const sin = (d) => Math.sin(rad(d)), cos = (d) => Math.cos(rad(d));

  /* lista: [subtema, nivel 1-3, título, generador] */
  const L = [
    /* ---------- Tema 1: Estática ---------- */
    ['1.1', 1, 'Peso de un objeto', () => { const m = r(2, 80); const a = m * G;
      return { q: `Una mochila tiene una masa de <b>${m} kg</b>. ¿Cuál es su peso en la Tierra?`, a, u: 'N', h: 'El peso es una fuerza: W = m·g, con g = 9.8 m/s².',
        s: [`W = m·g`, `W = ${m} kg × 9.8 m/s²`, `W = ${n(a)} N`] }; }],
    ['1.2', 1, 'Resultante de dos fuerzas perpendiculares', () => { const a1 = r(10, 60, 5), b1 = r(10, 60, 5); const R = Math.hypot(a1, b1);
      return { q: `Sobre una argolla actúan <b>${a1} N</b> hacia el este y <b>${b1} N</b> hacia el norte. ¿Cuál es la magnitud de la resultante?`, a: R, u: 'N', h: 'Las fuerzas son perpendiculares: usa Pitágoras.',
        s: [`R = √(Fx² + Fy²)`, `R = √(${a1}² + ${b1}²) = √${a1 * a1 + b1 * b1}`, `R = ${n(R)} N`] }; }],
    ['1.2', 2, 'Componente horizontal de una fuerza', () => { const F = r(20, 200, 10), t = pick([20, 25, 30, 35, 40, 50, 60]); const a = F * cos(t);
      return { q: `Jalas una caja con una cuerda con <b>${F} N</b> a <b>${t}°</b> sobre la horizontal. ¿Cuánto vale la componente horizontal F<sub>x</sub>?`, a, u: 'N', h: 'La componente horizontal usa el coseno del ángulo.',
        s: [`Fx = F·cos θ`, `Fx = ${F} × cos ${t}° = ${F} × ${n(cos(t), 4)}`, `Fx = ${n(a)} N`] }; }],
    ['1.3', 1, 'Velocidad constante: fuerza neta cero', () => { const F = r(200, 1200, 50);
      return { q: `Un auto avanza a velocidad constante en línea recta. El motor lo empuja con <b>${F} N</b>. ¿Cuánto vale la suma de la fricción y la resistencia del aire?`, a: F, u: 'N', h: 'Si la velocidad es constante, la aceleración es cero y la fuerza neta también.',
        s: ['Velocidad constante ⇒ a = 0 ⇒ ΣF = 0 (primera ley de Newton)', `F motor − F resistencias = 0`, `F resistencias = ${F} N`] }; }],
    ['1.4', 2, 'Fuerza normal en un plano inclinado', () => { const m = r(2, 40), t = pick([15, 20, 25, 30, 35, 40]); const a = m * G * cos(t);
      return { q: `Una caja de <b>${m} kg</b> descansa sobre una rampa inclinada <b>${t}°</b>. ¿Cuánto vale la fuerza normal?`, a, u: 'N', h: 'En un plano inclinado la normal equilibra solo la componente del peso perpendicular a la rampa.',
        s: [`N = m·g·cos θ`, `N = ${m} × 9.8 × cos ${t}°`, `N = ${n(a)} N`] }; }],
    ['1.5', 2, 'Lámpara colgada de dos cables', () => { const m = r(2, 20), t = pick([30, 35, 40, 45, 50, 60]); const W = m * G, T = W / (2 * sin(t));
      return { q: `Una lámpara de <b>${m} kg</b> cuelga de dos cables iguales que forman <b>${t}°</b> con el techo (horizontal). ¿Cuál es la tensión en cada cable?`, a: T, u: 'N', h: 'Las dos componentes verticales de la tensión sostienen el peso: 2·T·sen θ = W.',
        s: [`W = ${m} × 9.8 = ${n(W)} N`, `ΣFy = 0 ⇒ 2·T·sen ${t}° = ${n(W)}`, `T = ${n(W)} / (2 × ${n(sin(t), 4)}) = ${n(T)} N`] }; }],
    ['1.6', 1, 'Torque de una llave', () => { const F = r(20, 150, 5), d = r(0.15, 0.5, 0.05); const a = F * d;
      return { q: `Aprietas un tornillo aplicando <b>${F} N</b> perpendicular a una llave, a <b>${d} m</b> del tornillo. ¿Qué torque produces?`, a, u: 'N·m', h: 'τ = F·d cuando la fuerza es perpendicular al brazo.',
        s: [`τ = F·d`, `τ = ${F} × ${d}`, `τ = ${n(a)} N·m`] }; }],
    ['1.6', 2, 'Balancín en equilibrio', () => { const m1 = r(20, 50), d1 = r(1, 2.5, 0.5), m2 = r(25, 70); const d2 = m1 * d1 / m2;
      return { q: `En un balancín, un niño de <b>${m1} kg</b> se sienta a <b>${d1} m</b> del pivote. ¿A qué distancia del otro lado debe sentarse una persona de <b>${m2} kg</b> para equilibrarlo?`, a: d2, u: 'm', h: 'Los torques de ambos lados deben ser iguales; g se cancela.',
        s: [`Στ = 0 ⇒ m₁·g·d₁ = m₂·g·d₂`, `d₂ = m₁·d₁ / m₂ = ${m1} × ${d1} / ${m2}`, `d₂ = ${n(d2)} m`] }; }],
    ['1.7', 2, 'Centro de masa de dos objetos', () => { const m1 = r(1, 10), m2 = r(1, 10), x2 = r(1, 4, 0.5); const x = m2 * x2 / (m1 + m2);
      return { q: `Una barra ligera tiene una masa de <b>${m1} kg</b> en x = 0 m y otra de <b>${m2} kg</b> en x = ${x2} m. ¿Dónde está el centro de masa?`, a: x, u: 'm', h: 'Promedio de posiciones ponderado por la masa.',
        s: [`x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂)`, `x_cm = (${m1}·0 + ${m2}·${x2}) / (${m1} + ${m2})`, `x_cm = ${n(x)} m`] }; }],
    ['1.8', 1, 'Fuerza para empezar a mover un mueble', () => { const m = r(20, 120, 5), mu = pick([0.3, 0.4, 0.5, 0.6]); const a = mu * m * G;
      return { q: `Un mueble de <b>${m} kg</b> está en piso horizontal con μ<sub>s</sub> = <b>${mu}</b>. ¿Qué fuerza horizontal mínima se necesita para empezar a moverlo?`, a, u: 'N', h: 'La fricción estática máxima es μs·N y en piso horizontal N = m·g.',
        s: [`N = m·g = ${m} × 9.8 = ${n(m * G)} N`, `f_s,máx = μs·N = ${mu} × ${n(m * G)}`, `F mínima = ${n(a)} N`] }; }],
    ['1.8', 3, 'Aceleración con fricción cinética', () => { const m = r(5, 30), F = r(80, 250, 10), mu = pick([0.2, 0.25, 0.3]); const fk = mu * m * G, a = (F - fk) / m;
      return { q: `Empujas una caja de <b>${m} kg</b> con <b>${F} N</b> horizontales. El coeficiente de fricción cinética es <b>${mu}</b>. ¿Cuál es su aceleración?`, a, u: 'm/s²', h: 'Primero calcula la fricción cinética, luego usa F neta = m·a.',
        s: [`fk = μk·m·g = ${mu} × ${m} × 9.8 = ${n(fk)} N`, `F neta = ${F} − ${n(fk)} = ${n(F - fk)} N`, `a = F neta / m = ${n(F - fk)} / ${m} = ${n(a)} m/s²`] }; }],

    /* ---------- Tema 2: Dinámica ---------- */
    ['2.1', 1, 'Aceleración media', () => { const vi = r(0, 10), vf = r(15, 35), t = r(2, 10); const a = (vf - vi) / t;
      return { q: `Un ciclista pasa de <b>${vi} m/s</b> a <b>${vf} m/s</b> en <b>${t} s</b>. ¿Cuál es su aceleración media?`, a, u: 'm/s²', h: 'a = (vf − vi) / t.',
        s: [`a = (vf − vi)/t`, `a = (${vf} − ${vi}) / ${t}`, `a = ${n(a)} m/s²`] }; }],
    ['2.1', 1, 'Velocidad media en km/h y m/s', () => { const v = pick([36, 54, 72, 90, 108]); const a = v / 3.6;
      return { q: `Un autobús viaja a <b>${v} km/h</b>. ¿Cuánto es en m/s?`, a, u: 'm/s', h: '1 km/h = 1000 m / 3600 s: divide entre 3.6.',
        s: [`v = ${v} km/h ÷ 3.6`, `v = ${n(a)} m/s`] }; }],
    ['2.2', 1, 'Tiempo en MRU', () => { const v = pick([60, 80, 90, 100, 120]), d = r(30, 300, 30); const a = d / v;
      return { q: `Un auto recorre <b>${d} km</b> a velocidad constante de <b>${v} km/h</b>. ¿Cuántas horas tarda?`, a, u: 'h', h: 'En MRU: t = d / v.',
        s: [`t = d/v`, `t = ${d} / ${v}`, `t = ${n(a)} h`] }; }],
    ['2.2', 2, 'Distancia en MRUA', () => { const vi = r(0, 10), ac = r(1, 4, 0.5), t = r(3, 10); const a = vi * t + 0.5 * ac * t * t;
      return { q: `Una moto parte con <b>${vi} m/s</b> y acelera a <b>${ac} m/s²</b> durante <b>${t} s</b>. ¿Qué distancia recorre?`, a, u: 'm', h: 'd = vi·t + ½·a·t².',
        s: [`d = vi·t + ½·a·t²`, `d = ${vi}·${t} + ½·${ac}·${t}²`, `d = ${n(vi * t)} + ${n(0.5 * ac * t * t)} = ${n(a)} m`] }; }],
    ['2.2', 2, 'Distancia de frenado', () => { const v = pick([10, 15, 20, 25, 30]), ac = pick([4, 5, 6, 8]); const a = v * v / (2 * ac);
      return { q: `Un auto va a <b>${v} m/s</b> y frena con una desaceleración de <b>${ac} m/s²</b>. ¿Qué distancia recorre hasta detenerse?`, a, u: 'm', h: 'Usa vf² = vi² + 2·a·d con vf = 0 y a negativa.',
        s: [`0 = vi² − 2·a·d ⇒ d = vi² / (2a)`, `d = ${v}² / (2 × ${ac}) = ${v * v} / ${2 * ac}`, `d = ${n(a)} m`] }; }],
    ['2.3', 2, 'Tiempo de caída libre', () => { const h = r(5, 80, 5); const a = Math.sqrt(2 * h / G);
      return { q: `Se deja caer una piedra desde <b>${h} m</b> de altura. ¿Cuánto tarda en llegar al suelo? (sin aire)`, a, u: 's', h: 'Parte del reposo: h = ½·g·t².',
        s: [`h = ½·g·t² ⇒ t = √(2h/g)`, `t = √(2 × ${h} / 9.8)`, `t = ${n(a)} s`] }; }],
    ['2.3', 2, 'Altura máxima de un tiro vertical', () => { const v = r(5, 30); const a = v * v / (2 * G);
      return { q: `Lanzas una pelota hacia arriba con <b>${v} m/s</b>. ¿Qué altura máxima alcanza?`, a, u: 'm', h: 'En la altura máxima v = 0: h = v₀² / (2g).',
        s: [`0 = v₀² − 2·g·h ⇒ h = v₀² / (2g)`, `h = ${v}² / (2 × 9.8) = ${v * v} / 19.6`, `h = ${n(a)} m`] }; }],
    ['2.4', 3, 'Alcance de un proyectil', () => { const v = r(10, 40), t = pick([15, 30, 45, 60, 75]); const a = v * v * sin(2 * t) / G;
      return { q: `Un balón sale con <b>${v} m/s</b> a <b>${t}°</b> sobre el suelo. ¿Qué alcance horizontal tiene? (mismo nivel, sin aire)`, a, u: 'm', h: 'Alcance: R = v₀²·sen(2θ) / g.',
        s: [`R = v₀²·sen(2θ)/g`, `R = ${v}² × sen ${2 * t}° / 9.8 = ${v * v} × ${n(sin(2 * t), 4)} / 9.8`, `R = ${n(a)} m`] }; }],
    ['2.4', 3, 'Lanzamiento horizontal desde una mesa', () => { const h = pick([0.8, 1, 1.2, 1.5, 2]), v = r(1, 6, 0.5); const t = Math.sqrt(2 * h / G), a = v * t;
      return { q: `Una canica rueda fuera de una mesa de <b>${h} m</b> de altura con <b>${v} m/s</b> horizontales. ¿A qué distancia horizontal de la mesa cae?`, a, u: 'm', h: 'El tiempo lo decide la caída vertical; la distancia, el MRU horizontal.',
        s: [`t = √(2h/g) = √(2 × ${h} / 9.8) = ${n(t, 3)} s`, `x = v·t = ${v} × ${n(t, 3)}`, `x = ${n(a)} m`] }; }],
    ['2.5', 2, 'Aceleración centrípeta', () => { const v = r(5, 25), R = r(10, 100, 5); const a = v * v / R;
      return { q: `Un auto toma una curva de <b>${R} m</b> de radio a <b>${v} m/s</b>. ¿Cuál es su aceleración centrípeta?`, a, u: 'm/s²', h: 'ac = v² / r.',
        s: [`ac = v²/r`, `ac = ${v}² / ${R} = ${v * v} / ${R}`, `ac = ${n(a)} m/s²`] }; }],
    ['2.5', 1, 'Periodo a partir de las rpm', () => { const rpm = pick([30, 45, 60, 120, 300, 600]); const a = 60 / rpm;
      return { q: `Un ventilador gira a <b>${rpm} revoluciones por minuto</b>. ¿Cuál es su periodo?`, a, u: 's', h: 'f = rpm / 60 (en Hz) y T = 1/f.',
        s: [`f = ${rpm} / 60 = ${n(rpm / 60)} Hz`, `T = 1/f`, `T = ${n(a, 3)} s`] }; }],
    ['2.6', 1, 'Segunda ley de Newton', () => { const m = r(2, 50), ac = r(0.5, 5, 0.5); const a = m * ac;
      return { q: `¿Qué fuerza neta se necesita para que un carrito de <b>${m} kg</b> acelere a <b>${ac} m/s²</b>?`, a, u: 'N', h: 'F = m·a.',
        s: [`F = m·a`, `F = ${m} × ${ac}`, `F = ${n(a)} N`] }; }],
    ['2.6', 2, 'Elevador acelerando hacia arriba', () => { const m = r(50, 90), ac = r(0.5, 3, 0.5); const a = m * (G + ac);
      return { q: `Una persona de <b>${m} kg</b> está en una báscula dentro de un elevador que acelera hacia arriba a <b>${ac} m/s²</b>. ¿Qué fuerza marca la báscula?`, a, u: 'N', h: 'N − m·g = m·a ⇒ N = m(g + a).',
        s: [`N − m·g = m·a`, `N = m(g + a) = ${m} × (9.8 + ${ac})`, `N = ${n(a)} N`] }; }],
    ['2.7', 2, 'Patinadores que se empujan', () => { const m1 = r(40, 60), m2 = r(60, 90), a1 = r(1, 3, 0.5); const a = m1 * a1 / m2;
      return { q: `Dos patinadores se empujan. La patinadora de <b>${m1} kg</b> acelera a <b>${a1} m/s²</b>. ¿Qué aceleración tiene su compañero de <b>${m2} kg</b>?`, a, u: 'm/s²', h: 'Por la tercera ley ambos reciben la misma fuerza.',
        s: [`F = m₁·a₁ = ${m1} × ${a1} = ${n(m1 * a1)} N`, `La misma F actúa sobre el otro: a₂ = F / m₂`, `a₂ = ${n(m1 * a1)} / ${m2} = ${n(a)} m/s²`] }; }],
    ['2.8', 1, 'Energía cinética', () => { const m = r(50, 1500, 50), v = r(2, 30); const a = 0.5 * m * v * v;
      return { q: `¿Cuál es la energía cinética de un objeto de <b>${m} kg</b> que se mueve a <b>${v} m/s</b>?`, a, u: 'J', h: 'Ec = ½·m·v² (eleva la velocidad al cuadrado).',
        s: [`Ec = ½·m·v²`, `Ec = 0.5 × ${m} × ${v}²`, `Ec = ${n(a)} J`] }; }],
    ['2.8', 2, 'Trabajo con fuerza inclinada', () => { const F = r(20, 120, 10), d = r(2, 20), t = pick([0, 20, 30, 45, 60]); const a = F * d * cos(t);
      return { q: `Arrastras un trineo <b>${d} m</b> con una cuerda que tira con <b>${F} N</b> a <b>${t}°</b> de la horizontal. ¿Qué trabajo realizas?`, a, u: 'J', h: 'W = F·d·cos θ.',
        s: [`W = F·d·cos θ`, `W = ${F} × ${d} × cos ${t}°`, `W = ${n(a)} J`] }; }],
    ['2.8', 2, 'Potencia al subir escaleras', () => { const m = r(45, 90), h = r(3, 15), t = r(4, 20); const a = m * G * h / t;
      return { q: `Una persona de <b>${m} kg</b> sube <b>${h} m</b> de escaleras en <b>${t} s</b>. ¿Qué potencia desarrolla?`, a, u: 'W', h: 'Trabajo = m·g·h; potencia = trabajo / tiempo.',
        s: [`W = m·g·h = ${m} × 9.8 × ${h} = ${n(m * G * h)} J`, `P = W/t = ${n(m * G * h)} / ${t}`, `P = ${n(a)} W`] }; }],
    ['2.9', 2, 'Velocidad al final de un tobogán', () => { const h = r(2, 30); const a = Math.sqrt(2 * G * h);
      return { q: `Un niño se desliza sin fricción desde el reposo por un tobogán de <b>${h} m</b> de altura. ¿Con qué velocidad llega abajo?`, a, u: 'm/s', h: 'm·g·h = ½·m·v² ⇒ v = √(2gh). La masa se cancela.',
        s: [`m·g·h = ½·m·v²`, `v = √(2 × 9.8 × ${h})`, `v = ${n(a)} m/s`] }; }],
    ['2.9', 2, 'Altura que alcanza un péndulo', () => { const v = r(1, 8, 0.5); const a = v * v / (2 * G);
      return { q: `Un columpio pasa por su punto más bajo a <b>${v} m/s</b>. ¿Cuánto sube por encima de ese punto?`, a, u: 'm', h: '½·m·v² = m·g·h ⇒ h = v² / (2g).',
        s: [`h = v²/(2g)`, `h = ${v}² / 19.6`, `h = ${n(a, 3)} m`] }; }],
    ['2.10', 1, 'Cantidad de movimiento', () => { const m = r(0.1, 1, 0.1), v = r(5, 40); const a = m * v;
      return { q: `Una pelota de <b>${m} kg</b> viaja a <b>${v} m/s</b>. ¿Cuál es su cantidad de movimiento?`, a, u: 'kg·m/s', h: 'p = m·v.',
        s: [`p = m·v`, `p = ${m} × ${v}`, `p = ${n(a)} kg·m/s`] }; }],
    ['2.10', 3, 'Choque perfectamente inelástico', () => { const m1 = r(800, 2000, 100), v1 = r(5, 20), m2 = r(800, 2000, 100); const a = m1 * v1 / (m1 + m2);
      return { q: `Un auto de <b>${m1} kg</b> a <b>${v1} m/s</b> choca contra otro de <b>${m2} kg</b> detenido y quedan unidos. ¿Con qué velocidad se mueven juntos?`, a, u: 'm/s', h: 'Se conserva la cantidad de movimiento: m₁v₁ = (m₁ + m₂)·v.',
        s: [`m₁v₁ + m₂·0 = (m₁ + m₂)·v`, `v = ${m1} × ${v1} / (${m1} + ${m2})`, `v = ${n(a)} m/s`] }; }],
    ['2.10', 2, 'Fuerza promedio en un impacto', () => { const m = r(0.05, 0.5, 0.05), v = r(10, 40), t = pick([0.005, 0.01, 0.02]); const a = m * v / t;
      return { q: `Una pelota de <b>${m} kg</b> llega a <b>${v} m/s</b> y se detiene en <b>${t} s</b> al chocar con un guante. ¿Qué fuerza promedio recibe?`, a, u: 'N', h: 'Impulso: F·Δt = Δp.',
        s: [`Δp = m·v = ${m} × ${v} = ${n(m * v)} kg·m/s`, `F = Δp / Δt = ${n(m * v)} / ${t}`, `F = ${n(a)} N`] }; }],

    /* ---------- Tema 3: Óptica ---------- */
    ['3.1', 1, 'Longitud de onda de una estación de radio', () => { const f = pick([88.1, 92.5, 96.9, 100.1, 104.3, 107.9]); const a = C / (f * 1e6);
      return { q: `Una estación de FM transmite a <b>${f} MHz</b>. ¿Cuál es la longitud de onda de su señal?`, a, u: 'm', h: 'c = λ·f, con f en hertz (1 MHz = 10⁶ Hz).',
        s: [`λ = c/f`, `λ = 3×10⁸ / (${f}×10⁶)`, `λ = ${n(a)} m`] }; }],
    ['3.1', 2, 'Energía de un fotón', () => { const lam = pick([400, 450, 500, 550, 600, 650, 700]); const E = 6.63e-34 * C / (lam * 1e-9); const a = E / 1e-19;
      return { q: `¿Cuánta energía tiene un fotón de luz con λ = <b>${lam} nm</b>? Escribe el resultado en unidades de 10⁻¹⁹ J.`, a, u: '×10⁻¹⁹ J', h: 'E = h·c/λ con h = 6.63×10⁻³⁴ J·s y λ en metros.',
        s: [`E = h·c/λ`, `E = 6.63×10⁻³⁴ × 3×10⁸ / (${lam}×10⁻⁹)`, `E = ${n(a)} ×10⁻¹⁹ J`] }; }],
    ['3.2', 1, 'Ángulo de reflexión', () => { const t = r(10, 80, 5); const a = 90 - t;
      return { q: `Un rayo llega a un espejo formando <b>${t}°</b> con la <b>superficie</b>. ¿Cuál es el ángulo de reflexión medido desde la normal?`, a, u: '°', h: 'La normal es perpendicular a la superficie: resta de 90°.',
        s: [`Ángulo con la normal = 90° − ${t}° = ${a}°`, `θr = θi = ${a}°`] }; }],
    ['3.3', 2, 'Imagen en un espejo cóncavo', () => { const R = pick([20, 30, 40, 60]), f = R / 2, d0 = r(f + 5, f * 4, 5); const a = 1 / (1 / f - 1 / d0);
      return { q: `Un espejo cóncavo tiene radio de curvatura <b>${R} cm</b>. Un objeto está a <b>${d0} cm</b>. ¿A qué distancia del espejo se forma la imagen?`, a, u: 'cm', h: 'f = R/2 y luego 1/f = 1/dₒ + 1/dᵢ.',
        s: [`f = R/2 = ${f} cm`, `1/dᵢ = 1/${f} − 1/${d0} = ${n(1 / f - 1 / d0, 4)}`, `dᵢ = ${n(a)} cm`] }; }],
    ['3.4', 1, 'Rapidez de la luz en un medio', () => { const [m, ni] = pick([['agua', 1.33], ['vidrio', 1.5], ['diamante', 2.42], ['acrílico', 1.49]]); const a = 3 / ni;
      return { q: `¿A qué rapidez viaja la luz en el <b>${m}</b> (n = ${ni})? Escribe el resultado en unidades de 10⁸ m/s.`, a, u: '×10⁸ m/s', h: 'n = c/v ⇒ v = c/n.',
        s: [`v = c/n = 3×10⁸ / ${ni}`, `v = ${n(a)} ×10⁸ m/s`] }; }],
    ['3.4', 2, 'Ley de Snell', () => { const t1 = pick([20, 30, 40, 45, 50, 60]), [m, n2] = pick([['agua', 1.33], ['vidrio', 1.5], ['acrílico', 1.49]]); const a = deg(Math.asin(sin(t1) / n2));
      return { q: `Un rayo pasa del aire (n = 1) al <b>${m}</b> (n = ${n2}) con un ángulo de incidencia de <b>${t1}°</b>. ¿Cuál es el ángulo de refracción?`, a, u: '°', h: 'n₁·sen θ₁ = n₂·sen θ₂.',
        s: [`sen θ₂ = n₁·sen θ₁ / n₂ = 1 × sen ${t1}° / ${n2}`, `sen θ₂ = ${n(sin(t1) / n2, 4)}`, `θ₂ = ${n(a)}°`] }; }],
    ['3.5', 2, 'Ángulo crítico', () => { const [m, n1] = pick([['agua', 1.33], ['vidrio', 1.5], ['diamante', 2.42], ['fibra óptica', 1.46]]); const a = deg(Math.asin(1 / n1));
      return { q: `¿Cuál es el ángulo crítico para la luz que sale del <b>${m}</b> (n = ${n1}) hacia el aire?`, a, u: '°', h: 'sen θc = n₂/n₁, con n₂ = 1 (aire).',
        s: [`sen θc = 1 / ${n1} = ${n(1 / n1, 4)}`, `θc = ${n(a)}°`] }; }],
    ['3.6', 2, 'Lente convergente: distancia de la imagen', () => { const f = pick([5, 10, 15, 20]), d0 = r(f + 5, f * 4, 5); const a = 1 / (1 / f - 1 / d0);
      return { q: `Una lupa (lente convergente) tiene f = <b>${f} cm</b>. Un objeto se coloca a <b>${d0} cm</b>. ¿A qué distancia se forma la imagen?`, a, u: 'cm', h: '1/f = 1/dₒ + 1/dᵢ; despeja 1/dᵢ y saca el inverso.',
        s: [`1/dᵢ = 1/f − 1/dₒ = 1/${f} − 1/${d0}`, `1/dᵢ = ${n(1 / f - 1 / d0, 4)}`, `dᵢ = ${n(a)} cm`] }; }],
    ['3.6', 3, 'Aumento de una lente', () => { const f = pick([10, 15, 20]), d0 = r(f + 5, f * 3, 5); const di = 1 / (1 / f - 1 / d0), a = -di / d0;
      return { q: `Con una lente de f = <b>${f} cm</b> y un objeto a <b>${d0} cm</b>, ¿cuál es el aumento M? (negativo = imagen invertida)`, a, u: '', h: 'Calcula dᵢ y luego M = −dᵢ/dₒ.',
        s: [`dᵢ = 1/(1/${f} − 1/${d0}) = ${n(di)} cm`, `M = −dᵢ/dₒ = −${n(di)} / ${d0}`, `M = ${n(a)}`] }; }],
    ['3.7', 2, 'Frecuencia de un color', () => { const [col, lam] = pick([['rojo', 700], ['naranja', 620], ['amarillo', 580], ['verde', 530], ['azul', 470], ['violeta', 400]]); const a = C / (lam * 1e-9) / 1e14;
      return { q: `La luz <b>${col}</b> tiene λ ≈ <b>${lam} nm</b>. ¿Cuál es su frecuencia? Escribe el resultado en unidades de 10¹⁴ Hz.`, a, u: '×10¹⁴ Hz', h: 'f = c/λ con λ en metros.',
        s: [`f = c/λ = 3×10⁸ / (${lam}×10⁻⁹)`, `f = ${n(a)} ×10¹⁴ Hz`] }; }],
    ['3.8', 1, 'Dioptrías de unos lentes', () => { const f = pick([20, 25, 40, 50, 100, -25, -50, -100]); const a = 100 / f;
      return { q: `Unos lentes tienen distancia focal de <b>${f} cm</b>. ¿Cuál es su potencia en dioptrías?`, a, u: 'D', h: 'P = 1/f con f en metros.',
        s: [`f = ${f} cm = ${n(f / 100)} m`, `P = 1/f = 1/${n(f / 100)}`, `P = ${n(a)} D ${a < 0 ? '(divergente: corrige miopía)' : '(convergente: corrige hipermetropía)'}`] }; }],

    /* ---------- Tema 4: Termodinámica ---------- */
    ['4.1', 2, 'Mezcla de agua caliente y fría', () => { const m1 = r(1, 5), t1 = r(60, 90, 5), m2 = r(1, 5), t2 = r(10, 25, 5); const a = (m1 * t1 + m2 * t2) / (m1 + m2);
      return { q: `Mezclas <b>${m1} kg</b> de agua a <b>${t1} °C</b> con <b>${m2} kg</b> de agua a <b>${t2} °C</b>. ¿Cuál es la temperatura de equilibrio?`, a, u: '°C', h: 'Calor ganado = calor perdido; con la misma sustancia, c se cancela.',
        s: [`m₁c(T₁ − T) = m₂c(T − T₂)`, `T = (m₁T₁ + m₂T₂)/(m₁ + m₂) = (${m1}·${t1} + ${m2}·${t2}) / ${m1 + m2}`, `T = ${n(a)} °C`] }; }],
    ['4.2', 1, 'Celsius a kelvin', () => { const c = r(-40, 120, 5); const a = c + 273.15;
      return { q: `Convierte <b>${c} °C</b> a kelvin.`, a, u: 'K', h: 'K = °C + 273.15.',
        s: [`K = ${c} + 273.15`, `K = ${n(a)} K`] }; }],
    ['4.2', 1, 'Celsius a Fahrenheit', () => { const c = r(-20, 100, 5); const a = 1.8 * c + 32;
      return { q: `Un termómetro marca <b>${c} °C</b>. ¿Cuánto es en °F?`, a, u: '°F', h: '°F = (9/5)·°C + 32.',
        s: [`°F = 1.8 × ${c} + 32`, `°F = ${n(a)} °F`] }; }],
    ['4.3', 2, 'Dilatación de un riel de acero', () => { const L = r(10, 50, 5), dT = r(10, 40, 5); const a = 12e-6 * L * dT * 1000;
      return { q: `Un riel de acero (α = 12×10⁻⁶ /°C) mide <b>${L} m</b>. ¿Cuántos milímetros se alarga si su temperatura sube <b>${dT} °C</b>?`, a, u: 'mm', h: 'ΔL = α·L₀·ΔT; luego pasa de metros a milímetros.',
        s: [`ΔL = α·L₀·ΔT = 12×10⁻⁶ × ${L} × ${dT}`, `ΔL = ${n(a / 1000, 5)} m`, `ΔL = ${n(a)} mm`] }; }],
    ['4.4', 1, 'Calor para calentar agua', () => { const m = r(0.5, 5, 0.5), dT = r(10, 80, 5); const a = m * 4186 * dT / 1000;
      return { q: `¿Cuánto calor se necesita para calentar <b>${m} kg</b> de agua <b>${dT} °C</b>? Escribe el resultado en kJ. (c = 4186 J/kg·°C)`, a, u: 'kJ', h: 'Q = m·c·ΔT.',
        s: [`Q = m·c·ΔT = ${m} × 4186 × ${dT}`, `Q = ${n(a * 1000)} J`, `Q = ${n(a)} kJ`] }; }],
    ['4.4', 3, 'Metal caliente en agua (calorimetría)', () => { const mm = r(0.2, 1, 0.1), tm = r(80, 200, 10), mw = r(0.5, 2, 0.5), tw = r(15, 25, 5), cm = 900; const a = (mm * cm * tm + mw * 4186 * tw) / (mm * cm + mw * 4186);
      return { q: `Un bloque de aluminio (c = 900 J/kg·°C) de <b>${mm} kg</b> a <b>${tm} °C</b> se sumerge en <b>${mw} kg</b> de agua a <b>${tw} °C</b>. ¿Temperatura final?`, a, u: '°C', h: 'Calor perdido por el metal = calor ganado por el agua.',
        s: [`m_m·c_m(T_m − T) = m_a·c_a(T − T_a)`, `T = (${mm}·900·${tm} + ${mw}·4186·${tw}) / (${mm}·900 + ${mw}·4186)`, `T = ${n(a)} °C`] }; }],
    ['4.5', 1, 'Calor para derretir hielo', () => { const m = r(0.2, 5, 0.2); const a = m * 334;
      return { q: `¿Cuánto calor se necesita para fundir <b>${m} kg</b> de hielo a 0 °C? (L<sub>f</sub> = 334 kJ/kg)`, a, u: 'kJ', h: 'Durante el cambio de fase: Q = m·L.',
        s: [`Q = m·Lf = ${m} × 334`, `Q = ${n(a)} kJ`] }; }],
    ['4.5', 3, 'De hielo a agua tibia', () => { const m = r(0.5, 3, 0.5), T = r(10, 50, 10); const q1 = m * 334, q2 = m * 4.186 * T, a = q1 + q2;
      return { q: `¿Cuánto calor se necesita para convertir <b>${m} kg</b> de hielo a 0 °C en agua a <b>${T} °C</b>? (Lf = 334 kJ/kg, c = 4.186 kJ/kg·°C)`, a, u: 'kJ', h: 'Suma dos etapas: fundir y luego calentar.',
        s: [`Fundir: Q₁ = m·Lf = ${m} × 334 = ${n(q1)} kJ`, `Calentar: Q₂ = m·c·ΔT = ${m} × 4.186 × ${T} = ${n(q2)} kJ`, `Q = Q₁ + Q₂ = ${n(a)} kJ`] }; }],
    ['4.6', 3, 'Calor que se escapa por una ventana', () => { const A = r(1, 3, 0.5), dT = r(10, 25, 5), L = pick([0.004, 0.005, 0.006]); const a = 0.8 * A * dT / L;
      return { q: `Una ventana de vidrio (k = 0.8 W/m·°C) de <b>${A} m²</b> y <b>${L * 1000} mm</b> de grosor separa <b>${dT} °C</b> de diferencia. ¿Cuántos watts de calor pasan por conducción?`, a, u: 'W', h: 'Q/t = k·A·ΔT / L con L en metros.',
        s: [`Q/t = k·A·ΔT / L`, `Q/t = 0.8 × ${A} × ${dT} / ${L}`, `Q/t = ${n(a)} W`] }; }],
    ['4.7', 2, 'Presión de un gas ideal', () => { const nm = r(0.5, 3, 0.5), T = r(10, 60, 10), V = pick([10, 20, 25, 50]); const a = nm * 8.314 * (T + 273.15) / (V / 1000) / 1000;
      return { q: `<b>${nm} mol</b> de gas ocupan <b>${V} L</b> a <b>${T} °C</b>. ¿Qué presión ejercen? Escribe el resultado en kPa.`, a, u: 'kPa', h: 'P = nRT/V con T en kelvin y V en m³.',
        s: [`T = ${T} + 273.15 = ${n(T + 273.15)} K; V = ${V} L = ${V / 1000} m³`, `P = ${nm} × 8.314 × ${n(T + 273.15)} / ${V / 1000}`, `P = ${n(a * 1000)} Pa = ${n(a)} kPa`] }; }],
    ['4.7', 2, 'Globo que se calienta (ley de Charles)', () => { const V1 = r(1, 5, 0.5), t1 = r(0, 20, 5), t2 = r(50, 100, 10); const a = V1 * (t2 + 273.15) / (t1 + 273.15);
      return { q: `Un globo tiene <b>${V1} L</b> a <b>${t1} °C</b>. Si se calienta a <b>${t2} °C</b> a presión constante, ¿cuál es su nuevo volumen?`, a, u: 'L', h: 'V₁/T₁ = V₂/T₂ con temperaturas en kelvin.',
        s: [`T₁ = ${n(t1 + 273.15)} K, T₂ = ${n(t2 + 273.15)} K`, `V₂ = V₁·T₂/T₁ = ${V1} × ${n(t2 + 273.15)} / ${n(t1 + 273.15)}`, `V₂ = ${n(a)} L`] }; }],
    ['4.8', 1, 'Primera ley de la termodinámica', () => { const Q = r(200, 2000, 100), W = r(50, 800, 50); const a = Q - W;
      return { q: `Un gas recibe <b>${Q} J</b> de calor y realiza <b>${W} J</b> de trabajo sobre el pistón. ¿Cuánto cambia su energía interna?`, a, u: 'J', h: 'ΔU = Q − W (Q recibido positivo, W hecho por el gas positivo).',
        s: [`ΔU = Q − W`, `ΔU = ${Q} − ${W}`, `ΔU = ${a} J`] }; }],
    ['4.9', 2, 'Eficiencia de Carnot', () => { const th = r(200, 600, 50), tc = r(10, 50, 10); const a = (1 - (tc + 273.15) / (th + 273.15)) * 100;
      return { q: `Una máquina térmica trabaja entre <b>${th} °C</b> y <b>${tc} °C</b>. ¿Cuál es su eficiencia máxima (Carnot) en porcentaje?`, a, u: '%', h: 'e = 1 − Tc/Th, con temperaturas en kelvin.',
        s: [`Th = ${n(th + 273.15)} K, Tc = ${n(tc + 273.15)} K`, `e = 1 − ${n(tc + 273.15)} / ${n(th + 273.15)} = ${n(a / 100, 4)}`, `e = ${n(a)} %`] }; }],
    ['4.9', 2, 'Trabajo de un motor', () => { const Qh = r(1000, 5000, 500), e = pick([20, 25, 30, 35, 40]); const a = Qh * e / 100;
      return { q: `Un motor con eficiencia del <b>${e} %</b> recibe <b>${Qh} J</b> de calor por ciclo. ¿Cuánto trabajo útil entrega?`, a, u: 'J', h: 'W = e·Qh.',
        s: [`W = e·Qh = ${e / 100} × ${Qh}`, `W = ${n(a)} J (el resto se libera como calor)`] }; }],

    /* ---------- Tema 5: Electrostática ---------- */
    ['5.1', 2, 'Electrones transferidos', () => { const q = r(1, 50); const a = q * 1e-9 / 1.6e-19 / 1e9;
      return { q: `Al frotar un globo adquiere una carga de <b>−${q} nC</b>. ¿Cuántos electrones ganó? Escribe el resultado en unidades de 10⁹.`, a, u: '×10⁹ electrones', h: 'n = Q / e, con e = 1.6×10⁻¹⁹ C y 1 nC = 10⁻⁹ C.',
        s: [`n = Q/e = ${q}×10⁻⁹ / 1.6×10⁻¹⁹`, `n = ${n(a)} ×10⁹ electrones`] }; }],
    ['5.2', 2, 'Ley de Coulomb', () => { const q1 = r(1, 9), q2 = r(1, 9), d = r(5, 50, 5); const a = K * q1 * 1e-6 * q2 * 1e-6 / (d / 100) ** 2;
      return { q: `Dos cargas de <b>${q1} μC</b> y <b>${q2} μC</b> están separadas <b>${d} cm</b>. ¿Qué fuerza se ejercen?`, a, u: 'N', h: 'F = k·q₁·q₂/r², en coulombs y metros.',
        s: [`r = ${d / 100} m; q₁ = ${q1}×10⁻⁶ C; q₂ = ${q2}×10⁻⁶ C`, `F = 9×10⁹ × ${q1}×10⁻⁶ × ${q2}×10⁻⁶ / ${d / 100}²`, `F = ${n(a, 3)} N`] }; }],
    ['5.2', 1, 'Cambio de distancia en Coulomb', () => { const F = r(4, 80, 4), k = pick([2, 3, 4]); const a = F / (k * k);
      return { q: `Dos cargas se atraen con <b>${F} N</b>. Si la distancia entre ellas se hace <b>${k} veces</b> mayor, ¿cuál es la nueva fuerza?`, a, u: 'N', h: 'La fuerza va con 1/r²: divide entre el factor al cuadrado.',
        s: [`F' = F / ${k}²`, `F' = ${F} / ${k * k}`, `F' = ${n(a)} N`] }; }],
    ['5.3', 2, 'Campo de una carga puntual', () => { const q = r(1, 10), d = r(10, 100, 10); const a = K * q * 1e-6 / (d / 100) ** 2 / 1000;
      return { q: `¿Qué campo eléctrico produce una carga de <b>${q} μC</b> a <b>${d} cm</b> de distancia? Escribe el resultado en kN/C.`, a, u: 'kN/C', h: 'E = k·q/r².',
        s: [`E = 9×10⁹ × ${q}×10⁻⁶ / ${d / 100}²`, `E = ${n(a * 1000)} N/C`, `E = ${n(a)} kN/C`] }; }],
    ['5.3', 1, 'Fuerza en un campo eléctrico', () => { const E = r(100, 5000, 100), q = r(1, 20); const a = E * q * 1e-6 * 1000;
      return { q: `Una carga de <b>${q} μC</b> está en un campo uniforme de <b>${E} N/C</b>. ¿Qué fuerza recibe? Escribe el resultado en mN.`, a, u: 'mN', h: 'F = q·E.',
        s: [`F = q·E = ${q}×10⁻⁶ × ${E}`, `F = ${n(a / 1000, 5)} N = ${n(a)} mN`] }; }],
    ['5.4', 1, 'Trabajo para mover una carga', () => { const q = r(1, 10), V = pick([1.5, 9, 12, 24, 110, 220]); const a = q * V;
      return { q: `¿Cuánto trabajo se requiere para mover <b>${q} C</b> de carga a través de una diferencia de potencial de <b>${V} V</b>?`, a, u: 'J', h: 'W = q·ΔV.',
        s: [`W = q·ΔV = ${q} × ${V}`, `W = ${n(a)} J`] }; }],
    ['5.4', 2, 'Potencial de una carga puntual', () => { const q = r(1, 10), d = r(10, 100, 10); const a = K * q * 1e-9 / (d / 100);
      return { q: `¿Cuál es el potencial eléctrico a <b>${d} cm</b> de una carga de <b>${q} nC</b>?`, a, u: 'V', h: 'V = k·q/r (sin elevar r al cuadrado).',
        s: [`V = k·q/r = 9×10⁹ × ${q}×10⁻⁹ / ${d / 100}`, `V = ${n(a)} V`] }; }],
    ['5.5', 1, 'Carga de un capacitor', () => { const Cc = pick([10, 22, 47, 100, 220, 470]), V = pick([5, 9, 12, 16, 25]); const a = Cc * V;
      return { q: `Un capacitor de <b>${Cc} μF</b> se conecta a <b>${V} V</b>. ¿Cuánta carga almacena? Escribe el resultado en μC.`, a, u: 'μC', h: 'Q = C·V.',
        s: [`Q = C·V = ${Cc} μF × ${V} V`, `Q = ${a} μC`] }; }],
    ['5.5', 2, 'Energía de un capacitor', () => { const Cc = pick([100, 220, 470, 1000]), V = pick([5, 9, 12, 25, 50]); const a = 0.5 * Cc * 1e-6 * V * V * 1000;
      return { q: `¿Cuánta energía guarda un capacitor de <b>${Cc} μF</b> cargado a <b>${V} V</b>? Escribe el resultado en mJ.`, a, u: 'mJ', h: 'U = ½·C·V².',
        s: [`U = ½ × ${Cc}×10⁻⁶ × ${V}²`, `U = ${n(a / 1000, 5)} J = ${n(a)} mJ`] }; }],

    /* ---------- Tema 6: Electrodinámica ---------- */
    ['6.1', 1, 'Intensidad de corriente', () => { const Q = r(10, 600, 10), t = r(5, 120, 5); const a = Q / t;
      return { q: `Por un cable pasan <b>${Q} C</b> de carga en <b>${t} s</b>. ¿Cuál es la corriente?`, a, u: 'A', h: 'I = Q/t.',
        s: [`I = Q/t = ${Q} / ${t}`, `I = ${n(a)} A`] }; }],
    ['6.1', 1, 'Carga que pasa por un foco', () => { const I = r(0.1, 2, 0.1), m = r(1, 30); const a = I * m * 60;
      return { q: `Un foco consume <b>${I} A</b> durante <b>${m} minutos</b>. ¿Cuánta carga pasa por él?`, a, u: 'C', h: 'Q = I·t con t en segundos.',
        s: [`t = ${m} × 60 = ${m * 60} s`, `Q = I·t = ${I} × ${m * 60}`, `Q = ${n(a)} C`] }; }],
    ['6.2', 1, 'Ley de Ohm: corriente', () => { const V = pick([1.5, 3, 5, 9, 12, 24, 120]), R = pick([10, 20, 50, 100, 220, 470, 1000]); const a = V / R * 1000;
      return { q: `Una resistencia de <b>${R} Ω</b> se conecta a <b>${V} V</b>. ¿Qué corriente circula? Escribe el resultado en mA.`, a, u: 'mA', h: 'I = V/R.',
        s: [`I = V/R = ${V} / ${R}`, `I = ${n(a / 1000, 5)} A = ${n(a)} mA`] }; }],
    ['6.2', 1, 'Ley de Ohm: resistencia', () => { const V = pick([6, 9, 12, 24, 120]), I = pick([0.1, 0.2, 0.5, 1, 2, 3]); const a = V / I;
      return { q: `Un aparato toma <b>${I} A</b> conectado a <b>${V} V</b>. ¿Cuál es su resistencia?`, a, u: 'Ω', h: 'R = V/I.',
        s: [`R = V/I = ${V} / ${I}`, `R = ${n(a)} Ω`] }; }],
    ['6.3', 2, 'Resistencia de un cable de cobre', () => { const L = r(10, 200, 10), A = pick([0.5, 0.75, 1, 1.5, 2.5]); const a = 1.7e-8 * L / (A * 1e-6);
      return { q: `¿Qué resistencia tiene un cable de cobre (ρ = 1.7×10⁻⁸ Ω·m) de <b>${L} m</b> de largo y <b>${A} mm²</b> de sección?`, a, u: 'Ω', h: 'R = ρ·L/A con A en m² (1 mm² = 10⁻⁶ m²).',
        s: [`A = ${A} mm² = ${A}×10⁻⁶ m²`, `R = 1.7×10⁻⁸ × ${L} / ${A}×10⁻⁶`, `R = ${n(a, 3)} Ω`] }; }],
    ['6.4', 1, 'Potencia de una plancha', () => { const V = 127, R = pick([10, 12, 15, 20, 25]); const a = V * V / R;
      return { q: `Una plancha tiene una resistencia de <b>${R} Ω</b> y se conecta a <b>${V} V</b>. ¿Qué potencia consume?`, a, u: 'W', h: 'P = V²/R.',
        s: [`P = V²/R = ${V}² / ${R} = ${V * V} / ${R}`, `P = ${n(a)} W`] }; }],
    ['6.4', 2, 'Costo de la luz', () => { const P = pick([60, 100, 1000, 1500, 2000]), h = r(1, 8), dias = 30, precio = pick([1, 1.5, 2, 3]); const kwh = P / 1000 * h * dias, a = kwh * precio;
      return { q: `Un aparato de <b>${P} W</b> se usa <b>${h} h</b> al día durante <b>30 días</b>. Si el kWh cuesta <b>$${precio}</b>, ¿cuánto se paga?`, a, u: '$', h: 'E = P·t en kWh; costo = E × precio.',
        s: [`E = ${P / 1000} kW × ${h} h × 30 = ${n(kwh)} kWh`, `Costo = ${n(kwh)} × $${precio}`, `Costo = $${n(a)}`] }; }],
    ['6.5', 1, 'Resistencias en serie', () => { const a1 = r(10, 100, 10), b1 = r(10, 100, 10), c1 = r(10, 100, 10); const a = a1 + b1 + c1;
      return { q: `Tres resistencias de <b>${a1} Ω</b>, <b>${b1} Ω</b> y <b>${c1} Ω</b> están en serie. ¿Cuál es la resistencia equivalente?`, a, u: 'Ω', h: 'En serie se suman.',
        s: [`Req = ${a1} + ${b1} + ${c1}`, `Req = ${a} Ω`] }; }],
    ['6.5', 2, 'Dos resistencias en paralelo', () => { const a1 = pick([10, 20, 30, 40, 60]), b1 = pick([10, 20, 30, 60, 120]); const a = a1 * b1 / (a1 + b1);
      return { q: `Dos resistencias de <b>${a1} Ω</b> y <b>${b1} Ω</b> están en paralelo. ¿Cuál es la resistencia equivalente?`, a, u: 'Ω', h: '1/Req = 1/R₁ + 1/R₂, o bien Req = R₁R₂/(R₁ + R₂).',
        s: [`Req = R₁·R₂ / (R₁ + R₂)`, `Req = ${a1} × ${b1} / (${a1} + ${b1})`, `Req = ${n(a)} Ω`] }; }],
    ['6.5', 3, 'Corriente total en paralelo', () => { const V = pick([6, 9, 12, 24]), a1 = pick([6, 12, 24]), b1 = pick([4, 8, 12]); const a = V / a1 + V / b1;
      return { q: `Una batería de <b>${V} V</b> alimenta dos focos en paralelo de <b>${a1} Ω</b> y <b>${b1} Ω</b>. ¿Qué corriente total entrega la batería?`, a, u: 'A', h: 'En paralelo cada foco recibe todo el voltaje; suma las corrientes.',
        s: [`I₁ = ${V}/${a1} = ${n(V / a1)} A`, `I₂ = ${V}/${b1} = ${n(V / b1)} A`, `I = I₁ + I₂ = ${n(a)} A`] }; }],
    ['6.6', 1, 'Ley de nodos', () => { const i1 = r(0.5, 5, 0.5), i2 = r(0.5, 5, 0.5); const a = i1 + i2;
      return { q: `A un nodo llegan <b>${i1} A</b> y <b>${i2} A</b> por dos cables, y sale toda la corriente por un tercero. ¿Cuánta corriente sale?`, a, u: 'A', h: 'Corriente que entra = corriente que sale.',
        s: [`ΣI entra = ΣI sale`, `I₃ = ${i1} + ${i2} = ${n(a)} A`] }; }],
    ['6.6', 2, 'Ley de mallas', () => { const V = pick([9, 12, 24]), R1 = pick([10, 20, 30]), R2 = pick([20, 40, 60]); const I = V / (R1 + R2), a = I * R2;
      return { q: `En una malla, una fuente de <b>${V} V</b> alimenta en serie <b>R₁ = ${R1} Ω</b> y <b>R₂ = ${R2} Ω</b>. ¿Qué voltaje cae en R₂?`, a, u: 'V', h: 'ΣV = 0 en la malla: V = I·R₁ + I·R₂.',
        s: [`${V} − I·${R1} − I·${R2} = 0 ⇒ I = ${V}/${R1 + R2} = ${n(I, 4)} A`, `V₂ = I·R₂ = ${n(I, 4)} × ${R2}`, `V₂ = ${n(a)} V`] }; }],

    /* ---------- Tema 7: Electromagnetismo ---------- */
    ['7.1', 1, 'Polos de un imán', () => pick([
      { q: 'Partes un imán de barra exactamente a la mitad. ¿Qué obtienes?', o: ['Un polo norte y un polo sur separados', 'Dos imanes, cada uno con norte y sur', 'Dos pedazos sin magnetismo'], a: 1, s: ['No existen polos magnéticos aislados: cada pedazo forma un nuevo imán completo.'] },
      { q: '¿Cuál de estos materiales es atraído fuertemente por un imán?', o: ['Aluminio', 'Cobre', 'Hierro'], a: 2, s: ['El hierro es ferromagnético; el aluminio y el cobre no lo son.'] },
      { q: 'Acercas el polo norte de un imán al polo norte de otro. ¿Qué pasa?', o: ['Se repelen', 'Se atraen', 'No pasa nada'], a: 0, s: ['Polos iguales se repelen y polos opuestos se atraen.'] }])],
    ['7.2', 1, 'La brújula y la Tierra', () => pick([
      { q: 'El polo norte de la aguja de una brújula apunta hacia…', o: ['El polo norte magnético, que es un polo norte', 'El norte geográfico, donde hay un polo sur magnético', 'El Sol'], a: 1, s: ['El norte de la aguja es atraído por un polo sur magnético, ubicado cerca del norte geográfico.'] },
      { q: '¿Qué protege a la Tierra del viento solar y produce las auroras?', o: ['La capa de ozono', 'El campo magnético terrestre', 'La gravedad de la Luna'], a: 1, s: ['El campo magnético desvía las partículas cargadas hacia los polos, donde chocan con el aire y brillan.'] }])],
    ['7.3', 2, 'Campo de un cable recto', () => { const I = r(1, 20), d = r(1, 10); const a = MU0 * I / (2 * Math.PI * d / 100) * 1e6;
      return { q: `Un cable recto lleva <b>${I} A</b>. ¿Qué campo magnético produce a <b>${d} cm</b>? Escribe el resultado en μT.`, a, u: 'μT', h: 'B = μ₀·I / (2π·r), con μ₀ = 4π×10⁻⁷ T·m/A.',
        s: [`B = 4π×10⁻⁷ × ${I} / (2π × ${d / 100})`, `B = 2×10⁻⁷ × ${I} / ${d / 100}`, `B = ${n(a)} μT`] }; }],
    ['7.4', 2, 'Fuerza sobre un cable con corriente', () => { const B = pick([0.1, 0.2, 0.3, 0.5]), I = r(1, 10), L = r(0.1, 1, 0.1), t = pick([30, 60, 90]); const a = B * I * L * sin(t);
      return { q: `Un cable de <b>${L} m</b> con <b>${I} A</b> está en un campo de <b>${B} T</b>, formando <b>${t}°</b> con el campo. ¿Qué fuerza recibe?`, a, u: 'N', h: 'F = B·I·L·sen θ.',
        s: [`F = B·I·L·sen θ = ${B} × ${I} × ${L} × sen ${t}°`, `F = ${n(a, 3)} N`] }; }],
    ['7.5', 2, 'Voltaje inducido (Faraday)', () => { const N = pick([50, 100, 200, 500]), B = pick([0.1, 0.2, 0.4, 0.5]), A = pick([0.01, 0.02, 0.05]), t = pick([0.1, 0.2, 0.5]); const a = N * B * A / t;
      return { q: `Una bobina de <b>${N} vueltas</b> y área <b>${A} m²</b> está en un campo de <b>${B} T</b> que se anula en <b>${t} s</b>. ¿Qué voltaje se induce?`, a, u: 'V', h: 'ε = N·ΔΦ/Δt, con Φ = B·A.',
        s: [`ΔΦ = B·A = ${B} × ${A} = ${n(B * A, 4)} Wb`, `ε = N·ΔΦ/Δt = ${N} × ${n(B * A, 4)} / ${t}`, `ε = ${n(a)} V`] }; }],
    ['7.6', 1, 'Ley de Lenz', () => pick([
      { q: 'Acercas el polo norte de un imán a una bobina. La corriente inducida crea en ese extremo de la bobina un polo…', o: ['Norte, para repeler al imán', 'Sur, para atraer al imán', 'Ninguno'], a: 0, s: ['La corriente inducida se opone al cambio: si el imán se acerca, la bobina lo repele con un polo igual.'] },
      { q: '¿Por qué un imán cae lento dentro de un tubo de cobre?', o: ['El cobre es magnético', 'Las corrientes inducidas en el tubo se oponen a su movimiento', 'El aire dentro del tubo lo frena'], a: 1, s: ['El imán en movimiento induce corrientes en el cobre que, por la ley de Lenz, frenan la caída.'] }])],
    ['7.7', 1, 'Transformador: voltaje de salida', () => { const Vp = pick([120, 127, 220, 13200]), Np = pick([500, 1000, 2000]), Ns = pick([50, 100, 200, 4000]); const a = Vp * Ns / Np;
      return { q: `Un transformador tiene <b>${Np}</b> vueltas en el primario y <b>${Ns}</b> en el secundario. Si entra <b>${Vp} V</b>, ¿qué voltaje sale?`, a, u: 'V', h: 'Vs/Vp = Ns/Np.',
        s: [`Vs = Vp·Ns/Np = ${Vp} × ${Ns} / ${Np}`, `Vs = ${n(a)} V ${Ns > Np ? '(elevador)' : '(reductor)'}`] }; }],
    ['7.7', 2, 'Transformador: corriente de salida', () => { const Vp = 120, Ip = pick([0.5, 1, 2]), Vs = pick([6, 12, 24]); const a = Vp * Ip / Vs;
      return { q: `Un cargador ideal toma <b>${Ip} A</b> de la red de <b>${Vp} V</b> y entrega <b>${Vs} V</b>. ¿Qué corriente entrega?`, a, u: 'A', h: 'En el ideal se conserva la potencia: Vp·Ip = Vs·Is.',
        s: [`P = Vp·Ip = ${Vp} × ${Ip} = ${n(Vp * Ip)} W`, `Is = P / Vs = ${n(Vp * Ip)} / ${Vs}`, `Is = ${n(a)} A`] }; }],
    ['7.8', 1, 'Eficiencia de un motor', () => { const Pin = r(500, 3000, 100), e = pick([70, 75, 80, 85, 90]); const Pout = Pin * e / 100;
      return { q: `Un motor consume <b>${Pin} W</b> y entrega <b>${n(Pout)} W</b> de potencia mecánica. ¿Cuál es su eficiencia en porcentaje?`, a: e, u: '%', h: 'e = P útil / P consumida × 100.',
        s: [`e = ${n(Pout)} / ${Pin} × 100`, `e = ${e} %`] }; }],
    ['7.9', 1, 'Longitud de onda de un horno de microondas', () => { const f = pick([2.45, 5, 5.8]); const a = C / (f * 1e9) * 100;
      return { q: `Un horno de microondas (o el wifi) trabaja a <b>${f} GHz</b>. ¿Cuál es la longitud de onda? Escribe el resultado en cm.`, a, u: 'cm', h: 'λ = c/f con f en hertz (1 GHz = 10⁹ Hz).',
        s: [`λ = 3×10⁸ / (${f}×10⁹) = ${n(a / 100, 4)} m`, `λ = ${n(a)} cm`] }; }]
  ];

  const items = L.map(([sub, lvl, t, g], i) => ({ id: 'p' + i, sub, tema: +sub.split('.')[0], lvl, t, g }));
  const ofTema = (id) => items.filter((x) => x.tema === id);
  const ofSub = (sid) => items.filter((x) => x.sub === sid);
  /* Acepta un error relativo del 2 % (o una centésima en valores pequeños) */
  const check = (val, a) => Math.abs(val - a) <= Math.max(Math.abs(a) * 0.02, 0.011);
  return { items, ofTema, ofSub, check, fmt: n };
})();

/* Tema 6: Electrodinámica */
TEMAS.push({
  id: 6, slug: 'electrodinamica', nombre: 'Electrodinámica', color: '#0B7285',
  frase: 'Cargas en movimiento: corriente, resistencias y circuitos.',
  proposito: `La electrodinámica estudia las <b>cargas eléctricas en movimiento</b>, es decir, la <b>corriente eléctrica</b>, y cómo se comporta en los circuitos. Su propósito es que entiendas y calcules lo que pasa en cualquier instalación o aparato: por qué un foco brilla, por qué se funde un fusible, cuánto gastas en el recibo de luz y cómo conectar dispositivos de forma segura. Es la base de toda la electrónica y la ingeniería eléctrica.`,
  objetivos: [
    'Definir corriente eléctrica e identificar corriente directa y alterna.',
    'Aplicar la ley de Ohm y calcular resistencias.',
    'Calcular potencia, energía y costo eléctrico.',
    'Resolver circuitos en serie, paralelo y con leyes de Kirchhoff.'
  ],
  subtemas: [
    {
      id: '6.1', t: 'Corriente eléctrica', v: ['t6-corriente'],
      intro: `<p>La <b>corriente eléctrica (I)</b> es el flujo de carga eléctrica a través de un conductor. Se mide en <b>amperes (A)</b>: 1 A equivale a 1 coulomb por segundo (unos 6.25 trillones de electrones cada segundo).</p>
      <p>Para que haya corriente se necesita un <b>circuito cerrado</b> y una <b>fuente de voltaje</b> (pila, generador) que “empuje” las cargas. Los electrones en realidad se mueven lentamente (milímetros por segundo), pero la señal eléctrica viaja casi a la velocidad de la luz.</p>
      <p>Por convención, la <b>corriente convencional</b> va de + a −, aunque los electrones vayan de − a +. Hay <b>corriente directa (CD)</b>, que fluye en un solo sentido (pilas), y <b>corriente alterna (CA)</b>, que cambia de sentido muchas veces por segundo (60 Hz en México, la de los enchufes).</p>`,
      prop: 'Entender qué es exactamente la electricidad que usamos todos los días.',
      vida: [
        'El cargador del celular convierte CA del enchufe en CD para la batería.',
        'Las pilas de un control remoto entregan corriente directa.',
        'Una corriente de solo 0.1 A a través del corazón puede ser mortal.',
        'Los fusibles y pastillas cortan la corriente si es excesiva.'
      ],
      formulas: [
        { n: 'Intensidad de corriente', f: `<i>I</i> = ${F('<i>q</i>', '<i>t</i>')}`,
          vars: [['I', 'Corriente eléctrica', 'A (ampere = C/s)'], ['q', 'Carga que pasa', 'C'], ['t', 'Tiempo', 's']] }
      ],
      ej: { p: 'Por un cable pasan 120 C en 1 minuto. ¿Qué corriente circula?', s: ['I = 120 C / 60 s'], r: 'I = 2 A' },
      dato: 'La “guerra de las corrientes” enfrentó a Edison (CD) y Tesla/Westinghouse (CA). Ganó la alterna para distribuir energía.'
    },
    {
      id: '6.2', t: 'Ley de Ohm', v: ['t6-ohm'],
      intro: `<p>Georg Simon Ohm descubrió que, en muchos materiales, <b>la corriente es directamente proporcional al voltaje e inversamente proporcional a la resistencia</b>. Si duplicas el voltaje, se duplica la corriente; si duplicas la resistencia, la corriente baja a la mitad.</p>
      <p>Analogía del agua: el <b>voltaje</b> es la presión que empuja, la <b>corriente</b> es el caudal que fluye y la <b>resistencia</b> es qué tan angosta es la tubería.</p>
      <p>Truco: el <b>triángulo de Ohm</b> con V arriba, I y R abajo. Tapa lo que buscas y ve la operación: V = I·R, I = V/R, R = V/I.</p>`,
      prop: 'Calcular cualquiera de las tres magnitudes básicas de un circuito conociendo las otras dos.',
      vida: [
        'Elegir la resistencia correcta para que un LED no se queme.',
        'Los electricistas calculan el calibre del cable según la corriente.',
        'Un multímetro aplica la ley de Ohm para medir resistencias.',
        'Una plancha con menor resistencia consume más corriente.'
      ],
      formulas: [
        { n: 'Ley de Ohm', f: '<i>V</i> = <i>I</i>·<i>R</i>',
          vars: [['V', 'Voltaje o diferencia de potencial', 'V (volt)'], ['I', 'Corriente', 'A (ampere)'], ['R', 'Resistencia', 'Ω (ohm)']] },
        { n: 'Despejes', f: `<i>I</i> = ${F('<i>V</i>', '<i>R</i>')} &nbsp;&nbsp; <i>R</i> = ${F('<i>V</i>', '<i>I</i>')}`, vars: [] }
      ],
      ej: { p: 'Un foco de 240 Ω se conecta a 120 V. ¿Qué corriente circula?', s: ['I = V/R = 120/240'], r: 'I = 0.5 A' },
      dato: 'La resistencia de tu piel seca es de unos 100,000 Ω, pero mojada baja a unos 1,000 Ω: por eso el agua y la electricidad son tan peligrosas.'
    },
    {
      id: '6.3', t: 'Resistencia eléctrica y resistividad', v: ['t6-resistividad'],
      intro: `<p>La <b>resistencia</b> es la oposición de un material al paso de la corriente: los electrones chocan con los átomos y pierden energía. Depende de cuatro factores: el <b>material</b> (resistividad ρ), la <b>longitud</b> (más largo, más resistencia), el <b>área de la sección</b> (más grueso, menos resistencia) y la <b>temperatura</b> (en metales, al calentarse aumenta).</p>
      <p>La <b>resistividad (ρ)</b> es una propiedad de cada material: plata 1.6×10⁻⁸ Ω·m, cobre 1.7×10⁻⁸, aluminio 2.8×10⁻⁸, nicromo 1.1×10⁻⁶ (usado en resistencias de calefactores).</p>
      <p>Los <b>superconductores</b>, enfriados a temperaturas muy bajas, tienen resistencia cero.</p>`,
      prop: 'Seleccionar materiales y calibres de cable adecuados para cada uso.',
      vida: [
        'Los cables son de cobre por su baja resistividad y buen precio.',
        'Los cables gruesos se usan para aparatos que consumen mucha corriente.',
        'Las resistencias de tostadores y secadoras son de nicromo.',
        'Los trenes de levitación magnética usan superconductores.'
      ],
      formulas: [
        { n: 'Resistencia de un conductor', f: `<i>R</i> = ρ·${F('<i>L</i>', '<i>A</i>')}`,
          vars: [['R', 'Resistencia', 'Ω'], ['ρ', 'Resistividad del material', 'Ω·m'], ['L', 'Longitud', 'm'], ['A', 'Área de la sección transversal', 'm²']] }
      ],
      ej: { p: 'Un cable de cobre de 100 m tiene 1 mm² de sección (1×10⁻⁶ m²). ¿Resistencia?', s: ['R = 1.7×10⁻⁸ · 100 / 1×10⁻⁶'], r: 'R = 1.7 Ω' },
      dato: 'Las bandas de colores de una resistencia indican su valor: negro 0, café 1, rojo 2, naranja 3, amarillo 4, verde 5…'
    },
    {
      id: '6.4', t: 'Potencia eléctrica y efecto Joule', v: ['t6-potencia'],
      intro: `<p>La <b>potencia eléctrica</b> es la rapidez con la que un aparato transforma energía eléctrica en otra forma (luz, calor, movimiento). Se mide en <b>watts (W)</b>. Un foco LED de 9 W ilumina como uno incandescente de 60 W porque desperdicia mucho menos en calor.</p>
      <p>El <b>efecto Joule</b> es el calentamiento de un conductor cuando pasa corriente: los choques de los electrones generan calor. Es útil en planchas, hornos y regaderas eléctricas, pero es una pérdida en cables y motores.</p>
      <p>La <b>energía</b> consumida es potencia por tiempo. La CFE cobra en <b>kilowatt-hora (kWh)</b>: la energía de un aparato de 1000 W funcionando 1 hora.</p>`,
      prop: 'Calcular el consumo y el costo de la electricidad, y prevenir sobrecalentamientos.',
      vida: [
        'El recibo de luz se calcula en kWh consumidos.',
        'Un microondas de 1200 W usado 10 min consume 0.2 kWh.',
        'Los fusibles se funden por efecto Joule cuando la corriente es excesiva.',
        'Las regaderas eléctricas calientan el agua con resistencias.'
      ],
      formulas: [
        { n: 'Potencia eléctrica', f: `<i>P</i> = <i>V</i>·<i>I</i> = <i>I</i>²·<i>R</i> = ${F('<i>V</i>²', '<i>R</i>')}`,
          vars: [['P', 'Potencia', 'W (watt)'], ['V', 'Voltaje', 'V'], ['I', 'Corriente', 'A'], ['R', 'Resistencia', 'Ω']] },
        { n: 'Energía consumida', f: '<i>E</i> = <i>P</i>·<i>t</i>',
          vars: [['E', 'Energía', 'J o kWh'], ['t', 'Tiempo', 's o h']] },
        { n: 'Calor por efecto Joule', f: '<i>Q</i> = <i>I</i>²·<i>R</i>·<i>t</i>',
          vars: [['Q', 'Calor generado', 'J']] }
      ],
      ej: { p: 'Una TV de 100 W está encendida 5 h diarias durante 30 días. Si el kWh cuesta $1.20, ¿cuánto cuesta?',
        s: ['E = 0.1 kW · 5 h · 30 = 15 kWh', 'Costo = 15 · 1.20'], r: '$18.00 al mes' },
      dato: 'Los aparatos en “modo espera” pueden representar hasta el 10% del consumo de una casa.'
    },
    {
      id: '6.5', t: 'Circuitos en serie y en paralelo', v: ['t6-circuitos'],
      intro: `<p>En un circuito en <b>serie</b> los componentes van uno tras otro en un solo camino: la <b>corriente es la misma</b> en todos, el <b>voltaje se reparte</b> y las resistencias <b>se suman</b>. Si un foco se funde, se apagan todos (como las series navideñas antiguas).</p>
      <p>En un circuito en <b>paralelo</b> cada componente tiene su propio camino: el <b>voltaje es el mismo</b> en todos, la <b>corriente se reparte</b> y la resistencia equivalente es <b>menor que la menor</b> de ellas. Si un aparato se apaga, los demás siguen funcionando: así está cableada tu casa.</p>
      <p>Los circuitos <b>mixtos</b> combinan ambos: se resuelven reduciendo por partes.</p>`,
      prop: 'Diseñar y analizar las conexiones de aparatos, focos y componentes.',
      vida: [
        'Las instalaciones de casa están en paralelo: todos reciben 127 V.',
        'Las series de luces de Navidad clásicas estaban en serie.',
        'Las pilas de una linterna se conectan en serie para sumar voltaje.',
        'Los interruptores van en serie con el foco que controlan.'
      ],
      formulas: [
        { n: 'Resistencia equivalente en serie', f: '<i>R<sub>eq</sub></i> = <i>R</i>₁ + <i>R</i>₂ + <i>R</i>₃ + …',
          vars: [['R<sub>eq</sub>', 'Resistencia equivalente', 'Ω']] },
        { n: 'Resistencia equivalente en paralelo', f: `${F('1', '<i>R<sub>eq</sub></i>')} = ${F('1', '<i>R</i>₁')} + ${F('1', '<i>R</i>₂')} + ${F('1', '<i>R</i>₃')} + …`,
          vars: [] },
        { n: 'Dos resistencias en paralelo', f: `<i>R<sub>eq</sub></i> = ${F('<i>R</i>₁·<i>R</i>₂', '<i>R</i>₁ + <i>R</i>₂')}`, vars: [] }
      ],
      ej: { p: 'Dos resistencias de 6 Ω y 3 Ω se conectan a 12 V. Calcula Req y la corriente total en serie y en paralelo.',
        s: ['Serie: Req = 6 + 3 = 9 Ω; I = 12/9 = 1.33 A', 'Paralelo: Req = (6·3)/(6+3) = 2 Ω; I = 12/2 = 6 A'], r: 'En paralelo circula mucha más corriente.' },
      dato: 'Conectar demasiados aparatos en paralelo a un mismo contacto suma corrientes y puede sobrecalentar el cable.'
    },
    {
      id: '6.6', t: 'Leyes de Kirchhoff', v: ['t6-kirchhoff'],
      intro: `<p>Gustav Kirchhoff formuló dos leyes para resolver circuitos complejos con varias fuentes y mallas.</p>
      <p><b>Ley de nodos (corrientes):</b> la suma de corrientes que entran a un nodo es igual a la suma de las que salen. Es la conservación de la carga: la carga no se acumula en un punto.</p>
      <p><b>Ley de mallas (voltajes):</b> la suma de las subidas y caídas de voltaje en cualquier camino cerrado es cero. Es la conservación de la energía: lo que la pila da, las resistencias lo consumen.</p>
      <p>Método: 1) asigna corrientes con sentido supuesto; 2) escribe ecuaciones de nodos; 3) escribe ecuaciones de mallas; 4) resuelve el sistema. Si una corriente sale negativa, solo fluía al revés.</p>`,
      prop: 'Resolver cualquier circuito, por complejo que sea.',
      vida: [
        'Diseño de tarjetas electrónicas de computadoras y celulares.',
        'Análisis de redes eléctricas de ciudades.',
        'Simuladores de circuitos usan estas leyes internamente.',
        'Diagnóstico de fallas en tableros eléctricos.'
      ],
      formulas: [
        { n: 'Ley de nodos', f: 'Σ<i>I</i><sub>entran</sub> = Σ<i>I</i><sub>salen</sub>',
          vars: [['I', 'Corrientes en el nodo', 'A']] },
        { n: 'Ley de mallas', f: 'Σ<i>V</i> = 0 &nbsp; (en un lazo cerrado)',
          vars: [['V', 'Voltajes de fuentes (+) y caídas I·R (−)', 'V']] }
      ],
      ej: { p: 'A un nodo entran 5 A y 3 A, y sale una corriente de 2 A y otra desconocida. ¿Cuánto vale?', s: ['5 + 3 = 2 + I', 'I = 8 − 2'], r: 'I = 6 A (saliendo).' },
      dato: 'Kirchhoff formuló sus leyes en 1845, cuando todavía era estudiante.'
    }
  ],
  memo: [
    ['V = I·R', 'Ley de Ohm'],
    ['I = q/t', 'Corriente eléctrica'],
    ['P = V·I', 'Potencia eléctrica'],
    ['R = ρL/A', 'Resistividad'],
    ['Req = R₁ + R₂', 'Resistencias en serie'],
    ['ΣI entra = ΣI sale', 'Ley de nodos']
  ],
  vf: [
    ['La corriente se mide en volts.', false, 'Se mide en amperes; el voltaje en volts.'],
    ['En serie, la corriente es la misma en todos los elementos.', true, 'Solo hay un camino.'],
    ['En paralelo, la resistencia equivalente es mayor que cada resistencia.', false, 'Es menor que la menor de ellas.'],
    ['Un cable más largo tiene mayor resistencia.', true, 'R = ρL/A.'],
    ['El kWh es una unidad de energía.', true, '1 kWh = 3.6 millones de joules.'],
    ['Las casas tienen sus contactos conectados en serie.', false, 'En paralelo, para que todos reciban el mismo voltaje.'],
    ['El efecto Joule convierte energía eléctrica en calor.', true, 'Por los choques de los electrones.'],
    ['La corriente alterna cambia de sentido periódicamente.', true, 'En México, 60 veces por segundo.']
  ],
  clasif: {
    titulo: '¿Serie o paralelo?',
    cats: ['Serie', 'Paralelo'],
    items: [['La corriente es igual en todos', 0], ['El voltaje es igual en todos', 1], ['Si uno falla, todos se apagan', 0], ['Instalación de una casa', 1], ['Las resistencias se suman', 0], ['La corriente se reparte', 1], ['Pilas de una linterna', 0], ['Req menor que la menor', 1]]
  },
  examen: [
    { q: 'La unidad de la corriente eléctrica es:', o: ['Volt', 'Ohm', 'Ampere', 'Watt'], a: 2, e: '1 A = 1 C/s.' },
    { q: 'Una resistencia de 10 Ω con 2 A tiene un voltaje de:', o: ['5 V', '12 V', '20 V', '0.2 V'], a: 2, e: 'V = IR = 2·10 = 20 V.' },
    { q: 'Un aparato de 127 V consume 5 A. Su potencia es:', o: ['25.4 W', '635 W', '132 W', '122 W'], a: 1, e: 'P = VI = 127·5 = 635 W.' },
    { q: 'Tres resistencias de 4 Ω en serie dan:', o: ['4 Ω', '12 Ω', '1.33 Ω', '64 Ω'], a: 1, e: 'Req = 4 + 4 + 4 = 12 Ω.' },
    { q: 'Dos resistencias de 10 Ω en paralelo dan:', o: ['20 Ω', '10 Ω', '5 Ω', '100 Ω'], a: 2, e: '(10·10)/(10+10) = 5 Ω.' },
    { q: 'En un circuito en paralelo, ¿qué es igual en todas las ramas?', o: ['La corriente', 'El voltaje', 'La resistencia', 'La potencia'], a: 1, e: 'Todas las ramas están conectadas a los mismos dos puntos.' },
    { q: 'Si duplicas la longitud de un cable, su resistencia:', o: ['Se reduce a la mitad', 'Se duplica', 'No cambia', 'Se cuadruplica'], a: 1, e: 'R es proporcional a L.' },
    { q: 'Un foco de 60 W encendido 10 h consume:', o: ['0.6 kWh', '6 kWh', '600 kWh', '0.06 kWh'], a: 0, e: '0.06 kW · 10 h = 0.6 kWh.' },
    { q: 'La ley de nodos de Kirchhoff se basa en la conservación de:', o: ['La energía', 'La carga', 'El momento', 'La masa'], a: 1, e: 'La carga no se acumula en un nodo.' },
    { q: 'La corriente en los enchufes de México es:', o: ['Directa de 12 V', 'Alterna de 127 V a 60 Hz', 'Directa de 220 V', 'Alterna de 50 V'], a: 1, e: 'CA de unos 127 V y 60 Hz.' },
    { q: 'Por un conductor pasan 30 C en 10 s. La corriente es:', o: ['300 A', '3 A', '0.33 A', '40 A'], a: 1, e: 'I = q/t = 30/10 = 3 A.' },
    { q: '¿Qué material tiene la menor resistividad de estos?', o: ['Nicromo', 'Hierro', 'Cobre', 'Vidrio'], a: 2, e: 'El cobre es excelente conductor (solo lo supera la plata).' }
  ]
});

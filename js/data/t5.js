/* Tema 5: Electrostática */
TEMAS.push({
  id: 5, slug: 'electrostatica', nombre: 'Electrostática', color: '#A87A00',
  frase: 'Cargas en reposo: chispas, rayos y el cabello que se eriza.',
  proposito: `La electrostática estudia las <b>cargas eléctricas en reposo</b> y las fuerzas, campos y energías que producen. Su propósito es explicar fenómenos como los toques al tocar una perilla, los rayos de una tormenta o por qué un globo frotado se pega a la pared, y dar las bases de tecnologías como las fotocopiadoras, las pantallas táctiles, los capacitores y los pararrayos.`,
  objetivos: [
    'Describir la carga eléctrica y las formas de electrizar un cuerpo.',
    'Calcular fuerzas eléctricas con la ley de Coulomb.',
    'Interpretar el campo eléctrico y el potencial eléctrico.',
    'Calcular la capacitancia y la energía de un capacitor.'
  ],
  subtemas: [
    {
      id: '5.1', t: 'Carga eléctrica y formas de electrización', v: ['t5-carga'],
      intro: `<p>La materia está hecha de átomos con <b>protones</b> (carga +), <b>neutrones</b> (sin carga) y <b>electrones</b> (carga −). Normalmente un objeto es <b>neutro</b>: tiene igual número de protones y electrones. Se <b>electriza</b> cuando gana electrones (queda negativo) o los pierde (queda positivo). Los protones no se mueven: solo se transfieren electrones.</p>
      <p><b>Ley fundamental:</b> cargas iguales se <b>repelen</b> y cargas opuestas se <b>atraen</b>. La carga se <b>conserva</b> (no se crea ni se destruye) y está <b>cuantizada</b>: siempre es múltiplo de la carga del electrón, e = 1.6×10⁻¹⁹ C.</p>
      <p>Formas de electrizar: <b>frotamiento</b> (un material le roba electrones a otro), <b>contacto</b> (un cuerpo cargado comparte su carga al tocar a otro) e <b>inducción</b> (un cuerpo cargado acerca y reacomoda las cargas de otro sin tocarlo). Los <b>conductores</b> (metales) dejan mover los electrones; los <b>aislantes</b> (plástico, vidrio, madera seca) no.</p>`,
      prop: 'Entender el origen de todos los fenómenos eléctricos.',
      vida: [
        'Toques al bajar del auto o al tocar una perilla en días secos.',
        'Un globo frotado en el cabello se pega a la pared.',
        'La ropa sale de la secadora con estática.',
        'Las gasolineras tienen descargas a tierra para evitar chispas.'
      ],
      formulas: [
        { n: 'Cuantización de la carga', f: '<i>q</i> = <i>n</i>·<i>e</i>',
          vars: [['q', 'Carga total', 'C (coulomb)'], ['n', 'Número de electrones ganados o perdidos', 'entero'], ['e', 'Carga elemental 1.6×10⁻¹⁹', 'C']] }
      ],
      ej: { p: '¿Cuántos electrones debe ganar un cuerpo para tener −1 μC?', s: ['n = q/e = 1×10⁻⁶ / 1.6×10⁻¹⁹'], r: 'n = 6.25×10¹² electrones' },
      dato: 'Un coulomb es una carga enorme: un rayo transporta típicamente entre 5 y 30 C.'
    },
    {
      id: '5.2', t: 'Ley de Coulomb', v: ['t5-coulomb'],
      intro: `<p>Charles-Augustin de Coulomb midió en 1785 la fuerza entre cargas con una balanza de torsión. Su ley dice: <b>la fuerza entre dos cargas puntuales es directamente proporcional al producto de las cargas e inversamente proporcional al cuadrado de la distancia</b> que las separa.</p>
      <p>Si duplicas la distancia, la fuerza se reduce a la <b>cuarta parte</b>. Si duplicas una carga, la fuerza se duplica. La fuerza actúa sobre la línea que une las cargas: repulsiva si tienen el mismo signo y atractiva si son opuestas.</p>
      <p>Comparada con la gravedad, la fuerza eléctrica es <b>muchísimo más intensa</b>: entre un protón y un electrón es unas 10³⁹ veces mayor que su atracción gravitatoria.</p>`,
      prop: 'Calcular cuánto se atraen o repelen las cargas, desde átomos hasta nubes de tormenta.',
      vida: [
        'Mantiene unidos a los electrones con el núcleo del átomo.',
        'Las impresoras láser atraen el tóner con cargas.',
        'Los filtros electrostáticos atrapan polvo en chimeneas industriales.',
        'La pintura electrostática de autos se adhiere de forma uniforme.'
      ],
      formulas: [
        { n: 'Ley de Coulomb', f: `<i>F</i> = <i>k</i>·${F('|<i>q</i>₁·<i>q</i>₂|', '<i>r</i>²')}`,
          vars: [['F', 'Fuerza eléctrica', 'N'], ['k', 'Constante de Coulomb: 9×10⁹', 'N·m²/C²'], ['q₁, q₂', 'Cargas', 'C'], ['r', 'Distancia entre las cargas', 'm']] }
      ],
      ej: { p: 'Dos cargas de 2 μC y 3 μC están separadas 0.3 m. ¿Qué fuerza se ejercen?',
        s: ['F = 9×10⁹ · (2×10⁻⁶ · 3×10⁻⁶) / 0.3²', 'F = 9×10⁹ · 6×10⁻¹² / 0.09', 'F = 0.054/0.09'], r: 'F = 0.6 N, de repulsión (ambas positivas).' },
      dato: 'Al acercar dos cargas a la mitad de su distancia, la fuerza se multiplica por 4.'
    },
    {
      id: '5.3', t: 'Campo eléctrico', v: ['t5-campo'],
      intro: `<p>Una carga modifica el espacio a su alrededor creando un <b>campo eléctrico (E)</b>: una zona donde cualquier otra carga sentiría una fuerza. Se define como la fuerza que sentiría una pequeña carga de prueba positiva, dividida entre esa carga.</p>
      <p>Se representa con <b>líneas de campo</b>: salen de las cargas positivas y entran a las negativas; nunca se cruzan, y donde están más juntas el campo es más intenso. Entre dos placas paralelas con cargas opuestas el campo es <b>uniforme</b>.</p>
      <p>Dentro de un conductor en equilibrio el campo es cero: es la <b>jaula de Faraday</b>, que protege lo que está dentro.</p>`,
      prop: 'Describir la influencia eléctrica en el espacio sin necesidad de una segunda carga.',
      vida: [
        'El auto te protege de un rayo como jaula de Faraday.',
        'El microondas tiene una malla metálica en la puerta que bloquea las ondas.',
        'Los tiburones detectan campos eléctricos de sus presas.',
        'Las pantallas táctiles detectan cómo tu dedo altera un campo eléctrico.'
      ],
      formulas: [
        { n: 'Definición de campo eléctrico', f: `<i>E</i> = ${F('<i>F</i>', '<i>q</i>')}`,
          vars: [['E', 'Intensidad del campo eléctrico', 'N/C'], ['F', 'Fuerza sobre la carga de prueba', 'N'], ['q', 'Carga de prueba', 'C']] },
        { n: 'Campo de una carga puntual', f: `<i>E</i> = <i>k</i>·${F('<i>Q</i>', '<i>r</i>²')}`,
          vars: [['Q', 'Carga que crea el campo', 'C'], ['r', 'Distancia a la carga', 'm']] }
      ],
      ej: { p: '¿Qué campo crea una carga de 5 μC a 0.5 m?', s: ['E = 9×10⁹ · 5×10⁻⁶ / 0.5²', 'E = 45,000 / 0.25'], r: 'E = 180,000 N/C, apuntando hacia afuera.' },
      dato: 'El aire se vuelve conductor (chispa) cuando el campo supera unos 3 millones de N/C.'
    },
    {
      id: '5.4', t: 'Potencial eléctrico y voltaje', v: ['t5-potencial'],
      intro: `<p>Así como una piedra en lo alto tiene energía potencial gravitatoria, una carga en un campo eléctrico tiene <b>energía potencial eléctrica</b>. El <b>potencial eléctrico (V)</b> es esa energía por unidad de carga, y se mide en <b>volts (V)</b>: 1 V = 1 J/C.</p>
      <p>Lo que realmente importa es la <b>diferencia de potencial</b> o <b>voltaje</b> entre dos puntos: indica cuánta energía gana o pierde cada coulomb al moverse entre ellos. Una pila de 1.5 V da 1.5 J a cada coulomb que la atraviesa.</p>
      <p>Las cargas positivas se mueven “cuesta abajo” de mayor a menor potencial, igual que el agua baja de lo alto. En un campo uniforme, V = E·d.</p>`,
      prop: 'Medir la “presión eléctrica” que impulsa a las cargas: la base de pilas, enchufes y circuitos.',
      vida: [
        'Pilas AA (1.5 V), batería de auto (12 V), enchufe en México (127 V).',
        'Los pájaros se paran en un cable sin electrocutarse: no hay diferencia de potencial entre sus patas.',
        'Los desfibriladores aplican miles de volts al corazón.',
        'Las torres de alta tensión transportan energía a cientos de miles de volts.'
      ],
      formulas: [
        { n: 'Potencial de una carga puntual', f: `<i>V</i> = <i>k</i>·${F('<i>Q</i>', '<i>r</i>')}`,
          vars: [['V', 'Potencial eléctrico', 'V (volt = J/C)'], ['Q', 'Carga', 'C'], ['r', 'Distancia', 'm']] },
        { n: 'Trabajo para mover una carga', f: '<i>W</i> = <i>q</i>·Δ<i>V</i>',
          vars: [['W', 'Energía o trabajo', 'J'], ['q', 'Carga que se mueve', 'C'], ['ΔV', 'Diferencia de potencial', 'V']] },
        { n: 'Campo uniforme', f: '<i>V</i> = <i>E</i>·<i>d</i>',
          vars: [['E', 'Campo eléctrico', 'V/m = N/C'], ['d', 'Distancia entre placas', 'm']] }
      ],
      ej: { p: '¿Qué energía gana una carga de 2 C al atravesar una batería de 12 V?', s: ['W = q·ΔV = 2 · 12'], r: 'W = 24 J' },
      dato: 'Un rayo puede tener una diferencia de potencial de cientos de millones de volts.'
    },
    {
      id: '5.5', t: 'Capacitores y capacitancia', v: ['t5-capacitor'],
      intro: `<p>Un <b>capacitor</b> (o condensador) es un dispositivo que <b>almacena carga y energía eléctrica</b>. Está formado por dos placas conductoras separadas por un aislante llamado <b>dieléctrico</b>. Al conectarlo a una pila, una placa se carga + y la otra −.</p>
      <p>La <b>capacitancia (C)</b> indica cuánta carga guarda por cada volt. Se mide en <b>faradios (F)</b>, aunque en la práctica se usan μF, nF y pF. Aumenta si las placas son más grandes, si están más cerca o si el dieléctrico es mejor.</p>
      <p>A diferencia de una pila, un capacitor puede <b>descargarse casi instantáneamente</b>: ideal para flashes de cámara.</p>`,
      prop: 'Almacenar energía eléctrica y liberarla rápido; filtrar señales en todo aparato electrónico.',
      vida: [
        'El flash del celular o de una cámara.',
        'Las pantallas táctiles capacitivas detectan tu dedo.',
        'Los desfibriladores descargan un capacitor en el corazón.',
        'Todas las tarjetas electrónicas usan capacitores para estabilizar el voltaje.'
      ],
      formulas: [
        { n: 'Capacitancia', f: `<i>C</i> = ${F('<i>Q</i>', '<i>V</i>')}`,
          vars: [['C', 'Capacitancia', 'F (faradio)'], ['Q', 'Carga almacenada', 'C'], ['V', 'Voltaje entre placas', 'V']] },
        { n: 'Capacitor de placas paralelas', f: `<i>C</i> = ε·${F('<i>A</i>', '<i>d</i>')}`,
          vars: [['ε', 'Permitividad del dieléctrico (vacío: 8.85×10⁻¹²)', 'F/m'], ['A', 'Área de las placas', 'm²'], ['d', 'Separación', 'm']] },
        { n: 'Energía almacenada', f: `<i>U</i> = ${F('1', '2')}<i>C</i>·<i>V</i>²`,
          vars: [['U', 'Energía', 'J']] }
      ],
      ej: { p: 'Un capacitor de 100 μF se conecta a 9 V. ¿Carga y energía?', s: ['Q = C·V = 100×10⁻⁶ · 9 = 9×10⁻⁴ C', 'U = ½ · 100×10⁻⁶ · 9² = 4.05×10⁻³ J'], r: 'Q = 0.9 mC y U ≈ 4 mJ' },
      dato: 'Los supercapacitores pueden almacenar miles de faradios y ya se usan en autobuses eléctricos.'
    }
  ],
  memo: [
    ['F = k·q₁q₂/r²', 'Ley de Coulomb'],
    ['E = F/q', 'Campo eléctrico'],
    ['V = k·Q/r', 'Potencial eléctrico'],
    ['C = Q/V', 'Capacitancia'],
    ['q = n·e', 'Carga cuantizada'],
    ['W = q·ΔV', 'Trabajo eléctrico']
  ],
  vf: [
    ['Cargas del mismo signo se atraen.', false, 'Cargas iguales se repelen.'],
    ['Al electrizar un cuerpo se transfieren electrones.', true, 'Los protones permanecen en el núcleo.'],
    ['Si duplicas la distancia, la fuerza de Coulomb se reduce a la mitad.', false, 'Se reduce a la cuarta parte (1/r²).'],
    ['Las líneas de campo salen de las cargas positivas.', true, 'Y entran en las negativas.'],
    ['El volt equivale a joule por coulomb.', true, '1 V = 1 J/C.'],
    ['Dentro de un auto estás protegido de un rayo.', true, 'Funciona como jaula de Faraday.'],
    ['El plástico es un buen conductor.', false, 'Es aislante.'],
    ['Un capacitor almacena energía en un campo eléctrico.', true, 'Entre sus placas.']
  ],
  clasif: {
    titulo: '¿Conductor o aislante?',
    cats: ['Conductor', 'Aislante'],
    items: [['Cobre', 0], ['Hule', 1], ['Aluminio', 0], ['Vidrio', 1], ['Agua salada', 0], ['Madera seca', 1], ['Oro', 0], ['Plástico', 1], ['Cuerpo humano', 0], ['Cerámica', 1]]
  },
  examen: [
    { q: '¿Qué partícula se transfiere al electrizar un cuerpo?', o: ['Protón', 'Neutrón', 'Electrón', 'Núcleo'], a: 2, e: 'Los electrones son los que se mueven.' },
    { q: 'Un cuerpo que pierde electrones queda:', o: ['Negativo', 'Positivo', 'Neutro', 'Magnetizado'], a: 1, e: 'Le sobran protones.' },
    { q: 'Si la distancia entre dos cargas se triplica, la fuerza:', o: ['Se triplica', 'Se reduce a 1/3', 'Se reduce a 1/9', 'No cambia'], a: 2, e: 'F ∝ 1/r² ⇒ 1/3² = 1/9.' },
    { q: 'La constante k de Coulomb vale aproximadamente:', o: ['9×10⁹ N·m²/C²', '6.67×10⁻¹¹', '1.6×10⁻¹⁹', '3×10⁸'], a: 0, e: 'k = 9×10⁹ N·m²/C².' },
    { q: 'Electrizar acercando un cuerpo cargado sin tocar se llama:', o: ['Frotamiento', 'Contacto', 'Inducción', 'Conducción'], a: 2, e: 'Las cargas se reacomodan sin contacto.' },
    { q: 'La unidad del campo eléctrico es:', o: ['N/C', 'C/N', 'J', 'W'], a: 0, e: 'E = F/q.' },
    { q: 'Una carga de 3 C atraviesa 10 V. ¿Energía ganada?', o: ['3.3 J', '13 J', '30 J', '0.3 J'], a: 2, e: 'W = qV = 3·10 = 30 J.' },
    { q: 'Un capacitor de 2 F con 5 V almacena una carga de:', o: ['2.5 C', '10 C', '7 C', '0.4 C'], a: 1, e: 'Q = CV = 2·5 = 10 C.' },
    { q: 'Las líneas de campo eléctrico:', o: ['Se cruzan', 'Salen de cargas negativas', 'Salen de cargas positivas', 'Son siempre circulares'], a: 2, e: 'Salen de + y entran en −.' },
    { q: 'La carga del electrón es:', o: ['1.6×10⁻¹⁹ C', '9×10⁹ C', '1 C', '6.25×10¹⁸ C'], a: 0, e: 'e = 1.6×10⁻¹⁹ C (negativa).' },
    { q: '¿Qué principio protege a las personas dentro de un auto durante una tormenta?', o: ['Ley de Ohm', 'Jaula de Faraday', 'Ley de Snell', 'Efecto Joule'], a: 1, e: 'El campo dentro de un conductor cerrado es nulo.' },
    { q: 'La diferencia de potencial también se llama:', o: ['Corriente', 'Resistencia', 'Voltaje', 'Potencia'], a: 2, e: 'Se mide en volts.' }
  ]
});

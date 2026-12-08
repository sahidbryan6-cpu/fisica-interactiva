/* Tema 4: Introducción a la termodinámica */
TEMAS.push({
  id: 4, slug: 'termodinamica', nombre: 'Introducción a la termodinámica', color: '#E0432F',
  frase: 'Calor, temperatura y la energía que mueve motores y refrigeradores.',
  proposito: `La termodinámica estudia el <b>calor</b>, la <b>temperatura</b> y cómo la energía térmica se transforma en trabajo. Su propósito es explicar por qué un café se enfría, por qué los puentes tienen juntas de dilatación, cómo funcionan el refrigerador y el motor del auto, y por qué ninguna máquina puede ser 100% eficiente. Es fundamental en ingeniería, química, meteorología y medicina.`,
  objetivos: [
    'Diferenciar calor y temperatura y convertir entre escalas.',
    'Calcular dilatación, calor sensible y calor latente.',
    'Explicar conducción, convección y radiación.',
    'Aplicar la ley de los gases ideales y las leyes de la termodinámica.'
  ],
  subtemas: [
    {
      id: '4.1', t: 'Temperatura, calor y equilibrio térmico', v: ['t4-temp'],
      intro: `<p>La <b>temperatura</b> mide qué tan rápido se mueven, en promedio, las partículas de un cuerpo (su <b>energía cinética promedio</b>). El <b>calor</b> es <b>energía en tránsito</b> que pasa de un cuerpo caliente a uno frío por la diferencia de temperatura. Un cuerpo no “tiene” calor: tiene energía interna, y el calor es la energía que se transfiere.</p>
      <p>Cuando dos cuerpos están en contacto, el calor fluye del más caliente al más frío hasta que alcanzan la misma temperatura: el <b>equilibrio térmico</b>.</p>
      <p><b>Ley cero de la termodinámica:</b> si A está en equilibrio térmico con C, y B también, entonces A y B están en equilibrio entre sí. Es lo que permite que funcionen los termómetros.</p>`,
      prop: 'Distinguir dos conceptos que en la vida diaria se confunden y que son la base del tema.',
      vida: [
        'El termómetro clínico alcanza el equilibrio térmico con tu cuerpo.',
        'Una alberca grande a 25 °C tiene más energía interna que una taza de café a 80 °C.',
        'El metal se siente más frío que la madera a la misma temperatura porque te quita calor más rápido.',
        'Un refresco se enfría en la hielera al ceder calor al hielo.'
      ],
      formulas: [
        { n: 'Calor intercambiado en equilibrio', f: '<i>Q</i><sub>cedido</sub> + <i>Q</i><sub>absorbido</sub> = 0',
          vars: [['Q', 'Calor', 'J o cal'], ['cedido', 'Calor que pierde el cuerpo caliente (negativo)', '—'], ['absorbido', 'Calor que gana el cuerpo frío (positivo)', '—']] },
        { n: 'Equivalencia', f: '1 cal = 4.184 J',
          vars: [['cal', 'Caloría: calor para subir 1 °C a 1 g de agua', '—']] }
      ],
      dato: 'En el espacio la temperatura de fondo es de unos −270 °C, pero un astronauta puede sobrecalentarse al Sol porque no hay aire que le quite el calor.'
    },
    {
      id: '4.2', t: 'Escalas de temperatura', v: ['t4-escalas'],
      intro: `<p>Las tres escalas más usadas son: <b>Celsius (°C)</b>, que asigna 0 °C a la congelación del agua y 100 °C a su ebullición (a nivel del mar); <b>Fahrenheit (°F)</b>, usada en EE. UU., con 32 °F y 212 °F para esos mismos puntos; y <b>Kelvin (K)</b>, la escala absoluta del SI, que empieza en el <b>cero absoluto</b> (0 K = −273.15 °C), la temperatura donde las partículas tienen el mínimo movimiento posible.</p>
      <p>En Kelvin no se usa el símbolo de grado y no hay valores negativos. Un cambio de 1 K es igual a un cambio de 1 °C.</p>`,
      prop: 'Convertir temperaturas entre escalas para trabajar con fórmulas científicas y datos internacionales.',
      vida: [
        'Recetas y hornos de EE. UU. vienen en °F (350 °F ≈ 177 °C).',
        'Las fórmulas de gases siempre usan Kelvin.',
        'La temperatura normal del cuerpo es 37 °C = 98.6 °F.',
        'Los focos LED indican su “color” en Kelvin (luz cálida 2700 K, fría 6500 K).'
      ],
      formulas: [
        { n: 'Celsius a Fahrenheit', f: `°<i>F</i> = ${F('9', '5')}·°<i>C</i> + 32`, vars: [['°F', 'Temperatura en Fahrenheit', '°F'], ['°C', 'Temperatura en Celsius', '°C']] },
        { n: 'Fahrenheit a Celsius', f: `°<i>C</i> = ${F('5', '9')}·(°<i>F</i> − 32)`, vars: [] },
        { n: 'Celsius a Kelvin', f: '<i>K</i> = °<i>C</i> + 273.15', vars: [['K', 'Temperatura absoluta', 'K']] }
      ],
      ej: { p: 'Convierte 25 °C a °F y a K.', s: ['°F = 1.8·25 + 32 = 45 + 32 = 77 °F', 'K = 25 + 273.15 = 298.15 K'], r: '25 °C = 77 °F = 298.15 K' },
      dato: 'A −40 las escalas Celsius y Fahrenheit coinciden: −40 °C = −40 °F.'
    },
    {
      id: '4.3', t: 'Dilatación térmica', v: ['t4-dilatacion'],
      intro: `<p>Al calentarse, las partículas de un material vibran más y se separan: el cuerpo se <b>dilata</b> (aumenta su tamaño). Al enfriarse se <b>contrae</b>. La dilatación puede ser <b>lineal</b> (cables, varillas, rieles), <b>superficial</b> (placas, láminas) o <b>volumétrica</b> (líquidos, gases, sólidos en general).</p>
      <p>Cada material tiene su <b>coeficiente de dilatación (α)</b>: el aluminio se dilata el doble que el acero. El agua es una excepción famosa: entre 0 °C y 4 °C se contrae al calentarse; por eso el hielo flota y los lagos se congelan solo en la superficie.</p>`,
      prop: 'Prevenir daños en estructuras y aprovechar la dilatación en dispositivos.',
      vida: [
        'Juntas de dilatación en puentes y separaciones entre rieles del tren.',
        'Los cables de luz cuelgan más en verano que en invierno.',
        'Un frasco con tapa metálica se abre fácil al ponerla bajo agua caliente.',
        'Los termostatos usan láminas bimetálicas que se doblan con el calor.'
      ],
      formulas: [
        { n: 'Dilatación lineal', f: 'Δ<i>L</i> = α·<i>L</i>₀·Δ<i>T</i>',
          vars: [['ΔL', 'Cambio de longitud', 'm'], ['α', 'Coeficiente de dilatación lineal', '1/°C'], ['L₀', 'Longitud inicial', 'm'], ['ΔT', 'Cambio de temperatura', '°C o K']] },
        { n: 'Dilatación superficial', f: 'Δ<i>A</i> = 2α·<i>A</i>₀·Δ<i>T</i>', vars: [['A₀', 'Área inicial', 'm²']] },
        { n: 'Dilatación volumétrica', f: 'Δ<i>V</i> = 3α·<i>V</i>₀·Δ<i>T</i> = β·<i>V</i>₀·Δ<i>T</i>', vars: [['β', 'Coeficiente volumétrico (≈ 3α)', '1/°C'], ['V₀', 'Volumen inicial', 'm³']] }
      ],
      ej: { p: 'Un riel de acero (α = 12×10⁻⁶ /°C) mide 20 m a 10 °C. ¿Cuánto se alarga a 40 °C?',
        s: ['ΔT = 40 − 10 = 30 °C', 'ΔL = 12×10⁻⁶ · 20 · 30'], r: 'ΔL = 0.0072 m = 7.2 mm' },
      dato: 'La Torre Eiffel crece unos 15 cm en verano por la dilatación del hierro.'
    },
    {
      id: '4.4', t: 'Calor específico y calorimetría', v: ['t4-especifico'],
      intro: `<p>El <b>calor específico (c)</b> es la cantidad de calor necesaria para subir <b>1 °C</b> la temperatura de <b>1 kg</b> (o 1 g) de una sustancia. El agua tiene un calor específico muy alto (4186 J/kg·°C = 1 cal/g·°C): tarda en calentarse y en enfriarse, por eso regula el clima de las costas.</p>
      <p>El calor que cambia la temperatura sin cambiar de estado se llama <b>calor sensible</b>. La <b>calorimetría</b> mide calores mezclando sustancias en un recipiente aislado (calorímetro): el calor que pierde una es igual al que gana la otra.</p>`,
      prop: 'Calcular cuánta energía se necesita para calentar algo o cuál será la temperatura final de una mezcla.',
      vida: [
        'El agua se usa en radiadores de autos porque absorbe mucho calor.',
        'La arena de la playa se calienta mucho más rápido que el mar.',
        'Mezclar agua caliente y fría para bañarte es calorimetría pura.',
        'Las bolsas térmicas de gel guardan el calor mucho tiempo.'
      ],
      formulas: [
        { n: 'Calor sensible', f: '<i>Q</i> = <i>m</i>·<i>c</i>·Δ<i>T</i>',
          vars: [['Q', 'Calor absorbido (+) o cedido (−)', 'J o cal'], ['m', 'Masa', 'kg o g'], ['c', 'Calor específico', 'J/kg·°C'], ['ΔT', 'T final − T inicial', '°C']] },
        { n: 'Temperatura de equilibrio (dos sustancias)', f: `<i>T<sub>e</sub></i> = ${F('<i>m</i>₁<i>c</i>₁<i>T</i>₁ + <i>m</i>₂<i>c</i>₂<i>T</i>₂', '<i>m</i>₁<i>c</i>₁ + <i>m</i>₂<i>c</i>₂')}`,
          vars: [['T<sub>e</sub>', 'Temperatura final de la mezcla', '°C']] }
      ],
      ej: { p: 'Mezclas 200 g de agua a 80 °C con 300 g de agua a 20 °C. ¿Temperatura final?',
        s: ['Mismo c, se cancela: Te = (200·80 + 300·20)/(200 + 300)', 'Te = (16000 + 6000)/500'], r: 'Te = 44 °C' },
      dato: 'Calentar 1 litro de agua de 20 °C a 100 °C requiere unos 335,000 J: como subir una persona de 70 kg casi 500 m.'
    },
    {
      id: '4.5', t: 'Calor latente y cambios de fase', v: ['t4-latente'],
      intro: `<p>Durante un <b>cambio de fase</b> (fusión, solidificación, vaporización, condensación, sublimación) la sustancia absorbe o libera calor <b>sin cambiar su temperatura</b>. Esa energía se usa para romper o formar enlaces entre moléculas, y se llama <b>calor latente (L)</b>.</p>
      <p>Para el agua: calor latente de fusión L_f = 334,000 J/kg (80 cal/g) y de vaporización L_v = 2,260,000 J/kg (540 cal/g). Por eso el hielo a 0 °C enfría mucho más que el agua a 0 °C, y una quemadura de vapor es peor que una de agua hirviendo.</p>`,
      prop: 'Calcular la energía de los cambios de estado, presentes en la cocina, el clima y la industria.',
      vida: [
        'El sudor te enfría al evaporarse: se lleva calor latente de tu piel.',
        'El hielo mantiene la bebida a 0 °C mientras se derrite.',
        'Los refrigeradores evaporan y condensan un gas para mover calor.',
        'La lluvia y la nieve liberan calor latente en la atmósfera, alimentando huracanes.'
      ],
      formulas: [
        { n: 'Calor latente', f: '<i>Q</i> = <i>m</i>·<i>L</i>',
          vars: [['Q', 'Calor del cambio de fase', 'J'], ['m', 'Masa que cambia de fase', 'kg'], ['L', 'Calor latente (de fusión L<sub>f</sub> o vaporización L<sub>v</sub>)', 'J/kg']] }
      ],
      ej: { p: '¿Cuánto calor se necesita para derretir 0.5 kg de hielo a 0 °C?', s: ['Q = 0.5 · 334,000'], r: 'Q = 167,000 J' },
      dato: 'El agua de las ollas no pasa de 100 °C mientras hierve (a nivel del mar); en la Ciudad de México hierve a unos 93 °C por la menor presión.'
    },
    {
      id: '4.6', t: 'Transferencia de calor: conducción, convección y radiación', v: ['t4-transfer'],
      intro: `<p><b>Conducción:</b> el calor pasa de partícula en partícula por contacto directo, sobre todo en sólidos. Los metales son buenos conductores; la madera, el aire y el unicel son aislantes.</p>
      <p><b>Convección:</b> en líquidos y gases, la parte caliente se vuelve menos densa y sube, y la fría baja, formando <b>corrientes de convección</b>. Así hierve el agua y se forman los vientos.</p>
      <p><b>Radiación:</b> el calor viaja como ondas electromagnéticas (infrarrojo) y <b>no necesita medio</b>: así nos llega el calor del Sol. Los objetos oscuros absorben y emiten más radiación que los claros.</p>`,
      prop: 'Elegir materiales y diseños para conservar o disipar calor.',
      vida: [
        'Las ollas son de metal (conducen) con mangos de plástico (aíslan).',
        'Los aires acondicionados van arriba y los calentadores abajo, por convección.',
        'Ropa clara en verano refleja la radiación solar.',
        'Un termo usa vacío y paredes plateadas para bloquear las tres formas.'
      ],
      formulas: [
        { n: 'Conducción (ley de Fourier)', f: `${F('<i>Q</i>', '<i>t</i>')} = <i>k</i>·<i>A</i>·${F('Δ<i>T</i>', '<i>L</i>')}`,
          vars: [['Q/t', 'Calor por segundo', 'W'], ['k', 'Conductividad térmica', 'W/m·K'], ['A', 'Área', 'm²'], ['ΔT', 'Diferencia de temperatura', 'K'], ['L', 'Espesor', 'm']] },
        { n: 'Radiación (Stefan-Boltzmann)', f: '<i>P</i> = <i>e</i>·σ·<i>A</i>·<i>T</i>⁴',
          vars: [['P', 'Potencia radiada', 'W'], ['e', 'Emisividad (0 a 1)', '—'], ['σ', 'Constante (5.67×10⁻⁸)', 'W/m²·K⁴'], ['T', 'Temperatura absoluta', 'K']] }
      ],
      dato: 'Las cámaras térmicas “ven” la radiación infrarroja que emite todo cuerpo caliente, incluso en total oscuridad.'
    },
    {
      id: '4.7', t: 'Gases ideales', v: ['t4-gases'],
      intro: `<p>Un <b>gas ideal</b> es un modelo donde las moléculas son puntos que no se atraen y chocan elásticamente. Funciona muy bien para gases reales a presiones bajas y temperaturas altas.</p>
      <p>Su estado se describe con <b>presión (P)</b>, <b>volumen (V)</b>, <b>temperatura (T, en Kelvin)</b> y <b>cantidad de sustancia (n, en moles)</b>. Leyes particulares: <b>Boyle</b> (T constante: P·V = cte), <b>Charles</b> (P constante: V/T = cte) y <b>Gay-Lussac</b> (V constante: P/T = cte). Todas se unen en la <b>ecuación de estado</b> PV = nRT.</p>
      <p>Microscópicamente, la presión es el resultado de millones de choques de moléculas contra las paredes; al calentar, chocan más rápido y más fuerte.</p>`,
      prop: 'Predecir cómo cambian presión, volumen y temperatura de un gas.',
      vida: [
        'Las llantas se inflan más en días calurosos (Gay-Lussac).',
        'Un globo se encoge en el congelador (Charles).',
        'Las jeringas y la respiración funcionan con la ley de Boyle.',
        'Los aerosoles indican “no exponer al calor” porque la presión sube.'
      ],
      formulas: [
        { n: 'Ecuación del gas ideal', f: '<i>P</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i>',
          vars: [['P', 'Presión', 'Pa o atm'], ['V', 'Volumen', 'm³ o L'], ['n', 'Número de moles', 'mol'], ['R', 'Constante: 8.314 J/mol·K = 0.082 atm·L/mol·K', '—'], ['T', 'Temperatura absoluta', 'K']] },
        { n: 'Ley general de los gases', f: `${F('<i>P</i>₁<i>V</i>₁', '<i>T</i>₁')} = ${F('<i>P</i>₂<i>V</i>₂', '<i>T</i>₂')}`,
          vars: [['1, 2', 'Estado inicial y final', '—']] }
      ],
      ej: { p: 'Un gas ocupa 4 L a 2 atm. Si la presión baja a 1 atm a temperatura constante, ¿qué volumen ocupa?',
        s: ['Boyle: P₁V₁ = P₂V₂', '2 · 4 = 1 · V₂'], r: 'V₂ = 8 L' },
      dato: 'Un mol de cualquier gas ideal a 0 °C y 1 atm ocupa 22.4 litros.'
    },
    {
      id: '4.8', t: 'Primera ley de la termodinámica', v: ['t4-ley1', 't4-leyes5'],
      intro: `<p>La <b>primera ley</b> es la conservación de la energía aplicada al calor: <b>el cambio de energía interna de un sistema es igual al calor que recibe menos el trabajo que realiza</b>.</p>
      <p>Si le das calor a un gas en un cilindro con pistón, parte de esa energía calienta el gas (aumenta su energía interna) y parte empuja el pistón (hace trabajo). Procesos especiales: <b>isotérmico</b> (T constante), <b>isobárico</b> (P constante), <b>isocórico</b> (V constante, W = 0) y <b>adiabático</b> (sin intercambio de calor, Q = 0).</p>`,
      prop: 'Hacer el “balance de energía” de motores, refrigeradores y cualquier proceso térmico.',
      vida: [
        'Al inflar una llanta con bomba, el aire comprimido se calienta.',
        'Un aerosol se enfría al liberar gas (expansión casi adiabática).',
        'El motor del auto convierte calor de la combustión en trabajo.',
        'Tu cuerpo: la energía de los alimentos se divide en trabajo y calor.'
      ],
      formulas: [
        { n: 'Primera ley', f: 'Δ<i>U</i> = <i>Q</i> − <i>W</i>',
          vars: [['ΔU', 'Cambio de energía interna', 'J'], ['Q', 'Calor recibido (+) o cedido (−)', 'J'], ['W', 'Trabajo hecho por el sistema (+) o sobre él (−)', 'J']] },
        { n: 'Trabajo a presión constante', f: '<i>W</i> = <i>P</i>·Δ<i>V</i>',
          vars: [['P', 'Presión', 'Pa'], ['ΔV', 'Cambio de volumen', 'm³']] }
      ],
      ej: { p: 'Un gas recibe 500 J de calor y realiza 200 J de trabajo. ¿Cambio de energía interna?', s: ['ΔU = 500 − 200'], r: 'ΔU = 300 J (el gas se calienta).' },
      dato: 'Por la primera ley no existe una “máquina de movimiento perpetuo” que produzca energía de la nada.'
    },
    {
      id: '4.9', t: 'Segunda ley, entropía y máquinas térmicas', v: ['t4-ley2', 't4-maquinas'],
      intro: `<p>La <b>segunda ley</b> dice que el calor fluye <b>espontáneamente</b> de lo caliente a lo frío, nunca al revés (para eso necesitas gastar trabajo, como el refrigerador). También dice que <b>ninguna máquina térmica puede convertir todo el calor en trabajo</b>: siempre se desperdicia una parte.</p>
      <p>La <b>entropía (S)</b> mide el desorden o la dispersión de la energía. En un sistema aislado la entropía <b>siempre aumenta</b>: por eso un vaso roto no se “desrompe” solo y el café no se calienta por sí mismo.</p>
      <p>Una <b>máquina térmica</b> toma calor de un foco caliente, hace trabajo y desecha calor a un foco frío. La máxima eficiencia posible es la del <b>ciclo de Carnot</b>, que depende solo de las temperaturas.</p>`,
      prop: 'Entender los límites de las máquinas y por qué la energía “útil” se agota.',
      vida: [
        'Los motores de gasolina tienen eficiencias de apenas 25% a 35%.',
        'El refrigerador saca calor del interior y lo expulsa por la parte trasera.',
        'Las plantas termoeléctricas necesitan torres de enfriamiento.',
        'El hielo se derrite en tu mano y no al revés.'
      ],
      formulas: [
        { n: 'Eficiencia de una máquina térmica', f: `<i>e</i> = ${F('<i>W</i>', '<i>Q<sub>c</sub></i>')} = 1 − ${F('<i>Q<sub>f</sub></i>', '<i>Q<sub>c</sub></i>')}`,
          vars: [['e', 'Eficiencia (0 a 1, o en %)', '—'], ['W', 'Trabajo útil', 'J'], ['Q<sub>c</sub>', 'Calor tomado del foco caliente', 'J'], ['Q<sub>f</sub>', 'Calor desechado al foco frío', 'J']] },
        { n: 'Eficiencia de Carnot (máxima posible)', f: `<i>e</i><sub>Carnot</sub> = 1 − ${F('<i>T<sub>f</sub></i>', '<i>T<sub>c</sub></i>')}`,
          vars: [['T<sub>f</sub>, T<sub>c</sub>', 'Temperaturas absolutas de los focos frío y caliente', 'K']] },
        { n: 'Cambio de entropía', f: `Δ<i>S</i> = ${F('<i>Q</i>', '<i>T</i>')}`,
          vars: [['ΔS', 'Cambio de entropía', 'J/K']] }
      ],
      ej: { p: 'Una máquina opera entre 600 K y 300 K. ¿Eficiencia máxima?', s: ['e = 1 − 300/600 = 1 − 0.5'], r: 'e = 0.5 = 50% (en la realidad, menos).' },
      dato: 'La segunda ley es la razón por la que distinguimos pasado y futuro: la “flecha del tiempo”.'
    }
  ],
  memo: [
    ['Q = m·c·ΔT', 'Calor sensible'],
    ['Q = m·L', 'Calor latente'],
    ['PV = nRT', 'Gas ideal'],
    ['ΔU = Q − W', 'Primera ley'],
    ['ΔL = α·L₀·ΔT', 'Dilatación lineal'],
    ['K = °C + 273', 'Celsius a Kelvin']
  ],
  vf: [
    ['Calor y temperatura son lo mismo.', false, 'La temperatura mide agitación; el calor es energía en tránsito.'],
    ['El cero absoluto es 0 K = −273.15 °C.', true, 'Es la temperatura mínima posible.'],
    ['La radiación necesita un medio material para viajar.', false, 'Viaja por el vacío, como la luz del Sol.'],
    ['Durante un cambio de fase la temperatura se mantiene constante.', true, 'La energía se usa en romper enlaces (calor latente).'],
    ['El agua tiene un calor específico muy alto.', true, '4186 J/kg·°C: tarda en calentarse y enfriarse.'],
    ['Una máquina térmica puede tener 100% de eficiencia.', false, 'La segunda ley lo impide.'],
    ['Si calientas un gas a volumen constante, su presión aumenta.', true, 'Ley de Gay-Lussac: P/T constante.'],
    ['La convección ocurre principalmente en sólidos.', false, 'Ocurre en fluidos (líquidos y gases).']
  ],
  clasif: {
    titulo: '¿Conducción, convección o radiación?',
    cats: ['Conducción', 'Convección', 'Radiación'],
    items: [['Cuchara caliente en el café', 0], ['Calor del Sol en la piel', 2], ['Agua hirviendo que circula', 1], ['Planchar ropa', 0], ['Fogata que calienta a distancia', 2], ['Brisa marina', 1], ['Microondas', 2], ['Tocar un comal', 0], ['Aire caliente que sube en un globo', 1]]
  },
  examen: [
    { q: 'La temperatura mide:', o: ['La cantidad de calor', 'La energía cinética promedio de las partículas', 'La masa', 'La presión'], a: 1, e: 'Es una medida de la agitación molecular promedio.' },
    { q: '30 °C equivalen a:', o: ['86 °F', '54 °F', '303 °F', '62 °F'], a: 0, e: '1.8·30 + 32 = 86 °F.' },
    { q: '0 °C en Kelvin es:', o: ['0 K', '100 K', '273.15 K', '−273 K'], a: 2, e: 'K = °C + 273.15.' },
    { q: '¿Cuánto calor necesitan 2 kg de agua (c = 4186 J/kg·°C) para subir 10 °C?', o: ['8,372 J', '83,720 J', '41,860 J', '20 J'], a: 1, e: 'Q = 2·4186·10 = 83,720 J.' },
    { q: 'El calor del Sol llega a la Tierra por:', o: ['Conducción', 'Convección', 'Radiación', 'Fricción'], a: 2, e: 'No hay medio en el espacio: solo radiación.' },
    { q: 'Las juntas de los puentes existen por:', o: ['Estética', 'La dilatación térmica', 'Ahorro de material', 'El viento'], a: 1, e: 'Permiten que el material se dilate sin romperse.' },
    { q: 'Según la ley de Boyle, si la presión se duplica a T constante, el volumen:', o: ['Se duplica', 'Se reduce a la mitad', 'No cambia', 'Se cuadruplica'], a: 1, e: 'P·V = constante.' },
    { q: 'En la ecuación PV = nRT, la temperatura debe estar en:', o: ['°C', '°F', 'K', 'Cualquiera'], a: 2, e: 'Siempre en escala absoluta.' },
    { q: 'Un gas recibe 800 J de calor y hace 300 J de trabajo. ΔU =', o: ['1100 J', '500 J', '−500 J', '300 J'], a: 1, e: 'ΔU = Q − W = 800 − 300.' },
    { q: 'La eficiencia de Carnot entre 400 K y 300 K es:', o: ['75%', '25%', '33%', '100%'], a: 1, e: '1 − 300/400 = 0.25.' },
    { q: 'La entropía de un sistema aislado:', o: ['Siempre disminuye', 'Siempre aumenta o se mantiene', 'Es cero', 'Depende del color'], a: 1, e: 'Segunda ley de la termodinámica.' },
    { q: 'El sudor nos enfría porque:', o: ['Es agua fría', 'Al evaporarse absorbe calor latente', 'Refleja la luz', 'Aumenta la presión'], a: 1, e: 'La vaporización se lleva energía de la piel.' }
  ]
});

/* Tema 3: Óptica */
TEMAS.push({
  id: 3, slug: 'optica', nombre: 'Óptica', color: '#7B4DE0',
  frase: 'Cómo viaja la luz, rebota en espejos y se dobla en lentes.',
  proposito: `La óptica estudia la <b>luz</b>: qué es, cómo se propaga y cómo interactúa con la materia. Su propósito es entender <b>cómo vemos</b> y cómo controlar la luz con espejos, lentes, prismas y fibras. Gracias a la óptica existen los lentes graduados, las cámaras del celular, los microscopios, los telescopios y el internet por fibra óptica.`,
  objetivos: [
    'Describir la naturaleza dual (onda y partícula) de la luz.',
    'Aplicar las leyes de la reflexión y la refracción (ley de Snell).',
    'Usar la ecuación de espejos y lentes para ubicar imágenes.',
    'Explicar la dispersión, el color y el funcionamiento del ojo.'
  ],
  subtemas: [
    {
      id: '3.1', t: 'Naturaleza de la luz', v: ['t3-luz', 't3-luz2'],
      intro: `<p>La luz es una <b>onda electromagnética</b>: campos eléctricos y magnéticos que oscilan y viajan sin necesitar un medio (por eso cruza el vacío del espacio). En el vacío viaja a <b>c ≈ 300,000 km/s</b>, la velocidad máxima del universo.</p>
      <p>Pero también se comporta como <b>partícula</b>: está formada por paquetes de energía llamados <b>fotones</b>. Esta <b>dualidad onda-partícula</b> fue clave en la física moderna (Einstein ganó el Nobel por explicar el efecto fotoeléctrico con fotones).</p>
      <p>La luz visible es una pequeña parte del espectro, con longitudes de onda entre ~400 nm (violeta) y ~700 nm (rojo). En <b>óptica geométrica</b> la representamos con <b>rayos</b>: líneas rectas que indican hacia dónde viaja.</p>`,
      prop: 'Comprender qué es la luz para explicar todos los fenómenos ópticos.',
      vida: [
        'Los paneles solares aprovechan la energía de los fotones.',
        'La luz del Sol tarda unos 8 minutos y 20 segundos en llegar a la Tierra.',
        'Las sombras existen porque la luz viaja en línea recta.',
        'El control remoto usa luz infrarroja que no podemos ver.'
      ],
      formulas: [
        { n: 'Relación de onda', f: '<i>c</i> = λ·<i>f</i>',
          vars: [['c', 'Velocidad de la luz en el vacío (3×10⁸)', 'm/s'], ['λ', 'Longitud de onda (lambda)', 'm'], ['f', 'Frecuencia', 'Hz']] },
        { n: 'Energía de un fotón', f: '<i>E</i> = <i>h</i>·<i>f</i>',
          vars: [['E', 'Energía del fotón', 'J'], ['h', 'Constante de Planck (6.63×10⁻³⁴)', 'J·s']] }
      ],
      ej: { p: 'La luz verde tiene λ = 500 nm. ¿Cuál es su frecuencia?',
        s: ['f = c/λ = 3×10⁸ / 500×10⁻⁹'], r: 'f = 6×10¹⁴ Hz (600 billones de oscilaciones por segundo).' },
      dato: 'Cuando miras las estrellas ves el pasado: su luz salió hace cientos o miles de años.'
    },
    {
      id: '3.2', t: 'Reflexión de la luz', v: ['t3-reflexion'],
      intro: `<p>La <b>reflexión</b> ocurre cuando la luz rebota al llegar a una superficie. Se rige por dos leyes: 1) el rayo incidente, el reflejado y la <b>normal</b> (línea perpendicular a la superficie) están en el mismo plano; 2) el <b>ángulo de incidencia es igual al ángulo de reflexión</b>, ambos medidos desde la normal.</p>
      <p>En superficies lisas (espejo, agua quieta) ocurre <b>reflexión especular</b> y se forman imágenes. En superficies rugosas (papel, pared) ocurre <b>reflexión difusa</b>: la luz se dispersa en todas direcciones; así vemos casi todos los objetos.</p>`,
      prop: 'Predecir hacia dónde rebota la luz y por qué vemos objetos que no emiten luz propia.',
      vida: [
        'Los espejos retrovisores de autos y motos.',
        'Los periscopios de submarinos usan dos espejos a 45°.',
        'Las señales de tránsito reflejantes devuelven la luz de los faros al conductor.',
        'Vemos la Luna porque refleja la luz del Sol.'
      ],
      formulas: [
        { n: 'Ley de la reflexión', f: 'θ<sub><i>i</i></sub> = θ<sub><i>r</i></sub>',
          vars: [['θ<sub>i</sub>', 'Ángulo de incidencia (desde la normal)', '°'], ['θ<sub>r</sub>', 'Ángulo de reflexión (desde la normal)', '°']] }
      ],
      ej: { p: 'Un rayo llega a un espejo formando 30° con la superficie. ¿Cuál es el ángulo de reflexión?',
        s: ['Los ángulos se miden desde la normal: θi = 90° − 30° = 60°', 'θr = θi'], r: 'θr = 60° respecto a la normal.' },
      dato: 'Los astronautas del Apolo dejaron espejos en la Luna; todavía se les apunta con láser para medir la distancia Tierra-Luna con precisión de centímetros.'
    },
    {
      id: '3.3', t: 'Espejos planos y esféricos', v: ['t3-espejos'],
      intro: `<p>Un <b>espejo plano</b> forma una imagen <b>virtual</b> (está “detrás” del espejo), <b>derecha</b>, del <b>mismo tamaño</b> y con inversión izquierda-derecha.</p>
      <p>Los <b>espejos esféricos</b> son parte de una esfera. El <b>cóncavo</b> (curvado hacia dentro, como cuchara por dentro) concentra la luz en un <b>foco</b>; puede formar imágenes reales o virtuales y ampliadas. El <b>convexo</b> (curvado hacia afuera) dispersa la luz; siempre da imágenes virtuales, derechas y más pequeñas, pero con un <b>campo de visión amplio</b>.</p>
      <p>La <b>distancia focal</b> es la mitad del radio de curvatura: f = R/2.</p>`,
      prop: 'Elegir el tipo de espejo adecuado y calcular dónde y de qué tamaño se forma una imagen.',
      vida: [
        'Espejos de maquillaje y de dentista: cóncavos, amplían la imagen.',
        'Espejos de tiendas y esquinas de estacionamientos: convexos, ven más área.',
        'Los faros de los autos usan espejos cóncavos para concentrar la luz.',
        'Las antenas parabólicas y hornos solares concentran ondas en el foco.'
      ],
      formulas: [
        { n: 'Ecuación de los espejos', f: `${F('1', '<i>f</i>')} = ${F('1', '<i>d<sub>o</sub></i>')} + ${F('1', '<i>d<sub>i</sub></i>')}`,
          vars: [['f', 'Distancia focal (+ cóncavo, − convexo)', 'cm o m'], ['d<sub>o</sub>', 'Distancia del objeto al espejo', 'cm'], ['d<sub>i</sub>', 'Distancia de la imagen (+ real, − virtual)', 'cm']] },
        { n: 'Aumento', f: `<i>M</i> = ${F('<i>h<sub>i</sub></i>', '<i>h<sub>o</sub></i>')} = −${F('<i>d<sub>i</sub></i>', '<i>d<sub>o</sub></i>')}`,
          vars: [['M', 'Aumento (si es negativo, la imagen está invertida)', 'sin unidades'], ['h<sub>i</sub>, h<sub>o</sub>', 'Altura de imagen y objeto', 'cm']] },
        { n: 'Distancia focal', f: `<i>f</i> = ${F('<i>R</i>', '2')}`, vars: [['R', 'Radio de curvatura', 'cm']] }
      ],
      ej: { p: 'Un objeto está a 30 cm de un espejo cóncavo con f = 10 cm. ¿Dónde se forma la imagen?',
        s: ['1/di = 1/10 − 1/30 = 3/30 − 1/30 = 2/30', 'di = 15 cm', 'M = −15/30 = −0.5'], r: 'Imagen real a 15 cm, invertida y de la mitad del tamaño.' },
      dato: 'En los espejos de autos dice “los objetos están más cerca de lo que aparentan” porque son convexos y achican la imagen.'
    },
    {
      id: '3.4', t: 'Refracción y ley de Snell', v: ['t3-refraccion'],
      intro: `<p>La <b>refracción</b> es el cambio de dirección de la luz al pasar de un medio a otro (aire → agua), porque cambia su velocidad. El <b>índice de refracción (n)</b> indica cuántas veces más lento viaja la luz en ese medio: aire ≈ 1.00, agua = 1.33, vidrio ≈ 1.5, diamante = 2.42.</p>
      <p>Al pasar a un medio <b>más denso ópticamente</b> (n mayor), el rayo se <b>acerca a la normal</b>; al pasar a uno menos denso, se <b>aleja</b>. La relación exacta es la <b>ley de Snell</b>.</p>
      <p>Por eso un lápiz dentro de un vaso parece quebrado y una alberca parece menos profunda de lo que es.</p>`,
      prop: 'Calcular cómo se desvía la luz al cambiar de medio; es la base de lentes, prismas y fibras ópticas.',
      vida: [
        'La alberca parece menos profunda: ¡cuidado al lanzarte!',
        'Los espejismos en la carretera caliente son refracción en capas de aire.',
        'Los pescadores con arpón apuntan por debajo de donde ven al pez.',
        'Los diamantes brillan tanto por su altísimo índice de refracción.'
      ],
      formulas: [
        { n: 'Índice de refracción', f: `<i>n</i> = ${F('<i>c</i>', '<i>v</i>')}`,
          vars: [['n', 'Índice de refracción', 'sin unidades'], ['c', 'Velocidad de la luz en el vacío', 'm/s'], ['v', 'Velocidad de la luz en el medio', 'm/s']] },
        { n: 'Ley de Snell', f: '<i>n</i>₁ sen θ₁ = <i>n</i>₂ sen θ₂',
          vars: [['n₁, n₂', 'Índices del medio 1 (de donde viene) y 2 (a donde va)', '—'], ['θ₁', 'Ángulo de incidencia (desde la normal)', '°'], ['θ₂', 'Ángulo de refracción', '°']] }
      ],
      ej: { p: 'Un rayo pasa del aire (n = 1) al agua (n = 1.33) con 45°. ¿Ángulo de refracción?',
        s: ['1 · sen45° = 1.33 · sen θ₂', 'sen θ₂ = 0.707/1.33 = 0.532', 'θ₂ = sen⁻¹(0.532)'], r: 'θ₂ ≈ 32.1° (se acerca a la normal).' },
      dato: 'La luz en el diamante viaja a solo 124,000 km/s, ¡menos de la mitad que en el vacío!'
    },
    {
      id: '3.5', t: 'Reflexión total interna y fibra óptica', v: ['t3-total'],
      intro: `<p>Cuando la luz va de un medio <b>más denso a uno menos denso</b> (agua → aire), se aleja de la normal. Si el ángulo de incidencia aumenta, llega un momento en que el rayo refractado sale rasante (90°): ese es el <b>ángulo crítico</b>.</p>
      <p>Si el ángulo de incidencia supera el crítico, <b>no hay refracción</b>: toda la luz se refleja dentro del material. A esto se le llama <b>reflexión total interna</b>.</p>
      <p>La <b>fibra óptica</b> aprovecha este fenómeno: un hilo de vidrio muy delgado guía la luz rebotando miles de veces sin escapar, llevando información a enormes distancias.</p>`,
      prop: 'Entender cómo se transporta luz e información por cables de vidrio.',
      vida: [
        'El internet de alta velocidad viaja por fibra óptica, incluso bajo el océano.',
        'Los endoscopios médicos permiten ver dentro del cuerpo.',
        'El brillo de los diamantes se debe a múltiples reflexiones totales.',
        'Los prismas de los binoculares reflejan la luz totalmente.'
      ],
      formulas: [
        { n: 'Ángulo crítico', f: `sen θ<sub><i>c</i></sub> = ${F('<i>n</i>₂', '<i>n</i>₁')} &nbsp; (<i>n</i>₁ &gt; <i>n</i>₂)`,
          vars: [['θ<sub>c</sub>', 'Ángulo crítico', '°'], ['n₁', 'Índice del medio denso (de donde viene la luz)', '—'], ['n₂', 'Índice del medio menos denso', '—']] }
      ],
      ej: { p: '¿Cuál es el ángulo crítico del vidrio (n = 1.5) al aire?',
        s: ['sen θc = 1/1.5 = 0.667', 'θc = sen⁻¹(0.667)'], r: 'θc ≈ 41.8°' },
      dato: 'Un solo cable de fibra óptica submarino puede transportar cientos de terabits por segundo.'
    },
    {
      id: '3.6', t: 'Lentes convergentes y divergentes', v: ['t3-lentes'],
      intro: `<p>Una <b>lente</b> es un material transparente con superficies curvas que refracta la luz para formar imágenes. Las <b>convergentes</b> (biconvexas, más gruesas al centro) juntan los rayos en un foco; sirven como lupa y para corregir la <b>hipermetropía</b>. Las <b>divergentes</b> (bicóncavas, más delgadas al centro) separan los rayos; corrigen la <b>miopía</b>.</p>
      <p>La <b>potencia</b> de una lente se mide en <b>dioptrías (D)</b>: es el inverso de la distancia focal en metros. Unos lentes de −2 D son divergentes con f = −0.5 m.</p>
      <p>La ecuación de las lentes es igual a la de los espejos, pero con su propia convención de signos: imagen real del otro lado de la lente (dᵢ positiva).</p>`,
      prop: 'Diseñar y entender instrumentos que amplían, enfocan o corrigen la visión.',
      vida: [
        'Lentes graduados y lentes de contacto.',
        'Cámaras de celular: varias lentes enfocan la imagen en el sensor.',
        'Lupas, microscopios y telescopios.',
        'Proyectores y faros del cine.'
      ],
      formulas: [
        { n: 'Ecuación de las lentes delgadas', f: `${F('1', '<i>f</i>')} = ${F('1', '<i>d<sub>o</sub></i>')} + ${F('1', '<i>d<sub>i</sub></i>')}`,
          vars: [['f', 'Distancia focal (+ convergente, − divergente)', 'm o cm'], ['d<sub>o</sub>', 'Distancia del objeto', 'cm'], ['d<sub>i</sub>', 'Distancia de la imagen', 'cm']] },
        { n: 'Potencia de una lente', f: `<i>P</i> = ${F('1', '<i>f</i>')}`,
          vars: [['P', 'Potencia', 'D (dioptrías = 1/m)'], ['f', 'Distancia focal', 'm']] }
      ],
      ej: { p: 'Una lupa (f = 5 cm) se coloca a 3 cm de una hormiga. ¿Dónde está la imagen y cuánto aumenta?',
        s: ['1/di = 1/5 − 1/3 = (3 − 5)/15 = −2/15', 'di = −7.5 cm (virtual, del mismo lado)', 'M = −(−7.5)/3 = 2.5'], r: 'Imagen virtual, derecha y 2.5 veces más grande.' },
      dato: 'Las primeras gafas aparecieron en Italia alrededor del año 1290.'
    },
    {
      id: '3.7', t: 'Dispersión de la luz y el color', v: ['t3-dispersion'],
      intro: `<p>La luz blanca es una <b>mezcla de todos los colores</b>. Al pasar por un prisma, cada color se refracta un poco distinto porque el índice de refracción depende de la longitud de onda: el <b>violeta se desvía más</b> y el <b>rojo menos</b>. Este fenómeno es la <b>dispersión</b>, y forma el espectro: rojo, naranja, amarillo, verde, azul, añil y violeta.</p>
      <p>El <b>arcoíris</b> se forma cuando la luz del Sol se refracta, se refleja dentro de las gotas de lluvia y vuelve a refractarse. Siempre aparece con el Sol a tu espalda.</p>
      <p>Vemos un objeto de cierto color porque <b>refleja</b> ese color y absorbe los demás: una manzana roja absorbe casi todo excepto el rojo.</p>`,
      prop: 'Explicar el origen de los colores y fenómenos como el arcoíris.',
      vida: [
        'El arcoíris y los reflejos de colores en un CD o en burbujas.',
        'El cielo es azul porque el aire dispersa más la luz azul (dispersión de Rayleigh).',
        'Los atardeceres rojos: la luz atraviesa más atmósfera y solo pasa el rojo.',
        'Las pantallas mezclan rojo, verde y azul (RGB) para crear todos los colores.'
      ],
      formulas: [
        { n: 'Velocidad en el medio según el color', f: `<i>v</i> = ${F('<i>c</i>', '<i>n</i>(λ)')}`,
          vars: [['n(λ)', 'El índice depende de la longitud de onda', '—'], ['λ', 'Longitud de onda: rojo ≈ 700 nm, violeta ≈ 400 nm', 'nm']] }
      ],
      dato: 'Newton fue el primero en demostrar que la luz blanca está formada por colores, usando dos prismas en 1666.'
    },
    {
      id: '3.8', t: 'El ojo humano e instrumentos ópticos', v: ['t3-ojo'],
      intro: `<p>El <b>ojo</b> funciona como una cámara: la <b>córnea</b> y el <b>cristalino</b> (una lente convergente flexible) enfocan la luz sobre la <b>retina</b>, donde los <b>conos</b> detectan colores y los <b>bastones</b> la luz tenue. El <b>iris</b> regula cuánta luz entra a través de la <b>pupila</b>. La imagen en la retina está invertida y el cerebro la endereza.</p>
      <p>Defectos comunes: <b>miopía</b> (la imagen se forma antes de la retina; no ves de lejos; se corrige con lentes divergentes), <b>hipermetropía</b> (se forma detrás; no ves de cerca; lentes convergentes), <b>astigmatismo</b> (córnea irregular; lentes cilíndricas) y <b>presbicia</b> (el cristalino pierde flexibilidad con la edad).</p>
      <p>Los <b>instrumentos ópticos</b> combinan lentes: el microscopio usa dos lentes convergentes para ampliar lo diminuto; el telescopio, para acercar lo lejano.</p>`,
      prop: 'Relacionar la óptica con la salud visual y la tecnología de imagen.',
      vida: [
        'Exámenes de la vista y graduación de lentes en dioptrías.',
        'Cirugía láser que remodela la córnea.',
        'Microscopios en laboratorios clínicos para analizar sangre.',
        'Telescopios espaciales que fotografían galaxias lejanas.'
      ],
      formulas: [
        { n: 'Aumento de un microscopio compuesto', f: '<i>M</i> = <i>M</i><sub>objetivo</sub> × <i>M</i><sub>ocular</sub>',
          vars: [['M', 'Aumento total', 'veces (×)']] },
        { n: 'Aumento de un telescopio', f: `<i>M</i> = ${F('<i>f</i><sub>objetivo</sub>', '<i>f</i><sub>ocular</sub>')}`,
          vars: [['f', 'Distancias focales de cada lente', 'mm']] }
      ],
      ej: { p: 'Un microscopio tiene objetivo de 40× y ocular de 10×. ¿Aumento total?', s: ['M = 40 × 10'], r: 'M = 400×' },
      dato: 'El ojo humano puede distinguir alrededor de un millón de colores diferentes.'
    }
  ],
  memo: [
    ['n₁senθ₁ = n₂senθ₂', 'Ley de Snell'],
    ['θi = θr', 'Ley de la reflexión'],
    ['1/f = 1/do + 1/di', 'Ecuación de lentes'],
    ['n = c/v', 'Índice de refracción'],
    ['P = 1/f', 'Potencia en dioptrías'],
    ['c = λ·f', 'Ecuación de onda']
  ],
  vf: [
    ['La luz necesita aire para propagarse.', false, 'Viaja incluso en el vacío del espacio.'],
    ['Al pasar del aire al agua la luz se acerca a la normal.', true, 'El agua tiene mayor índice de refracción.'],
    ['Los espejos convexos dan imágenes más grandes.', false, 'Dan imágenes más pequeñas con mayor campo de visión.'],
    ['La miopía se corrige con lentes divergentes.', true, 'Separan los rayos para que la imagen llegue a la retina.'],
    ['El violeta es el color que menos se desvía en un prisma.', false, 'El violeta se desvía más; el rojo menos.'],
    ['La fibra óptica funciona por reflexión total interna.', true, 'La luz rebota dentro del vidrio sin escapar.'],
    ['El ángulo de reflexión se mide desde la superficie.', false, 'Se mide desde la normal.'],
    ['Una lente de +2 dioptrías tiene f = 0.5 m.', true, 'f = 1/P = 1/2 = 0.5 m.']
  ],
  clasif: {
    titulo: '¿Reflexión o refracción?',
    cats: ['Reflexión', 'Refracción'],
    items: [['Verte en el espejo', 0], ['Lápiz “quebrado” en el agua', 1], ['Eco de luz en un retrovisor', 0], ['Arcoíris en un prisma', 1], ['Periscopio', 0], ['Lentes graduados', 1], ['Reflejo de la Luna en el lago', 0], ['Espejismo en la carretera', 1]]
  },
  examen: [
    { q: '¿A qué velocidad viaja la luz en el vacío aproximadamente?', o: ['300,000 km/s', '340 m/s', '3,000 km/h', '30,000 km/s'], a: 0, e: 'c ≈ 3×10⁸ m/s = 300,000 km/s.' },
    { q: 'Un rayo incide con 40° respecto a la normal en un espejo. El ángulo de reflexión es:', o: ['50°', '40°', '80°', '20°'], a: 1, e: 'θi = θr.' },
    { q: 'La ley de Snell describe:', o: ['La reflexión', 'La refracción', 'La difracción', 'La polarización'], a: 1, e: 'n₁ sen θ₁ = n₂ sen θ₂.' },
    { q: 'El índice de refracción del agua es 1.33. Esto significa que la luz en el agua:', o: ['Va 1.33 veces más rápido', 'Va 1.33 veces más lento', 'No cambia', 'Se detiene'], a: 1, e: 'n = c/v ⇒ v = c/1.33.' },
    { q: '¿Qué espejo se usa en las esquinas de estacionamientos?', o: ['Plano', 'Cóncavo', 'Convexo', 'Parabólico'], a: 2, e: 'El convexo da mayor campo de visión.' },
    { q: 'Un objeto a 20 cm de una lente con f = 10 cm forma su imagen a:', o: ['10 cm', '20 cm', '30 cm', '5 cm'], a: 1, e: '1/di = 1/10 − 1/20 = 1/20 ⇒ di = 20 cm.' },
    { q: 'La reflexión total interna ocurre cuando la luz:', o: ['Pasa a un medio más denso', 'Va a un medio menos denso con ángulo mayor al crítico', 'Choca con un espejo', 'Atraviesa una lente'], a: 1, e: 'Solo de medio denso a menos denso y superando θc.' },
    { q: 'La miopía se corrige con lentes:', o: ['Convergentes', 'Divergentes', 'Cilíndricas', 'Polarizadas'], a: 1, e: 'Las divergentes alejan el punto de enfoque hasta la retina.' },
    { q: 'En un prisma, ¿qué color se desvía más?', o: ['Rojo', 'Verde', 'Amarillo', 'Violeta'], a: 3, e: 'El violeta tiene mayor índice de refracción.' },
    { q: 'Una lente con f = 0.25 m tiene una potencia de:', o: ['0.25 D', '2.5 D', '4 D', '25 D'], a: 2, e: 'P = 1/0.25 = 4 D.' },
    { q: 'La dualidad de la luz significa que se comporta como:', o: ['Solo onda', 'Solo partícula', 'Onda y partícula', 'Sonido'], a: 2, e: 'Onda electromagnética y fotones.' },
    { q: '¿Qué parte del ojo enfoca la luz como una lente flexible?', o: ['Retina', 'Iris', 'Cristalino', 'Nervio óptico'], a: 2, e: 'El cristalino cambia de forma para enfocar.' }
  ]
});

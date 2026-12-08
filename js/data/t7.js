/* Tema 7: Electromagnetismo */
TEMAS.push({
  id: 7, slug: 'electromagnetismo', nombre: 'Electromagnetismo', color: '#D6338A',
  frase: 'Electricidad y magnetismo: dos caras de la misma fuerza.',
  proposito: `El electromagnetismo estudia la relación entre la <b>electricidad</b> y el <b>magnetismo</b>: una corriente crea un campo magnético, y un campo magnético que cambia crea una corriente. Su propósito es explicar cómo funcionan los <b>motores, generadores, transformadores, bocinas, resonancias magnéticas, cargadores inalámbricos</b> y hasta la propia <b>luz</b>, que es una onda electromagnética. Es la física detrás de casi toda la tecnología moderna.`,
  objetivos: [
    'Describir los imanes, los polos y el campo magnético terrestre.',
    'Explicar cómo una corriente produce un campo magnético.',
    'Calcular la fuerza magnética sobre cargas y conductores.',
    'Aplicar las leyes de Faraday y Lenz a generadores, motores y transformadores.'
  ],
  subtemas: [
    {
      id: '7.1', t: 'Magnetismo e imanes', v: ['t7-imanes'],
      intro: `<p>Un <b>imán</b> es un objeto que produce un <b>campo magnético</b> y atrae materiales <b>ferromagnéticos</b> (hierro, níquel, cobalto). Todo imán tiene dos <b>polos</b>: norte (N) y sur (S). <b>Polos iguales se repelen y polos opuestos se atraen.</b></p>
      <p>A diferencia de las cargas eléctricas, <b>no existen polos aislados</b>: si partes un imán a la mitad obtienes dos imanes, cada uno con N y S. El magnetismo surge del movimiento y el giro (espín) de los electrones; en un imán, los pequeños <b>dominios magnéticos</b> están alineados.</p>
      <p>Las <b>líneas de campo magnético</b> salen del polo norte y entran por el sur, formando lazos cerrados. Se pueden ver con limaduras de hierro.</p>`,
      prop: 'Comprender el origen y el comportamiento de las fuerzas magnéticas.',
      vida: [
        'Imanes de refrigerador y cierres magnéticos de bolsas.',
        'Las tarjetas bancarias con banda magnética.',
        'Los discos duros guardan información magnetizando zonas diminutas.',
        'Las bocinas y audífonos tienen imanes permanentes.'
      ],
      formulas: [
        { n: 'Unidad del campo magnético', f: '1 T = 1 ' + F('N', 'A·m'),
          vars: [['T', 'Tesla, unidad de campo magnético B', '—'], ['G', 'Gauss: 1 T = 10,000 G', '—']] }
      ],
      dato: 'Un imán de refrigerador tiene unos 0.005 T; una resonancia magnética, entre 1.5 y 3 T.'
    },
    {
      id: '7.2', t: 'Campo magnético de la Tierra', v: ['t7-tierra'],
      intro: `<p>La Tierra se comporta como un gigantesco imán. Su campo se genera por el movimiento del <b>hierro líquido del núcleo externo</b> (efecto geodinamo). Curiosamente, el <b>polo norte geográfico</b> es en realidad un <b>polo sur magnético</b>: por eso atrae al norte de la brújula.</p>
      <p>El campo terrestre es débil (unos 25 a 65 microteslas), pero forma la <b>magnetosfera</b>, un escudo que desvía el <b>viento solar</b> y la radiación cósmica. Las partículas que logran entrar cerca de los polos producen las <b>auroras boreales y australes</b>.</p>
      <p>A lo largo de la historia geológica, los polos magnéticos se han <b>invertido</b> muchas veces.</p>`,
      prop: 'Entender la orientación con brújula y cómo la Tierra nos protege de la radiación.',
      vida: [
        'La brújula ha guiado a navegantes por siglos.',
        'Tu celular tiene un magnetómetro que funciona como brújula digital.',
        'Aves, tortugas y ballenas se orientan con el campo magnético.',
        'Las tormentas solares pueden afectar satélites y redes eléctricas.'
      ],
      formulas: [
        { n: 'Magnitud aproximada', f: '<i>B</i><sub>Tierra</sub> ≈ 5×10⁻⁵ T', vars: [['B', 'Campo magnético en la superficie', 'T (tesla)']] }
      ],
      dato: 'El polo norte magnético se mueve unos 50 km por año, de Canadá hacia Siberia.'
    },
    {
      id: '7.3', t: 'Experimento de Oersted: la corriente crea magnetismo', v: ['t7-oersted'],
      intro: `<p>En 1820, Hans Christian <b>Oersted</b> notó que una brújula se desviaba al acercarla a un cable con corriente. Fue la primera prueba de que <b>la electricidad produce magnetismo</b>.</p>
      <p>Una corriente en un cable recto crea un campo magnético en forma de <b>círculos concéntricos</b> alrededor del cable. Su dirección se obtiene con la <b>regla de la mano derecha</b>: pulgar en el sentido de la corriente, los dedos curvados indican el campo.</p>
      <p>Si enrollas el cable en espiras formas un <b>solenoide</b> (bobina), que se comporta como un imán de barra. Con un núcleo de hierro se obtiene un <b>electroimán</b>, que se enciende y apaga con la corriente.</p>`,
      prop: 'Crear campos magnéticos controlables con electricidad: la base de motores y electroimanes.',
      vida: [
        'Grúas con electroimanes levantan chatarra en los deshuesaderos.',
        'Timbres, chapas eléctricas y relevadores.',
        'Las resonancias magnéticas usan solenoides superconductores.',
        'Los trenes de levitación magnética (Maglev).'
      ],
      formulas: [
        { n: 'Campo de un cable recto', f: `<i>B</i> = ${F('μ₀·<i>I</i>', '2π<i>r</i>')}`,
          vars: [['B', 'Campo magnético', 'T'], ['μ₀', 'Permeabilidad del vacío: 4π×10⁻⁷', 'T·m/A'], ['I', 'Corriente', 'A'], ['r', 'Distancia al cable', 'm']] },
        { n: 'Campo dentro de un solenoide', f: `<i>B</i> = μ₀·${F('<i>N</i>', '<i>L</i>')}·<i>I</i>`,
          vars: [['N', 'Número de espiras', '—'], ['L', 'Longitud del solenoide', 'm']] }
      ],
      ej: { p: '¿Qué campo hay a 2 cm de un cable con 10 A?', s: ['B = 4π×10⁻⁷ · 10 / (2π · 0.02)', 'B = 2×10⁻⁷ · 10 / 0.02'], r: 'B = 1×10⁻⁴ T (el doble del campo terrestre).' },
      dato: 'Oersted hizo su descubrimiento durante una clase, frente a sus alumnos.'
    },
    {
      id: '7.4', t: 'Fuerza magnética (fuerza de Lorentz)', v: ['t7-lorentz'],
      intro: `<p>Un campo magnético ejerce fuerza sobre <b>cargas en movimiento</b> (una carga quieta no siente nada). La fuerza es <b>perpendicular</b> tanto a la velocidad como al campo, por lo que desvía a la partícula sin cambiar su rapidez, haciéndola girar en círculos.</p>
      <p>Sobre un <b>cable con corriente</b> dentro de un campo magnético también actúa una fuerza: ¡este es el principio del <b>motor eléctrico</b>! La dirección se obtiene con la regla de la mano derecha (índice = velocidad o corriente, medio = campo, pulgar = fuerza para carga positiva).</p>
      <p>Cuando hay campo eléctrico y magnético, la fuerza total sobre la carga es la <b>fuerza de Lorentz</b>: F = q(E + v×B).</p>`,
      prop: 'Calcular cómo los campos magnéticos desvían partículas y mueven cables: la base de motores y aceleradores.',
      vida: [
        'Los motores eléctricos de ventiladores, licuadoras y autos eléctricos.',
        'Las bocinas: la bobina con corriente se mueve dentro de un imán.',
        'Los aceleradores de partículas como el LHC curvan protones con imanes.',
        'Las auroras: partículas solares en espiral por el campo terrestre.'
      ],
      formulas: [
        { n: 'Fuerza sobre una carga en movimiento', f: '<i>F</i> = <i>q</i>·<i>v</i>·<i>B</i>·sen θ',
          vars: [['F', 'Fuerza magnética', 'N'], ['q', 'Carga', 'C'], ['v', 'Velocidad', 'm/s'], ['B', 'Campo magnético', 'T'], ['θ', 'Ángulo entre v y B', '°']] },
        { n: 'Fuerza sobre un conductor', f: '<i>F</i> = <i>B</i>·<i>I</i>·<i>L</i>·sen θ',
          vars: [['I', 'Corriente', 'A'], ['L', 'Longitud del cable dentro del campo', 'm']] },
        { n: 'Radio de giro de una partícula', f: `<i>r</i> = ${F('<i>m</i>·<i>v</i>', '|<i>q</i>|·<i>B</i>')}`,
          vars: [['r', 'Radio de la trayectoria circular', 'm'], ['m', 'Masa de la partícula', 'kg']] }
      ],
      ej: { p: 'Un cable de 0.5 m con 4 A está perpendicular a un campo de 0.2 T. ¿Fuerza?', s: ['F = B·I·L·sen90° = 0.2 · 4 · 0.5 · 1'], r: 'F = 0.4 N' },
      dato: 'Las pantallas de las televisiones antiguas (de tubo) dirigían electrones con campos magnéticos.'
    },
    {
      id: '7.5', t: 'Inducción electromagnética: ley de Faraday', v: ['t7-faraday'],
      intro: `<p>En 1831, Michael <b>Faraday</b> descubrió lo contrario a Oersted: <b>un campo magnético que cambia produce una corriente eléctrica</b>. Si acercas o alejas un imán de una bobina, aparece un voltaje inducido (fem) y circula corriente. Si el imán está quieto, no pasa nada: lo importante es el <b>cambio</b>.</p>
      <p>Lo que cambia es el <b>flujo magnético (Φ)</b>: la cantidad de líneas de campo que atraviesan una espira. Puede cambiar porque cambia el campo, el área o el ángulo (girando la espira, como en un generador).</p>
      <p>El voltaje inducido es mayor si el cambio es <b>más rápido</b> y si la bobina tiene <b>más vueltas</b>. ¡Prueba el laboratorio de este tema moviendo el imán!</p>`,
      prop: 'Generar electricidad a partir de movimiento: así se produce casi toda la energía del mundo.',
      vida: [
        'Las plantas eléctricas (hidroeléctricas, eólicas, termoeléctricas) usan generadores.',
        'Los cargadores inalámbricos del celular.',
        'Las estufas de inducción calientan solo la olla metálica.',
        'Los detectores de metales de los aeropuertos.'
      ],
      formulas: [
        { n: 'Flujo magnético', f: 'Φ = <i>B</i>·<i>A</i>·cos θ',
          vars: [['Φ', 'Flujo magnético', 'Wb (weber = T·m²)'], ['B', 'Campo magnético', 'T'], ['A', 'Área de la espira', 'm²'], ['θ', 'Ángulo entre B y la normal a la espira', '°']] },
        { n: 'Ley de Faraday', f: `ε = −<i>N</i>·${F('ΔΦ', 'Δ<i>t</i>')}`,
          vars: [['ε', 'Fuerza electromotriz (voltaje) inducida', 'V'], ['N', 'Número de vueltas de la bobina', '—'], ['ΔΦ/Δt', 'Rapidez de cambio del flujo', 'Wb/s'], ['−', 'Signo de la ley de Lenz', '—']] }
      ],
      ej: { p: 'Una bobina de 200 vueltas tiene un flujo que cambia de 0.01 Wb a 0.03 Wb en 0.1 s. ¿Voltaje inducido?', s: ['ΔΦ = 0.03 − 0.01 = 0.02 Wb', 'ε = 200 · 0.02 / 0.1'], r: '|ε| = 40 V' },
      dato: 'Cuando le preguntaron a Faraday para qué servía su descubrimiento, respondió: “¿Para qué sirve un bebé recién nacido?”.'
    },
    {
      id: '7.6', t: 'Ley de Lenz', v: ['t7-lenz'],
      intro: `<p>La <b>ley de Lenz</b> indica el <b>sentido</b> de la corriente inducida: <b>siempre se opone al cambio que la produce</b>. Si acercas el polo norte de un imán a una bobina, la corriente inducida crea un polo norte en esa cara para repelerlo; si lo alejas, crea un polo sur para atraerlo.</p>
      <p>Es una consecuencia de la conservación de la energía: si la corriente inducida ayudara al cambio, obtendrías energía gratis. Por eso cuesta trabajo mover el imán: esa energía se convierte en electricidad.</p>
      <p>Un ejemplo espectacular: un imán que cae dentro de un tubo de cobre cae <b>lentísimo</b>, frenado por las corrientes inducidas (corrientes de Foucault).</p>`,
      prop: 'Predecir la dirección de las corrientes inducidas y aprovechar el frenado magnético.',
      vida: [
        'Frenos magnéticos en trenes y montañas rusas (sin contacto ni desgaste).',
        'Los generadores se vuelven más difíciles de girar cuando se les conecta más carga.',
        'Las estufas de inducción y los detectores de metal.',
        'Los medidores de luz antiguos con disco giratorio.'
      ],
      formulas: [
        { n: 'Expresión de Lenz (signo en Faraday)', f: `ε = −${F('ΔΦ', 'Δ<i>t</i>')}`,
          vars: [['−', 'La fem inducida se opone al cambio de flujo', '—']] }
      ],
      dato: 'Las montañas rusas modernas usan frenos de Lenz: imanes y aletas de cobre que no se desgastan.'
    },
    {
      id: '7.7', t: 'Transformadores', v: ['t7-transformador'],
      intro: `<p>Un <b>transformador</b> cambia el voltaje de una corriente <b>alterna</b>. Tiene dos bobinas (primaria y secundaria) enrolladas en un núcleo de hierro. La CA en la primaria crea un flujo que cambia constantemente y que induce un voltaje en la secundaria (ley de Faraday).</p>
      <p>La relación de voltajes es igual a la relación de vueltas: si la secundaria tiene más vueltas, <b>eleva</b> el voltaje; si tiene menos, lo <b>reduce</b>. Como la potencia se conserva (casi), al subir el voltaje baja la corriente.</p>
      <p>Por eso la energía se transporta a <b>alto voltaje</b>: con menos corriente hay mucho menos pérdida por efecto Joule en los cables. Cerca de las casas, transformadores en los postes bajan el voltaje a 127 V.</p>`,
      prop: 'Distribuir la energía eléctrica eficientemente y adaptar voltajes a cada aparato.',
      vida: [
        'Los transformadores de los postes de luz.',
        'Los cargadores de celular y laptop reducen 127 V a 5–20 V.',
        'Las subestaciones eléctricas elevan el voltaje a 230,000 V o más.',
        'Los soldadores eléctricos reducen el voltaje y elevan la corriente.'
      ],
      formulas: [
        { n: 'Relación del transformador', f: `${F('<i>V<sub>s</sub></i>', '<i>V<sub>p</sub></i>')} = ${F('<i>N<sub>s</sub></i>', '<i>N<sub>p</sub></i>')}`,
          vars: [['V<sub>p</sub>, V<sub>s</sub>', 'Voltaje primario y secundario', 'V'], ['N<sub>p</sub>, N<sub>s</sub>', 'Número de vueltas de cada bobina', '—']] },
        { n: 'Conservación de la potencia (ideal)', f: '<i>V<sub>p</sub></i>·<i>I<sub>p</sub></i> = <i>V<sub>s</sub></i>·<i>I<sub>s</sub></i>',
          vars: [['I<sub>p</sub>, I<sub>s</sub>', 'Corrientes primaria y secundaria', 'A']] }
      ],
      ej: { p: 'Un transformador tiene 1000 vueltas en la primaria (127 V) y 50 en la secundaria. ¿Voltaje de salida?', s: ['Vs = 127 · 50/1000'], r: 'Vs = 6.35 V (reductor).' },
      dato: 'Los transformadores no funcionan con corriente directa: sin cambio de flujo no hay inducción.'
    },
    {
      id: '7.8', t: 'Motores y generadores eléctricos', v: ['t7-motor'],
      intro: `<p>Un <b>motor eléctrico</b> convierte energía eléctrica en <b>movimiento</b>: una bobina con corriente dentro de un campo magnético siente fuerzas (Lorentz) que la hacen girar. Un conmutador o la corriente alterna invierten el sentido para que siga girando.</p>
      <p>Un <b>generador</b> hace lo contrario: convierte <b>movimiento en electricidad</b>. Al girar una bobina dentro de un campo magnético, el flujo cambia y se induce un voltaje (Faraday). Su salida natural es corriente alterna.</p>
      <p>En el fondo son la misma máquina: un motor de auto eléctrico funciona como generador al frenar (frenado regenerativo).</p>`,
      prop: 'Conectar el mundo mecánico con el eléctrico.',
      vida: [
        'Licuadoras, ventiladores, lavadoras y elevadores (motores).',
        'Autos eléctricos e híbridos.',
        'Turbinas eólicas e hidroeléctricas (generadores).',
        'El dínamo de una bicicleta que enciende su faro.'
      ],
      formulas: [
        { n: 'Fem máxima de un generador', f: 'ε<sub>máx</sub> = <i>N</i>·<i>B</i>·<i>A</i>·ω',
          vars: [['N', 'Número de vueltas', '—'], ['B', 'Campo magnético', 'T'], ['A', 'Área de la bobina', 'm²'], ['ω', 'Velocidad angular de giro', 'rad/s']] }
      ],
      dato: 'Más del 40% de la electricidad del mundo la consumen motores eléctricos.'
    },
    {
      id: '7.9', t: 'Ondas electromagnéticas y espectro', v: ['t7-ondas'],
      intro: `<p>James Clerk <b>Maxwell</b> unificó electricidad y magnetismo en cuatro ecuaciones y predijo que un campo eléctrico variable crea uno magnético variable y viceversa, de modo que se “empujan” mutuamente y viajan por el espacio: son las <b>ondas electromagnéticas</b>, que viajan a la velocidad de la luz. ¡La luz es una onda electromagnética!</p>
      <p>El <b>espectro electromagnético</b> ordena estas ondas por frecuencia: <b>radio</b> (radio, TV), <b>microondas</b> (WiFi, hornos, celulares), <b>infrarrojo</b> (calor, controles remotos), <b>luz visible</b>, <b>ultravioleta</b> (broncea, esteriliza), <b>rayos X</b> (radiografías) y <b>rayos gamma</b> (medicina nuclear). A mayor frecuencia, mayor energía.</p>`,
      prop: 'Comprender la tecnología de comunicaciones y la radiación que nos rodea.',
      vida: [
        'WiFi y Bluetooth funcionan a 2.4 y 5 GHz (microondas).',
        'Las radiografías usan rayos X que atraviesan tejidos blandos.',
        'El bloqueador solar protege de la radiación ultravioleta.',
        'El GPS recibe ondas de radio de satélites.'
      ],
      formulas: [
        { n: 'Velocidad de las ondas EM', f: '<i>c</i> = λ·<i>f</i> = 3×10⁸ m/s',
          vars: [['c', 'Velocidad de la luz', 'm/s'], ['λ', 'Longitud de onda', 'm'], ['f', 'Frecuencia', 'Hz']] }
      ],
      ej: { p: 'Una estación de radio FM transmite a 100 MHz. ¿Longitud de onda?', s: ['λ = c/f = 3×10⁸ / 100×10⁶'], r: 'λ = 3 m' },
      dato: 'Heinrich Hertz comprobó las ondas de Maxwell en 1887; por eso la frecuencia se mide en hertz.'
    }
  ],
  memo: [
    ['ε = −N·ΔΦ/Δt', 'Ley de Faraday'],
    ['F = q·v·B', 'Fuerza magnética'],
    ['Φ = B·A', 'Flujo magnético'],
    ['Vs/Vp = Ns/Np', 'Transformador'],
    ['B = μ₀I/2πr', 'Campo de un cable'],
    ['c = λ·f', 'Ondas electromagnéticas']
  ],
  vf: [
    ['Si partes un imán a la mitad obtienes un polo norte y un polo sur separados.', false, 'Obtienes dos imanes, cada uno con N y S.'],
    ['Una corriente eléctrica crea un campo magnético.', true, 'Lo demostró Oersted en 1820.'],
    ['Un imán quieto dentro de una bobina induce corriente.', false, 'Se necesita un cambio de flujo.'],
    ['Los transformadores funcionan con corriente directa.', false, 'Solo con corriente alterna (flujo variable).'],
    ['La luz es una onda electromagnética.', true, 'Predicha por Maxwell.'],
    ['El polo norte geográfico es un polo sur magnético.', true, 'Por eso atrae al norte de la brújula.'],
    ['Un motor convierte movimiento en electricidad.', false, 'Eso es un generador; el motor hace lo contrario.'],
    ['La corriente inducida se opone al cambio que la produce.', true, 'Ley de Lenz.']
  ],
  clasif: {
    titulo: '¿Motor o generador?',
    cats: ['Motor', 'Generador'],
    items: [['Licuadora', 0], ['Turbina eólica', 1], ['Ventilador', 0], ['Dínamo de bicicleta', 1], ['Lavadora', 0], ['Planta hidroeléctrica', 1], ['Auto eléctrico acelerando', 0], ['Auto eléctrico frenando', 1]]
  },
  examen: [
    { q: 'Polos magnéticos iguales:', o: ['Se atraen', 'Se repelen', 'No interactúan', 'Se neutralizan'], a: 1, e: 'Igual que las cargas del mismo signo.' },
    { q: '¿Quién demostró que una corriente desvía una brújula?', o: ['Faraday', 'Oersted', 'Ohm', 'Newton'], a: 1, e: 'Hans Christian Oersted, en 1820.' },
    { q: 'La unidad del campo magnético en el SI es:', o: ['Weber', 'Tesla', 'Henry', 'Gauss'], a: 1, e: 'El tesla (T).' },
    { q: 'La ley de Faraday dice que se induce un voltaje cuando:', o: ['Hay un imán cerca', 'El flujo magnético cambia', 'La corriente es directa', 'La temperatura sube'], a: 1, e: 'Lo esencial es el cambio de flujo.' },
    { q: 'La ley de Lenz establece que la corriente inducida:', o: ['Ayuda al cambio', 'Se opone al cambio', 'Es siempre cero', 'Es constante'], a: 1, e: 'Por la conservación de la energía.' },
    { q: 'Un transformador con Np = 500 y Ns = 100 conectado a 120 V da:', o: ['600 V', '24 V', '120 V', '12 V'], a: 1, e: 'Vs = 120·100/500 = 24 V.' },
    { q: 'Un motor eléctrico transforma:', o: ['Calor en electricidad', 'Electricidad en movimiento', 'Movimiento en electricidad', 'Luz en electricidad'], a: 1, e: 'Por la fuerza magnética sobre una bobina con corriente.' },
    { q: 'Una carga en reposo dentro de un campo magnético:', o: ['Siente una fuerza grande', 'No siente fuerza magnética', 'Gira en círculos', 'Se acelera'], a: 1, e: 'F = qvB sen θ; si v = 0, F = 0.' },
    { q: 'Un cable de 2 m con 3 A perpendicular a 0.5 T siente una fuerza de:', o: ['3 N', '6 N', '1.5 N', '12 N'], a: 0, e: 'F = BIL = 0.5·3·2 = 3 N.' },
    { q: '¿Qué onda tiene mayor frecuencia?', o: ['Radio', 'Microondas', 'Luz visible', 'Rayos X'], a: 3, e: 'Orden: radio < microondas < IR < visible < UV < X < gamma.' },
    { q: 'La energía eléctrica se transporta a alto voltaje para:', o: ['Que llegue más rápido', 'Reducir las pérdidas por calor', 'Que sea más peligrosa', 'Cambiar su frecuencia'], a: 1, e: 'Menos corriente ⇒ menos pérdida I²R.' },
    { q: 'El campo magnético terrestre se genera por:', o: ['La Luna', 'El hierro líquido del núcleo en movimiento', 'Las auroras', 'La atmósfera'], a: 1, e: 'Efecto geodinamo.' }
  ]
});

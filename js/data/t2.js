/* Tema 2: Dinámica de la partícula */
TEMAS.push({
  id: 2, slug: 'dinamica', nombre: 'Dinámica de la partícula', color: '#F08A24',
  frase: 'Por qué las cosas se mueven, aceleran, frenan y chocan.',
  proposito: `La dinámica estudia el <b>movimiento y sus causas</b>. Primero aprenderás a <b>describir</b> el movimiento (cinemática: posición, velocidad, aceleración) y después a <b>explicarlo</b> con las leyes de Newton, la energía y la cantidad de movimiento. Su propósito es que puedas <b>predecir</b> dónde estará un objeto, qué fuerza necesita, cuánta energía gasta y qué pasa cuando choca. Con estas ideas se diseñan autos, cohetes, juegos mecánicos y videojuegos.`,
  objetivos: [
    'Describir movimientos rectilíneos, de caída libre, parabólicos y circulares.',
    'Aplicar la segunda y tercera ley de Newton.',
    'Calcular trabajo, energía, potencia e impulso.',
    'Usar la conservación de la energía y del momento para resolver problemas.'
  ],
  subtemas: [
    {
      id: '2.1', t: 'Introducción: posición, velocidad y aceleración', v: ['t2-intro'],
      intro: `<p>Para describir un movimiento necesitamos un <b>sistema de referencia</b> (un origen y ejes). La <b>posición</b> (x) dice dónde está el objeto; el <b>desplazamiento</b> (Δx) es el cambio de posición (vector), mientras que la <b>distancia</b> es lo que realmente recorrió (escalar).</p>
      <p>La <b>velocidad</b> indica qué tan rápido cambia la posición y en qué dirección; la <b>rapidez</b> es solo su magnitud. La <b>aceleración</b> indica qué tan rápido cambia la velocidad: si un auto pasa de 0 a 100 km/h en 5 s tiene mayor aceleración que uno que tarda 10 s.</p>
      <p>La <b>cinemática</b> describe el movimiento sin preguntar sus causas; la <b>dinámica</b> relaciona el movimiento con las fuerzas.</p>`,
      prop: 'Tener las herramientas para medir y describir cualquier movimiento.',
      vida: [
        'El velocímetro del auto mide rapidez instantánea.',
        'Las apps de mapas calculan tu velocidad promedio y el tiempo de llegada.',
        'Los relojes deportivos miden distancia y ritmo al correr.',
        'Los airbags se activan al detectar una aceleración (desaceleración) enorme.'
      ],
      formulas: [
        { n: 'Velocidad media', f: `<i>v</i> = ${F('Δ<i>x</i>', 'Δ<i>t</i>')}`,
          vars: [['v', 'Velocidad media', 'm/s'], ['Δx', 'Desplazamiento (x final − x inicial)', 'm'], ['Δt', 'Intervalo de tiempo', 's']] },
        { n: 'Aceleración media', f: `<i>a</i> = ${F('Δ<i>v</i>', 'Δ<i>t</i>')} = ${F('<i>v<sub>f</sub></i> − <i>v<sub>i</sub></i>', '<i>t</i>')}`,
          vars: [['a', 'Aceleración', 'm/s²'], ['v<sub>f</sub>', 'Velocidad final', 'm/s'], ['v<sub>i</sub>', 'Velocidad inicial', 'm/s']] }
      ],
      ej: { p: 'Un ciclista pasa de 2 m/s a 10 m/s en 4 s. ¿Cuál es su aceleración?',
        s: ['a = (10 − 2)/4', 'a = 8/4'], r: 'a = 2 m/s²' },
      dato: 'Para pasar de km/h a m/s divide entre 3.6: 72 km/h = 20 m/s.'
    },
    {
      id: '2.2', t: 'MRU y MRUA', v: ['t2-mru'],
      intro: `<p>El <b>Movimiento Rectilíneo Uniforme (MRU)</b> ocurre en línea recta con <b>velocidad constante</b>: recorre distancias iguales en tiempos iguales y su aceleración es cero. Su gráfica posición-tiempo es una recta inclinada.</p>
      <p>El <b>Movimiento Rectilíneo Uniformemente Acelerado (MRUA)</b> tiene <b>aceleración constante</b>: la velocidad aumenta (o disminuye) la misma cantidad cada segundo. Su gráfica velocidad-tiempo es una recta y la de posición-tiempo es una parábola.</p>
      <p>Las cuatro ecuaciones del MRUA relacionan cinco variables (vᵢ, v_f, a, t, d). Elige la ecuación que contenga los tres datos que conoces y la incógnita que buscas.</p>`,
      prop: 'Calcular tiempos, distancias y velocidades de objetos que se mueven en línea recta.',
      vida: [
        'Calcular a qué hora llegas si viajas a velocidad constante en carretera.',
        'Distancia de frenado de un auto (MRUA con aceleración negativa).',
        'Un avión acelerando en la pista para despegar.',
        'Escaleras eléctricas y bandas transportadoras (MRU).'
      ],
      formulas: [
        { n: 'MRU', f: '<i>d</i> = <i>v</i>·<i>t</i>',
          vars: [['d', 'Distancia recorrida', 'm'], ['v', 'Velocidad constante', 'm/s'], ['t', 'Tiempo', 's']] },
        { n: 'MRUA: velocidad final', f: '<i>v<sub>f</sub></i> = <i>v<sub>i</sub></i> + <i>a</i>·<i>t</i>',
          vars: [['v<sub>f</sub>', 'Velocidad final', 'm/s'], ['v<sub>i</sub>', 'Velocidad inicial', 'm/s'], ['a', 'Aceleración constante', 'm/s²']] },
        { n: 'MRUA: distancia', f: `<i>d</i> = <i>v<sub>i</sub></i>·<i>t</i> + ${F('1', '2')}<i>a</i>·<i>t</i>²`,
          vars: [['d', 'Distancia recorrida', 'm']] },
        { n: 'MRUA: sin tiempo', f: '<i>v<sub>f</sub></i>² = <i>v<sub>i</sub></i>² + 2<i>a</i>·<i>d</i>',
          vars: [['d', 'Distancia recorrida', 'm']] }
      ],
      ej: { p: 'Un auto parte del reposo y acelera a 3 m/s² durante 6 s. ¿Qué velocidad alcanza y cuánto recorre?',
        s: ['vf = 0 + 3·6 = 18 m/s', 'd = 0·6 + ½·3·6² = 1.5·36 = 54 m'], r: 'vf = 18 m/s (64.8 km/h) y d = 54 m.' },
      dato: 'A 100 km/h un auto recorre casi 28 metros por segundo: mirar el celular 2 s equivale a manejar 56 m a ciegas.'
    },
    {
      id: '2.3', t: 'Caída libre y tiro vertical', v: ['t2-caida'],
      intro: `<p>La <b>caída libre</b> es un MRUA vertical donde la única fuerza es el peso, así que la aceleración es la de la gravedad: <b>g = 9.81 m/s²</b> hacia abajo. Sin aire, <b>todos los cuerpos caen igual</b>, sin importar su masa (lo demostró el astronauta David Scott en la Luna con un martillo y una pluma).</p>
      <p>En el <b>tiro vertical</b> lanzas algo hacia arriba: sube frenando 9.81 m/s cada segundo, en el punto más alto su velocidad es cero y luego baja. El tiempo de subida es igual al de bajada.</p>
      <p>Convención útil: hacia arriba positivo, así que a = −g.</p>`,
      prop: 'Predecir alturas y tiempos de objetos que caen o se lanzan verticalmente.',
      vida: [
        'Calcular la altura de un pozo o un puente midiendo cuánto tarda en caer una piedra.',
        'Los paracaidistas: al principio casi caída libre, luego el aire los frena.',
        'Un balón de básquet lanzado hacia arriba.',
        'Diseño de juegos mecánicos de caída libre.'
      ],
      formulas: [
        { n: 'Velocidad en caída libre', f: '<i>v</i> = <i>g</i>·<i>t</i>',
          vars: [['v', 'Velocidad después de caer t segundos (desde reposo)', 'm/s'], ['g', 'Gravedad', '9.81 m/s²'], ['t', 'Tiempo', 's']] },
        { n: 'Altura recorrida', f: `<i>h</i> = ${F('1', '2')}<i>g</i>·<i>t</i>²`,
          vars: [['h', 'Altura de caída', 'm']] },
        { n: 'Altura máxima en tiro vertical', f: `<i>h<sub>máx</sub></i> = ${F('<i>v<sub>i</sub></i>²', '2<i>g</i>')}`,
          vars: [['h<sub>máx</sub>', 'Altura máxima alcanzada', 'm'], ['v<sub>i</sub>', 'Velocidad de lanzamiento', 'm/s']] }
      ],
      ej: { p: 'Se deja caer una piedra a un pozo y tarda 3 s en llegar al fondo. ¿Qué profundidad tiene?',
        s: ['h = ½ · 9.81 · 3²', 'h = 4.905 · 9'], r: 'h ≈ 44.1 m' },
      dato: 'En la Luna g = 1.62 m/s²: un salto que aquí dura medio segundo allá duraría unos 3 segundos.'
    },
    {
      id: '2.4', t: 'Tiro parabólico', v: ['t2-tiro'],
      intro: `<p>Cuando lanzas algo con un ángulo, su trayectoria es una <b>parábola</b>. El truco es separarlo en dos movimientos independientes: en <b>horizontal</b> es un <b>MRU</b> (no hay fuerza horizontal si despreciamos el aire) y en <b>vertical</b> es un <b>tiro vertical</b> con aceleración −g.</p>
      <p>La velocidad inicial se descompone: vₓ = v₀ cos θ y v_y = v₀ sen θ. El alcance máximo (en terreno plano) se obtiene con un ángulo de <b>45°</b>, y ángulos complementarios (30° y 60°) dan el mismo alcance.</p>
      <p>¡Prueba el simulador de cañón en la sección de laboratorio para verlo en acción!</p>`,
      prop: 'Calcular hasta dónde y qué tan alto llega un proyectil.',
      vida: [
        'Tiros libres en fútbol y canastas en básquetbol.',
        'Los bomberos ajustan el ángulo del chorro de agua.',
        'Riego por aspersión: el agua sigue parábolas.',
        'Los videojuegos de lanzar objetos usan estas mismas ecuaciones.'
      ],
      formulas: [
        { n: 'Componentes de la velocidad inicial', f: '<i>v<sub>x</sub></i> = <i>v</i>₀ cos θ &nbsp;&nbsp; <i>v<sub>y</sub></i> = <i>v</i>₀ sen θ',
          vars: [['v₀', 'Velocidad de lanzamiento', 'm/s'], ['θ', 'Ángulo de lanzamiento', '°']] },
        { n: 'Alcance horizontal', f: `<i>R</i> = ${F('<i>v</i>₀² · sen 2θ', '<i>g</i>')}`,
          vars: [['R', 'Distancia horizontal recorrida', 'm']] },
        { n: 'Altura máxima', f: `<i>H</i> = ${F('<i>v</i>₀² · sen²θ', '2<i>g</i>')}`,
          vars: [['H', 'Altura máxima', 'm']] },
        { n: 'Tiempo de vuelo', f: `<i>t<sub>v</sub></i> = ${F('2<i>v</i>₀ sen θ', '<i>g</i>')}`,
          vars: [['t<sub>v</sub>', 'Tiempo total en el aire', 's']] }
      ],
      ej: { p: 'Un balón se patea a 20 m/s con 45°. ¿Alcance y altura máxima?',
        s: ['R = 20² · sen90° / 9.81 = 400/9.81', 'H = 20² · (sen45°)² / (2·9.81) = 400·0.5/19.62'], r: 'R ≈ 40.8 m y H ≈ 10.2 m.' },
      dato: 'Con resistencia del aire el ángulo óptimo es menor a 45°: los lanzadores de bala usan unos 37° a 42°.'
    },
    {
      id: '2.5', t: 'Movimiento circular uniforme (MCU)', v: ['t2-mcu'],
      intro: `<p>En el <b>MCU</b> un objeto gira en una circunferencia con <b>rapidez constante</b>. Aunque la rapidez no cambia, la <b>dirección</b> de la velocidad cambia todo el tiempo, por eso hay una aceleración: la <b>aceleración centrípeta</b>, que apunta al centro.</p>
      <p>El <b>periodo (T)</b> es el tiempo de una vuelta y la <b>frecuencia (f)</b> el número de vueltas por segundo (Hz). La <b>velocidad angular (ω)</b> mide cuántos radianes gira por segundo.</p>
      <p>La fuerza que mantiene el giro se llama <b>fuerza centrípeta</b>: puede ser la tensión de una cuerda, la fricción de las llantas o la gravedad del Sol sobre la Tierra.</p>`,
      prop: 'Analizar todo lo que gira: ruedas, satélites, lavadoras y curvas en carretera.',
      vida: [
        'La lavadora centrifuga: el agua sale porque la ropa la deja de “sostener” en la curva.',
        'Las curvas de carretera tienen peralte para ayudar a la fuerza centrípeta.',
        'Los satélites giran alrededor de la Tierra en movimiento casi circular.',
        'La rueda de la fortuna y los discos duros.'
      ],
      formulas: [
        { n: 'Velocidad tangencial', f: `<i>v</i> = ${F('2π<i>r</i>', '<i>T</i>')} = ω·<i>r</i>`,
          vars: [['v', 'Velocidad lineal o tangencial', 'm/s'], ['r', 'Radio', 'm'], ['T', 'Periodo', 's'], ['ω', 'Velocidad angular', 'rad/s']] },
        { n: 'Frecuencia', f: `<i>f</i> = ${F('1', '<i>T</i>')}`,
          vars: [['f', 'Frecuencia', 'Hz (vueltas/s)']] },
        { n: 'Aceleración centrípeta', f: `<i>a<sub>c</sub></i> = ${F('<i>v</i>²', '<i>r</i>')}`,
          vars: [['a<sub>c</sub>', 'Aceleración hacia el centro', 'm/s²']] },
        { n: 'Fuerza centrípeta', f: `<i>F<sub>c</sub></i> = <i>m</i>·${F('<i>v</i>²', '<i>r</i>')}`,
          vars: [['F<sub>c</sub>', 'Fuerza neta hacia el centro', 'N'], ['m', 'Masa', 'kg']] }
      ],
      ej: { p: 'Un auto de 1000 kg toma una curva de 50 m de radio a 15 m/s. ¿Qué fuerza centrípeta necesita?',
        s: ['ac = 15²/50 = 4.5 m/s²', 'Fc = 1000 · 4.5'], r: 'Fc = 4500 N (la aporta la fricción de las llantas).' },
      dato: 'La “fuerza centrífuga” que sientes en una curva no es una fuerza real: es tu inercia queriendo seguir en línea recta.'
    },
    {
      id: '2.6', t: 'Segunda ley de Newton', v: ['t2-newton2'],
      intro: `<p>La <b>segunda ley de Newton</b> es la ecuación más importante de la mecánica: <b>la aceleración de un cuerpo es directamente proporcional a la fuerza neta e inversamente proporcional a su masa</b>. Si duplicas la fuerza, se duplica la aceleración; si duplicas la masa, la aceleración se reduce a la mitad.</p>
      <p>La aceleración tiene la <b>misma dirección</b> que la fuerza neta. Para resolver problemas: DCL, ejes, ΣF = m·a en cada eje.</p>
      <p>De esta ley sale la definición del newton: 1 N = 1 kg·m/s².</p>`,
      prop: 'Calcular la fuerza necesaria para lograr cierta aceleración, o la aceleración que produce una fuerza.',
      vida: [
        'Un carrito de súper vacío acelera más fácil que uno lleno.',
        'Los autos deportivos son ligeros y potentes para acelerar más.',
        'Calcular la fuerza de los frenos para detener un tren.',
        'Los cohetes reducen masa al quemar combustible y aceleran cada vez más.'
      ],
      formulas: [
        { n: 'Segunda ley de Newton', f: 'Σ<i>F</i> = <i>m</i>·<i>a</i>',
          vars: [['ΣF', 'Fuerza neta', 'N'], ['m', 'Masa (medida de la inercia)', 'kg'], ['a', 'Aceleración', 'm/s²']] },
        { n: 'Despejes', f: `<i>a</i> = ${F('Σ<i>F</i>', '<i>m</i>')} &nbsp;&nbsp; <i>m</i> = ${F('Σ<i>F</i>', '<i>a</i>')}`,
          vars: [] }
      ],
      ej: { p: 'Empujas una caja de 20 kg con 100 N y la fricción es de 40 N. ¿Aceleración?',
        s: ['ΣF = 100 − 40 = 60 N', 'a = 60/20'], r: 'a = 3 m/s²' },
      dato: 'Newton publicó sus tres leyes en 1687 en su libro <i>Principia</i>, uno de los más influyentes de la historia.'
    },
    {
      id: '2.7', t: 'Tercera ley de Newton: acción y reacción', v: ['t2-newton3'],
      intro: `<p>La <b>tercera ley</b> dice: <i>“Si un cuerpo A ejerce una fuerza sobre B, entonces B ejerce sobre A una fuerza de igual magnitud y sentido contrario”.</i></p>
      <p>Clave: las fuerzas de acción y reacción actúan sobre <b>cuerpos diferentes</b>, por eso <b>no se cancelan</b>. Cuando empujas la pared, la pared te empuja a ti; cuando la Tierra te atrae, tú atraes a la Tierra con la misma fuerza (pero ella casi no acelera por su enorme masa).</p>`,
      prop: 'Entender que las fuerzas siempre vienen en pares y cómo se impulsan las cosas.',
      vida: [
        'Los cohetes expulsan gases hacia abajo y los gases empujan al cohete hacia arriba.',
        'Al nadar empujas el agua hacia atrás y el agua te empuja hacia adelante.',
        'El retroceso de un arma o de una manguera de bomberos.',
        'Al saltar empujas el piso y el piso te impulsa.'
      ],
      formulas: [
        { n: 'Par acción-reacción', f: '<i>F</i><sub>AB</sub> = −<i>F</i><sub>BA</sub>',
          vars: [['F<sub>AB</sub>', 'Fuerza que A ejerce sobre B', 'N'], ['F<sub>BA</sub>', 'Fuerza que B ejerce sobre A', 'N'], ['−', 'Indica sentido contrario', '—']] }
      ],
      ej: { p: 'Una patinadora de 50 kg empuja a otro de 75 kg con 150 N. ¿Aceleración de cada uno?',
        s: ['Ambos reciben 150 N (en sentidos opuestos).', 'a₁ = 150/50 = 3 m/s²', 'a₂ = 150/75 = 2 m/s²'], r: 'La patinadora acelera 3 m/s² y su compañero 2 m/s², en sentidos opuestos.' },
      dato: 'Los pulpos y calamares se impulsan expulsando agua: ¡propulsión a chorro natural!'
    },
    {
      id: '2.8', t: 'Trabajo, energía y potencia', v: ['t2-trabajo', 't2-potencia'],
      intro: `<p>En física, se hace <b>trabajo</b> cuando una fuerza mueve un objeto en la dirección de la fuerza. Si cargas una mochila caminando en horizontal, tu fuerza vertical no hace trabajo sobre ella. El trabajo se mide en <b>joules (J)</b>.</p>
      <p>La <b>energía</b> es la capacidad de hacer trabajo. La <b>energía cinética</b> es la del movimiento; la <b>energía potencial gravitatoria</b> es la que tiene un objeto por su altura; la <b>potencial elástica</b> la guarda un resorte estirado. El <b>teorema trabajo-energía</b> dice que el trabajo neto es igual al cambio de energía cinética.</p>
      <p>La <b>potencia</b> mide qué tan rápido se hace un trabajo: dos personas suben las mismas escaleras (mismo trabajo), pero la que corre desarrolla más potencia. Se mide en <b>watts (W)</b>; 1 hp ≈ 746 W.</p>`,
      prop: 'Medir cuánta energía se transfiere y qué tan rápido, para diseñar máquinas y ahorrar energía.',
      vida: [
        'El recibo de luz cobra energía en kWh (potencia × tiempo).',
        'La potencia de un motor (hp) indica qué tan rápido puede acelerar o subir.',
        'Las calorías de los alimentos son energía: 1 kcal = 4184 J.',
        'Una presa guarda energía potencial en el agua elevada.'
      ],
      formulas: [
        { n: 'Trabajo', f: '<i>W</i> = <i>F</i>·<i>d</i>·cos θ',
          vars: [['W', 'Trabajo', 'J (joule = N·m)'], ['F', 'Fuerza', 'N'], ['d', 'Desplazamiento', 'm'], ['θ', 'Ángulo entre fuerza y desplazamiento', '°']] },
        { n: 'Energía cinética', f: `<i>E<sub>c</sub></i> = ${F('1', '2')}<i>m</i>·<i>v</i>²`,
          vars: [['E<sub>c</sub>', 'Energía de movimiento', 'J'], ['m', 'Masa', 'kg'], ['v', 'Rapidez', 'm/s']] },
        { n: 'Energía potencial gravitatoria', f: '<i>E<sub>p</sub></i> = <i>m</i>·<i>g</i>·<i>h</i>',
          vars: [['E<sub>p</sub>', 'Energía por altura', 'J'], ['h', 'Altura sobre el nivel de referencia', 'm']] },
        { n: 'Potencia', f: `<i>P</i> = ${F('<i>W</i>', '<i>t</i>')} = <i>F</i>·<i>v</i>`,
          vars: [['P', 'Potencia', 'W (watt = J/s)'], ['t', 'Tiempo', 's']] }
      ],
      ej: { p: 'Subes una caja de 10 kg a un estante de 2 m en 4 s. ¿Trabajo y potencia?',
        s: ['W = m·g·h = 10 · 9.81 · 2 = 196.2 J', 'P = 196.2 / 4'], r: 'W = 196.2 J y P ≈ 49 W.' },
      dato: 'La unidad “caballo de fuerza” la inventó James Watt para vender sus máquinas de vapor comparándolas con caballos.'
    },
    {
      id: '2.9', t: 'Conservación de la energía mecánica', v: ['t2-conservacion'],
      intro: `<p>El <b>principio de conservación de la energía</b> dice que la energía <b>no se crea ni se destruye, solo se transforma</b>. Si no hay fricción, la <b>energía mecánica</b> (cinética + potencial) se mantiene constante.</p>
      <p>En una montaña rusa, arriba hay mucha energía potencial y poca cinética; al bajar, la potencial se convierte en cinética y el carro acelera. Con fricción, parte de la energía se transforma en <b>calor y sonido</b>, por eso cada colina debe ser más baja que la anterior.</p>`,
      prop: 'Resolver problemas de velocidades y alturas sin necesidad de conocer las fuerzas ni el tiempo.',
      vida: [
        'Las montañas rusas no tienen motor después de la primera subida.',
        'Un péndulo de reloj intercambia energía cinética y potencial.',
        'Los autos híbridos recuperan energía al frenar (frenado regenerativo).',
        'Las hidroeléctricas transforman energía potencial del agua en eléctrica.'
      ],
      formulas: [
        { n: 'Conservación de la energía mecánica', f: '<i>E<sub>c1</sub></i> + <i>E<sub>p1</sub></i> = <i>E<sub>c2</sub></i> + <i>E<sub>p2</sub></i>',
          vars: [['1, 2', 'Estado inicial y final', '—']] },
        { n: 'Velocidad al caer desde una altura h', f: `<i>v</i> = ${R('2<i>g</i><i>h</i>')}`,
          vars: [['v', 'Rapidez al final de la caída', 'm/s'], ['h', 'Altura descendida', 'm']] }
      ],
      ej: { p: 'Un carrito de montaña rusa parte del reposo a 45 m de altura. ¿Con qué rapidez llega al punto más bajo (sin fricción)?',
        s: ['m·g·h = ½·m·v² (la masa se cancela)', 'v = √(2 · 9.81 · 45) = √882.9'], r: 'v ≈ 29.7 m/s (unos 107 km/h).' },
      dato: 'Tu cuerpo también conserva energía: transforma la química de la comida en movimiento y calor corporal.'
    },
    {
      id: '2.10', t: 'Cantidad de movimiento, impulso y choques', v: ['t2-momento', 't2-impulso'],
      intro: `<p>La <b>cantidad de movimiento</b> o <b>momento lineal (p)</b> combina masa y velocidad: un camión lento puede tener tanto momento como una bala rápida. Es un vector con la dirección de la velocidad.</p>
      <p>El <b>impulso (J)</b> es el efecto de una fuerza aplicada durante un tiempo, y es igual al <b>cambio de momento</b>. Para detener algo con menos fuerza, hay que alargar el tiempo del choque: así funcionan las bolsas de aire y los cascos.</p>
      <p>En un sistema aislado, el momento total se <b>conserva</b> en cualquier choque. En choques <b>elásticos</b> también se conserva la energía cinética; en los <b>inelásticos</b> no (se deforma o calienta), y en los <b>perfectamente inelásticos</b> los cuerpos quedan unidos.</p>`,
      prop: 'Analizar choques, explosiones y frenados, y diseñar sistemas de seguridad.',
      vida: [
        'Bolsas de aire y zonas de deformación de los autos alargan el tiempo del impacto.',
        'Flexionar las rodillas al caer de un salto reduce la fuerza.',
        'Las bolas de billar intercambian momento al chocar.',
        'El retroceso de un rifle: la bala y el arma salen con momentos iguales y opuestos.'
      ],
      formulas: [
        { n: 'Cantidad de movimiento', f: '<i>p</i> = <i>m</i>·<i>v</i>',
          vars: [['p', 'Momento lineal', 'kg·m/s'], ['m', 'Masa', 'kg'], ['v', 'Velocidad', 'm/s']] },
        { n: 'Impulso', f: '<i>J</i> = <i>F</i>·Δ<i>t</i> = Δ<i>p</i>',
          vars: [['J', 'Impulso', 'N·s'], ['F', 'Fuerza promedio', 'N'], ['Δt', 'Duración del contacto', 's']] },
        { n: 'Conservación del momento', f: '<i>m</i>₁<i>v</i>₁ + <i>m</i>₂<i>v</i>₂ = <i>m</i>₁<i>v</i>₁′ + <i>m</i>₂<i>v</i>₂′',
          vars: [['v′', 'Velocidad después del choque', 'm/s']] }
      ],
      ej: { p: 'Un vagón de 2000 kg a 3 m/s choca y se engancha con otro de 1000 kg en reposo. ¿Velocidad final?',
        s: ['p antes = 2000·3 + 1000·0 = 6000 kg·m/s', 'p después = (3000)·v', 'v = 6000/3000'], r: 'v = 2 m/s, ambos juntos.' },
      dato: 'Los cohetes funcionan por conservación del momento: aunque no tengan nada contra qué empujar en el espacio.'
    }
  ],
  memo: [
    ['F = m·a', 'Segunda ley de Newton'],
    ['Ec = ½mv²', 'Energía cinética'],
    ['Ep = mgh', 'Energía potencial'],
    ['p = m·v', 'Cantidad de movimiento'],
    ['ac = v²/r', 'Aceleración centrípeta'],
    ['P = W/t', 'Potencia']
  ],
  vf: [
    ['Sin aire, una pluma y un martillo caen al mismo tiempo.', true, 'En el vacío todos caen con la misma aceleración g.'],
    ['En el MRU la aceleración es constante y distinta de cero.', false, 'En el MRU la aceleración es cero.'],
    ['Las fuerzas de acción y reacción se cancelan entre sí.', false, 'Actúan sobre cuerpos distintos, así que no se cancelan.'],
    ['El alcance máximo de un proyectil en terreno plano se logra con 45°.', true, 'sen(2·45°) = sen90° = 1, el máximo.'],
    ['En el MCU no hay aceleración porque la rapidez es constante.', false, 'Hay aceleración centrípeta porque cambia la dirección.'],
    ['El joule es la unidad de trabajo y energía.', true, '1 J = 1 N·m.'],
    ['Un airbag reduce la fuerza al alargar el tiempo del impacto.', true, 'F = Δp/Δt: más tiempo, menos fuerza.'],
    ['Si duplicas la masa con la misma fuerza, la aceleración se duplica.', false, 'Se reduce a la mitad: a = F/m.']
  ],
  clasif: {
    titulo: '¿Qué tipo de energía predomina?',
    cats: ['Cinética', 'Potencial'],
    items: [['Auto en movimiento', 0], ['Agua en una presa', 1], ['Bala disparada', 0], ['Libro en un estante alto', 1], ['Resorte comprimido', 1], ['Corredor en plena carrera', 0], ['Arco tensado', 1], ['Viento que mueve un molino', 0]]
  },
  examen: [
    { q: 'Un auto recorre 150 m en 10 s a velocidad constante. Su velocidad es:', o: ['15 m/s', '1.5 m/s', '1500 m/s', '160 m/s'], a: 0, e: 'v = d/t = 150/10 = 15 m/s.' },
    { q: 'Una fuerza neta de 50 N actúa sobre 10 kg. La aceleración es:', o: ['500 m/s²', '5 m/s²', '0.2 m/s²', '60 m/s²'], a: 1, e: 'a = F/m = 50/10 = 5 m/s².' },
    { q: 'Un objeto se deja caer desde el reposo. Tras 2 s su velocidad es aproximadamente:', o: ['9.81 m/s', '19.6 m/s', '4.9 m/s', '39.2 m/s'], a: 1, e: 'v = g·t = 9.81·2 ≈ 19.6 m/s.' },
    { q: '¿Con qué ángulo se obtiene el mayor alcance (sin aire, terreno plano)?', o: ['30°', '45°', '60°', '90°'], a: 1, e: 'sen 2θ es máximo cuando θ = 45°.' },
    { q: 'La energía cinética de 2 kg a 3 m/s es:', o: ['6 J', '9 J', '18 J', '3 J'], a: 1, e: 'Ec = ½·2·3² = 9 J.' },
    { q: 'La energía potencial de 5 kg a 10 m de altura (g = 9.81) es:', o: ['50 J', '490.5 J', '98.1 J', '4.9 J'], a: 1, e: 'Ep = 5·9.81·10 = 490.5 J.' },
    { q: 'La tercera ley de Newton se refiere a:', o: ['La inercia', 'F = m·a', 'Acción y reacción', 'La gravitación'], a: 2, e: 'Toda acción tiene una reacción igual y opuesta.' },
    { q: 'En el MCU la aceleración apunta:', o: ['Tangente a la trayectoria', 'Hacia el centro', 'Hacia afuera', 'No hay aceleración'], a: 1, e: 'Es la aceleración centrípeta.' },
    { q: 'Una máquina hace 600 J de trabajo en 3 s. Su potencia es:', o: ['1800 W', '200 W', '603 W', '0.005 W'], a: 1, e: 'P = W/t = 600/3 = 200 W.' },
    { q: 'La cantidad de movimiento de 4 kg a 5 m/s es:', o: ['20 kg·m/s', '9 kg·m/s', '1.25 kg·m/s', '50 kg·m/s'], a: 0, e: 'p = m·v = 4·5 = 20 kg·m/s.' },
    { q: 'Si no hay fricción, la energía mecánica:', o: ['Aumenta', 'Disminuye', 'Se conserva', 'Se vuelve cero'], a: 2, e: 'Solo se transforma entre cinética y potencial.' },
    { q: '¿Por qué los airbags reducen lesiones?', o: ['Reducen la masa', 'Aumentan el tiempo del impacto', 'Aumentan la velocidad', 'Eliminan el momento'], a: 1, e: 'Con más tiempo, la fuerza promedio (Δp/Δt) es menor.' }
  ]
});

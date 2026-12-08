/* Tema 1: Estática */
TEMAS.push({
  id: 1, slug: 'estatica', nombre: 'Estática', color: '#2B59C3',
  frase: 'La física de lo que no se mueve… porque todas sus fuerzas se cancelan.',
  proposito: `La estática estudia los cuerpos en <b>equilibrio</b>: objetos en reposo o que se mueven con velocidad constante porque la suma de todas las fuerzas y de todos los giros que actúan sobre ellos es cero. Su propósito es que puedas <b>predecir si algo se sostiene o se cae</b>: un puente, un librero, una escalera recargada en la pared o tu propio cuerpo al cargar una mochila. Es la base de la ingeniería civil, mecánica y la arquitectura.`,
  objetivos: [
    'Representar fuerzas como vectores y calcular su resultante.',
    'Dibujar diagramas de cuerpo libre correctos.',
    'Aplicar las condiciones de equilibrio ΣF = 0 y Στ = 0.',
    'Calcular torques, centros de gravedad y fuerzas de fricción.'
  ],
  subtemas: [
    {
      id: '1.1', t: 'Introducción: ¿qué estudia la estática?', v: ['t1-intro'],
      intro: `<p>La <b>mecánica</b> es la rama de la física que estudia el movimiento y sus causas. Se divide en <b>cinemática</b> (describe cómo se mueve algo), <b>dinámica</b> (explica por qué se mueve) y <b>estática</b> (estudia por qué algo <i>no</i> cambia su movimiento).</p>
      <p>Un cuerpo está en <b>equilibrio</b> cuando su aceleración es cero. Hay dos tipos: <b>equilibrio estático</b> (el cuerpo está en reposo, como una lámpara colgada) y <b>equilibrio dinámico</b> (se mueve con velocidad constante, como un elevador subiendo a ritmo fijo).</p>
      <p>En estática trabajamos con dos modelos: la <b>partícula</b> (un objeto tan pequeño, comparado con las distancias, que todas las fuerzas actúan en un solo punto) y el <b>cuerpo rígido</b> (un objeto con tamaño que no se deforma y que puede girar).</p>`,
      prop: 'Conocer el lenguaje básico (fuerza, equilibrio, partícula, cuerpo rígido) que usarás en todo el tema.',
      vida: [
        'Un semáforo colgado de cables: los cables deben soportar su peso sin romperse.',
        'Un puente peatonal: los ingenieros calculan que cada viga esté en equilibrio.',
        'Un librero: si pones muchos libros arriba puede volcarse; la estática dice cuándo.',
        'Tu postura: músculos y huesos forman un sistema de palancas en equilibrio.'
      ],
      formulas: [
        { n: 'Condición de equilibrio (resumen)', f: 'Σ<i>F</i> = 0 &nbsp; y &nbsp; Σ<i>τ</i> = 0',
          vars: [['Σ', 'Sumatoria: “suma de todas”', '—'], ['F', 'Fuerza', 'N (newton)'], ['τ', 'Torque o momento de una fuerza', 'N·m']] }
      ],
      dato: 'La palabra “estática” viene del griego <i>statikós</i>, “que se detiene”. Arquímedes ya estudiaba palancas hace más de 2,200 años.'
    },
    {
      id: '1.2', t: 'Fuerza y vectores: componentes y resultante', v: ['t1-vectores'],
      intro: `<p>Una <b>fuerza</b> es una interacción que puede cambiar el estado de movimiento o deformar un cuerpo. Se mide en <b>newtons (N)</b>: 1 N es la fuerza que acelera 1 kg a 1 m/s². Sostener una manzana requiere más o menos 1 N.</p>
      <p>La fuerza es una magnitud <b>vectorial</b>: necesita <b>magnitud</b> (cuánto), <b>dirección</b> (línea de acción), <b>sentido</b> (hacia dónde) y <b>punto de aplicación</b>. En cambio, una magnitud <b>escalar</b> solo necesita un número y su unidad (masa, tiempo, temperatura).</p>
      <p>Para sumar fuerzas que no van en la misma dirección se usan <b>componentes</b>: cada fuerza se descompone en una parte horizontal (x) y otra vertical (y). Se suman todas las x, se suman todas las y, y con Pitágoras se obtiene la <b>resultante</b>.</p>`,
      prop: 'Combinar varias fuerzas en una sola equivalente (la resultante) para saber hacia dónde “gana” el conjunto.',
      vida: [
        'Dos personas jalan un carrito con cuerdas en ángulo: la resultante indica hacia dónde avanza.',
        'Un avión con viento lateral: el piloto suma vectores para corregir el rumbo.',
        'Una hamaca: la tensión de cada cuerda tiene componentes vertical (sostiene) y horizontal (estira).',
        'Patear un balón con efecto combina direcciones de fuerza.'
      ],
      formulas: [
        { n: 'Componentes de una fuerza', f: '<i>F<sub>x</sub></i> = <i>F</i> cos θ &nbsp;&nbsp; <i>F<sub>y</sub></i> = <i>F</i> sen θ',
          vars: [['F', 'Magnitud de la fuerza', 'N'], ['θ', 'Ángulo medido desde el eje x positivo', '° o rad'], ['F<sub>x</sub>, F<sub>y</sub>', 'Componentes horizontal y vertical', 'N']] },
        { n: 'Magnitud de la resultante', f: `<i>R</i> = ${R('(Σ<i>F<sub>x</sub></i>)² + (Σ<i>F<sub>y</sub></i>)²')}`,
          vars: [['R', 'Fuerza resultante (equivalente a todas)', 'N'], ['ΣF<sub>x</sub>', 'Suma de componentes horizontales', 'N'], ['ΣF<sub>y</sub>', 'Suma de componentes verticales', 'N']] },
        { n: 'Dirección de la resultante', f: `θ<sub>R</sub> = tan<sup>−1</sup>${F('Σ<i>F<sub>y</sub></i>', 'Σ<i>F<sub>x</sub></i>')}`,
          vars: [['θ<sub>R</sub>', 'Ángulo de la resultante respecto al eje x', '°']] }
      ],
      ej: { p: 'Dos fuerzas actúan sobre una argolla: F₁ = 40 N a 0° y F₂ = 30 N a 90°. ¿Cuál es la resultante?',
        s: ['ΣFx = 40 cos0° + 30 cos90° = 40 + 0 = 40 N', 'ΣFy = 40 sen0° + 30 sen90° = 0 + 30 = 30 N', 'R = √(40² + 30²) = √2500 = 50 N', 'θ = tan⁻¹(30/40) = 36.9°'],
        r: 'R = 50 N a 36.9° sobre la horizontal.' },
      dato: 'El triángulo 3-4-5 (30-40-50) es el favorito de los profesores porque da números exactos.'
    },
    {
      id: '1.3', t: 'Primera ley de Newton: la inercia', v: ['t1-newton1'],
      intro: `<p>La <b>primera ley de Newton</b> o <b>ley de la inercia</b> dice: <i>“Todo cuerpo permanece en reposo o en movimiento rectilíneo uniforme a menos que una fuerza neta externa lo obligue a cambiar ese estado”.</i></p>
      <p>La <b>inercia</b> es la tendencia de los cuerpos a resistirse a cambiar su movimiento. Depende de la <b>masa</b>: un camión tiene más inercia que una bicicleta, por eso cuesta más arrancarlo y frenarlo.</p>
      <p>Esta ley es el corazón de la estática: si la fuerza neta es cero, el cuerpo <b>no acelera</b>. Por eso “equilibrio” y “fuerza neta igual a cero” significan lo mismo.</p>`,
      prop: 'Entender que no se necesita fuerza para mantener un movimiento, sino para cambiarlo.',
      vida: [
        'Al frenar el camión, tu cuerpo sigue hacia adelante: por eso existe el cinturón de seguridad.',
        'El truco del mantel: si jalas rápido, los platos se quedan por inercia.',
        'Sacudir una toalla para quitarle el polvo: el polvo “quiere” quedarse quieto.',
        'Una nave en el espacio sigue moviéndose sin motor porque casi no hay fricción.'
      ],
      formulas: [
        { n: 'Condición de la primera ley', f: 'Σ<i>F</i> = 0 &nbsp;⇒&nbsp; <i>a</i> = 0 &nbsp;⇒&nbsp; <i>v</i> = constante',
          vars: [['ΣF', 'Fuerza neta (suma de todas las fuerzas)', 'N'], ['a', 'Aceleración', 'm/s²'], ['v', 'Velocidad', 'm/s']] }
      ],
      dato: 'Galileo descubrió la idea de la inercia antes que Newton, haciendo rodar esferas por planos inclinados.'
    },
    {
      id: '1.4', t: 'Diagrama de cuerpo libre (DCL)', v: ['t1-dcl'],
      intro: `<p>Un <b>diagrama de cuerpo libre</b> es un dibujo simplificado donde el objeto se representa como un punto o una caja, y se dibujan <b>todas las fuerzas externas</b> que actúan sobre él como flechas. Es el paso más importante para resolver cualquier problema de fuerzas.</p>
      <p><b>Pasos:</b> 1) Aísla el cuerpo (imagina que lo separas del resto). 2) Dibuja el <b>peso</b> (W = mg) hacia abajo. 3) Dibuja la <b>normal</b> (N) perpendicular a cada superficie que lo toca. 4) Dibuja <b>tensiones</b> (T) a lo largo de cada cuerda, alejándose del cuerpo. 5) Dibuja la <b>fricción</b> (f) paralela a la superficie, oponiéndose al deslizamiento. 6) Agrega fuerzas aplicadas y coloca ejes x-y.</p>
      <p>Error común: dibujar fuerzas que el cuerpo <i>ejerce</i> sobre otros. En el DCL solo van las fuerzas que <b>otros</b> ejercen <b>sobre</b> el cuerpo.</p>`,
      prop: 'Traducir una situación real a un esquema matemático que se puede resolver con ecuaciones.',
      vida: [
        'Ingenieros dibujan DCL de cada viga y columna de un edificio.',
        'Fisioterapeutas analizan fuerzas en rodillas y espalda con diagramas similares.',
        'Diseñadores de grúas y montacargas calculan tensiones con DCL.',
        'Escaladores entienden cómo se reparte la fuerza en sus anclajes.'
      ],
      formulas: [
        { n: 'Peso', f: '<i>W</i> = <i>m</i>·<i>g</i>',
          vars: [['W', 'Peso: fuerza con que la Tierra atrae al cuerpo', 'N'], ['m', 'Masa', 'kg'], ['g', 'Aceleración de la gravedad (9.81 en la Tierra)', 'm/s²']] },
        { n: 'Normal sobre superficie horizontal (sin otras fuerzas verticales)', f: '<i>N</i> = <i>m</i>·<i>g</i>',
          vars: [['N', 'Fuerza normal: empuje perpendicular de la superficie', 'N']] }
      ],
      ej: { p: 'Una caja de 5 kg descansa sobre una mesa. Dibuja su DCL y calcula la normal.',
        s: ['Fuerzas: peso W hacia abajo y normal N hacia arriba.', 'W = 5 × 9.81 = 49.05 N', 'Equilibrio vertical: N − W = 0 ⇒ N = 49.05 N'],
        r: 'N = 49.05 N, hacia arriba.' },
      dato: 'La fuerza normal no siempre es igual al peso: en un elevador que acelera, o en un plano inclinado, cambia.'
    },
    {
      id: '1.5', t: 'Equilibrio de la partícula', v: ['t1-equilibrio'],
      intro: `<p>Una partícula está en equilibrio cuando la suma vectorial de las fuerzas es cero. Como es una suma de vectores, se divide en dos ecuaciones independientes: la suma de componentes en x es cero <b>y</b> la suma en y es cero. Con dos ecuaciones puedes encontrar <b>dos incógnitas</b> (por ejemplo, dos tensiones).</p>
      <p><b>Método:</b> 1) DCL. 2) Descompón cada fuerza en x e y. 3) Escribe ΣFx = 0 y ΣFy = 0. 4) Resuelve el sistema de ecuaciones. 5) Revisa que el resultado tenga sentido (las tensiones siempre son positivas).</p>
      <p>Caso especial útil: el <b>teorema de Lamy</b>, cuando tres fuerzas concurrentes están en equilibrio: cada fuerza es proporcional al seno del ángulo opuesto.</p>`,
      prop: 'Calcular fuerzas desconocidas (tensiones, normales, reacciones) en sistemas que no se mueven.',
      vida: [
        'Calcular qué cable usar para colgar un letrero o una lámpara.',
        'Tender ropa: un tendedero muy tenso soporta tensiones enormes con poco peso.',
        'Puentes colgantes: los cables principales se calculan con equilibrio de partículas.',
        'Remolcar un auto con dos grúas en ángulo.'
      ],
      formulas: [
        { n: 'Condiciones de equilibrio de la partícula', f: 'Σ<i>F<sub>x</sub></i> = 0 &nbsp;&nbsp; Σ<i>F<sub>y</sub></i> = 0',
          vars: [['ΣF<sub>x</sub>', 'Suma de fuerzas horizontales', 'N'], ['ΣF<sub>y</sub>', 'Suma de fuerzas verticales', 'N']] },
        { n: 'Teorema de Lamy (3 fuerzas)', f: `${F('<i>F</i>₁', 'sen α')} = ${F('<i>F</i>₂', 'sen β')} = ${F('<i>F</i>₃', 'sen γ')}`,
          vars: [['F₁, F₂, F₃', 'Las tres fuerzas en equilibrio', 'N'], ['α, β, γ', 'Ángulo opuesto a cada fuerza', '°']] }
      ],
      ej: { p: 'Una lámpara de 100 N cuelga de dos cables simétricos que forman 30° con la horizontal. ¿Tensión en cada cable?',
        s: ['Por simetría T₁ = T₂ = T; las componentes x se cancelan.', 'ΣFy = 0: 2T sen30° − 100 = 0', '2T(0.5) = 100 ⇒ T = 100 N'],
        r: 'Cada cable soporta 100 N (¡tanto como el peso completo!).' },
      dato: 'Entre más horizontal es un cable, mayor tensión necesita: por eso es imposible estirar una cuerda con peso hasta dejarla perfectamente recta.'
    },
    {
      id: '1.6', t: 'Momento de una fuerza (torque) y cuerpo rígido', v: ['t1-torque'],
      intro: `<p>El <b>torque</b> o <b>momento de una fuerza</b> mide la capacidad de una fuerza para <b>hacer girar</b> un cuerpo alrededor de un eje o pivote. Depende de la fuerza y del <b>brazo de palanca</b>: la distancia perpendicular desde el pivote hasta la línea de acción de la fuerza.</p>
      <p>Convención de signos: el giro <b>antihorario</b> es positivo (+) y el <b>horario</b> es negativo (−). Un cuerpo rígido está en equilibrio total cuando cumple <b>dos condiciones</b>: ΣF = 0 (no se traslada) y Στ = 0 (no gira).</p>
      <p>Las <b>palancas</b> son la aplicación directa: de primer género (pivote al centro: balancín, tijeras), de segundo género (carga al centro: carretilla, cascanueces) y de tercer género (fuerza al centro: pinzas, antebrazo).</p>`,
      prop: 'Predecir si un objeto girará y calcular la fuerza necesaria para equilibrarlo con menor esfuerzo.',
      vida: [
        'Las manijas de las puertas están lejos de las bisagras para necesitar menos fuerza.',
        'Una llave de cruz larga afloja tuercas que con la mano sería imposible.',
        'En el subibaja, el niño más pesado se sienta más cerca del centro.',
        'Las grúas usan contrapesos para que su brazo no gire y se caiga.'
      ],
      formulas: [
        { n: 'Torque', f: '<i>τ</i> = <i>F</i>·<i>d</i> = <i>F</i>·<i>r</i>·sen θ',
          vars: [['τ', 'Torque o momento', 'N·m'], ['F', 'Fuerza aplicada', 'N'], ['d', 'Brazo de palanca (distancia perpendicular)', 'm'], ['r', 'Distancia del pivote al punto de aplicación', 'm'], ['θ', 'Ángulo entre r y F', '°']] },
        { n: 'Segunda condición de equilibrio', f: 'Σ<i>τ</i> = 0 &nbsp;⇒&nbsp; <i>F</i>₁<i>d</i>₁ = <i>F</i>₂<i>d</i>₂',
          vars: [['F₁d₁', 'Torque en un sentido', 'N·m'], ['F₂d₂', 'Torque en sentido contrario', 'N·m']] }
      ],
      ej: { p: 'En un subibaja, Ana (300 N) está a 2 m del pivote. ¿A qué distancia debe sentarse Luis (400 N) para equilibrar?',
        s: ['Στ = 0 ⇒ 300 × 2 = 400 × d', '600 = 400 d', 'd = 1.5 m'],
        r: 'Luis debe sentarse a 1.5 m del pivote, del lado contrario.' },
      dato: 'Arquímedes dijo: “Dadme un punto de apoyo y moveré el mundo”. ¡Es pura ley de la palanca!'
    },
    {
      id: '1.7', t: 'Centro de gravedad y centro de masa', v: ['t1-cg'],
      intro: `<p>El <b>centro de gravedad (CG)</b> es el punto donde se puede considerar que actúa todo el peso de un cuerpo. El <b>centro de masa (CM)</b> es el punto promedio de la distribución de la masa. En la superficie de la Tierra ambos coinciden.</p>
      <p>Un objeto es <b>estable</b> cuando su centro de gravedad está por encima de su <b>base de apoyo</b>. Si el CG sale de la base, el peso genera un torque que lo vuelca. Entre más bajo el CG y más ancha la base, más estable.</p>
      <p>Para objetos simétricos y uniformes, el CG está en su centro geométrico. Para sistemas de varias masas se calcula con un <b>promedio ponderado</b> de las posiciones.</p>`,
      prop: 'Saber dónde “se concentra” el peso de un objeto para predecir su estabilidad.',
      vida: [
        'Los autos de carreras son bajos para tener el CG cerca del suelo y no volcarse en curvas.',
        'Al cargar una mochila pesada te inclinas hacia adelante para mantener tu CG sobre los pies.',
        'Los equilibristas usan una vara larga que baja su CG y aumenta su inercia de rotación.',
        'Los muebles altos se anclan a la pared porque su CG está muy arriba.'
      ],
      formulas: [
        { n: 'Centro de masa de un sistema (en x)', f: `<i>x</i><sub>CM</sub> = ${F('Σ <i>m<sub>i</sub></i>·<i>x<sub>i</sub></i>', 'Σ <i>m<sub>i</sub></i>')}`,
          vars: [['x<sub>CM</sub>', 'Posición del centro de masa', 'm'], ['m<sub>i</sub>', 'Masa de cada parte', 'kg'], ['x<sub>i</sub>', 'Posición de cada parte', 'm']] }
      ],
      ej: { p: 'Una barra ligera tiene 2 kg en x = 0 m y 6 kg en x = 4 m. ¿Dónde está el centro de masa?',
        s: ['x_CM = (2·0 + 6·4)/(2 + 6)', 'x_CM = 24/8'],
        r: 'x_CM = 3 m (más cerca de la masa mayor).' },
      dato: 'La Torre de Pisa no se cae porque, aunque está inclinada unos 4°, su centro de gravedad sigue sobre su base.'
    },
    {
      id: '1.8', t: 'Fricción estática y cinética', v: ['t1-friccion'],
      intro: `<p>La <b>fricción</b> o rozamiento es la fuerza que se opone al deslizamiento entre dos superficies en contacto. Aparece por las microscópicas irregularidades de las superficies y las atracciones entre sus moléculas.</p>
      <p>La <b>fricción estática</b> actúa cuando el objeto <b>aún no se mueve</b>: crece según la fuerza que aplicas, hasta un valor máximo μₛN. Si empujas más que eso, el objeto arranca. Después actúa la <b>fricción cinética</b>, que es constante y normalmente menor (μₖ &lt; μₛ): por eso cuesta más arrancar un mueble que mantenerlo deslizando.</p>
      <p>El <b>coeficiente de fricción μ</b> no tiene unidades y depende de los materiales: hule sobre asfalto seco ≈ 0.9; madera sobre madera ≈ 0.4; hielo sobre hielo ≈ 0.05.</p>`,
      prop: 'Calcular la fuerza mínima para mover algo y entender por qué podemos caminar, frenar y sostener objetos.',
      vida: [
        'Caminar: tu zapato empuja el suelo hacia atrás y la fricción te impulsa hacia adelante.',
        'Los frenos de un auto o bicicleta convierten movimiento en calor por fricción.',
        'Las llantas lisas en lluvia pierden fricción: el auto derrapa.',
        'Los cerillos encienden por el calor de la fricción.'
      ],
      formulas: [
        { n: 'Fricción estática máxima', f: '<i>f<sub>s,máx</sub></i> = <i>μ<sub>s</sub></i>·<i>N</i>',
          vars: [['f<sub>s,máx</sub>', 'Máxima fricción antes de que se mueva', 'N'], ['μ<sub>s</sub>', 'Coeficiente de fricción estática', 'sin unidades'], ['N', 'Fuerza normal', 'N']] },
        { n: 'Fricción cinética', f: '<i>f<sub>k</sub></i> = <i>μ<sub>k</sub></i>·<i>N</i>',
          vars: [['f<sub>k</sub>', 'Fricción durante el deslizamiento', 'N'], ['μ<sub>k</sub>', 'Coeficiente de fricción cinética', 'sin unidades']] },
        { n: 'Ángulo de reposo en un plano inclinado', f: 'tan θ = <i>μ<sub>s</sub></i>',
          vars: [['θ', 'Ángulo máximo antes de que el objeto resbale', '°']] }
      ],
      ej: { p: 'Un ropero de 80 kg está en el piso (μₛ = 0.5). ¿Qué fuerza mínima hace falta para moverlo?',
        s: ['N = m·g = 80 × 9.81 = 784.8 N', 'fₛ,máx = 0.5 × 784.8 = 392.4 N'],
        r: 'Hay que empujar con más de 392.4 N.' },
      dato: 'Sin fricción no podrías caminar, escribir con lápiz, ni hacer nudos: ¡todo resbalaría!'
    }
  ],
  memo: [
    ['ΣF = 0', 'Equilibrio de traslación'],
    ['τ = F·d', 'Torque'],
    ['W = m·g', 'Peso'],
    ['f = μ·N', 'Fricción'],
    ['Fx = F cos θ', 'Componente horizontal'],
    ['Στ = 0', 'Equilibrio de rotación']
  ],
  vf: [
    ['La fuerza es una magnitud escalar.', false, 'Es vectorial: tiene magnitud, dirección y sentido.'],
    ['Si la fuerza neta es cero, el cuerpo puede moverse con velocidad constante.', true, 'Es el equilibrio dinámico (primera ley de Newton).'],
    ['El torque aumenta si aplicas la fuerza más lejos del pivote.', true, 'τ = F·d: más brazo de palanca, más torque.'],
    ['La fricción cinética suele ser mayor que la estática.', false, 'Normalmente μk < μs; por eso cuesta más arrancar.'],
    ['El peso se mide en kilogramos.', false, 'El peso es una fuerza: se mide en newtons. La masa va en kg.'],
    ['Un objeto con centro de gravedad bajo es más estable.', true, 'Necesita inclinarse más para que el CG salga de su base.'],
    ['En un DCL se dibujan las fuerzas que el cuerpo ejerce sobre otros.', false, 'Solo las fuerzas que otros ejercen sobre el cuerpo.'],
    ['El newton equivale a kg·m/s².', true, 'De F = m·a.']
  ],
  clasif: {
    titulo: '¿Escalar o vectorial?',
    cats: ['Escalar', 'Vectorial'],
    items: [['Masa', 0], ['Fuerza', 1], ['Tiempo', 0], ['Peso', 1], ['Temperatura', 0], ['Velocidad', 1], ['Volumen', 0], ['Torque', 1], ['Energía', 0], ['Aceleración', 1]]
  },
  examen: [
    { q: '¿Qué estudia la estática?', o: ['Los cuerpos en equilibrio', 'El movimiento acelerado', 'La luz', 'Las cargas en movimiento'], a: 0, e: 'Estudia cuerpos con aceleración cero: en reposo o velocidad constante.' },
    { q: 'Una fuerza de 20 N forma 60° con la horizontal. Su componente x es:', o: ['10 N', '17.3 N', '20 N', '34.6 N'], a: 0, e: 'Fx = 20 cos60° = 20(0.5) = 10 N.' },
    { q: 'Dos fuerzas perpendiculares de 6 N y 8 N tienen una resultante de:', o: ['14 N', '2 N', '10 N', '48 N'], a: 2, e: '√(6² + 8²) = √100 = 10 N.' },
    { q: 'La unidad del torque en el SI es:', o: ['N', 'N·m', 'J/s', 'kg·m'], a: 1, e: 'Fuerza (N) por distancia (m).' },
    { q: 'La primera ley de Newton también se llama:', o: ['Ley de acción y reacción', 'Ley de la inercia', 'Ley de Hooke', 'Ley de la gravitación'], a: 1, e: 'Describe la tendencia de los cuerpos a conservar su estado de movimiento.' },
    { q: 'En un subibaja, un niño de 200 N está a 3 m del pivote. ¿A qué distancia debe ir otro de 300 N?', o: ['1 m', '2 m', '3 m', '4.5 m'], a: 1, e: '200·3 = 300·d ⇒ d = 2 m.' },
    { q: 'La fricción estática máxima de una caja con N = 100 N y μs = 0.3 es:', o: ['3 N', '30 N', '33 N', '300 N'], a: 1, e: 'fs = μs·N = 0.3·100 = 30 N.' },
    { q: '¿Qué fuerza siempre es perpendicular a la superficie de contacto?', o: ['La fricción', 'La tensión', 'La normal', 'El peso'], a: 2, e: 'La normal es, por definición, perpendicular a la superficie.' },
    { q: 'Un cuerpo rígido está en equilibrio completo si:', o: ['ΣF = 0 solamente', 'Στ = 0 solamente', 'ΣF = 0 y Στ = 0', 'Su velocidad aumenta'], a: 2, e: 'No debe trasladarse ni girar.' },
    { q: 'El peso de una persona de 60 kg (g = 9.81 m/s²) es:', o: ['60 N', '588.6 N', '6.1 N', '600 kg'], a: 1, e: 'W = 60 × 9.81 = 588.6 N.' },
    { q: '¿Dónde conviene poner la manija de una puerta?', o: ['Junto a las bisagras', 'Lejos de las bisagras', 'En el centro exacto', 'Da igual'], a: 1, e: 'Mayor brazo de palanca, mayor torque con menos fuerza.' },
    { q: 'Masas de 1 kg en x = 0 m y 3 kg en x = 4 m. El centro de masa está en:', o: ['x = 1 m', 'x = 2 m', 'x = 3 m', 'x = 4 m'], a: 2, e: '(1·0 + 3·4)/4 = 3 m.' }
  ]
});

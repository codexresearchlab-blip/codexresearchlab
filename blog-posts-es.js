/* Codex Research - contenido del blog en español.
   Se expone en window.REA.POSTS_ES como un mapa slug -> campos traducidos.

   No es una copia del post entero: solo los campos que cambian de idioma
   (title, metaTitle, metaDescription, category, date, excerpt, imageAlt, body,
   faq, cta). El resto -- slug, dateISO, image, references, related -- se hereda
   del post en inglés, así una corrección de fuente o de portada no hay que
   hacerla dos veces.

   Un artículo sin entrada aquí NO genera página en español: build-seo.js lo
   salta. Publicar /es/article/<slug>/ con el texto en inglés sería peor que no
   tener la página.

   Los enlaces internos del cuerpo se escriben igual que en inglés
   (article/<slug>/, catalog/, verify/): build-seo.js los reescribe a su versión
   en español cuando existe, y los deja en inglés cuando no. */
(function () {
  const cite = (text, url) =>
    ` <a class="cite" href="${url}" target="_blank" rel="noopener nofollow">(${text})</a>`;

  const POSTS_ES = {

    'buy-research-peptides-panama': {
      title: 'Guía para pedir péptidos de investigación en Panamá, paso a paso',
      metaTitle: 'Guía de compra de péptidos en Panamá: lote, COA y pago',
      metaDescription: 'Guía para pedir péptidos de investigación en Panamá: cómo se verifica cada lote, qué debe mostrar el COA, entrega en la ciudad y formas de pago.',
      category: 'Guía de compra',
      date: '02 ago 2026',
      excerpt: 'Entrega el mismo día en la ciudad de Panamá, pago local y cómo verificar cada lote antes de pagar.',
      imageAlt: 'Tiempos de entrega, pago en el checkout y cómo comprobar un lote antes de pagar.',
      body: `
        <p class="lead">Comprar péptidos de investigación en Panamá se diferencia de pedirlos al extranjero en algo que pesa más que el precio: el material ya está en el país. No hay nada esperando en aduana ni semanas de tránsito. Esta guía cubre cómo se hace el pedido, cuánto cuesta y cuánto tarda la entrega, cómo se paga, y cómo comprobar un vial antes de pagarlo.</p>

        <h2>Cómo se hace un pedido</h2>
        <p>Agregas los productos al carrito y pagas en el sitio. El pedido se cierra en el checkout, no se negocia por chat, y el precio que cobra el servidor se calcula en el momento del pago, así que coincide con lo que muestra el carrito.</p>
        <ol>
          <li>Entra al <a href="catalog/">catálogo</a>, elige el compuesto y la presentación, y agrégalo al carrito.</li>
          <li>En el checkout indicas los datos de entrega y eliges la forma de pago.</li>
          <li>Pagas según el método: Yappy y ACH Express se confirman con el comprobante, la cripto se verifica en cadena y la tarjeta se paga con un enlace que llega por correo.</li>
          <li>El pedido sale del inventario local en cuanto el pago queda confirmado. Con efectivo contra entrega, en Ciudad de Panamá, se paga al recibir.</li>
        </ol>
        <p>Un especialista responde dudas por WhatsApp antes y después del pedido. Es un canal de soporte, no un paso de la compra: nada hay que arreglar por mensaje para que un pedido salga.</p>

        <h2>Tiempos y costo de entrega</h2>
        <ul>
          <li><b>Ciudad de Panamá:</b> el mismo día, de 1 a 2 horas, $4 de envío fijo.</li>
          <li><b>Interior:</b> David, Chitré, Colón y otras ciudades, al siguiente día hábil por transporte Fergunson.</li>
          <li><b>Envío gratis</b> en pedidos sobre $100.</li>
        </ul>
        <p>Todo sale en empaque sellado y protegido, y cada vial va etiquetado con su compuesto, su concentración y su número de lote. Si el sello llega roto, no recibas el paquete.</p>

        <h2>Por qué el inventario local cambia el material, no solo la espera</h2>
        <p>Un paquete internacional pasa semanas moviéndose entre bodegas y vehículos, y lo que cuenta son los ciclos de temperatura y humedad que atravesó, no los días que pasaron. Los péptidos se degradan por rutas que avanzan más rápido cuanto más sube la temperatura, así que el tránsito no es un periodo neutro.<a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> Un péptido liofilizado es estable mientras se mantenga seco, y cada calentamiento y enfriamiento es una oportunidad para que la humedad llegue hasta él.</p>
        <p>Dos horas dentro de una ciudad son un solo trayecto corto. Es una propiedad del material y de cómo viaja, y nuestra guía de <a href="article/how-to-store-research-peptides/">almacenamiento</a> lo explica en detalle.</p>

        <h2>Pagar desde Panamá</h2>
        <p>El pedido se hace en el checkout del sitio, y se paga de una de estas cinco formas.</p>
        <ul>
          <li><b>Yappy:</b> haces el pedido, envías el pago por Yappy y mandas el comprobante por WhatsApp. El pedido sale en cuanto se confirma el pago.</li>
          <li><b>ACH Express:</b> haces el pedido y recibes los datos de la cuenta por WhatsApp. Transfieres desde tu banca en línea y el pedido sale en cuanto se confirma el pago.</li>
          <li><b>Efectivo contra entrega:</b> solo en Ciudad de Panamá. Haces el pedido en el sitio y le pagas al mensajero cuando lo recibes.</li>
          <li><b>Tarjeta de crédito:</b> haces el pedido y te llega por correo un enlace de pago seguro. Se suma un cargo del 3 % al total.</li>
          <li><b>Cripto:</b> USDC o USDT en Ethereum, enviados desde tu propia billetera y verificados en cadena antes de liberar el pedido.</li>
        </ul>
        <p>Los precios se muestran en dólares estadounidenses, la moneda de curso en Panamá, así que no hay conversión al momento de pagar.</p>

        <h2>Comprobar un vial antes de pagar</h2>
        <p>Esta parte conviene hacerla compres donde compres. Un número de lote impreso en una etiqueta solo sirve si conecta con algo.</p>
        <ul>
          <li>Escribe el número de lote en la <a href="verify/">página de verificación</a>. Te dice si ese lote existe y a qué documento corresponde.</li>
          <li>Pide el certificado de análisis de ese lote. Se puede pedir antes del pedido, no solo después.</li>
          <li>Lee el certificado completo, no solo la cifra de pureza. Un porcentaje citado sin la columna, el gradiente y la longitud de onda que lo produjeron no lo puede repetir nadie más, y por eso los procedimientos analíticos se informan con sus condiciones.<a class="cite" href="https://doi.org/10.1201/b12039" target="_blank" rel="noopener nofollow">(Ref.: Swartz y Krull, 2012)</a> Nuestra guía sobre <a href="article/how-to-read-a-certificate-of-analysis/">cómo leer un certificado</a> explica qué significa cada campo y qué ausencias importan.</li>
        </ul>
        <p>Las tres preguntas que responde un documento completo son qué lote es, qué tan puro está y si es la molécula correcta. Un documento que solo responde una está incompleto, venga de donde venga.</p>

        <h2>Qué revisar en la etiqueta</h2>
        <p>El nombre del compuesto, la concentración en miligramos y el número de lote tienen que estar los tres, y coincidir con el certificado. Si el número del papel y el del vial no son el mismo, el documento describe otro material.</p>
        <p>Las condiciones de almacenamiento que trae la etiqueta mandan sobre cualquier regla general, incluidas las de nuestras propias guías.</p>

        <!--LAB-TABLE-->

        <h2>Qué preguntarle a cualquier proveedor</h2>
        <p>Tres preguntas resuelven casi todo, y conviene hacerlas antes de pagar.</p>
        <ul>
          <li><b>¿El número de lote del documento coincide con el del vial?</b> Si no, el certificado describe el material de otra persona.</li>
          <li><b>¿Con qué método se midió, y en qué fecha?</b> Un porcentaje sin procedimiento detrás es una afirmación, no un resultado.</li>
          <li><b>¿Quién firma el certificado, y además vende lo que midió?</b> Que mida un tercero separa a quien afirma de quien cobra.</li>
        </ul>
        <p>Ninguna es específica de Panamá ni de este proveedor. Son los criterios que hacen comprobable cualquier compra, y un proveedor que no pueda responderlas ya te dijo algo útil.</p>

        <h2>Pedir desde fuera de la ciudad</h2>
        <p>El interior se atiende por transporte terrestre con entrega al siguiente día hábil, así que un pedido hecho tarde llega al día laborable siguiente y no esa misma noche. Los feriados lo corren un día.</p>
        <p>El empaque es el mismo sin importar el destino: sellado, protegido y etiquetado por vial. El día adicional es un tramo controlado y no un trámite de aduana, porque el inventario ya está en el país.</p>

        <h2>Qué esperar al abrirlo</h2>
        <p>El material liofilizado puede verse como muy poco: una película fina, unas escamas en el vidrio, a veces nada evidente. Un vial que parece vacío casi siempre no ha perdido nada, y es consecuencia de <a href="article/lyophilization-freeze-drying/">cómo funciona la liofilización</a> y de si la formulación llevaba un agente de relleno.<a class="cite" href="https://doi.org/10.1016/s0378-5173(00)00423-3" target="_blank" rel="noopener nofollow">(Ref.: Wang, 2000)</a></p>
        <p>Deja que un vial frío llegue a temperatura ambiente antes de abrirlo, para que no se forme condensación por dentro. Guárdalo seco, fresco y lejos de la luz directa.</p>

        <h2>Precios e inventario</h2>
        <p>Estos son los precios de hoy, por vial y por miligramo, con la pureza medida en el lote vigente donde ya hay un análisis publicado. Los packs de varios viales bajan el precio por miligramo, y la tabla completa de cada compuesto está en su ficha.</p>
        <!--PA-TABLE-->
        <p>Los precios se fijan en el sitio y el servidor calcula el cobro en el momento del pago, así que el precio del carrito es el precio cobrado. El inventario está en el país, que es lo que hace posible la entrega el mismo día y también lo que la limita: un compuesto agotado en Panamá no aparece en una furgoneta por arte de magia, y la respuesta honesta en ese caso es una fecha.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad. No damos orientación de uso, ni antes ni después de un pedido.</p>
      `,
      faq: [
        {
          "q": "¿Cuánto tarda la entrega en Panamá?",
          "a": "En la ciudad de Panamá, de 1 a 2 horas el mismo día, con $4 de envío fijo. Ciudades del interior como David, Chitré y Colón reciben al siguiente día hábil por transporte Fergunson. El envío es gratis en pedidos sobre $100."
        },
        {
          "q": "¿Cómo se paga?",
          "a": "El pedido se hace en el checkout del sitio. Puedes pagar por Yappy o ACH Express, mandando el comprobante por WhatsApp después de pedir, en efectivo contra entrega en Ciudad de Panamá, con tarjeta de crédito por un enlace de pago que llega por correo (lleva un cargo del 3 %), o con cripto en USDC o USDT sobre Ethereum, verificada en cadena antes de liberar el pedido."
        },
        {
          "q": "¿Tengo que pedir por WhatsApp?",
          "a": "No. Los pedidos se hacen y se pagan en el checkout. WhatsApp es un canal de soporte donde un especialista responde dudas antes y después del pedido, no un paso de la compra."
        },
        {
          "q": "¿Puedo ver el certificado de análisis antes de pedir?",
          "a": "Sí. El certificado de un lote se puede pedir antes del pedido y no solo después de la entrega, y el número de lote se puede escribir en la página de verificación para confirmar a qué documento corresponde."
        },
        {
          "q": "¿Comprar local cambia algo del material?",
          "a": "Acorta el tránsito. Un péptido liofilizado es estable mientras está seco, y un trayecto largo significa más ciclos de temperatura y humedad, cada uno una oportunidad para que llegue la humedad. Una entrega local corta es un solo trayecto."
        },
        {
          "q": "Mi vial se ve vacío. ¿Falta algo?",
          "a": "Normalmente no. A las masas que se suelen despachar, el material liofilizado puede ser una película fina o unas escamas en el vidrio. La apariencia depende de cómo salió el secado y de si había un agente de relleno, no de cuánto compuesto hay."
        }
      ],
      cta: '¿Listo para pedir? Entra en <a href="es/comprar-peptidos-panama/">comprar péptidos de investigación en Panamá</a>, mira el <a href="catalog/">catálogo</a> o <a href="verify/">verifica un número de lote</a>.',
    },

    'verify-research-peptide-batch-coa-panama': {
      title: 'Cómo verificar el lote y el COA de un péptido',
      metaTitle: 'Verificar que el COA corresponde a tu vial antes de pagar',
      metaDescription: 'Cómo confirmar que un certificado de análisis pertenece a tu lote: qué revisar en la etiqueta, qué pedir antes de pagar y qué significa que no coincida.',
      category: 'Guía de compra',
      date: '01 ago 2026',
      excerpt: 'Qué muestra un certificado de análisis y cómo confirmar que tu vial es auténtico antes de pagar.',
      imageAlt: 'Ligar el número de lote de un vial al documento que lo describe.',
      body: `
        <p class="lead">Un certificado de análisis (COA) es la forma de confirmar que un péptido de investigación es lo que dice la etiqueta. Esta guía explica qué muestra un COA, cómo se usan la HPLC y la espectrometría de masas para analizar cada lote, y cómo verificar tu vial concreto por su número de lote. Todos los productos son únicamente para uso en investigación de laboratorio.</p>

        <h2>Qué es un certificado de análisis</h2>
        <p>Un COA es un documento emitido por un laboratorio analítico que reporta la identidad, la pureza y la cantidad de un compuesto para un lote específico. En péptidos de investigación, un COA creíble se basa en análisis independientes y no en la palabra del vendedor, y está atado al número de lote impreso en el vial.</p>

        <h2>Qué muestra un COA</h2>
        <ul>
          <li><b>Identidad:</b> la confirmación de que el compuesto corresponde al péptido esperado, normalmente por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>.</li>
          <li><b>Pureza:</b> el porcentaje del péptido buscado, medido por <a href="article/high-performance-liquid-chromatography-hplc/">cromatografía líquida de alta resolución (HPLC)</a>.</li>
          <li><b>Referencia del lote:</b> el número de lote, una fecha de análisis y los métodos empleados.</li>
        </ul>

        <h2>Cómo verificar tu número de lote</h2>
        <p>En Codex Research, cada lote se analiza en un laboratorio independiente por HPLC y espectrometría de masas, y el COA completo está disponible a solicitud antes de pagar. Para confirmar que un vial es auténtico, ingresa su número de lote en la <a href="verify/">página de verificación</a>: un número válido devuelve el producto y confirma que está registrado. Si un número no aparece, puedes enviarlo al equipo para que lo revise.</p>

        <!--LAB-TABLE-->
        <h2>Comprar en Panamá</h2>
        <p>En Panamá puedes pedir el COA antes de ordenar, pagar con Yappy, ACH Express, tarjeta, efectivo contra entrega o cripto, y recibir tu pedido en 1 a 2 horas dentro de la ciudad. La guía completa de <a href="article/buy-research-peptides-panama/">cómo comprar péptidos de investigación en Panamá</a> cubre el envío y el pago en detalle.</p>

        <h2>Empieza por la etiqueta, no por el anuncio</h2>
        <p>La verificación va en una sola dirección: del vial que tienes en la mano hacia el papel. Cada vial de Codex Research lleva un número de lote con el formato CDX-NNNN (por ejemplo, CDX-1017), y esa cadena es la llave de todo lo demás. Léela primero en la etiqueta y después comprueba que esa misma cadena aparece en el certificado que te enviaron. Un COA que no nombra tu lote es un documento sobre otro material, por buenos que se vean los números.</p>

        <h2>Pide el certificado antes de pagar, no después</h2>
        <p>El COA completo está disponible a solicitud antes del pago, y eso cambia lo que puedes hacer con él. Antes de ordenar puedes preguntar qué lote recibirías, pedir el certificado de ese lote y no un documento de muestra, y leerlo mientras todavía tienes la opción de no comprar. Después de pagar, ese mismo certificado es solo un registro. El orden importa más que el documento.</p>
        <p>Tres preguntas cubren casi todo: a qué lote pertenece este certificado, con qué métodos se obtuvieron estos números y quién los hizo. Un proveedor que responde las tres por escrito opera distinto de uno que manda una captura de pantalla.</p>

        <h2>Una revisión de un minuto antes de pedir</h2>
        <ul>
          <li><b>Coincidencia de lote:</b> el número del certificado es, carácter por carácter, el de la etiqueta.</li>
          <li><b>Una fecha:</b> el certificado dice cuándo se hizo el análisis, no solo cuándo se creó el archivo.</li>
          <li><b>Métodos con nombre:</b> la HPLC y la espectrometría de masas aparecen identificadas como los procedimientos detrás de las cifras, con resultados numéricos y no con la palabra «cumple».</li>
          <li><b>Un autor:</b> el laboratorio que analizó está identificado y el documento está firmado o es atribuible de alguna forma.</li>
          <li><b>Legibilidad:</b> se pueden leer el encabezado y el cromatograma, no una imagen comprimida de ellos.</li>
          <li><b>Un lote, un documento:</b> el certificado es específico de ese lote, no un archivo único reutilizado en todo el catálogo.</li>
        </ul>
        <p>Qué significa cada uno de esos campos, y la diferencia entre pureza cromatográfica y contenido neto de péptido, está en detalle en <a href="article/how-to-read-a-certificate-of-analysis/">cómo leer un certificado de análisis</a>. Esta guía trata de confirmar que el certificado que tienes delante pertenece al vial que tienes delante.</p>

        <h2>Qué hace que un análisis sea independiente</h2>
        <p>Análisis de terceros significa que el laboratorio que reporta el resultado no es quien vende el material. Esa separación es todo el valor del arreglo, y por eso la identidad del laboratorio pertenece al certificado, con nombre, no descrita en abstracto. Las normas de competencia reconocidas para laboratorios de ensayo están construidas justo sobre esas dos ideas, competencia e imparcialidad, y cuando un laboratorio tiene acreditación, esta aplica a una lista definida de métodos y no a los análisis en general. En Codex Research, cada lote lo analiza un laboratorio independiente por HPLC y espectrometría de masas.</p>

        <h2>Verificar un lote en Panamá</h2>
        <p>La entrega local en la ciudad de Panamá hace más fácil un paso que en otros lados no lo es: puedes comparar la etiqueta impresa contra el certificado en el momento de la entrega, con el vial en la mano y no en una foto. En la práctica el orden útil es pedir el COA antes de ordenar, leerlo, hacer el pedido y confirmar la etiqueta en la entrega. La verificación es la misma en todas partes; la diferencia es que aquí el último paso ocurre cara a cara en vez de después de una cola en aduana.</p>

        <h2>Si el número no coincide</h2>
        <p>Que no coincida no es prueba automática de un lote malo. Los errores de transcripción existen, y un número se puede leer mal en una etiqueta pequeña. La respuesta es la misma en los dos casos: no aceptes una explicación verbal y pide el certificado que lleva exactamente la cadena de tu vial. Si un proveedor no puede producir un documento específico del lote que te envió, el material está sin analizar desde tu lado de la transacción, sea lo que sea que se haya analizado antes. También puedes ingresar el número en la <a href="verify/">página de verificación</a> o enviárselo al equipo para que lo revise.</p>

        <h2>Solo para investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no pretenden diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        { q: '¿Qué es un certificado de análisis (COA)?', a: 'Un COA es un documento de laboratorio que reporta la identidad, la pureza y la cantidad de un compuesto para un lote específico. En péptidos de investigación se basa en análisis independientes por HPLC y espectrometría de masas, y está atado al número de lote del vial.' },
        { q: '¿Cómo verifico un número de lote de Codex Research?', a: 'Ingresa el número de lote impreso en la etiqueta del vial en codexresearchlab.com/es/verify/. Un número válido confirma el producto y que está registrado. El COA completo también está disponible a solicitud antes de pagar.' },
        { q: '¿Qué pureza debería mostrar el COA de un péptido de investigación?', a: 'Los péptidos de investigación suelen verificarse alrededor del 99% de pureza por HPLC, con la identidad confirmada por espectrometría de masas. La cifra exacta aparece en el COA del lote.' },
        { q: '¿Puedo ver el certificado de análisis antes de pagar?', a: 'Sí. El COA completo del lote se envía a solicitud antes del pago. Pregunta qué lote recibirías y pide el certificado de ese lote en concreto, no un documento de muestra, para poder leerlo mientras todavía tienes la opción de no comprar.' },
        { q: '¿Cómo es un número de lote de Codex Research?', a: 'Los números de lote van impresos en la etiqueta del vial con el formato CDX-NNNN (por ejemplo, CDX-1017). Esa cadena es lo que une el vial con su certificado de análisis, así que debe aparecer carácter por carácter en el COA que te envían.' },
        { q: '¿Qué hago si el número de lote no coincide con el COA?', a: 'No aceptes una explicación verbal. Pide el certificado que lleva el número exacto impreso en tu vial, ya que la diferencia puede ser un simple error de transcripción. También puedes ingresar el número en la página de verificación o enviárselo al equipo para que lo revise.' },
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'how-to-read-a-certificate-of-analysis': {
      title: 'Cómo leer un certificado de análisis de péptidos',
      metaTitle: 'Leer un COA de péptidos: pureza, identidad y contenido',
      metaDescription: 'Qué significa cada campo de un COA de péptidos, por qué la pureza cromatográfica no es el contenido neto y las señales de un certificado poco fiable.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Qué reporta un certificado de análisis, campo por campo.',
      imageAlt: 'Campo por campo: lote, pureza, identidad, y las líneas que un documento completo también trae.',
      body: `
        <p class="lead">Un certificado de análisis, o COA, convierte lo que dice una etiqueta en algo comprobable. El número de pureza se lleva toda la atención, y es el resto del documento el que le da sentido.</p>

        <h2>Número de lote</h2>
        <p>Cada COA está atado a un lote específico, y el número de lote es el vínculo entre el papel y el vial que tienes en la mano. Si el número del documento no coincide con el de la etiqueta, el COA no describe tu material. Ese es también el número que usarías para <a href="verify/">verificar que un lote</a> es auténtico.</p>

        <h2>Pureza</h2>
        <p>La pureza suele reportarse como un porcentaje obtenido por <a href="article/peptide-purity-hplc-explained/">HPLC</a>, muchas veces cercano al 99 por ciento. Te dice qué parte de la muestra es el péptido buscado frente a todo lo demás que detectó el método. Una cifra alta con un resultado limpio es buena señal, pero recuerda que la pureza por sí sola no confirma qué péptido es.</p>

        <h2>Identidad</h2>
        <p>La identidad es la otra mitad del cuadro, y normalmente se confirma por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>. El COA reporta la masa medida y la compara con la masa esperada para ese péptido. Cuando las dos coinciden, tienes evidencia de que el compuesto es lo que dice ser, y no solo de que está puro.</p>

        <h2>Fecha de análisis y métodos</h2>
        <p>Un COA debe decir cuándo se hicieron los análisis y qué métodos se usaron, típicamente HPLC y espectrometría de masas. La fecha importa porque ata los resultados a un momento en la vida de ese lote. Los métodos importan porque te dicen cómo se produjeron los números, en vez de pedirte que los creas.</p>

        <h2>Leerlo completo</h2>
        <p>Leído como un todo, un buen COA responde tres preguntas: qué lote es este, qué tan puro está y si es la molécula correcta. Si un documento solo responde una, está incompleto. En Codex Research el COA completo está disponible a solicitud antes de pagar, y cualquier vial se puede revisar por su número de lote.</p>

        <h2>Los demás campos que lleva un COA completo</h2>
        <p>Lote, pureza e identidad son los titulares, pero un certificado a fondo reporta más de tres líneas. Según el compuesto, también puedes ver:</p>
        <ul>
          <li><b>Nombre e identificadores del producto,</b> incluido un <a href="article/cas-numbers-explained/">número CAS</a> cuando existe, para que el documento no se pueda confundir con un compuesto parecido.</li>
          <li><b>Aspecto:</b> una descripción cualitativa breve del material, casi siempre un polvo liofilizado.</li>
          <li><b>Contenido neto de péptido:</b> qué parte del polvo es péptido, y no sal y agua.</li>
          <li><b>Contenido de agua,</b> normalmente por valoración Karl Fischer, porque los péptidos liofilizados absorben humedad.</li>
          <li><b>Contenido de contraión:</b> trifluoroacetato o acetato que queda de la purificación.</li>
          <li><b>Disolventes residuales:</b> trazas de los disolventes usados en la síntesis y la purificación.</li>
          <li><b>Endotoxina bacteriana,</b> reportada cuando el trabajo de laboratorio previsto es sensible a ella, como los ensayos celulares.</li>
          <li><b>Métodos, fecha y firma:</b> qué procedimiento produjo cada número, cuándo y quién responde por él.</li>
        </ul>
        <p>No todos los certificados llevan todas las líneas. Lo que importa es que las que sí lleva sean números atados a un método con nombre, no adjetivos.</p>

        <h2>La pureza cromatográfica no es el contenido neto de péptido</h2>
        <p>Esta es la confusión más común al leer un COA de péptidos. La pureza cromatográfica hace una pregunta sobre los picos: de todo lo que detectó el método, ¿qué proporción era el péptido buscado? El contenido neto de péptido hace una pregunta sobre el polvo: del material que pesaste, ¿qué proporción es péptido siquiera?</p>
        <p>La diferencia es real. Los péptidos purificados por HPLC de fase reversa se aíslan normalmente como sales, así que parte del polvo es contraión y parte es agua absorbida. Un lote puede tener 99 por ciento de pureza por HPLC y estar bastante por debajo del 99 por ciento de péptido en masa, sin contradicción entre las dos cifras. Miden cosas distintas, y un certificado que reporta solo una no está equivocado: está incompleto.</p>

        <h2>Leer el cromatograma</h2>
        <p>Si el COA incluye el cromatograma y no solo el porcentaje, mira la traza y no únicamente el número que tiene al lado. Un pico alto y simétrico sobre una línea base plana es la imagen que quieres. Los picos pequeños cerca del principal son comunes en síntesis de péptidos y suelen corresponder a especies muy relacionadas, como secuencias truncadas o modificadas que la columna separa apenas. Un pico secundario muy pegado al principal te dice que el método tuvo que esforzarse para resolverlo, y por eso las condiciones del método pertenecen al certificado.</p>

        <h2>Lo que aporta la espectrometría de masas y la HPLC no puede</h2>
        <p>La HPLC separa y cuantifica; no nombra. Dos compuestos distintos pueden eluir a tiempos parecidos bajo las mismas condiciones, y un detector UV reporta los dos como picos sin opinar. La espectrometría de masas responde lo que la cromatografía deja abierto midiendo la masa directamente, de modo que el valor observado se puede comparar con el calculado a partir de la secuencia, y los enfoques en tándem fragmentan la molécula para respaldar la secuencia misma. Por eso una pureza sin método de identidad es medio documento.</p>

        <h2>Quién lo firma, y por qué importa</h2>
        <p>Un certificado es una afirmación de quien lo emite, así que el análisis independiente importa porque separa a quien hace la afirmación de quien vende el material. Los laboratorios que trabajan bajo una norma de competencia reconocida se evalúan contra criterios definidos de competencia e imparcialidad, y la acreditación cubre una lista específica de métodos, no los análisis en general. El número dice una cosa. Quién lo produjo, y con qué método, es una pregunta aparte.</p>

        <h2>Un ejemplo resuelto: el certificado de BPC-157 del lote CDX-1017</h2>
        <p>Este es uno de los nuestros, leído como propone este artículo. La etiqueta del vial dice BPC-157, 10 mg, lote CDX-1017. El certificado lo emitió Janoshik, un laboratorio independiente, el 11 de noviembre de 2026.</p>
        <ul>
          <li><b>Lote:</b> CDX-1017 en el certificado y CDX-1017 en el vial. El documento describe el material que tienes en la mano, que es lo primero que hay que confirmar.</li>
          <li><b>Pureza:</b> 99,833 % por área de HPLC. Es la parte de los picos detectados que corresponde al péptido buscado, no la parte del polvo que es péptido.</li>
          <li><b>Contenido medido:</b> 11,74 mg frente a una etiqueta de 10 mg. El vial trae más péptido del que declara. Lo contrario, un vial por debajo de su etiqueta, es el resultado que debería preocupar.</li>
          <li><b>Quién lo firma:</b> el certificado lleva una clave, DETSERG74515, que se puede escribir en la página de verificación del propio laboratorio. Si el registro del laboratorio muestra las mismas cifras, el documento no se editó después de salir de allí.</li>
        </ul>
        <p>Todos los resultados publicados de este lote, con su clave y la imagen del certificado, están en nuestra <a href="es/verify/">página de verificación de lotes</a>. Los compuestos sin fila ahí todavía no tienen análisis de este lote, y lo decimos en vez de reutilizar el certificado de otro producto.</p>

        <h2>Señales de alarma en un certificado</h2>
        <ul>
          <li><b>Sin número de lote,</b> o con uno que no coincide con el vial: el documento describe el material de otro.</li>
          <li><b>Sin fecha de análisis,</b> con lo que los resultados no se pueden atar a un punto en la vida de ese lote.</li>
          <li><b>Sin métodos con nombre.</b> «Pureza: 99%» sin un procedimiento detrás es una declaración, no un resultado.</li>
          <li><b>Sin identidad ni firma del laboratorio,</b> lo que deja el documento sin autor que responda por él.</li>
          <li><b>Una imagen de baja resolución</b> en la que no se leen los ejes del cromatograma ni el encabezado.</li>
          <li><b>El mismo documento para todos los productos,</b> que significa que no es específico de ningún lote.</li>
        </ul>
        <p>En Codex Research cada lote lo analiza un laboratorio independiente por HPLC y espectrometría de masas, el certificado es específico de ese lote, y el documento completo se envía a solicitud antes de pagar. El número de lote de la etiqueta sigue el formato CDX-NNNN (por ejemplo, CDX-1017), y esa cadena es lo que une el vial con su papelería. Para revisar un vial que ya tienes, mira nuestra guía de <a href="article/verify-research-peptide-batch-coa-panama/">cómo verificar un lote y su COA</a>.</p>

        <h2>Solo para investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no pretenden diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        { q: '¿Qué lleva un certificado de análisis de péptidos?', a: 'Un COA reporta el número de lote, la pureza (normalmente por HPLC), la identidad (normalmente por espectrometría de masas), la fecha de análisis y los métodos empleados. Juntos dicen qué lote es, qué tan puro está y si es la molécula correcta.' },
        { q: '¿Por qué importa el número de lote de un COA?', a: 'El número de lote une el documento con un vial específico. Si el número del COA no coincide con el de la etiqueta, el certificado no describe tu material. Es también el número que se usa para verificar que un lote es auténtico.' },
        { q: '¿Basta con el porcentaje de pureza?', a: 'No. La pureza te dice qué parte de la muestra es un componente principal, pero no que ese componente sea el péptido correcto. Un COA completo acompaña la pureza por HPLC con una comprobación de identidad por espectrometría de masas.' },
        { q: '¿Cuál es la diferencia entre pureza por HPLC y contenido neto de péptido?', a: 'La pureza por HPLC es la proporción de los picos detectados que corresponde al péptido buscado. El contenido neto de péptido es la proporción del polvo que es péptido y no contraión ni agua absorbida. Un lote puede tener 99 por ciento de pureza por HPLC y estar muy por debajo del 99 por ciento de péptido en masa: las dos cifras miden cosas distintas.' },
        { q: '¿Por qué un COA lista contraiones como TFA o acetato?', a: 'Los péptidos purificados por HPLC de fase reversa se aíslan normalmente como sales, así que queda trifluoroacetato o acetato unido al material. Se reporta porque es parte del polvo que se pesa y porque es un residuo conocido del proceso de purificación.' },
        { q: '¿Cuáles son las señales de un certificado de análisis poco fiable?', a: 'Sin número de lote, o con uno que no coincide con el vial; sin fecha de análisis; sin métodos de ensayo con nombre; sin laboratorio identificado ni firma; una imagen con resolución demasiado baja para leer el cromatograma; o el mismo documento reutilizado en todos los productos en vez de ser específico de un lote.' },
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'mass-spectrometry-peptide-research': {
      title: 'La espectrometría de masas en la investigación con péptidos',
      metaTitle: 'Espectrometría de masas: confirmar qué es un péptido',
      metaDescription: 'Cómo se usa la espectrometría de masas para confirmar la identidad de un péptido, detectar modificaciones y evaluar la pureza: MALDI-TOF, ESI y LC-MS/MS.',
      category: 'Técnicas analíticas',
      date: '11 oct 2025',
      excerpt: 'Cómo esta técnica confirma la identidad, la masa molecular y la pureza de cada compuesto.',
      imageAlt: 'Una relación masa-carga, cómo un péptido se convierte en ion y qué no puede decirte la medición.',
      related: ['high-performance-liquid-chromatography-hplc', 'how-to-read-a-certificate-of-analysis', 'peptide-purity-hplc-explained'],
      body: `
        <p class="lead">La espectrometría de masas mide la relación masa-carga de moléculas ionizadas. En trabajo con péptidos responde una pregunta que ninguna cifra de pureza responde por sí sola: ¿es esta la molécula correcta? Un cromatograma dice cuánto hay de una cosa. Un espectro de masas dice cuánto pesa esa cosa y, por tanto, qué es probablemente.</p>

        <h2>Qué mide el instrumento</h2>
        <p>Un espectrómetro de masas hace tres cosas en secuencia. Convierte moléculas neutras en iones, separa esos iones según su relación masa-carga, y los cuenta. La salida es un espectro: intensidad frente a m/z. Nada en ese proceso pesa una molécula directamente. Lo que se mide es cómo se comporta un ion en un campo eléctrico o magnético, y de ahí se infiere la masa. <a class="cite" href="https://doi.org/10.1038/nature01511" target="_blank" rel="noopener nofollow">(Referencia: Aebersold y Mann, 2003)</a></p>

        <h2>Cómo un péptido se convierte en ion</h2>
        <p>Los péptidos son grandes, frágiles y no volátiles, lo que los hizo muy difíciles de analizar hasta que dos métodos de ionización resolvieron el problema a finales de los ochenta.</p>
        <ul>
          <li><b>Ionización por electrospray (ESI).</b> La muestra se pulveriza desde una aguja fina a alto voltaje. El disolvente se evapora de las gotas hasta dejar iones desnudos en fase gaseosa. Como trabaja desde disolución, el ESI se acopla directo a un cromatógrafo de líquidos. <a class="cite" href="https://doi.org/10.1126/science.2675315" target="_blank" rel="noopener nofollow">(Referencia: Fenn et al., 1989)</a></li>
          <li><b>Desorción/ionización láser asistida por matriz (MALDI).</b> La muestra se cocristaliza con una matriz que absorbe luz y recibe un pulso láser. La matriz absorbe la energía y arrastra al péptido consigo a la fase gaseosa. <a class="cite" href="https://doi.org/10.1021/ac00171a028" target="_blank" rel="noopener nofollow">(Referencia: Karas y Hillenkamp, 1988)</a></li>
        </ul>
        <p>La diferencia práctica aparece en el espectro. El MALDI suele producir iones de una sola carga, así que el espectro es simple de leer. El ESI produce una serie de iones multicargados de la misma molécula, y el software combina esa serie en una masa. Un espectro con varios picos igualmente espaciados no son varios compuestos: es uno solo llevando distinto número de protones.</p>

        <h2>Masa monoisotópica y masa promedio</h2>
        <p>Un certificado que reporta una masa observada está reportando uno de dos números distintos, y no son intercambiables.</p>
        <p>La <b>masa monoisotópica</b> se calcula con el isótopo más ligero y abundante de cada elemento: carbono-12, hidrógeno-1, nitrógeno-14, oxígeno-16. La <b>masa promedio</b> pondera cada elemento por la abundancia natural de todos sus isótopos. Para un péptido pequeño las dos difieren en bastante menos de un dalton. A medida que la molécula crece la brecha se abre, porque hay más átomos de carbono disponibles para cargar un isótopo pesado. <a class="cite" href="https://doi.org/10.1016/1044-0305(95)00017-8" target="_blank" rel="noopener nofollow">(Referencia: Senko et al., 1995)</a></p>
        <p>Por eso una masa observada que queda a un dalton de lo esperado no es automáticamente un problema. Puede ser la misma molécula reportada con el otro criterio. Y por eso también un buen certificado dice qué masa está citando.</p>

        <h2>Las configuraciones que verás nombradas</h2>
        <p>Tres combinaciones cubren casi todo el análisis de péptidos, y un certificado suele nombrar una.</p>
        <ul>
          <li><b>MALDI-TOF.</b> Ionización láser con analizador de tiempo de vuelo, que separa iones por el tiempo que tardan en recorrer una distancia fija. Rápido, tolerante a sales y adecuado para confirmar la masa de una muestra purificada.</li>
          <li><b>ESI-MS.</b> Electrospray alimentando el analizador directo desde disolución. La elección natural cuando la muestra ya está en líquido.</li>
          <li><b>LC-MS/MS.</b> Cromatografía líquida delante, espectrometría en tándem detrás. El cromatógrafo separa, el primer analizador selecciona un componente y el segundo mide sus fragmentos. Es la configuración que da separación, masa y evidencia de secuencia en una sola corrida.</li>
        </ul>

        <h2>Espectrometría en tándem y la secuencia</h2>
        <p>Medir la molécula entera confirma su masa. No confirma el orden de los residuos, y dos secuencias distintas construidas con los mismos aminoácidos pesan exactamente igual. La espectrometría en tándem cierra ese hueco: selecciona un ion, lo rompe y mide los pedazos.</p>
        <p>Los péptidos tienden a romper por el esqueleto amida, produciendo dos familias de fragmentos: una serie que conserva el extremo amino y otra que conserva el carboxilo. La convención para nombrarlos es estándar desde 1984, y la diferencia entre fragmentos consecutivos corresponde al residuo que se perdió. Leyendo la serie, la secuencia aparece sola. <a class="cite" href="https://doi.org/10.1002/bms.1200111109" target="_blank" rel="noopener nofollow">(Referencia: Roepstorff y Fohlman, 1984)</a> <a class="cite" href="https://doi.org/10.1126/science.1124619" target="_blank" rel="noopener nofollow">(Referencia: Domon y Aebersold, 2006)</a></p>

        <h2>Con qué se combina, y por qué</h2>
        <p>La <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> separa y cuantifica, pero no nombra. Dos compuestos pueden salir de la columna a tiempos parecidos y un detector UV reporta ambos como picos, sin opinión. La espectrometría de masas nombra, pero por sí sola no dice qué proporción representa cada componente. Juntas como LC-MS cubren el punto ciego de la otra, y por eso un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> completo trae un resultado de cada una. <a class="cite" href="https://doi.org/10.1146/annurev-bioeng-061008-124934" target="_blank" rel="noopener nofollow">(Referencia: Yates et al., 2009)</a></p>

        <h2>Qué no puede decirte</h2>
        <ul>
          <li><b>Los isómeros pesan igual.</b> Leucina e isoleucina tienen masas de residuo idénticas, así que una medición estándar no distingue secuencias que solo se diferencien en cambiar una por otra.</li>
          <li><b>La estereoquímica es invisible.</b> Un aminoácido D y su contraparte L pesan lo mismo. Nada en el espectro los separa.</li>
          <li><b>La altura del pico no es concentración.</b> Moléculas distintas ionizan con eficiencia distinta, así que la intensidad no se traduce en cantidad sin un patrón de referencia.</li>
          <li><b>Ve lo que se ioniza.</b> Sales, agua y contraiones que forman parte del polvo pesado no aparecen como aparece el péptido.</li>
        </ul>

        <h2>Dónde encaja en el registro de un lote</h2>
        <p>Para un péptido sintético la secuencia habitual es directa. Se fabrica el material, se purifica, una corrida cromatográfica establece qué proporción es el objetivo, y una medición de masa establece que el objetivo es la molécula pretendida. Los dos resultados, ligados a un número de lote, son lo que convierte una etiqueta en algo comprobable. Puedes consultar el lote de un vial en nuestra <a href="verify/">página de verificación</a>. <a class="cite" href="https://doi.org/10.1038/nature19949" target="_blank" rel="noopener nofollow">(Referencia: Aebersold y Mann, 2016)</a></p>
      `,
      faq: [
        {
          "q": "¿Qué mide la espectrometría de masas en péptidos?",
          "a": "La relación masa-carga de moléculas ionizadas. De ahí se infiere la masa molecular y se compara con la calculada a partir de la secuencia pretendida, que es lo que confirma la identidad."
        },
        {
          "q": "¿Qué diferencia hay entre MALDI y ESI?",
          "a": "El MALDI ioniza desde una matriz sólida golpeada por láser y suele dar iones de una sola carga, así que el espectro es simple. El ESI ioniza desde disolución y da una serie de iones multicargados que el software combina en una masa. El ESI se acopla directo a cromatografía líquida; el MALDI no."
        },
        {
          "q": "¿Qué diferencia hay entre masa monoisotópica y promedio?",
          "a": "La monoisotópica usa el isótopo más ligero y abundante de cada elemento. La promedio pondera cada elemento por la abundancia natural de todos sus isótopos. Difieren en bastante menos de un dalton en péptidos pequeños y la brecha se abre al crecer la molécula, así que el certificado debería decir cuál reporta."
        },
        {
          "q": "¿Puede confirmar la secuencia de un péptido?",
          "a": "La espectrometría en tándem sí. Selecciona un ion, lo fragmenta por el esqueleto y mide los pedazos. La diferencia entre fragmentos consecutivos corresponde al residuo perdido, así que la secuencia se lee a lo largo de la serie."
        },
        {
          "q": "¿Qué no detecta la espectrometría de masas?",
          "a": "No distingue isómeros de igual masa, como leucina e isoleucina, y no ve la estereoquímica. La intensidad del pico tampoco se traduce en concentración, porque moléculas distintas ionizan con distinta eficiencia."
        },
        {
          "q": "¿Por qué la pureza sin medición de masa está incompleta?",
          "a": "La pureza cromatográfica reporta cuánto del material detectado es un componente principal, pero no establece que ese componente sea la molécula correcta. Emparejar pureza con una medición de identidad es lo que completa un certificado."
        }
      ],
      cta: 'Mira nuestra gama de <a href="catalog/">péptidos de investigación</a>, analizados por espectrometría de masas y HPLC para verificar su pureza.',
    },

    'high-performance-liquid-chromatography-hplc': {
      title: '¿Qué es la cromatografía líquida de alta resolución (HPLC)?',
      metaTitle: 'HPLC: cómo se produce el número de pureza de un péptido',
      metaDescription: 'Guía clara de la cromatografía líquida de alta resolución (HPLC): cómo separa y cuantifica compuestos, y por qué es clave en la investigación con péptidos.',
      category: 'Técnicas analíticas',
      date: '29 ago 2025',
      excerpt: 'El método estándar para verificar la pureza de un lote antes de enviarlo, explicado paso a paso.',
      imageAlt: 'Una bomba, una columna empacada y un detector, y por qué las condiciones son parte del resultado.',
      related: ['mass-spectrometry-peptide-research', 'peptide-purity-hplc-explained', 'how-to-read-a-certificate-of-analysis'],
      body: `
        <p class="lead">De la cromatografía líquida de alta resolución sale la cifra de pureza. Una bomba empuja la muestra por una columna empacada, los componentes viajan a velocidades distintas y un detector los registra al salir. El número de un certificado es una medición de ese registro, así que vale tanto como las condiciones que lo produjeron.</p>

        <h2>Cómo ocurre la separación</h2>
        <p>La columna va empacada con una fase estacionaria. Un disolvente, la fase móvil, se impulsa a través de ella a alta presión arrastrando la muestra. Cada componente interactúa con la fase estacionaria en distinto grado, así que cada uno pasa retenido un tiempo distinto. Ese tiempo es el tiempo de retención, y es lo que separa un compuesto de otro. <a class="cite" href="https://doi.org/10.1002/0471973106" target="_blank" rel="noopener nofollow">(Referencia: Dong, 2006)</a></p>

        <h2>Para péptidos casi siempre es fase reversa</h2>
        <p>La palabra reversa es histórica. La fase estacionaria es apolar, normalmente sílice con cadenas alquílicas C18 enlazadas, y la fase móvil es polar. Los péptidos se pegan a la superficie apolar y se van despegando al subir gradualmente la proporción de disolvente orgánico, típicamente acetonitrilo. Las secuencias más hidrofóbicas aguantan más, así que salen más tarde. <a class="cite" href="https://doi.org/10.1002/9780470508183" target="_blank" rel="noopener nofollow">(Referencia: Snyder et al., 2009)</a></p>

        <h2>Por qué hay ácido en la fase móvil</h2>
        <p>Los métodos para péptidos suelen llevar una pequeña cantidad de ácido trifluoroacético. Cumple dos funciones: mantiene el pH bajo para que los grupos ionizables queden en un estado consistente, y actúa como agente de par iónico asociándose a los sitios básicos protonados del péptido. El resultado son picos más afilados y mejor separación de secuencias parecidas. El efecto depende de la concentración y del ácido usado, y se ha estudiado de forma sistemática. <a class="cite" href="https://doi.org/10.1016/j.chroma.2005.02.047" target="_blank" rel="noopener nofollow">(Referencia: Shibue et al., 2005)</a></p>
        <p>Esto conecta con algo que aparece después en el certificado. Ese mismo trifluoroacetato puede quedarse unido al material tras la purificación, que es la razón de que un péptido se aísle normalmente como sal y de que parte del polvo que pesas sea contraión en vez de péptido.</p>

        <h2>Gradiente y corrida isocrática</h2>
        <p>Un método isocrático mantiene constante la composición de la fase móvil durante toda la corrida. Un método en gradiente la cambia, subiendo la proporción orgánica de forma sostenida. Los péptidos casi siempre se corren en gradiente, porque una composición fija que libere una secuencia a tiempo retendrá otra demasiado, o arrastrará ambas juntas sin separación alguna.</p>
        <p>La forma de ese gradiente es una variable real. Uno suave dispersa los picos y resuelve especies que uno pronunciado funde en uno solo. Dos laboratorios pueden analizar el mismo lote, reportar con honestidad y llegar a cifras de pureza distintas porque uno le dio más espacio a la separación. Es otra razón por la que las condiciones van junto al número.</p>

        <h2>Qué ve el detector</h2>
        <p>Casi todo el trabajo con péptidos usa detección ultravioleta, y la longitud de onda no es arbitraria.</p>
        <ul>
          <li><b>Cerca de 214 nm</b> absorbe el propio enlace amida. Todo péptido tiene enlaces amida, así que esa longitud de onda detecta prácticamente cualquier secuencia.</li>
          <li><b>A 280 nm</b> la absorbancia viene sobre todo de las cadenas laterales aromáticas, triptófano y tirosina. Un péptido sin residuos aromáticos es casi invisible ahí.</li>
        </ul>
        <p>La consecuencia vale la pena conocerla: dos corridas de la misma muestra a longitudes de onda distintas pueden dar cifras de pureza distintas, porque no están detectando lo mismo con la misma sensibilidad.</p>

        <h2>Qué muestra la traza</h2>
        <p>Si el certificado incluye el cromatograma, míralo. Un pico alto y simétrico sobre una línea base plana es la imagen que quieres. Picos pequeños cerca del principal son comunes en síntesis y suelen corresponder a especies emparentadas, como secuencias truncadas o modificadas. Un hombro en el pico principal significa que el método resolvió eso con poco margen, que es justo por qué las condiciones del método pertenecen al documento. <a class="cite" href="https://doi.org/10.1002/0470087951" target="_blank" rel="noopener nofollow">(Referencia: Kazakevich y LoBrutto, 2006)</a></p>

        <h2>El porcentaje de área no es porcentaje en masa</h2>
        <p>Esta es la lectura equivocada más común de un resultado de HPLC. La pureza se reporta normalmente como el área del pico objetivo dividida entre el área total de los picos detectados. Responde una pregunta sobre el material detectado: de todo lo que vio este método, ¿qué proporción era el objetivo?</p>
        <p>No responde qué proporción del polvo es péptido. El contraión, el agua absorbida y cualquier cosa sin cromóforo a la longitud de onda elegida no entran en ese cálculo. Un lote puede ser 99 por ciento puro por área y estar bastante por debajo de 99 por ciento de péptido en masa, sin contradicción entre las dos cifras. Miden cosas distintas, y por eso un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> completo reporta ambas.</p>

        <h2>Las condiciones son parte del resultado</h2>
        <p>Una cifra de pureza sin método detrás es una afirmación, no una medición. La columna, el gradiente, el flujo, la longitud de onda y la duración cambian el número que sale. Reportadas juntas, permiten que otra persona repita el análisis. Reportado solo, el porcentaje pide que se le crea. Las guías sobre validación de procedimientos analíticos existen porque un resultado es inseparable del procedimiento que lo produjo. <a class="cite" href="https://doi.org/10.1201/b12039" target="_blank" rel="noopener nofollow">(Referencia: Swartz y Krull, 2012)</a></p>

        <h2>Qué no puede hacer la HPLC</h2>
        <ul>
          <li><b>Separa, no identifica.</b> Un detector reporta un pico a un tiempo de retención. No tiene opinión sobre qué molécula es, y por eso la pureza se acompaña de <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>.</li>
          <li><b>Algo puede esconderse bajo el pico.</b> Una impureza que sale a la vez que el objetivo se cuenta como objetivo. Las secuencias de deleción, que difieren en un solo residuo, son las candidatas habituales.</li>
          <li><b>La respuesta no es uniforme.</b> Dos compuestos a la misma concentración no dan necesariamente picos de la misma área.</li>
        </ul>
        <p>Usada para lo que sabe hacer, sigue siendo la forma estándar de establecer qué proporción de un lote es lo que dice ser, y ese número es uno de los dos resultados que deberías esperar ligados a un lote en cualquier <a href="verify/">vial que puedas comprobar</a>.</p>
      `,
      faq: [
        {
          "q": "¿Para qué se usa la HPLC con péptidos?",
          "a": "Separa los componentes de una muestra y los cuantifica, que es como se produce una cifra de pureza. Es el método estándar para establecer qué proporción de un lote es el compuesto buscado."
        },
        {
          "q": "¿Qué es el tiempo de retención?",
          "a": "Lo que tarda un compuesto en recorrer la columna y llegar al detector. Los componentes que interactúan más con la fase estacionaria quedan retenidos más tiempo, y esa diferencia es lo que los separa."
        },
        {
          "q": "¿Por qué se usa fase reversa para péptidos?",
          "a": "La fase estacionaria es apolar y la móvil polar, así que los péptidos se unen a la columna y se liberan al subir la proporción de disolvente orgánico. Las secuencias más hidrofóbicas salen más tarde, lo que separa bien péptidos parecidos."
        },
        {
          "q": "¿Por qué se añade ácido trifluoroacético?",
          "a": "Mantiene el pH bajo para que los grupos ionizables queden en un estado consistente y actúa como par iónico afinando los picos. Ese mismo trifluoroacetato puede quedarse después con el material como contraión."
        },
        {
          "q": "¿Importa si se detecta a 214 o a 280 nm?",
          "a": "Sí. A 214 nm absorbe el enlace amida, así que se detecta prácticamente cualquier péptido. A 280 nm la señal viene de triptófano y tirosina, de modo que un péptido sin aromáticos es casi invisible. La misma muestra puede dar cifras distintas."
        },
        {
          "q": "¿99 por ciento por HPLC es 99 por ciento de péptido?",
          "a": "No. La pureza por HPLC es el área del pico objetivo sobre el área total detectada. El contenido neto de péptido es la proporción del polvo pesado que es péptido y no contraión ni agua. Un lote puede ser 99 por ciento puro por área y bastante menos por masa."
        }
      ],
      cta: 'Mira los <a href="catalog/">péptidos de investigación</a> verificados por HPLC con pureza superior al 98 por ciento.',
    },

    'bacteriostatic-water-usp-specification': {
      title: 'Agua bacteriostática: qué especifica la etiqueta',
      metaTitle: "Qué es el agua bacteriostática: qué contiene y norma USP",
      metaDescription: "Qué contiene el agua bacteriostática: 0,9 % de alcohol bencílico, pH 5,7, estéril y apirógena, y por qué el conservante no es un ingrediente inerte.",
      briefHead: "El agua bacteriostática en breve",
      brief: "El agua bacteriostática es agua estéril y apirógena con alcohol bencílico al 0,9 % (9 mg/mL) como conservante, según la especificación USP. El conservante frena el crecimiento bacteriano y no esteriliza, y el envase está rotulado para uso múltiple. Se suministra como diluyente general de laboratorio; la etiqueta indica su composición, pH y condiciones de almacenamiento.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Qué la separa del agua estéril común, y qué le hace el conservante a las moléculas disueltas en ella.',
      imageAlt: 'Qué especifica la etiqueta USP, y por qué el conservante no es inerte.',
      related: ['how-to-read-a-certificate-of-analysis', 'what-is-bpc-157'],
      body: `
        <p class="lead">El agua bacteriostática es agua estéril con una sola cosa añadida. Ese único ingrediente es toda la diferencia con el agua para inyección, y explica tanto para qué sirve el fluido como las formas en que no es neutro.</p>

        <h2>Qué es</h2>
        <p>Agua estéril que contiene una pequeña cantidad de alcohol bencílico como conservante. La palabra bacteriostático describe lo que hace ese conservante: frena o detiene el crecimiento bacteriano sin matarlo todo. Un agente bacteriostático mantiene a raya una población; uno bactericida la destruye. La distinción no es pedantería, porque fija con qué se puede contar y con qué no.</p>

        <h2>La especificación, en números</h2>
        <p>La etiqueta del producto USP es precisa sobre lo que contiene el fluido:</p>
        <table>
          <tr><th>Atributo</th><th>Valor</th></tr>
          <tr><td>Conservante</td><td>Alcohol bencílico, 0,9 % (9 mg/mL)</td></tr>
          <tr><td>pH</td><td>5,7 (rango 4,5 a 7,0)</td></tr>
          <tr><td>Presentación</td><td>Estéril, apirógena, envase multidosis</td></tr>
          <tr><td>Otros aditivos</td><td>Ninguno</td></tr>
        </table>
        <p>Cuatro líneas, y ninguna es una descripción escrita por un proveedor. Cada una se comprueba contra una fuente pública. <a class="cite" href="https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=69485218-9343-952d-e053-2a91aa0ad4e8" target="_blank" rel="noopener nofollow">(Referencia: DailyMed, etiquetado USP)</a></p>

        <h2>De dónde viene el conservante</h2>
        <p>El alcohol bencílico se usa como conservante farmacéutico desde hace mucho, y se mantiene porque cumple varias cosas a la vez: es eficaz frente a un rango amplio de organismos, es soluble en agua a las concentraciones necesarias, y es lo bastante estable como para que un envase cerrado conserve el contenido declarado durante una vida útil normal.</p>
        <p>Existen alternativas y cada una cede algo. El fenol y el m-cresol son más agresivos con las proteínas disueltas, según la misma comparación que se cita más abajo. El clorobutanol es más suave pero menos eficaz en amplitud y menos estable. El 0,9 por ciento de la etiqueta es el resultado de ese equilibrio, no una cifra redonda elegida por comodidad.</p>

        <h2>Qué hace esa concentración</h2>
        <p>Nueve miligramos por mililitro bastan para mantener a raya una población y se quedan por debajo del punto en el que el conservante domina el comportamiento de la disolución. Las dos mitades de esa frase importan. Con menos, el envase no podría llamarse multidosis con honestidad; con más, los efectos que se describen abajo dejan de ser una consideración secundaria.</p>

        <h2>Estéril y apirógena son dos afirmaciones</h2>
        <p>Estéril significa que no hay organismos viables. Apirógena significa libre de los fragmentos bacterianos que provocan respuesta febril, sobre todo endotoxina, que sobrevive a condiciones que matan a la bacteria que la produjo.</p>
        <p>Un fluido puede ser estéril y llevar endotoxina, y por eso la etiqueta declara las dos cosas. La misma distinción aplica a los compuestos con los que se use el agua, y nuestra nota sobre <a href="article/endotoxins-in-research-peptides/">endotoxinas</a> cubre por qué esa medición va aparte de la pureza.</p>

        <h2>En qué se diferencia del agua estéril</h2>
        <p>El agua estéril para inyección es agua sin nada añadido, pensada para un solo uso. Una vez abierto el envase no tiene conservante que contenga la contaminación. El agua bacteriostática, por el alcohol bencílico, tolera que se entre en ella más de una vez a lo largo de un tiempo, y por eso se suministra en envase multidosis mientras que el agua estéril común no.</p>
        <p>El formato del envase se deriva de la química, no del marketing. Un fluido sin conservante no puede venderse como multidosis.</p>

        <h2>Por qué el pH está en la etiqueta</h2>
        <p>A 5,7 el fluido es ligeramente ácido, y esa cifra merece más atención de la que suele recibir. La desamidación, la vía de degradación más común de los péptidos en agua, depende mucho del pH: es más rápida a pH neutro y alcalino y más lenta en la banda aproximada de pH 3 a 6. El valor declarado cae dentro de la banda lenta.</p>
        <p>Es una propiedad del líquido, no una promesa sobre ninguna molécula concreta. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">qué degrada un péptido</a> cubre las vías en detalle.</p>

        <h2>El conservante no es inerte</h2>
        <p>El alcohol bencílico es el conservante antimicrobiano más usado en formulaciones proteicas multidosis, y su efecto sobre las moléculas disueltas se ha estudiado de forma directa en vez de suponerse. Los conservantes de esta clase favorecen el desplegamiento parcial, y el desplegamiento parcial es lo que dispara la agregación. En una comparación publicada, la tendencia a inducir agregación fue m-cresol, luego fenol, luego alcohol bencílico, luego fenoxietanol y luego clorobutanol. <a class="cite" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3990441/" target="_blank" rel="noopener nofollow">(Referencia: Hutchings et al., 2013)</a></p>
        <p>El alcohol bencílico queda por tanto en la mitad de ese rango y no en el extremo inocuo. Cuando la agregación o una caracterización física exacta son el objeto del trabajo, el agua estéril común o un tampón definido son una elección distinta con propiedades distintas, y el fluido presente forma parte de la condición experimental. <a class="cite" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10526705/" target="_blank" rel="noopener nofollow">(Referencia: Shi y McHugh, 2023)</a></p>

        <h2>Cuenta como excipiente</h2>
        <p>El alcohol bencílico es un ingrediente inactivo que sostiene una formulación sin ser el compuesto activo, que es la definición de <a href="article/excipients-in-peptides/">excipiente</a>. Leerlo así es útil, porque coloca al conservante en la misma categoría que el manitol o la trehalosa de un vial liofilizado: presente a propósito, haciendo un trabajo, y no químicamente mudo.</p>

        <h2>Conservar el agua en sí</h2>
        <p>El fluido tiene su propia etiqueta y sus propias condiciones, que mandan sobre cualquier regla general. El alcohol bencílico es lo bastante volátil como para que un envase abierto pierda conservante con el tiempo, así que lo práctico es lo de siempre: mantenerlo cerrado, dentro de sus condiciones declaradas, y anotar la fecha en que se abrió por primera vez. <a class="cite" href="https://www.bachem.com/knowledge-center/handling-and-storage-guidelines-for-peptides/" target="_blank" rel="noopener nofollow">(Referencia: Bachem, manejo y conservación)</a></p>

        <h2>Qué no cubre este artículo</h2>
        <p>Aquí se describe un fluido y lo que especifica su etiqueta. No es una guía de preparación, no contiene ningún procedimiento para combinarlo con nada, y no contiene información de dosis de ningún tipo.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es el agua bacteriostática?",
          "a": "Agua estéril que contiene una pequeña cantidad de alcohol bencílico como conservante, normalmente en torno al 0,9 por ciento. El conservante frena el crecimiento bacteriano en vez de matarlo todo."
        },
        {
          "q": "¿En qué se diferencia del agua estéril?",
          "a": "El agua estéril para inyección no lleva nada añadido y está pensada para un solo uso. La bacteriostática contiene alcohol bencílico, y por eso se suministra en envase multidosis mientras que la estéril común no."
        },
        {
          "q": "¿Qué significa apirógena en la etiqueta?",
          "a": "Libre de los fragmentos bacterianos que provocan respuesta febril, sobre todo endotoxina. Es una afirmación distinta de la esterilidad, porque la endotoxina sobrevive a condiciones que matan a la bacteria que la produjo."
        },
        {
          "q": "¿Por qué la etiqueta declara pH 5,7?",
          "a": "Porque importa. La desamidación, la vía de degradación más común de los péptidos en agua, es más rápida a pH neutro y alcalino y más lenta en la banda de pH 3 a 6 aproximadamente. El valor declarado cae dentro de la banda lenta."
        },
        {
          "q": "¿El alcohol bencílico es inerte?",
          "a": "No. Los conservantes de su clase favorecen el desplegamiento parcial, que es lo que dispara la agregación. En una comparación publicada quedó en la mitad del rango, por delante del fenoxietanol y el clorobutanol y por detrás del fenol y el m-cresol."
        },
        {
          "q": "¿El alcohol bencílico es un excipiente?",
          "a": "Sí. Es un ingrediente inactivo que sostiene la formulación sin ser el compuesto activo, lo que lo coloca en la misma categoría que los agentes de relleno y estabilizadores de un vial liofilizado."
        }
      ],
      cta: 'Mira los <a href="catalog/">péptidos de investigación e insumos</a> de Codex Research, o <a href="verify/">revisa un número de lote</a>.',
    },

    'amino-acids-peptides-proteins-difference': {
      title: 'Aminoácidos, péptidos y proteínas: ¿cuál es la diferencia?',
      metaTitle: '¿Aminoácido, péptido o proteína? Dónde está la línea',
      metaDescription: 'Aminoácidos, péptidos y proteínas explicados: las diferencias de tamaño, estructura y función, desde una molécula suelta hasta una proteína plegada.',
      category: 'Fundamentos de péptidos',
      date: '16 ago 2025',
      excerpt: 'Una guía breve de la jerarquía de las moléculas biológicas, del residuo suelto a la proteína plegada.',
      imageAlt: 'Una unidad, una cadena corta y una cadena plegada, con límites que son convención.',
      related: ['peptide-synthesis', 'mass-spectrometry-peptide-research', 'what-is-bpc-157'],
      body: `
        <p class="lead">Aminoácido, péptido y proteína describen el mismo tipo de molécula a tres escalas. Un aminoácido es una unidad suelta. Un péptido es una cadena corta de ellas. Una proteína es una cadena larga que se pliega en una forma definida. Los límites entre los tres son convenciones, no leyes de la química, y conviene saberlo antes de tratar cualquiera de ellos como un corte rígido.</p>

        <h2>El aminoácido</h2>
        <p>Todo aminoácido estándar está construido igual: un carbono central que lleva un grupo amino, un grupo carboxilo, un hidrógeno y una cadena lateral. Solo cambia la cadena lateral, y de ahí viene toda la variedad. Algunas están cargadas, otras son polares, otras son aceitosas y evitan el agua, y dos contienen anillos que absorben luz ultravioleta, propiedad que hace visible un péptido a un detector a 280 nm.</p>
        <p>Ese carbono central lleva cuatro grupos distintos, así que es un centro estereogénico. Casi todos los aminoácidos de la biología son de forma L. La forma D es su imagen especular, idéntica en masa y en fórmula, y una medición de masa no distingue una de otra. Es de las pocas cosas que un certificado no puede resolver solo con la masa.</p>

        <h2>El enlace que los une</h2>
        <p>Un enlace peptídico se forma cuando el carboxilo de un aminoácido reacciona con el amino de otro y se libera una molécula de agua. El enlace resultante no es un enlace simple cualquiera. Los electrones se comparten a lo largo de la unión, dándole carácter parcial de doble enlace, y la consecuencia es que los seis átomos alrededor quedan en un plano y no pueden rotar libremente.</p>
        <p>Esa rigidez es lo que hace posible el plegamiento. Una cadena que pudiera girar en cualquier punto no tendría motivo para adoptar una forma sobre otra. En el laboratorio, formar ese enlace a propósito y en un orden elegido es todo el problema que resuelve la <a href="article/peptide-synthesis/">síntesis de péptidos</a>.</p>

        <h2>Veinte residuos estándar, y los de fuera de la lista</h2>
        <p>La síntesis de proteínas en células vivas usa veinte aminoácidos estándar, más dos que se incorporan por mecanismos especiales. La química no está limitada a esa lista. Una secuencia sintética puede incluir residuos que ningún organismo construye: aminoácidos D, residuos con cadenas laterales modificadas, o unidades por completo artificiales introducidas para cambiar cómo se comporta la cadena.</p>
        <p>Los extremos también se pueden alterar. El extremo amino suele acetilarse y el carboxilo amidarse, y ambas cosas retiran una carga que de otro modo quedaría en la punta de la molécula. Una cadena también puede unirse de cabeza a cola o por cadenas laterales, que es la diferencia entre un <a href="article/cyclic-vs-linear-peptides/">péptido cíclico y uno lineal</a>.</p>
        <p>Las secuencias se escriben del extremo amino al carboxilo, con código de tres letras o de una por residuo. Una especificación que cita una secuencia la cita en esa dirección, y leerla al revés produce una molécula distinta que, en la mayoría de los casos, pesa exactamente lo mismo.</p>
        <p>Cada uno de esos cambios altera la fórmula y, por tanto, la masa. Por eso una especificación que nombra un extremo modificado nombra un número que una medición de identidad confirma o contradice.</p>

        <h2>Dónde se traza la línea entre péptido y proteína</h2>
        <p>La convención habitual pone la raya alrededor de cincuenta residuos. Ahí no ocurre nada químico. El mismo enlace une el residuo cincuenta y uno que unió el dos, y una cadena no adquiere una propiedad nueva por cruzar una cuenta.</p>
        <p>Lo que cambia a lo largo de ese rango es el comportamiento. Las cadenas cortas tienden a quedarse flexibles en disolución, mientras que las largas tienen suficientes interacciones internas para sostener un plegamiento estable. La convención es un marcador aproximado de ese cambio, y se aplica sin consistencia: la misma molécula es un péptido en un artículo y una proteína pequeña en el siguiente.</p>
        <p>Los términos vecinos se solapan con la misma imprecisión. Oligopéptido describe una cadena corta, polipéptido una larga, y ambos se usan con holgura. Nuestra nota sobre <a href="article/peptide-length-terminology/">terminología de longitud</a> cubre cómo se usan en la práctica.</p>

        <h2>La estructura tiene niveles</h2>
        <p>La secuencia de residuos es la estructura primaria, y es el único nivel que hay que especificar para definir la molécula. Los patrones locales repetidos sostenidos por puentes de hidrógeno a lo largo del esqueleto, sobre todo la hélice y la lámina, son la estructura secundaria; ambas se predijeron a partir de la geometría de enlace antes de verse experimentalmente. La disposición tridimensional de toda la cadena es la estructura terciaria. <a class="cite" href="https://doi.org/10.1073/pnas.37.4.205" target="_blank" rel="noopener nofollow">(Referencia: Pauling et al., 1951)</a></p>

        <h2>Por qué la secuencia pesa tanto</h2>
        <p>Experimentos clásicos mostraron que una proteína desnaturalizada puede recuperar por su cuenta su forma y su actividad originales, lo que estableció que la información necesaria para plegarse está en la propia secuencia y no llega de fuera. <a class="cite" href="https://doi.org/10.1126/science.181.4096.223" target="_blank" rel="noopener nofollow">(Referencia: Anfinsen, 1973)</a> El corolario es que el plegamiento también puede salir mal, y el estudio del plegamiento incorrecto ha sido un campo sustancial por derecho propio. <a class="cite" href="https://doi.org/10.1038/nature02261" target="_blank" rel="noopener nofollow">(Referencia: Dobson, 2003)</a></p>

        <h2>No todo se pliega, y es normal</h2>
        <p>La imagen ordenada de una secuencia que colapsa en una forma fija no aplica a toda cadena. Muchas regiones funcionales no tienen estructura estable por su cuenta y solo adoptan una al encontrarse con su pareja de unión. Los péptidos cortos caen a menudo en esa categoría, y por eso describir un péptido como no plegado es una descripción y no un defecto. <a class="cite" href="https://doi.org/10.1006/jmbi.1999.3110" target="_blank" rel="noopener nofollow">(Referencia: Wright y Dyson, 1999)</a></p>

        <h2>Cómo se distinguen en la práctica</h2>
        <p>Nada de estas definiciones es lo que un laboratorio mide. Lo que se mide es masa, y cómo se comporta el material en una columna.</p>
        <ul>
          <li><b>La masa</b> distingue una secuencia de otra, porque cada residuo aporta un incremento conocido. Es lo que reporta la <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, y así se produce la línea de identidad de un certificado.</li>
          <li><b>La hidrofobicidad</b> determina cuánto se retiene la molécula en una columna de fase reversa, que es la base de la <a href="article/high-performance-liquid-chromatography-hplc/">medición de pureza</a>.</li>
          <li><b>El tamaño</b> importa para elegir el método. Lo que sirve para un péptido de quince residuos no siempre es lo que se usa para una proteína plegada.</li>
        </ul>
        <p>Leídas juntas, esas dos mediciones convierten un nombre en una etiqueta en una afirmación que se puede contrastar con un <a href="verify/">lote concreto</a>.</p>
      `,
      faq: [
        {
          "q": "¿Qué diferencia hay entre un péptido y una proteína?",
          "a": "Longitud y comportamiento. Un péptido es por convención una cadena de dos a unos cincuenta residuos y suele quedarse flexible en disolución; una proteína es más larga y normalmente se pliega en una estructura tridimensional estable. El corte es una convención, no un límite químico."
        },
        {
          "q": "¿Qué es un enlace peptídico?",
          "a": "La unión entre dos aminoácidos, formada cuando un carboxilo reacciona con un amino y se libera agua. Los electrones se comparten a lo largo de la unión, dándole carácter parcial de doble enlace, así que los átomos de alrededor quedan en un plano y no rotan libremente."
        },
        {
          "q": "¿Cuántos aminoácidos hacen un péptido en vez de una proteína?",
          "a": "Normalmente de dos a unos cincuenta. Nada químico cambia en una cuenta concreta; lo que cambia en ese rango es si la cadena tiene suficientes interacciones para sostener una forma estable."
        },
        {
          "q": "¿Qué diferencia hay entre aminoácidos L y D?",
          "a": "Son imágenes especulares en el carbono central. La biología usa casi exclusivamente la forma L. Las dos tienen fórmulas y masas idénticas, así que la espectrometría de masas no las distingue."
        },
        {
          "q": "¿Cuáles son los niveles de estructura?",
          "a": "La primaria es la secuencia de residuos. La secundaria son patrones locales repetidos como hélices y láminas, sostenidos por puentes de hidrógeno del esqueleto. La terciaria es la disposición tridimensional de toda la cadena."
        },
        {
          "q": "¿Todos los péptidos se pliegan en una forma definida?",
          "a": "No. Muchas cadenas, y los péptidos cortos en particular, no tienen estructura estable por su cuenta y solo adoptan una al unirse a una pareja. Un péptido no plegado está siendo descrito, no diagnosticado como defectuoso."
        }
      ],
      cta: '¿Quieres ir más a fondo? Mira nuestros <a href="catalog/">péptidos de investigación</a> o aprende cómo se fabrican en la guía de <a href="article/peptide-synthesis/">síntesis de péptidos</a>.',
    },

    'peptide-synthesis': {
      title: 'Síntesis de péptidos: cómo se fabrican en el laboratorio',
      metaTitle: 'Síntesis de péptidos: de la SPPS a un lote 99% por HPLC',
      metaDescription: 'Cómo se fabrican los péptidos de investigación: síntesis en fase sólida, escisión y purificación por HPLC, y por qué el sólido final no es péptido puro.',
      category: 'Procesos de laboratorio',
      date: '22 jul 2025',
      excerpt: 'Del enlace peptídico a la purificación final: cómo se construyen y se verifican los péptidos sintéticos.',
      imageAlt: 'Un residuo a la vez sobre una bolita de resina, y por qué el polvo acaba llevando un contraión.',
      related: ['amino-acids-peptides-proteins-difference', 'high-performance-liquid-chromatography-hplc', 'mass-spectrometry-peptide-research'],
      body: `
        <p class="lead">Un péptido sintético se construye residuo a residuo, en un orden fijo, con un lavado entre cada paso. El método que lo hace práctico es la síntesis en fase sólida, y entenderlo explica varias cosas que después aparecen en un certificado de análisis: por qué el polvo lleva un contraión, por qué unas secuencias cuestan más que otras, y por qué la pureza hay que medirla en vez de suponerla.</p>

        <h2>El enlace que tiene que formarse, una y otra vez</h2>
        <p>Un enlace peptídico se forma cuando el grupo carboxilo de un aminoácido se une al grupo amino del siguiente, liberando agua. Por su cuenta la reacción es lenta y poco selectiva, así que en la práctica el carboxilo se activa químicamente primero, y todo grupo que no deba reaccionar se bloquea con un grupo protector. Cada ciclo de una síntesis es una versión pequeña y controlada de ese problema. Para el vocabulario de base, ver nuestra guía sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a>.</p>

        <h2>Por qué anclar la cadena a una bolita lo cambió todo</h2>
        <p>En disolución, cada paso de una síntesis termina con una purificación, porque hay que separar el producto de todo lo demás del matraz. Unir la cadena en crecimiento a una resina insoluble elimina ese problema. El péptido se queda en la bolita, y reactivos y subproductos se lavan a través de un filtro. La idea se introdujo en 1963 y es la razón de que la síntesis de péptidos pueda automatizarse. <a class="cite" href="https://doi.org/10.1021/ja00897a025" target="_blank" rel="noopener nofollow">(Referencia: Merrifield, 1963)</a> <a class="cite" href="https://doi.org/10.1002/anie.198507993" target="_blank" rel="noopener nofollow">(Referencia: Merrifield, 1985)</a></p>

        <h2>La resina decide cómo termina la cadena</h2>
        <p>El primer residuo no se ancla a la bolita directamente sino a través de un enlazador, y la química de ese enlazador determina cómo queda el extremo carboxilo al cortar el péptido. Un enlazador libera un ácido carboxílico; otro libera una amida. No es trivia de fabricación: las dos formas difieren en masa en torno a un dalton y son compuestos distintos, así que una especificación que dice que el extremo está amidado describe algo que una medición de masa puede confirmar o contradecir.</p>

        <h2>El ciclo</h2>
        <p>La síntesis corre del extremo carboxilo hacia el amino, al revés de como construye una proteína un ribosoma. Cada residuo añadido repite los mismos cuatro pasos:</p>
        <ol>
          <li><b>Desprotección.</b> Se retira el grupo protector temporal del extremo libre de la cadena, dejando una amina lista para reaccionar.</li>
          <li><b>Lavado.</b> Se arrastran reactivos y grupos protectores liberados.</li>
          <li><b>Acoplamiento.</b> El siguiente aminoácido, activado en su carboxilo, forma el nuevo enlace.</li>
          <li><b>Lavado otra vez.</b> El exceso de reactivo sale antes de empezar el ciclo siguiente.</li>
        </ol>
        <p>Un péptido de veinte residuos es ese bucle repetido veinte veces. Nada se purifica por el camino.</p>

        <h2>Fmoc y Boc</h2>
        <p>Dominan dos estrategias de grupos protectores, nombradas por el grupo que protege el extremo amino entre ciclos. La química Boc lo retira con ácido. La química Fmoc lo retira con una base suave, lo que significa que los protectores de cadena lateral, que se quitan después con ácido, quedan intactos durante la síntesis. Esa separación de condiciones es lo que hace de Fmoc la opción habitual hoy. <a class="cite" href="https://doi.org/10.1021/jo00795a005" target="_blank" rel="noopener nofollow">(Referencia: Carpino y Han, 1972)</a> <a class="cite" href="https://doi.org/10.1093/oso/9780199637256.001.0001" target="_blank" rel="noopener nofollow">(Referencia: Chan y White, 1999)</a></p>

        <h2>Reactivos de acoplamiento y el costo de un paso incompleto</h2>
        <p>El reactivo que activa cada aminoácido decide qué tan completo queda el acoplamiento, y eso importa más de lo que suena. Si un acoplamiento va al 99 por ciento, una cadena de cada cien queda con un residuo de menos, y esa cadena acortada sigue por todos los ciclos restantes. El resultado es una secuencia de deleción: una molécula casi idéntica al objetivo, que difiere en un residuo. Los mejores reactivos de activación existen justo para empujar cada paso más cerca de completarse. <a class="cite" href="https://doi.org/10.1021/ja00063a082" target="_blank" rel="noopener nofollow">(Referencia: Carpino, 1993)</a></p>
        <p>Esas secuencias de deleción son las impurezas que un método de pureza tiene que resolver, y son la razón de que un pico pequeño pegado al principal en un cromatograma valga la pena mirarlo.</p>

        <h2>Comprobar un paso antes de seguir</h2>
        <p>Como nada se purifica entre ciclos, un acoplamiento fallido conviene detectarlo de inmediato. Desde 1970 se usa una prueba de color para grupos amino libres en la resina: las bolitas que aún llevan aminas sin reaccionar cambian de color, señal de que el acoplamiento no se completó. <a class="cite" href="https://doi.org/10.1016/0003-2697(70)90146-6" target="_blank" rel="noopener nofollow">(Referencia: Kaiser et al., 1970)</a></p>

        <h2>El corte, y de dónde sale el contraión</h2>
        <p>Cuando la secuencia está completa, el péptido se corta de la resina y se retiran los protectores de cadena lateral, normalmente en un solo paso ácido con ácido trifluoroacético y una mezcla de capturadores que recoge los fragmentos reactivos liberados. Ahí entra en escena el trifluoroacetato por primera vez. Reaparece durante la <a href="article/high-performance-liquid-chromatography-hplc/">purificación en fase reversa</a>, y parte de él se queda con el material, que es la razón de que un péptido se aísle normalmente como sal y de que parte del polvo pesado sea contraión y no péptido.</p>

        <h2>Secuencias que se resisten</h2>
        <p>No todas se comportan. Las cadenas ricas en residuos hidrofóbicos pueden agregarse sobre la resina, plegándose sobre sí mismas de modo que el extremo reactivo queda físicamente bloqueado y los acoplamientos se atascan. Las síntesis largas agravan el problema, porque cada ciclo extra es otra oportunidad para una pérdida pequeña. Los procedimientos estándar y las modificaciones para secuencias difíciles están bien documentados. <a class="cite" href="https://doi.org/10.1038/nprot.2007.454" target="_blank" rel="noopener nofollow">(Referencia: Coin et al., 2007)</a></p>
        <p>Pasada cierta longitud, la síntesis por pasos deja de ser práctica. La respuesta habitual es construir dos fragmentos más cortos y unirlos químicamente, un enfoque que hizo posibles las proteínas totalmente sintéticas. <a class="cite" href="https://doi.org/10.1126/science.7973629" target="_blank" rel="noopener nofollow">(Referencia: Dawson et al., 1994)</a></p>

        <h2>Lo que sale de la resina no es el producto final</h2>
        <p>El material crudo contiene el objetivo, secuencias de deleción, cadenas mal desprotegidas y restos de la mezcla de corte. Se purifica, normalmente por cromatografía en fase reversa, y solo entonces se caracteriza: una corrida establece qué proporción es el objetivo, y la <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> establece que el objetivo es la molécula pretendida. Esos dos resultados, ligados a un número de lote, son lo que reporta un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> y lo que puedes contrastar con un <a href="verify/">vial que tengas en la mano</a>.</p>
      `,
      faq: [
        {
          "q": "¿Cómo se fabrican los péptidos de investigación?",
          "a": "Casi siempre por síntesis en fase sólida. El primer residuo se ancla a una resina insoluble y la cadena se extiende un aminoácido por vez mediante ciclos de desprotección, lavado y acoplamiento. Al final se corta de la resina y se purifica."
        },
        {
          "q": "¿Por qué el péptido va unido a una resina?",
          "a": "Porque elimina la necesidad de purificar después de cada paso. La cadena se queda en el soporte sólido mientras reactivos y subproductos se lavan a través de un filtro, que es lo que hace el proceso repetible y automatizable."
        },
        {
          "q": "¿Qué diferencia hay entre síntesis Fmoc y Boc?",
          "a": "En cómo se retira el protector temporal del extremo amino. Boc usa ácido; Fmoc usa una base suave, dejando intacta la protección de cadena lateral hasta el final. Esa separación de condiciones hace de Fmoc la opción más común."
        },
        {
          "q": "¿Qué es una secuencia de deleción?",
          "a": "Una cadena a la que le faltó un residuo porque un acoplamiento no se completó, y que siguió por los ciclos restantes. Es casi idéntica al objetivo y difiere en un solo residuo, lo que la convierte en la impureza más difícil de resolver."
        },
        {
          "q": "¿Por qué un péptido sintético contiene trifluoroacetato?",
          "a": "El ácido trifluoroacético se usa para cortar el péptido de la resina y de nuevo como aditivo en la purificación en fase reversa. Parte queda asociado al material, así que el péptido suele aislarse como sal y parte del polvo pesado es contraión."
        },
        {
          "q": "¿Por qué unas secuencias son más difíciles que otras?",
          "a": "Las hidrofóbicas pueden agregarse sobre la resina y bloquear físicamente el extremo reactivo, atascando los acoplamientos. La longitud además acumula pérdidas pequeñas, porque cada ciclo adicional es otra oportunidad para un paso incompleto."
        }
      ],
      cta: 'Mira el catálogo de <a href="catalog/">péptidos de investigación</a> sintetizados en laboratorio, verificados por HPLC y espectrometría de masas.',
    },

    'cas-numbers-explained': {
      title: 'El número CAS, explicado',
      metaTitle: 'Número CAS: comprobar un compuesto en 30 segundos',
      metaDescription: 'Qué es un número de registro CAS, cómo funciona su dígito de control y cómo usarlo para confirmar que un compuesto es el que crees que es.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'El identificador único que acompaña a cada nombre de compuesto, y cómo leerlo.',
      imageAlt: 'Un número de registro con dígito de control, y los otros tres identificadores que lo acompañan.',
      related: ['how-to-read-a-certificate-of-analysis', 'what-is-bpc-157'],
      body: `
        <p class="lead">Un número CAS es una etiqueta, no una descripción. No contiene información sobre estructura, fórmula ni masa, y no se puede deducir de ninguna de ellas. Su valor está en que es único y sin ambigüedad: una sustancia registrada, un número, y ningún sinónimo que discutir.</p>

        <h2>Cómo está formado</h2>
        <p>El formato son hasta diez dígitos en tres partes separadas por guiones, como 137525-51-0. Las partes no tienen significado químico. Los números se asignan por orden a medida que se registran las sustancias, así que un primer bloque alto indica un registro reciente y nada más.</p>
        <p>El último dígito es la excepción. Es un dígito de control calculado a partir de los anteriores, de modo que un número mal tecleado suele fallar la aritmética en vez de apuntar a otro compuesto. Es una salvaguarda pequeña pero real cuando alguien copia un número a mano entre una etiqueta, un certificado y una orden de compra.</p>

        <h2>Qué identifica el número</h2>
        <p>Identifica una sustancia registrada, y el registro trata las formas de un mismo compuesto como sustancias distintas. Un ácido libre y su sal de sodio llevan números distintos. Un hidrato y la forma anhidra llevan números distintos. Los estereoisómeros llevan números distintos.</p>
        <p>La consecuencia práctica es que un número CAS en una etiqueta afirma algo sobre la forma, no solo sobre la molécula. Si una especificación cita el número de una base libre y el vial contiene una sal, la etiqueta y el material no coinciden aunque el péptido sea el mismo.</p>

        <h2>Dónde se complica con péptidos</h2>
        <p>Los péptidos purificados por fase reversa suelen aislarse como sales, arrastrando trifluoroacetato o acetato de la purificación. El péptido y sus formas salinas son sustancias registradas distintas, así que más de un número puede ser correcto según qué forma se describa.</p>
        <p>Los complejos metálicos son peores. Un péptido de cobre existe como una especie en equilibrio cuya carga y contraión dependen de las condiciones, de modo que el número de registro queda ligado a una manera concreta de escribirlo. Nuestras notas sobre <a href="article/what-are-copper-peptides/">péptidos de cobre</a> y sobre <a href="article/what-is-ghk-cu/">GHK-Cu</a> explican por qué ahí el nombre no fija la fórmula.</p>

        <h2>No todo compuesto tiene uno</h2>
        <p>El registro no es automático. Un compuesto puede estar bien caracterizado en la literatura, catalogado en otras bases, y aun así no tener número CAS en fuentes públicas. A los compuestos de investigación recientes les pasa más que a los antiguos.</p>
        <p>La ausencia del número no es evidencia de nada sobre el material. Significa que el registro público es más delgado, lo que traslada el peso a la documentación del lote.</p>

        <h2>Por qué hizo falta una etiqueta única</h2>
        <p>Los nombres químicos no son únicos. Un compuesto puede llevar un nombre sistemático, varios nombres triviales, un código de investigación, una denominación común internacional y lo que decida imprimir un catálogo. Algunos de esos nombres son ambiguos por sí solos, y otros se comparten entre compuestos que difieren en cosas que un nombre no captura.</p>
        <p>Existen reglas de nomenclatura y ayudan: las convenciones para nombrar aminoácidos y péptidos las fija la comisión conjunta de IUPAC e IUB. <a class="cite" href="https://doi.org/10.1042/bj2190345" target="_blank" rel="noopener nofollow">(Referencia: IUPAC-IUB, 1984)</a> Pero un nombre sistemático para un péptido de cuarenta residuos es impracticable, y ahí es donde un número corto y arbitrario se gana su sitio.</p>
        <p>Los catálogos agravan el problema renombrando por motivos comerciales. Un compuesto vendido con nombre de casa conserva el número de registro que le corresponde a su estructura, y ese número es el hilo de vuelta a la química cuando el nombre ya se alejó.</p>

        <h2>Los otros identificadores</h2>
        <ul>
          <li><b>PubChem CID:</b> un número de registro de base de datos, asignado por la propia base. Enlaza a una estructura, una fórmula y propiedades calculadas.</li>
          <li><b>ChEMBL ID:</b> la misma idea en otra base, orientada a datos de bioactividad.</li>
          <li><b>InChI y su clave:</b> un identificador derivado de la estructura misma por un algoritmo publicado, de modo que dos personas con la misma estructura generan la misma cadena sin consultar registro alguno. <a class="cite" href="https://doi.org/10.1186/s13321-015-0068-4" target="_blank" rel="noopener nofollow">(Referencia: Heller et al., 2015)</a></li>
        </ul>
        <p>El último marca el contraste importante. Un número CAS hay que consultarlo porque fue asignado. Un InChI se calcula, así que lleva la estructura dentro.</p>

        <h2>El número no es la medición</h2>
        <p>Conviene resistir la costumbre de tratar un CAS coincidente como un paso de verificación. Confirma que la etiqueta nombra la sustancia que la especificación pretende. No puede confirmar que el material sea esa sustancia, porque nada del número se mide sobre la muestra.</p>
        <p>Todos los identificadores comparten esa limitación, incluidos los calculados. Un InChI derivado de una estructura dibujada describe la estructura que alguien dibujó, no el polvo que alguien pesó.</p>

        <h2>Cómo comprobar uno</h2>
        <p>Un número CAS resuelve en las bases químicas públicas. Al escribirlo debería devolver un compuesto cuyo nombre, fórmula y masa coincidan con lo que dice la especificación. Conviene comparar las tres cosas y no solo una: si el número resuelve pero la fórmula no cuadra con la etiqueta, la discrepancia es real y vale la pena preguntar.</p>
        <p>Es además la forma más rápida de detectar la diferencia entre un péptido libre y su complejo o su sal, porque los dos resuelven a registros distintos con masas distintas.</p>
        <p>Una comparación más vale la pena mientras estás ahí. La masa del registro se calcula a partir de la estructura, y la masa del certificado se mide sobre el lote. Que dos números obtenidos por caminos distintos coincidan dice más que cualquiera de los dos por separado.</p>

        <h2>Qué no establece un número CAS</h2>
        <p>Dice que se registró una sustancia con esa identidad. No dice nada del vial: ni la pureza, ni si el material es esa sustancia, ni de qué lote salió.</p>
        <p>Esas preguntas se responden midiendo. Una cifra de pureza por <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> y un resultado de identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, reportados en un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> ligado a un número de lote que puedes <a href="verify/">comprobar</a>, son lo que conecta una entrada de registro con el polvo que tienes delante.</p>
      `,
      faq: [
        {
          "q": "¿Qué es un número CAS?",
          "a": "Un identificador único de registro para una sustancia química, de hasta diez dígitos en tres partes separadas por guiones. No contiene información estructural y no se deduce de una fórmula: los números se asignan por orden según se registran las sustancias."
        },
        {
          "q": "¿El último dígito significa algo?",
          "a": "Sí. Es un dígito de control calculado a partir de los anteriores, así que un número mal tecleado suele fallar la aritmética en vez de resolver a otro compuesto."
        },
        {
          "q": "¿Un péptido y su sal comparten número CAS?",
          "a": "No. El registro trata el ácido libre, sus sales, hidratos y estereoisómeros como sustancias distintas con números distintos. Como los péptidos suelen aislarse como sales tras la purificación, más de un número puede ser correcto según la forma que se describa."
        },
        {
          "q": "¿Y si un compuesto no tiene número CAS?",
          "a": "El registro no es automático, así que un compuesto bien caracterizado puede carecer de él en fuentes públicas. La ausencia no dice nada del material: significa que el registro público es más delgado y que la documentación del lote carga más peso."
        },
        {
          "q": "¿En qué se diferencia un InChI de un número CAS?",
          "a": "Un InChI se calcula a partir de la estructura con un algoritmo publicado, así que cualquiera con la misma estructura produce la misma cadena. Un número CAS lo asigna un registro y hay que consultarlo."
        },
        {
          "q": "¿Un número CAS en la etiqueta prueba lo que hay en el vial?",
          "a": "No. Indica qué sustancia afirma la etiqueta. La pureza y la identidad salen de mediciones, reportadas en un certificado de análisis ligado a un lote concreto."
        }
      ],
      cta: 'Mira el <a href="catalog/">catálogo de Codex Research</a>, donde cada producto lista su número CAS, o <a href="verify/">revisa un número de lote</a>.',
    },

    'excipients-in-peptides': {
      title: 'Excipientes en péptidos: qué son y para qué se usan',
      metaTitle: 'Excipientes en péptidos: qué más hay en el vial',
      metaDescription: '¿Qué son los excipientes en una formulación de péptidos? Cómo los estabilizantes, tampones y crioprotectores mantienen íntegro el péptido de investigación.',
      category: 'Formulación',
      date: '06 sep 2025',
      excerpt: 'El papel de los estabilizantes, los tampones y los agentes de carga en un vial liofilizado.',
      imageAlt: 'Qué más hay en un vial liofilizado, y por qué cambia cómo se lee una masa en una etiqueta.',
      related: ['lyophilization-freeze-drying', 'peptide-synthesis', 'high-performance-liquid-chromatography-hplc'],
      body: `
        <p class="lead">Abre un vial de péptido liofilizado y, en muchos casos, la mayor parte de lo que ves no es péptido. Los excipientes son los otros ingredientes: sustancias sin actividad propia, añadidas porque un péptido solo no sobrevive demasiado bien a la liofilización y al almacenamiento. Saber cuáles son cambia cómo se lee una masa en una etiqueta.</p>

        <h2>No son relleno</h2>
        <p>La palabra excipiente suena a paja, y esa es la idea equivocada. Cada uno está ahí por un fallo concreto que evita. La liofilización es un proceso duro: el material se congela, se le retira casi toda el agua por sublimación, y lo que queda tiene que aguantar el almacenamiento y luego disolverse limpio. Un péptido que pase por ahí sin ayuda puede agregarse, oxidarse, o salir como un residuo colapsado que no vuelve a disolverse bien. <a class="cite" href="https://doi.org/10.1016/S0378-5173(00)00423-3" target="_blank" rel="noopener nofollow">(Referencia: Wang, 2000)</a></p>

        <h2>Azúcares: reemplazar el agua que se quitó</h2>
        <p>La trehalosa y la sacarosa son los estabilizadores habituales, y el mecanismo es más interesante que "protegen". En una formulación seca el azúcar forma un vidrio amorfo: un sólido tan viscoso que el movimiento molecular dentro queda prácticamente detenido. El péptido queda inmovilizado en esa matriz, y los puentes de hidrógeno que habría hecho con el agua los hace con los grupos hidroxilo del azúcar.</p>
        <p>La idea salió del estudio de organismos que sobreviven a una desecación casi total, que acumulan justamente estos azúcares antes de secarse. <a class="cite" href="https://doi.org/10.1146/annurev.physiol.60.1.73" target="_blank" rel="noopener nofollow">(Referencia: Crowe et al., 1998)</a></p>

        <h2>Manitol: el que construye el cake</h2>
        <p>El manitol hace otro trabajo. Es un agente de relleno: a las cantidades de miligramos típicas de un péptido de investigación no hay material suficiente para formar un <a href="article/lyophilization-freeze-drying/">cake</a> sólido, y el manitol aporta la estructura que mantiene la forma tras irse el hielo.</p>
        <p>También se comporta distinto de los formadores de vidrio. Tiende a cristalizar en vez de quedarse amorfo, lo que es bueno para un cake firme y menos bueno para proteger una molécula que depende de quedar encerrada en un vidrio. Muchas formulaciones usan los dos, uno para la estructura y otro para la estabilización.</p>

        <h2>Tampones, y la trampa que llevan dentro</h2>
        <p>Los péptidos se degradan a velocidades que dependen mucho del pH, así que un tampón mantiene la disolución donde la degradación es más lenta. La complicación está en el camino hacia abajo: al congelarse una disolución, se separa hielo puro y todo lo demás se concentra en la fracción líquida que va encogiendo. Si un componente del par tampón cristaliza antes que el otro, el pH de esa fracción se desplaza, a veces varias unidades, justo cuando el material está más vulnerable.</p>
        <p>Por eso elegir tampón para un producto liofilizado no es intercambiable con elegirlo para una disolución.</p>

        <h2>Tensioactivos: proteger las superficies</h2>
        <p>El polisorbato 20 y el polisorbato 80 aparecen a concentraciones muy bajas, y su trabajo son las interfases: aire-líquido, líquido-sólido, la pared del vial. Los péptidos y las proteínas se acumulan en las superficies y ahí pueden desplegarse o agregarse, y un tensioactivo ocupa esas interfases primero.</p>
        <p>Vienen con una advertencia que vale la pena conocer, porque los propios polisorbatos se degradan con el tiempo por oxidación e hidrólisis, y sus productos de degradación no son inertes. Un estabilizador no es una solución permanente. <a class="cite" href="https://doi.org/10.1002/jps.21190" target="_blank" rel="noopener nofollow">(Referencia: Kerwin, 2008)</a></p>

        <h2>Aminoácidos como excipientes</h2>
        <p>La glicina se usa de relleno en el mismo papel que el manitol. La arginina se usa por otra razón: suprime la agregación y mejora la solubilidad, lo que importa en secuencias reacias a volver a disolverse. La histidina sirve de tampón y de estabilizador a la vez. <a class="cite" href="https://doi.org/10.1007/978-1-4615-0557-0_5" target="_blank" rel="noopener nofollow">(Referencia: Carpenter et al., 2002)</a></p>
        <p>Conviene notar que son aminoácidos libres, no residuos de una cadena, y no aparecen en la secuencia del compuesto. Nuestra nota sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a> cubre esa distinción.</p>

        <h2>Algunos viales no llevan más que el compuesto</h2>
        <p>Nada de esto significa que todo péptido de investigación esté formulado. Muchos se despachan como el compuesto purificado y su contraión y nada más, sobre todo cuando la cantidad basta para formar un cake por sí sola y la secuencia no es propensa a agregarse.</p>
        <p>Los proveedores lo eligen a propósito, y en algunos contextos de laboratorio es lo preferible: un excipiente que estabiliza un vial también puede interferir en un ensayo, aportar fondo a un método analítico, o ser una variable más que controlar. Excipientes hay siempre; lo que cambia es si lo sabes.</p>

        <h2>Por qué importa al pesar el polvo</h2>
        <p>Los excipientes forman parte de la masa del vial. También el contraión que queda de la purificación, y también el agua absorbida.</p>
        <p>Por eso la pureza cromatográfica y el contenido neto de péptido responden preguntas distintas. Un lote puede ser 99 por ciento puro por <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a>, es decir que casi todo el péptido detectado era el objetivo, mientras el péptido es una minoría del polvo pesado. Ninguna cifra está mal. Un <a href="article/how-to-read-a-certificate-of-analysis/">certificado</a> que reporta solo una está incompleto.</p>
        <p>Los excipientes explican además algo que de otro modo parece una inconsistencia entre dos viales del mismo compuesto. Uno puede verse como un cake blanco y firme llenando la base y otro como una película apenas visible, y la diferencia puede ser de formulación y no de contenido: un agente de relleno construye estructura visible, y el material sin él no tiene con qué construirla. La apariencia no mide cuánto hay.</p>

        <h2>Qué debería decir una especificación</h2>
        <p>Para material de investigación la pregunta útil es si la formulación está declarada. Un vial descrito solo por su compuesto y su cifra de miligramos deja abierto si esa cifra se refiere al péptido o a sólidos totales, y si hay algo más presente. Cuando importa para el trabajo, la especificación debería decirlo.</p>
      `,
      faq: [
        {
          "q": "¿Qué son los excipientes en una formulación de péptido?",
          "a": "Sustancias añadidas junto al péptido que no tienen actividad propia. Existen para evitar fallos concretos durante la liofilización y el almacenamiento: agregación, oxidación, colapso del cake o dificultad para volver a disolverse."
        },
        {
          "q": "¿Por qué se usan azúcares como la trehalosa?",
          "a": "Forman un vidrio amorfo en estado seco, un sólido tan viscoso que el movimiento molecular queda prácticamente detenido, y hacen puentes de hidrógeno con el péptido en lugar del agua retirada. La estrategia viene de organismos que sobreviven a la desecación casi total."
        },
        {
          "q": "¿Qué hace el manitol?",
          "a": "Es un agente de relleno. A cantidades de miligramos no hay material suficiente para formar un cake sólido, y el manitol aporta la estructura. Tiende a cristalizar en vez de formar vidrio, así que construye un cake firme pero estabiliza menos que un azúcar."
        },
        {
          "q": "¿Por qué importa el tampón en un péptido liofilizado?",
          "a": "Porque al congelarse se separa hielo puro y todo lo demás se concentra en una fracción líquida que encoge. Si un componente del par tampón cristaliza antes que el otro, el pH de esa fracción puede desplazarse varias unidades justo cuando el material está más vulnerable."
        },
        {
          "q": "¿Los excipientes afectan a cuánto péptido tengo?",
          "a": "Sí. Forman parte de la masa del vial, igual que el contraión de la purificación y el agua absorbida. Por eso la pureza cromatográfica y el contenido neto de péptido son cifras distintas y un certificado completo reporta ambas."
        },
        {
          "q": "¿Los aminoácidos usados como excipientes son parte del péptido?",
          "a": "No. La arginina, la glicina y la histidina pueden estar presentes como aminoácidos libres para relleno, solubilidad o tamponamiento. Son moléculas aparte y no aparecen en la secuencia del compuesto."
        }
      ],
      cta: 'Mira nuestros <a href="catalog/">péptidos de investigación</a>, formulados para la estabilidad y para dar resultados reproducibles.',
    },

    'lyophilization-freeze-drying': {
      title: 'Liofilización: cómo funciona',
      metaTitle: 'Polvo liofilizado: por qué los péptidos se envían secos',
      metaDescription: '¿Qué es la liofilización? Cómo el secado por congelación conserva péptidos y proteínas: congelación, secado primario y secado secundario, paso a paso.',
      category: 'Procesos de laboratorio',
      date: '03 ago 2025',
      excerpt: 'Por qué los péptidos se liofilizan para conservar su estructura y su estabilidad durante el almacenamiento.',
      imageAlt: 'Sublimación a presión reducida, la congelación que decide casi todo y lo que delata una torta mala.',
      related: ['excipients-in-peptides', 'high-performance-liquid-chromatography-hplc', 'peptide-synthesis', 'bacteriostatic-water-usp-specification'],
      body: `
        <p class="lead">La liofilización, también llamada secado por congelación, es un proceso de deshidratación que retira el agua de una muestra congelada por sublimación a presión reducida. Conserva compuestos sensibles como péptidos, proteínas y vacunas manteniendo su estructura y su estabilidad para el almacenamiento prolongado.</p>

        <h2>Qué significa «polvo liofilizado»</h2>
        <p>La expresión describe el estado físico del material, no un grado ni una formulación. Lo que queda en el vial después del secado por congelación es un sólido poroso que ocupa aproximadamente la misma forma y el mismo volumen que ocupaba la disolución congelada, y por eso se le suele llamar torta y no polvo. El hielo sublima y la matriz sólida que lo sostenía se queda atrás. Algunas tortas son densas y uniformes, otras son escamosas o se desmoronan en los bordes, y con las masas pequeñas típicas de los péptidos de investigación la torta puede ser una película fina o unas pocas motas en la pared del vial, o no parecer nada. Un vial que parece vacío no ha perdido necesariamente su contenido.</p>

        <h2>¿Qué es la liofilización?</h2>
        <p>La liofilización es un proceso de deshidratación que se usa en laboratorios de investigación y farmacéuticos para conservar materiales biológicos. La técnica retira el agua de una muestra congelada mediante sublimación, el paso directo del hielo a vapor, a presión reducida. Eso ayuda a mantener la estructura y la estabilidad de compuestos sensibles como péptidos, proteínas y vacunas.${cite('Referencia: Tang y Pikal, 2004', 'https://doi.org/10.1023/B:PHAM.0000016234.73023.75')}</p>

        <h2>¿Cómo funciona el proceso?</h2>
        <p>La liofilización ocurre típicamente en tres etapas:</p>
        <ol>
          <li><b>Congelación:</b> la muestra se enfría hasta que el agua se convierte en hielo, formando una matriz sólida que estabiliza el material.</li>
          <li><b>Secado primario (sublimación):</b> se baja la presión y se aplica calor suavemente, de modo que el agua congelada sublima a vapor sin pasar por la fase líquida.</li>
          <li><b>Secado secundario (desorción):</b> se retiran las moléculas de agua ligadas que quedan, reduciendo la humedad final a niveles muy bajos.</li>
        </ol>
        <p>${cite('Referencia: Franks, 1998', 'https://doi.org/10.1016/S0939-6411(98)00004-6').trim()}</p>

        <h2>Por qué la congelación decide casi todo el resultado</h2>
        <p>Congelar no es solo enfriar. A medida que baja la temperatura, el agua se separa como hielo y los solutos restantes quedan empujados a bolsas cada vez más concentradas, que congelan a temperaturas más bajas que el agua de alrededor. La mayoría de las muestras se comportan como eutécticos, una mezcla de solutos y disolvente que solo está bien congelada cuando toda la mezcla eutéctica ha solidificado. Otras no cristalizan nunca: la suspensión se vuelve más viscosa al enfriarse hasta que fragua como un sólido vítreo en el punto de transición vítrea, y este segundo tipo es bastante más difícil de liofilizar.${cite('Referencia: Labconco, A Guide to Freeze Drying for the Laboratory', 'https://documents.thermofisher.com/TFS-Assets/ANZ/brochures/labconco-guide-fd.pdf')}</p>
        <p>La velocidad de enfriamiento importa por la misma razón. Enfriar rápido da cristales de hielo pequeños, útiles cuando hay que preservar una estructura para microscopía, pero deja canales estrechos en la matriz y hace que la muestra seque más despacio. Enfriar lento da cristales más grandes y canales menos restrictivos por los que el vapor puede escapar. En cualquier caso, el producto tiene que estar congelado por debajo de su temperatura eutéctica o de transición vítrea antes de empezar a secar, porque las bolsas de material sin congelar se expanden bajo vacío y arruinan la estructura de la torta final.</p>

        <h2>Temperatura de colapso, y qué dice una torta mala</h2>
        <p>Hay una temperatura por encima de la cual la estructura macroscópica del producto que se seca cede; se llama temperatura de colapso, y suele estar unos dos grados por encima de la temperatura de transición vítrea de la formulación congelada.${cite('Referencia: Chen et al., 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8107147/')} El secado tiene que correr por debajo de ella. Si se sube demasiado la temperatura del producto para ahorrar tiempo, la matriz se hunde, y eso se ve después como una torta encogida, vítrea o refundida. Una torta colapsada no es solo un problema estético: se asocia a más humedad residual y a una redisolución más lenta, así que el aspecto es un indicador de calidad real y no una preferencia.</p>

        <h2>Humedad residual</h2>
        <p>La sublimación no retira toda el agua. Según la formulación y el ciclo, el producto que sale del secado primario puede conservar todavía del orden de un cinco a un veinte por ciento de agua en peso, ligada al sólido en vez de presente como hielo.${cite('Referencia: Chen et al., 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8107147/')} Para eso está el secado secundario, que normalmente se prolonga hasta bajar el agua residual a alrededor de un uno o dos por ciento. Importa porque el agua actúa como plastificante: cuanta más quede en un sólido amorfo, más baja es la temperatura de transición vítrea de la torta terminada y más movilidad molecular hay a cualquier temperatura de almacenamiento. La humedad residual se mide por valoración Karl Fischer y es uno de los atributos que puede reportar un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> completo.</p>

        <h2>¿Por qué se usa la liofilización?</h2>
        <p>El método permite conservar a largo plazo compuestos que son inestables en forma líquida. Para péptidos y proteínas, la liofilización minimiza la degradación, facilita el almacenamiento y el transporte, y permite una reconstitución precisa para los experimentos. Suele apoyarse en <a href="article/excipients-in-peptides/">excipientes</a> que actúan como agentes de carga y estabilizantes. El proceso también es escalable, desde muestras pequeñas de laboratorio hasta lotes industriales.${cite('Referencia: Wang, 2000', 'https://doi.org/10.1016/S0378-5173(00)00423-3')}</p>

        <h2>Aplicaciones clave en el laboratorio</h2>
        <ul>
          <li>Conservar muestras de péptido y proteína para una vida útil prolongada.</li>
          <li>Estabilizar vacunas y biológicos durante la producción y la distribución.</li>
          <li>Preparar estándares de referencia para métodos analíticos como la <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a>.</li>
          <li>Permitir una reconstitución controlada para modelos de investigación in vitro o in vivo.</li>
        </ul>
        <p>${cite('Referencia: Tang y Pikal, 2004', 'https://doi.org/10.1023/B:PHAM.0000016234.73023.75').trim()}</p>

        <h2>Qué hace el equipo</h2>
        <p>Un liofilizador establece una diferencia de presión y después aporta calor a través de ella. La sublimación depende de la diferencia de presión de vapor entre el producto y el colector de hielo, así que el colector, una trampa fría, tiene que mantenerse bastante más frío que el producto; las moléculas de agua migran desde la muestra, a mayor presión, hacia el colector, a menor presión, donde condensan, mientras la bomba de vacío retira los gases que no condensan. El calor es la fuerza motriz, no un añadido: sublimar un gramo de agua de hielo a vapor cuesta del orden de diez veces la energía necesaria para congelar ese mismo gramo.${cite('Referencia: Labconco, A Guide to Freeze Drying for the Laboratory', 'https://documents.thermofisher.com/TFS-Assets/ANZ/brochures/labconco-guide-fd.pdf')}</p>

        <h2>Una nota sobre «polvo liofilizado para inyección»</h2>
        <p>Esa frase es una designación de forma farmacéutica del etiquetado regulatorio. Identifica un medicamento estéril autorizado, fabricado y liberado bajo un registro sanitario, y arrastra un conjunto de obligaciones legales que no tienen nada que ver con el método de secado. Un compuesto de investigación suministrado liofilizado no es eso, por mucho que se parezca en el vial. Los dos comparten un estado físico y nada más, y conviene no confundirlos al comparar descripciones de catálogo.</p>

        <h2>Por qué los péptidos de investigación se suministran así</h2>
        <p>Porque el estado seco es el estable. Los péptidos en disolución tienen una vida útil marcadamente más corta que el mismo material liofilizado, porque las vías de degradación que más pesan, la hidrólisis del esqueleto y la desamidación de cadenas laterales, necesitan agua para avanzar.${cite('Referencia: Shi y McHugh, 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10526705/')} El secado por congelación también hace que cantidades pequeñas sean prácticas de pesar, enviar a temperatura ambiente y guardar, y permite presentar el material como una masa definida en un vial sellado. Lo que viene después, disolver ese sólido en un volumen medido de disolvente para obtener una disolución de concentración conocida, se cubre aparte en nuestra nota sobre <a href="article/bacteriostatic-water-usp-specification/">reconstituir péptidos liofilizados</a>.</p>
      `,
      faq: [
        { q: '¿Para qué se usa la liofilización?', a: 'La liofilización se usa para conservar compuestos que son inestables en forma líquida, como péptidos, proteínas y vacunas, retirando el agua sin alterar su estructura.' },
        { q: '¿Cuáles son las tres etapas del secado por congelación?', a: 'Las tres etapas son la congelación, el secado primario por sublimación y el secado secundario por desorción del agua ligada.' },
        { q: '¿Por qué se liofilizan los péptidos?', a: 'El secado por congelación minimiza la degradación del péptido, facilita el almacenamiento y el transporte, y permite una reconstitución precisa antes de los experimentos.' },
        { q: '¿Qué significa «polvo liofilizado»?', a: 'Describe el estado físico del material después del secado por congelación, no un grado ni una formulación. Lo que queda en el vial es un sólido poroso, normalmente llamado torta, que conserva aproximadamente la forma y el volumen que tenía la disolución congelada una vez que el hielo ha sublimado.' },
        { q: '¿Por qué a veces un vial de péptido liofilizado parece vacío?', a: 'Con las masas pequeñas típicas de los péptidos de investigación, la torta puede ser una película fina o unas pocas motas en la pared del vial en vez de un volumen visible de polvo. Un vial que parece vacío no ha perdido necesariamente su contenido: la masa etiquetada y el certificado de análisis son los que definen qué hay dentro.' },
        { q: '¿Qué es la temperatura de colapso en liofilización?', a: 'Es la temperatura por encima de la cual cede la estructura macroscópica del producto que se está secando, y suele estar unos dos grados por encima de la temperatura de transición vítrea de la formulación congelada. Secar por encima de ella produce una torta encogida o refundida, asociada a más humedad residual y a una redisolución más lenta.' },
        { q: '¿Cuánta agua queda después del secado por congelación?', a: 'El producto que sale del secado primario puede conservar todavía entre un cinco y un veinte por ciento de agua en peso. El secado secundario retira el agua ligada, normalmente hasta alrededor de un uno o dos por ciento, y eso se mide por valoración Karl Fischer.' },
      ],
      cta: 'Nuestros <a href="catalog/">péptidos de investigación</a> se suministran liofilizados para máxima estabilidad y vida útil.',
    },

    'what-is-bpc-157': {
      title: '¿Qué es BPC-157?',
      metaTitle: "Qué es el BPC-157: péptido, secuencia, fórmula y peso",
      metaDescription: "El BPC-157 es un péptido de 15 aminoácidos (GEPPPGKPADDAGLV). Su secuencia, la fórmula C62H98N16O22, el peso molecular, el número CAS y cómo se sintetiza.",
      briefHead: "El BPC-157 en breve",
      brief: "El BPC-157 es un pentadecapéptido, de 15 aminoácidos, derivado de una proteína protectora presente en el jugo gástrico. Su secuencia es GEPPPGKPADDAGLV, su fórmula es C62H98N16O22 y su peso molecular medio es de 1.419,5 g/mol. También figura como PL 14736, PLD-116 y bepecina.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Un péptido sintético de 15 aminoácidos con una secuencia tomada de una proteína gástrica, y la investigación a su alrededor.',
      imageAlt: 'Vial del péptido de investigación BPC-157, un pentadecapéptido, con su certificado de análisis',
      // Los relacionados en inglés (síntesis, terminología) aún no están
      // traducidos: se sustituyen por los del territorio que sí lo está.
      related: ['how-to-read-a-certificate-of-analysis', 'verify-research-peptide-batch-coa-panama'],
      body: `
        <p class="lead">BPC-157 es uno de los péptidos de investigación de los que más se habla, y también uno de los peor entendidos. Es un péptido sintético corto cuya secuencia de aminoácidos está tomada de una proteína presente en el jugo gástrico. En el laboratorio se estudia por cómo interactúa con vías de señalización ligadas a la reparación de tejidos y a la formación de vasos sanguíneos. Esto es lo que es, sin adornos.</p>

        <h2>¿Qué es BPC-157?</h2>
        <p>BPC-157 es un pentadecapéptido, que significa un péptido de 15 aminoácidos. El nombre viene de «Body Protection Compound», compuesto de protección corporal, y la secuencia deriva de una proteína más grande presente en el estómago. Se produce de forma sintética para investigación mediante <a href="article/peptide-synthesis/">síntesis de péptidos en fase sólida</a>, no se extrae de tejido. Su número CAS es 137525-51-0 y su fórmula molecular es C62H98N16O22, con un peso molecular cercano a 1419 g/mol. Si no queda clara la diferencia entre un péptido corto como este y una proteína completa, nuestra nota sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a> la cubre.</p>

        <h2>¿De dónde viene la secuencia?</h2>
        <p>La secuencia de BPC-157 corresponde a un fragmento de una proteína protectora identificada en el jugo gástrico. Ese origen es parte de por qué llama la atención en investigación: los péptidos que se mantienen íntegros en un medio ácido son interesantes de estudiar, y buena parte de la literatura temprana miró a BPC-157 justo en ese contexto. La versión que se usa hoy en los laboratorios es totalmente sintética y se caracteriza por su certificado de análisis, no por su procedencia.</p>

        <h2>La secuencia de aminoácidos de BPC-157</h2>
        <p>Un pentadecapéptido tiene quince residuos. En BPC-157 van, del extremo N al extremo C, en código de tres letras:</p>
        <p><b>Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val</b></p>
        <p>En código de una letra la misma cadena es <b>GEPPPGKPADDAGLV</b>, y la forma de ácido libre se escribe <b>H-GEPPPGKPADDAGLV-OH</b>. Las dos notaciones son sinónimos registrados en la ficha de PubChem, así que cualquiera sirve para confirmar que una ficha describe la misma molécula.</p>
        <table>
          <tr><th>Posición</th><th>Residuo</th><th>Código</th><th>Posición</th><th>Residuo</th><th>Código</th></tr>
          <tr><td>1</td><td>Glicina</td><td>Gly / G</td><td>9</td><td>Alanina</td><td>Ala / A</td></tr>
          <tr><td>2</td><td>Ácido glutámico</td><td>Glu / E</td><td>10</td><td>Ácido aspártico</td><td>Asp / D</td></tr>
          <tr><td>3</td><td>Prolina</td><td>Pro / P</td><td>11</td><td>Ácido aspártico</td><td>Asp / D</td></tr>
          <tr><td>4</td><td>Prolina</td><td>Pro / P</td><td>12</td><td>Alanina</td><td>Ala / A</td></tr>
          <tr><td>5</td><td>Prolina</td><td>Pro / P</td><td>13</td><td>Glicina</td><td>Gly / G</td></tr>
          <tr><td>6</td><td>Glicina</td><td>Gly / G</td><td>14</td><td>Leucina</td><td>Leu / L</td></tr>
          <tr><td>7</td><td>Lisina</td><td>Lys / K</td><td>15</td><td>Valina</td><td>Val / V</td></tr>
          <tr><td>8</td><td>Prolina</td><td>Pro / P</td><td></td><td></td><td></td></tr>
        </table>
        <p>Solo aparecen ocho de los veinte aminoácidos estándar. La prolina es la más frecuente, con cuatro residuos; la glicina aparece tres veces; la alanina y el ácido aspártico, dos cada una; y el ácido glutámico, la lisina, la leucina y la valina, una vez cada uno. De ahí salen dos puntos estructurales directos. No hay cisteína, así que la molécula no tiene puente disulfuro ni tiol libre. Y las posiciones 3, 4 y 5 son tres prolinas consecutivas, una secuencia que la literatura de revisión describe como conformacionalmente rígida y propensa a adoptar una hélice de poliprolina II, una estructura levógira estéricamente incómoda de atacar para las enzimas proteolíticas.</p>
        <p>El término en sí es solo un conteo. «Pentadeca-» es quince en griego, de <i>penta</i> (cinco) y <i>deka</i> (diez), así que un pentadecapéptido tiene exactamente quince residuos, igual que un dipéptido tiene dos.</p>

        <h2>Fórmula molecular, peso molecular e identificadores</h2>
        <p>Estos son los identificadores públicos en los que deben coincidir una ficha de catálogo y un certificado de análisis:</p>
        <table>
          <tr><th>Atributo</th><th>Valor</th></tr>
          <tr><td>Fórmula molecular</td><td>C<sub>62</sub>H<sub>98</sub>N<sub>16</sub>O<sub>22</sub></td></tr>
          <tr><td>Peso molecular promedio</td><td>1419,5 g/mol (se cita a menudo como 1419,53 Da)</td></tr>
          <tr><td>Masa monoisotópica</td><td>1418,704 Da</td></tr>
          <tr><td>Número de registro CAS</td><td>137525-51-0</td></tr>
          <tr><td>PubChem CID</td><td>9941957</td></tr>
          <tr><td>UNII</td><td>8ED8NXK95P</td></tr>
          <tr><td>ChEMBL ID</td><td>CHEMBL4297358</td></tr>
        </table>
        <p>La fórmula se puede comprobar contra la secuencia. Suma los átomos de los quince aminoácidos libres, resta las catorce moléculas de agua que se pierden al formarse los enlaces peptídicos, y el resultado es exactamente C<sub>62</sub>H<sub>98</sub>N<sub>16</sub>O<sub>22</sub>: los dieciséis nitrógenos, por ejemplo, son los quince nitrógenos amida del esqueleto más el nitrógeno de la cadena lateral de la lisina en la posición 7.</p>
        <p>Las dos cifras de masa hacen trabajos distintos. El peso promedio cercano a 1419,5 tiene en cuenta la abundancia natural de los isótopos y es el número que se usa para pesar y para los cálculos de concentración. La masa monoisotópica de 1418,704 usa solo el isótopo más abundante de cada elemento, y es la cifra contra la que se compara una comprobación de identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>.</p>

        <h2>De dónde viene el nombre, y cuándo se describió</h2>
        <p>BPC es la abreviatura de Body Protection Compound. El nombre pertenece primero a una proteína más grande, de unos 40 kDa, presente en el jugo gástrico; BPC-157 es el fragmento de quince residuos tomado de su extremo N-terminal, una relación que se enuncia en los mismos términos tanto en la patente como en la literatura analítica. Entró en la literatura científica en 1993, en un artículo de Sikiric, Petek, Rucman, Seiwerth y colegas en Zagreb, con la química desarrollada en paralelo en la empresa eslovena Diagen.</p>
        <p>El rastro de patentes es público. Las solicitudes más antiguas, incluida la patente estadounidense 5.288.708, se refieren a la proteína BPC natural aislada del jugo gástrico. Las posteriores, EP 0572688 y la patente estadounidense 6.268.346, se refieren al fragmento sintético. Una solicitud internacional de 2014, WO2014142764A1, asignada a Diagen y con Rudolf Rucman como inventor, cubre sales estables del pentadecapéptido y repite tanto la secuencia como su origen gástrico. Una patente describe una invención reivindicada, no una situación regulatoria.</p>

        <h2>¿Cómo se estudia BPC-157?</h2>
        <p>La investigación publicada sobre BPC-157 ha usado sobre todo cultivo celular y modelos animales. Los temas recurrentes en ese trabajo incluyen:</p>
        <ul>
          <li><b>Angiogénesis:</b> cómo se relaciona el péptido con la formación de vasos sanguíneos nuevos en sistemas modelo.</li>
          <li><b>Señalización del óxido nítrico:</b> su interacción con una vía implicada en el tono vascular y en la respuesta de los tejidos.</li>
          <li><b>Tejidos y estructuras conectivas:</b> modelos que miran tendón, músculo y tejido gastrointestinal.</li>
        </ul>
        <p>Conviene ser preciso aquí. Son observaciones de modelos de laboratorio, no conclusiones sobre personas ni sobre animales. BPC-157 es un compuesto de investigación, y el resumen honesto es que sigue siendo un área de estudio preclínico activa, no cerrada.</p>

        <h2>Cómo se fabrica BPC-157</h2>
        <p>No se extrae nada de tejido. El BPC-157 de grado investigación se ensambla residuo por residuo con <a href="article/peptide-synthesis/">síntesis de péptidos en fase sólida</a>, que construye la cadena sobre un soporte polimérico insoluble; los documentos de patente de Diagen atribuyen a Sikiric y Rucman la ruta sintética y mencionan la preparación sobre soportes poliméricos sólidos. Los materiales de partida son derivados de aminoácidos protegidos, no material biológico. Después del ensamblaje la cadena se libera del soporte, se purifica por <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> de fase reversa, se confirma por espectrometría de masas y se liofiliza. Como la purificación en fase reversa aísla los péptidos como sales, el sólido seco lleva un contraión, típicamente trifluoroacetato, más agua residual, así que la masa pesada no es cien por ciento péptido; nuestra guía de <a href="article/how-to-read-a-certificate-of-analysis/">cómo leer un certificado de análisis</a> explica cómo se reporta eso.</p>
        <p>Un detalle de conservación se desprende de la propia secuencia: BPC-157 no contiene asparagina, glutamina, cisteína, metionina ni triptófano, los residuos que los fabricantes de péptidos señalan como acortadores de la vida útil por ser los más propensos a la desamidación o a la oxidación.</p>

        <h2>Calidad, pureza y manejo</h2>
        <p>Como un péptido corto vale lo que vale el lote que recibes, la pureza importa más que el nombre de la etiqueta. El BPC-157 de grado investigación se verifica por <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> para la pureza y por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> para la identidad, y cada lote debe venir con su propio certificado de análisis. Normalmente se envía liofilizado, y cualquier vial de Codex Research se puede comprobar por su <a href="verify/">número de lote</a>.</p>

        <h2>Solo para investigación</h2>
        <p>Todos los productos que vende Codex Research, incluido BPC-157, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no pretenden diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        { q: '¿Qué significa BPC-157?', a: 'BPC viene de «Body Protection Compound», compuesto de protección corporal. BPC-157 es un pentadecapéptido sintético (15 aminoácidos) cuya secuencia deriva de una proteína presente en el jugo gástrico. Se usa estrictamente para investigación de laboratorio.' },
        { q: '¿BPC-157 es un péptido natural o sintético?', a: 'La secuencia se origina en una proteína gástrica natural, pero el BPC-157 que se usa en investigación se fabrica de forma sintética por síntesis en fase sólida y se verifica por HPLC y espectrometría de masas.' },
        { q: '¿Cómo se estudia BPC-157 en el laboratorio?', a: 'La mayor parte del trabajo publicado usa cultivo celular y modelos animales, mirando vías asociadas a la angiogénesis, la señalización del óxido nítrico y el tejido conectivo. Son observaciones preclínicas, no conclusiones sobre su uso en personas ni en animales.' },
        { q: '¿Cuál es la secuencia de aminoácidos de BPC-157?', a: 'En código de una letra la secuencia es GEPPPGKPADDAGLV; en código de tres letras, Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val, leída del extremo N al extremo C. La forma de ácido libre se escribe H-GEPPPGKPADDAGLV-OH. Solo aparecen ocho aminoácidos distintos en la cadena, y la prolina ocupa cuatro de las quince posiciones.' },
        { q: '¿Cuál es la fórmula molecular y el peso molecular de BPC-157?', a: 'La fórmula molecular es C62H98N16O22. PubChem lista el peso molecular promedio como 1419,5 g/mol, citado habitualmente en la literatura como 1419,53 Da, y la masa monoisotópica como 1418,704 Da. Su número de registro CAS es 137525-51-0 y su PubChem CID es 9941957.' },
        { q: '¿Por qué a BPC-157 se le llama pentadecapéptido?', a: '«Pentadeca-» es quince en griego, de penta (cinco) y deka (diez), así que un pentadecapéptido es un péptido de exactamente quince residuos de aminoácido. El término describe la longitud de la cadena y nada más.' },
        { q: '¿Cuándo se describió BPC-157 por primera vez, y hay patente?', a: 'Entró en la literatura científica en 1993, en un artículo de Sikiric, Petek, Rucman, Seiwerth y colegas en Zagreb, con la química desarrollada en la empresa eslovena Diagen. La familia de patentes relacionada incluye US 5.288.708 sobre la proteína gástrica natural, EP 0572688 y US 6.268.346 sobre el fragmento sintético, y la solicitud de 2014 WO2014142764A1 sobre sales estables del pentadecapéptido.' },
      ],
      cta: 'Mira los <a href="catalog/">péptidos de investigación</a> de Codex Research, cada lote verificado con su certificado de análisis, o <a href="verify/">revisa un número de lote</a>.',
    },

    'peptide-purity-hplc-explained': {
      title: 'Pureza de péptidos: qué significa 99% por HPLC',
      metaTitle: 'Pureza de péptidos: lo que el 99% por HPLC no te dice',
      metaDescription: 'Qué mide una cifra de 99% de pureza por HPLC, qué deja fuera y por qué la identidad por espectrometría de masas responde lo que la pureza no puede.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Qué mide un porcentaje de pureza, y qué no, cuando lo lees en un COA.',
      imageAlt: 'El porcentaje de área, las condiciones que lo producen y las preguntas que deja abiertas.',
      body: `
        <p class="lead">Noventa y nueve por ciento por HPLC es la cifra más citada del sector y la menos examinada. Es una medición real con un significado preciso, y ese significado es más estrecho de lo que la mayoría supone.</p>

        <h2>Qué es la cifra</h2>
        <p>La muestra se empuja por una columna que separa sus componentes, un detector registra cada uno al salir, y el resultado es un cromatograma: una traza con picos. El péptido buscado es el pico principal. La pureza es el área bajo ese pico dividida entre el área total de todos los picos que vio el detector, en porcentaje.</p>
        <p>Así que 99 por ciento dice que el objetivo representó cerca del 99 por ciento de lo que este método detectó bajo estas condiciones. Cada parte de esa frase está trabajando.</p>

        <h2>El área no es masa</h2>
        <p>Esta es la lectura equivocada que más importa. El porcentaje de área responde una pregunta sobre los picos. No responde qué parte del polvo del vial es péptido.</p>
        <p>El contraión de la purificación, el agua absorbida y cualquier <a href="article/excipients-in-peptides/">excipiente</a> forman parte del material pesado y no aportan pico a la longitud de onda de detección. Un lote puede ser 99 por ciento puro por área y estar bastante por debajo de 99 por ciento de péptido en masa, sin contradicción entre las dos cifras. El contenido neto de péptido es el número aparte que responde la segunda pregunta, y un <a href="article/how-to-read-a-certificate-of-analysis/">certificado</a> completo reporta las dos.</p>

        <h2>"Detectó" también está trabajando</h2>
        <p>Los métodos para péptidos detectan en el ultravioleta, y la longitud de onda decide qué se ve. Cerca de 214 nm absorbe el propio enlace amida, así que prácticamente cualquier péptido registra. A 280 nm la señal viene sobre todo de triptófano y tirosina, de modo que una secuencia sin residuos aromáticos es casi invisible.</p>
        <p>Cualquier cosa sin cromóforo a la longitud de onda elegida no aporta nada al total, lo que significa que no puede bajar el porcentaje. La misma muestra analizada a dos longitudes de onda puede devolver dos cifras de pureza, ambas honestas.</p>

        <h2>"Bajo estas condiciones" también</h2>
        <p>La columna, el gradiente, el flujo y la duración de la corrida cambian qué se separa de qué. Un gradiente suave resuelve especies que uno pronunciado funde en un solo pico, y dos laboratorios pueden reportar cifras distintas para el mismo lote porque uno le dio más espacio a la separación. <a class="cite" href="https://doi.org/10.1002/0471973106" target="_blank" rel="noopener nofollow">(Referencia: Dong, 2006)</a> <a class="cite" href="https://doi.org/10.1002/9780470508183" target="_blank" rel="noopener nofollow">(Referencia: Snyder et al., 2009)</a></p>
        <p>Un porcentaje citado sin sus condiciones es una afirmación, no un resultado. Las guías sobre validación de procedimientos analíticos existen porque un número es inseparable del procedimiento que lo produjo. <a class="cite" href="https://doi.org/10.1201/b12039" target="_blank" rel="noopener nofollow">(Referencia: Swartz y Krull, 2012)</a></p>

        <h2>Por qué el ácido de la fase móvil afecta a la cifra</h2>
        <p>Los métodos para péptidos corren a pH bajo con un aditivo de par iónico, normalmente ácido trifluoroacético, que afina los picos y mejora la separación de secuencias parecidas. La concentración de ese aditivo cambia la retención y la resolución, y el efecto se ha estudiado de forma sistemática. <a class="cite" href="https://doi.org/10.1016/j.chroma.2005.02.047" target="_blank" rel="noopener nofollow">(Referencia: Shibue et al., 2005)</a></p>
        <p>Dos consecuencias llegan al certificado. Un método con poco aditivo puede no resolver una impureza que otro mejor ajustado sí separa, lo que sube la pureza aparente. Y para algo que no sea un péptido simple, como un complejo metálico, las condiciones ácidas pueden desplazarlo hacia su forma disociada, de modo que el pico medido tal vez no sea la especie que nombra la etiqueta.</p>

        <h2>Un porcentaje tiene precisión</h2>
        <p>La integración no es exacta. Dónde coloca el software el inicio y el final de un pico, cómo traza la línea base bajo una traza que deriva, y si agrupa un hombro con el pico principal o lo separa, todo mueve el resultado. Dos analistas integrando el mismo cromatograma pueden diferir en el primer decimal.</p>
        <p>Por eso la diferencia entre 99,1 y 99,4 por ciento suele llevar menos información de la que aparenta, mientras que la diferencia entre 95 y 99 es real.</p>

        <h2>Qué se esconde dentro del pico principal</h2>
        <p>Una impureza que sale de la columna a la vez que el objetivo se cuenta como objetivo. Las candidatas habituales son las que produce la <a href="article/peptide-synthesis/">síntesis</a>: secuencias de deleción a las que falta un solo residuo, o cadenas que conservaron un grupo protector. Se parecen lo bastante al objetivo como para que resolverlas sea justo lo que el método tiene que hacer bien.</p>
        <p>Un hombro en el pico principal, o un pico pequeño pegado a él, informa más que una cifra limpia. Si el certificado incluye la traza, la traza vale la pena leerla. <a class="cite" href="https://doi.org/10.1002/0470087951" target="_blank" rel="noopener nofollow">(Referencia: Kazakevich y LoBrutto, 2006)</a></p>

        <h2>La pureza no dice nada de la identidad</h2>
        <p>Un cromatograma reporta que un componente domina. No tiene opinión sobre cuál es. Una muestra podría ser 99 por ciento pura y ser 99 por ciento de la molécula equivocada, y el cromatograma se vería igual.</p>
        <p>La identidad sale de la <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, que mide la masa y la compara con la calculada para la secuencia pretendida. Pureza e identidad son dos preguntas, y un documento que responde una es medio documento.</p>

        <h2>Ni de otras contaminaciones</h2>
        <p>La endotoxina es el ejemplo más claro. No es un péptido, no se comporta como tal en la columna, y una cifra de pureza no está diseñada para verla. Cuando el trabajo previsto es sensible a ella, el <a href="article/endotoxins-in-research-peptides/">contenido de endotoxina</a> se mide por su propio método y se reporta en su propia línea.</p>
        <p>Lo mismo vale para los disolventes residuales y para el contenido de agua. Cada uno es una determinación aparte, y ninguno mueve el porcentaje de pureza.</p>

        <h2>Cómo leer una especificación</h2>
        <p>Una cifra como "≥99% por HPLC" es una especificación, no un resultado: indica el umbral que el lote tenía que cumplir. Un resultado es un número medido para un lote con nombre y en una fecha. Se parecen en la página y significan cosas distintas, y por eso el número de lote es el hilo que conecta una afirmación con una medición que puedes <a href="verify/">comprobar</a>. Una especificación aplica a todos los lotes; un resultado, a uno.</p>
      `,
      faq: [
        {
          "q": "¿Qué significa 99 por ciento por HPLC?",
          "a": "Que el pico del objetivo representó cerca del 99 por ciento del área total de picos que el método detectó, bajo las condiciones usadas. Es una afirmación sobre los componentes detectados, no sobre el peso del polvo."
        },
        {
          "q": "¿99 por ciento puro es lo mismo que 99 por ciento de péptido?",
          "a": "No. El contraión, el agua absorbida y los excipientes forman parte del material pesado y no producen pico. Un lote puede ser 99 por ciento puro por área y bastante menos por masa. El contenido neto de péptido es la cifra aparte."
        },
        {
          "q": "¿La misma muestra puede dar dos cifras de pureza?",
          "a": "Sí. La longitud de onda cambia qué se ve, y el gradiente y la columna cambian qué se separa. Un gradiente suave puede resolver especies que uno pronunciado funde. Los dos resultados pueden ser honestos."
        },
        {
          "q": "¿Puede esconderse una impureza en el pico principal?",
          "a": "Sí. Lo que sale de la columna a la vez que el objetivo se cuenta como objetivo. Las secuencias de deleción a las que falta un residuo son las candidatas habituales, y por eso un hombro en el pico principal vale la pena mirarlo."
        },
        {
          "q": "¿Una cifra de pureza confirma que el péptido es el correcto?",
          "a": "No. El cromatograma muestra que un componente domina sin identificarlo. La identidad sale de la espectrometría de masas, comparando la masa medida con la calculada para la secuencia pretendida."
        },
        {
          "q": "¿Qué diferencia hay entre una especificación y un resultado?",
          "a": "Una especificación como ≥99% indica el umbral que un lote debía cumplir. Un resultado es un valor medido para un lote concreto en una fecha concreta. El número de lote es lo que conecta ambos."
        }
      ],
      cta: 'Mira los <a href="catalog/">péptidos de investigación</a> de Codex Research, cada lote verificado con su certificado de análisis, o <a href="verify/">revisa un número de lote</a>.',
    },


    'what-is-tirzepatide': {
      title: 'Tirzepatida: el agonista dual de GIP y GLP-1',
      metaTitle: "Qué es la tirzepatida: péptido dual GIP/GLP-1, qué contiene",
      metaDescription: "La tirzepatida es un péptido de 39 aminoácidos, agonista dual de GIP y GLP-1. Fórmula, CAS y peso molecular, y qué tiene que probar su certificado.",
      briefHead: "La tirzepatida en breve",
      brief: "La tirzepatida (código de desarrollo LY3298176) es un péptido de 39 aminoácidos y un agonista dual de los receptores GIP y GLP-1. Lleva un diácido graso C20 en la lisina 20; su fórmula es C225H348N48O68 y su peso molecular medio es de 4.813,5 g/mol. Se estudia en modelos de señalización metabólica, regulación de la glucosa y balance energético. En el catálogo de Codex Research figura como GLP2-T.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Un péptido acilado de casi 4.800 daltons, y lo que hace difícil fabricarlo y verificarlo.',
      imageAlt: 'Identidad química, la cadena de ácido graso y qué tiene que establecer un lote.',
      body: `
        <p class="lead">A la tirzepatida se la presenta como «agonista dual», lo que es exacto y no dice casi nada. Lo que conviene saber desde el punto de vista de quien maneja un vial es que se trata de un péptido sintético acilado y grande: cerca de 4.800 daltons, construido por síntesis por pasos, y con una cadena de ácido graso que lo hace comportarse distinto de un péptido corriente durante la purificación y el análisis.</p>

        <h2>La identidad, en datos</h2>
        <ul>
          <li><b>Número CAS:</b> 2023788-19-2</li>
          <li><b>Fórmula molecular:</b> C<sub>225</sub>H<sub>348</sub>N<sub>48</sub>O<sub>68</sub></li>
          <li><b>Peso molecular:</b> unos 4.813 g/mol</li>
          <li><b>PubChem CID:</b> 156588324</li>
        </ul>
        <p>Esos identificadores son a lo que un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> debería ligar un lote. Un nombre en una etiqueta puede ser una decisión comercial. Una fórmula y una masa, no.</p>

        <h2>Un nombre no es un identificador</h2>
        <p>A lo largo de su vida una misma molécula acumula varios nombres. Suele haber un código de desarrollo asignado por quien la fabricó primero, después una denominación común internacional, y después lo que decida llamarla un proveedor o un catálogo. Todos apuntan a la misma estructura y ninguno es la estructura.</p>
        <p>Eso importa más de lo que parece cuando se compra material en vez de leer un artículo. Un nombre se cambia por decisión. Un número CAS, una fórmula molecular y una masa medida, no, y por eso la pregunta útil sobre un vial es qué dice el certificado que pesa y qué tan puro está. Nuestra nota sobre <a href="article/cas-numbers-explained/">números CAS</a> cubre por qué ese identificador merece comprobarse.</p>

        <h2>Por qué lleva una cadena de ácido graso</h2>
        <p>La tirzepatida no es un péptido desnudo. Una cadena de diácido graso va unida al esqueleto a través de un enlazador, y esa modificación es deliberada. Acilar un péptido con un ácido graso le da capacidad de asociarse de forma reversible con la albúmina sérica, y los péptidos unidos a albúmina se eliminan más despacio. Es una estrategia general de la química de péptidos, no algo propio de este compuesto. <a class="cite" href="https://doi.org/10.1007/s13318-020-00664-y" target="_blank" rel="noopener nofollow">(Referencia: Hijazi, 2021)</a></p>
        <p>La consecuencia práctica para quien analiza el material es que la cadena grasa lo vuelve bastante más hidrofóbico, así que queda retenido más tiempo en una <a href="article/high-performance-liquid-chromatography-hplc/">columna de fase reversa</a> de lo que quedaría su esqueleto sin modificar.</p>

        <h2>Dos receptores, y el trasfondo de las incretinas</h2>
        <p>GIP y GLP-1 son incretinas: moléculas de señalización que el intestino libera en respuesta a nutrientes, cada una a través de su propio receptor y cada una conectada a vías relacionadas con la señalización de insulina y el manejo de glucosa. La biología de ambas está ampliamente revisada. <a class="cite" href="https://doi.org/10.1053/j.gastro.2007.03.054" target="_blank" rel="noopener nofollow">(Referencia: Baggio y Drucker, 2007)</a> La mayoría de los compuestos anteriores en este espacio actuaban solo sobre GLP-1. La tirzepatida actúa sobre los dos receptores, y esa es la pregunta de investigación que existe para explorar. Para el trasfondo, ver nuestras notas sobre <a href="article/what-are-incretins/">incretinas</a> y sobre <a href="article/glp-1-vs-gip/">en qué se diferencian GLP-1 y GIP</a>.</p>

        <h2>Actuar sobre dos receptores no es actuar igual sobre los dos</h2>
        <p>El trabajo de farmacología de receptores ha caracterizado a la tirzepatida como un agonista desequilibrado y sesgado: su actividad no se reparte por igual entre los dos receptores, y en un receptor dado no necesariamente dispara todas las ramas descendentes en la misma proporción que el ligando natural. <a class="cite" href="https://doi.org/10.1172/jci.insight.140532" target="_blank" rel="noopener nofollow">(Referencia: Willard et al., 2020)</a> Esa asimetría es la parte interesante de la molécula desde el laboratorio, y es la razón de que «agonista dual» sea una etiqueta y no una descripción.</p>

        <h2>Por qué un péptido de 4.800 daltons es difícil de hacer bien</h2>
        <p>La longitud es enemiga de una síntesis limpia. Cada ciclo de acoplamiento de la <a href="article/peptide-synthesis/">síntesis en fase sólida</a> que no llega a completarse deja una fracción de cadenas con un residuo de menos, y esas cadenas acortadas siguen por todos los ciclos restantes. En una secuencia larga hay muchas oportunidades para que eso ocurra, y las secuencias de deleción resultantes se diferencian del objetivo en un solo residuo, lo que las convierte en las impurezas más difíciles de separar.</p>
        <p>El paso de acilación añade una segunda cosa que puede salir mal: material por lo demás correcto pero sin el ácido graso, o con él en el sitio equivocado, es un compuesto distinto con una masa distinta.</p>
        <p>Cadenas de esta longitud rozan además el límite práctico de construir una secuencia residuo a residuo, y por eso las síntesis largas se ensamblan a menudo a partir de fragmentos más cortos unidos después en vez de correrse como un bucle ininterrumpido. Sea cual sea la vía, la consecuencia para el comprador es la misma: la cifra de pureza está haciendo trabajo real, y un lote sin ella es un lote del que no se sabe nada.</p>

        <h2>Qué tiene que establecer la verificación</h2>
        <p>Para una molécula de este tamaño, las dos mediciones de rutina responden preguntas distintas y ninguna es opcional.</p>
        <ul>
          <li><b>La pureza</b> sale de la cromatografía y reporta qué proporción del material detectado es el objetivo. Ahí aparecen las secuencias de deleción, normalmente como picos pequeños pegados al principal.</li>
          <li><b>La identidad</b> sale de la <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>. Cerca de 4.813 daltons, la diferencia entre masa monoisotópica y promedio deja de ser un detalle de redondeo, así que un certificado que reporta masa observada debería decir qué criterio usó.</li>
        </ul>

        <h2>La conservación se deduce de la química</h2>
        <p>Nada de la acilación cambia la regla básica de un péptido liofilizado: la forma seca es la estable, y la humedad es lo que lo degrada. Un vial frío debe alcanzar la temperatura ambiente antes de abrirse, para que no se forme condensación por dentro, y el contenido de agua del polvo es una de las cifras que reporta un certificado completo. Nuestra guía de <a href="article/how-to-store-research-peptides/">conservación</a> cubre el caso general, y cada lote se puede contrastar con su documentación por <a href="verify/">número de lote</a>.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research, incluida la tirzepatida, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es la tirzepatida, químicamente?",
          "a": "Un péptido sintético grande de fórmula C225H348N48O68 y peso molecular de unos 4.813 g/mol, que lleva una cadena de diácido graso unida al esqueleto a través de un enlazador. Su número CAS es 2023788-19-2."
        },
        {
          "q": "¿Por qué la tirzepatida lleva un ácido graso unido?",
          "a": "La acilación con un ácido graso permite que el péptido se asocie de forma reversible con la albúmina sérica, y los péptidos unidos a albúmina se eliminan más despacio. Para el análisis, la cadena además lo vuelve más hidrofóbico y por tanto más retenido en una columna de fase reversa."
        },
        {
          "q": "¿La tirzepatida es un péptido GLP-1?",
          "a": "Actúa sobre el receptor de GLP-1 pero no solo ahí. Actúa sobre el receptor de GIP y sobre el de GLP-1, que es lo que la distingue de los compuestos dirigidos solo a GLP-1."
        },
        {
          "q": "¿Qué significa que sea un agonista sesgado?",
          "a": "El trabajo de farmacología de receptores ha descrito su actividad como repartida de forma desigual entre los dos receptores, y como no necesariamente disparando todas las ramas descendentes en la misma proporción que el ligando natural. Actuar sobre dos receptores no es actuar igual sobre los dos."
        },
        {
          "q": "¿Por qué un péptido largo es más difícil de sintetizar limpio?",
          "a": "Cada ciclo de acoplamiento que no se completa deja una fracción de cadenas con un residuo de menos, y esas cadenas siguen por los ciclos restantes. Las secuencias largas dan más ocasiones para que ocurra, y las de deleción resultantes se diferencian en un solo residuo, lo que las hace difíciles de separar."
        },
        {
          "q": "¿Cómo se verifica un lote de tirzepatida?",
          "a": "La cromatografía establece qué proporción del material detectado es el objetivo, y la espectrometría de masas establece que el objetivo es la molécula pretendida. A este peso molecular la diferencia entre masa monoisotópica y promedio es significativa, así que el certificado debería indicar cuál reporta."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-is-retatrutide': {
      title: 'Retatrutida: el agonista triple de GIP, GLP-1 y glucagón',
      metaTitle: "Qué es la retatrutida: péptido agonista triple, qué contiene",
      metaDescription: "La retatrutida es un péptido de 39 aminoácidos, agonista triple de GIP, GLP-1 y glucagón. Sus identificadores públicos y qué debe probar el certificado.",
      briefHead: "La retatrutida en breve",
      brief: "La retatrutida (código de desarrollo LY3437943) es un péptido de 39 aminoácidos y un agonista triple de los receptores GIP, GLP-1 y glucagón. Lleva un diácido graso C20 en la lisina 17; su fórmula es C221H342N46O68 y su peso molecular medio es de 4.731,4 g/mol. Se estudia en modelos de señalización metabólica, regulación de la glucosa y balance energético. En el catálogo de Codex Research figura como GLP3-R.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Un péptido con tres dianas, y un registro químico público más delgado de lo habitual.',
      imageAlt: 'Tres receptores, la cadena de ácido graso y qué carga el certificado del lote.',
      body: `
        <p class="lead">La retatrutida se describe como agonista triple: un solo péptido sintético construido para actuar sobre tres receptores, los dos de las <a href="article/what-are-incretins/">incretinas</a> más el del glucagón. Añadir una tercera diana cambia para qué sirve el compuesto en el laboratorio, y cambia también lo que hay que probar de un lote para que el material signifique algo.</p>

        <h2>Qué se puede verificar de su identidad</h2>
        <p>La retatrutida lleva el código de investigación LY3437943 y está catalogada en ChEMBL como CHEMBL5095485, donde figura como entidad de tipo proteico con secuencia definida. No aparece hoy en PubChem bajo ese nombre ni bajo ese código, y una búsqueda en PubChem por la fórmula molecular que citan algunos listados no devuelve compuesto alguno.</p>
        <p>Para la mayoría de los compuestos de este catálogo las bases públicas dan fórmula, masa y número CAS que cualquiera puede comprobar. Aquí el registro público es más delgado, así que el peso se traslada a la documentación del lote: la masa medida del certificado y la cifra de pureza que la acompaña. Nuestra nota sobre <a href="article/cas-numbers-explained/">números CAS</a> cubre qué establecen y qué no esos identificadores.</p>

        <h2>Por qué un tercer receptor</h2>
        <p>GIP y GLP-1 los libera el intestino y contribuyen a la respuesta de insulina que sigue a una comida. El glucagón está al otro lado de la regulación de la glucosa, y su receptor pertenece a la misma familia estructural que los dos de las incretinas. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Referencia: Mayo et al., 2003)</a> <a class="cite" href="https://doi.org/10.1053/j.gastro.2007.03.054" target="_blank" rel="noopener nofollow">(Referencia: Baggio y Drucker, 2007)</a></p>
        <p>Como los tres receptores comparten familia, un mismo andamiaje peptídico puede diseñarse para alcanzar los tres. La pregunta de laboratorio que sigue es estrecha y comprobable: qué cambia cuando una molécula actúa sobre tres de estos receptores a la vez, medido contra el mismo andamiaje actuando sobre uno o dos. Nuestra nota sobre <a href="article/glp-1-vs-gip/">GLP-1 y GIP</a> cubre el caso de dos receptores.</p>

        <h2>Por qué un andamiaje alcanza tres receptores</h2>
        <p>Los receptores de esta familia están construidos en dos partes, un dominio grande fuera de la célula y las siete hélices que atraviesan la membrana, y el péptido se une a lo largo de las dos. Un extremo lo sujeta el dominio externo mientras el otro alcanza el núcleo transmembrana. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Referencia: Mayo et al., 2003)</a></p>
        <p>Como los tres receptores son parientes, las regiones que agarran el ligando se parecen. Una secuencia puede por tanto ajustarse posición a posición hasta que los tres la toleren, que es el problema de ingeniería detrás de un agonista multirreceptor. Explica además por qué estas moléculas acaban siendo largas: un ligando corto no alcanza los dos sitios de unión, y menos aún en tres receptores distintos a la vez.</p>

        <h2>Tres dianas complican la interpretación, no la simplifican</h2>
        <p>Actuar sobre dos receptores ya no es actuar igual sobre los dos. Un agonista dual de esta familia se ha caracterizado como desequilibrado entre sus dianas y como favorecedor de unas rutas descendentes sobre otras. <a class="cite" href="https://doi.org/10.1172/jci.insight.140532" target="_blank" rel="noopener nofollow">(Referencia: Willard et al., 2020)</a></p>
        <p>Con tres receptores crecen las formas en que la actividad puede repartirse, y un resultado observado tiene más explicaciones posibles. La palabra triple cuenta dianas. No describe el equilibrio entre ellas, y el equilibrio es lo que un experimento tiene que establecer. El vocabulario está en nuestra nota sobre <a href="article/agonist-vs-antagonist/">agonistas y antagonistas</a>.</p>

        <h2>Por qué lleva un ácido graso</h2>
        <p>Las incretinas naturales duran poco porque una enzima, la dipeptidil peptidasa-4, retira los dos primeros residuos y la forma recortada ya no activa su receptor como lo hace la intacta. <a class="cite" href="https://doi.org/10.1016/s0167-0115(99)00089-0" target="_blank" rel="noopener nofollow">(Referencia: Mentlein, 1999)</a> Los compuestos de esta familia responden con dos modificaciones: una sustitución cerca del sitio de corte y un ácido graso unido al esqueleto.</p>
        <p>La acilación permite que la molécula se asocie de forma reversible con la albúmina sérica, y los péptidos unidos a albúmina se eliminan más despacio. <a class="cite" href="https://doi.org/10.1007/s13318-020-00664-y" target="_blank" rel="noopener nofollow">(Referencia: Hijazi, 2021)</a> La vuelve además bastante más hidrofóbica, así que queda retenida más tiempo en una <a href="article/high-performance-liquid-chromatography-hplc/">columna de fase reversa</a> que su esqueleto sin modificar.</p>

        <h2>Una cadena larga es una síntesis difícil</h2>
        <p>Los péptidos de esta familia llegan a varias decenas de residuos, y la longitud juega en contra de una <a href="article/peptide-synthesis/">síntesis</a> limpia. Cada paso de acoplamiento que se queda corto deja una fracción de cadenas con un residuo de menos, y esas cadenas acortadas siguen por todos los ciclos restantes. El resultado es una secuencia de deleción: una molécula que difiere del objetivo en un solo residuo, lo que la convierte en la impureza más difícil de separar.</p>
        <p>El paso de acilación añade una segunda ocasión de error. Material por lo demás correcto pero sin el ácido graso, o con él en la posición equivocada, es un compuesto distinto con una masa distinta.</p>

        <h2>Qué tiene que establecer un lote</h2>
        <ul>
          <li><b>Pureza</b> por cromatografía: qué proporción del material detectado es el objetivo. Las secuencias de deleción aparecen aquí, normalmente como picos pequeños pegados al principal.</li>
          <li><b>Identidad</b> por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>: si la masa medida coincide con la calculada para la molécula pretendida. A varios miles de daltons la diferencia entre masa monoisotópica y promedio deja de ser un detalle de redondeo, así que el certificado debería decir qué criterio cita.</li>
        </ul>
        <p>Dado lo delgado que es el registro químico público de este compuesto, esas dos cifras hacen más trabajo del habitual. El material se despacha <a href="article/lyophilization-freeze-drying/">liofilizado</a>, y un lote se puede contrastar con su documentación por <a href="verify/">número de lote</a> antes de abrir el vial.</p>
        <p>Una consecuencia más del diseño conviene tenerla en cuenta al manejar el material. Un péptido largo y acilado es más hidrofóbico y a menudo menos soluble que uno corto sin modificar, y presenta más superficie a las paredes del vial. Las formulaciones de esta familia tienden por eso a llevar <a href="article/excipients-in-peptides/">excipientes</a>, lo que significa que parte del polvo pesado no es compuesto.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research, incluida la retatrutida, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué hace de la retatrutida un agonista triple?",
          "a": "Es un solo péptido sintético construido para actuar sobre tres receptores: los dos de las incretinas, GIP y GLP-1, más el del glucagón. Los tres pertenecen a la misma familia estructural, que es lo que permite a un mismo andamiaje alcanzarlos."
        },
        {
          "q": "¿En qué se diferencia de la tirzepatida?",
          "a": "La tirzepatida actúa sobre dos receptores, GIP y GLP-1. La retatrutida añade el del glucagón. La cuenta de dianas es la diferencia de diseño; cómo se reparte la actividad entre ellas es otra pregunta que tiene que resolver un experimento."
        },
        {
          "q": "¿Tiene número CAS y entrada en PubChem?",
          "a": "Está catalogada en ChEMBL como CHEMBL5095485 bajo el código de investigación LY3437943, pero no aparece en PubChem bajo ese nombre ni ese código, y la fórmula molecular que citan algunos listados no devuelve compuesto allí. El registro público es más delgado que el de la mayoría."
        },
        {
          "q": "¿Por qué lleva una cadena de ácido graso?",
          "a": "La acilación permite que la molécula se asocie de forma reversible con la albúmina sérica, y los péptidos unidos a albúmina se eliminan más despacio. La vuelve además más hidrofóbica, lo que alarga su retención en una columna de fase reversa."
        },
        {
          "q": "¿Por qué un péptido largo es más difícil de sintetizar limpio?",
          "a": "Cada paso de acoplamiento que se queda corto deja una fracción de cadenas con un residuo de menos, y esas cadenas siguen por los ciclos restantes. Las secuencias de deleción resultantes difieren del objetivo en un solo residuo, lo que las hace las más difíciles de resolver."
        },
        {
          "q": "¿Cómo se verifica un lote de retatrutida?",
          "a": "La cromatografía establece qué proporción del material detectado es el objetivo y la espectrometría de masas establece que ese objetivo es la molécula pretendida. Con un registro químico público delgado, esas dos mediciones cargan más peso del habitual."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-is-ipamorelin': {
      title: 'Ipamorelina: un pentapéptido selectivo del receptor de grelina',
      metaTitle: "Qué es la ipamorelina: péptido, secuencia y selectividad",
      metaDescription: "La ipamorelina es un péptido selectivo del receptor de grelina, de cinco residuos. Su secuencia, por qué tres no son estándar y cómo se verifica un lote.",
      briefHead: "La ipamorelina en breve",
      brief: "La ipamorelina es un pentapéptido, Aib-His-D-2-Nal-D-Phe-Lys-NH2, y un secretagogo selectivo de hormona de crecimiento que actúa sobre el receptor de grelina. Su fórmula es C38H49N9O5 y su peso molecular medio es de 711,86 g/mol. Se estudia en modelos de regulación de la hormona de crecimiento.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Cinco residuos, tres de ellos inusuales, y por qué eso complica verificarla.',
      imageAlt: 'La secuencia, los residuos fuera del set estándar y qué no puede confirmar la masa.',
      body: `
        <p class="lead">La ipamorelina es un pentapéptido, lo que suena sencillo. No lo es. Tres de sus cinco residuos son cosas que ningún organismo construye, dos están en configuración especular, y la cadena termina en amida y no en ácido. Cada una de esas elecciones es deliberada, y juntas explican tanto por qué la molécula se comporta como lo hace como por qué confirmar un lote exige más que una medición de masa.</p>

        <h2>La identidad, en datos</h2>
        <ul>
          <li><b>Número CAS:</b> 170851-70-4</li>
          <li><b>Fórmula molecular:</b> C<sub>38</sub>H<sub>49</sub>N<sub>9</sub>O<sub>5</sub></li>
          <li><b>Peso molecular:</b> unos 712 g/mol</li>
          <li><b>PubChem CID:</b> 9831659</li>
        </ul>

        <h2>Cinco residuos, tres de ellos inusuales</h2>
        <p>La secuencia es Aib-His-D-2-Nal-D-Phe-Lys-NH<sub>2</sub>. Leída de izquierda a derecha: un residuo de ácido α-aminoisobutírico, una histidina, una 2-naftilalanina en configuración D, una D-fenilalanina, y una lisina cuyo extremo carboxilo está amidado. <a class="cite" href="https://doi.org/10.1530/eje.0.1390552" target="_blank" rel="noopener nofollow">(Referencia: Raun et al., 1998)</a></p>
        <p>Solo la histidina y la lisina están entre los veinte aminoácidos estándar. El Aib lleva dos grupos metilo en el carbono alfa en lugar de una cadena lateral y un hidrógeno, lo que rigidiza el esqueleto. La 2-naftilalanina es un aromático más voluminoso que cualquiera del set natural. Y los dos residuos D son imágenes especulares de las formas que usa la biología, una manera común de hacer que un péptido corto resista a enzimas que solo reconocen la configuración L. Nuestra nota sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a> cubre por qué los veinte estándar no son un límite en química sintética.</p>

        <h2>La amida del final</h2>
        <p>La amida del extremo carboxilo no es un detalle. Que una cadena termine en ácido carboxílico libre o en amida lo decide el enlazador con el que se ancló el primer residuo a la resina durante la <a href="article/peptide-synthesis/">síntesis en fase sólida</a>, y las dos formas difieren en masa en torno a un dalton. Son compuestos distintos, y una especificación que nombra uno hace una afirmación que una medición de identidad puede comprobar.</p>

        <h2>Corto no significa fácil</h2>
        <p>Tienta suponer que una cadena de cinco residuos es trivial al lado de una de cuarenta. La longitud es solo una de las variables.</p>
        <p>El Aib es el caso ejemplar. Como lleva dos grupos metilo donde la mayoría de residuos lleva un hidrógeno, el nitrógeno reactivo queda apiñado, y los residuos impedidos de este tipo se acoplan más despacio y de forma menos completa que los corrientes. Un paso que no se completa deja una fracción de cadenas sin ese residuo, y en una secuencia de cinco una deleción es proporcionalmente un cambio grande, no sutil.</p>
        <p>Los residuos inusuales son además más caros que el set estándar, y cada uno hay que suministrarlo ya protegido en una forma compatible con el resto de la síntesis. Una secuencia corta hecha de cuatro aminoácidos corrientes y uno difícil no es cuatro quintos de un problema corriente.</p>

        <h2>El receptor se encontró antes que su señal natural</h2>
        <p>La farmacología aquí tiene una historia poco común. Se conocían compuestos sintéticos que liberaban hormona de crecimiento antes de saber cuál era la señal propia del organismo. El receptor sobre el que actuaban se identificó en 1996 y se nombró por los compuestos que lo encontraron: receptor de secretagogos de hormona de crecimiento. <a class="cite" href="https://doi.org/10.1126/science.273.5277.974" target="_blank" rel="noopener nofollow">(Referencia: Howard et al., 1996)</a> Quedó huérfano hasta 1999, cuando se identificó su ligando endógeno, la grelina. <a class="cite" href="https://doi.org/10.1038/45230" target="_blank" rel="noopener nofollow">(Referencia: Kojima et al., 1999)</a></p>
        <p>Por eso el mismo receptor aparece con dos nombres en la literatura, y por eso la ipamorelina se describe tanto como secretagogo de hormona de crecimiento como agonista del receptor de grelina. Ambas son correctas. Para la clase en general, ver nuestra nota sobre <a href="article/what-is-a-growth-hormone-secretagogue/">secretagogos</a>.</p>

        <h2>A qué se refiere «selectiva»</h2>
        <p>La ipamorelina se caracterizó como el primer compuesto selectivo de su clase, en el sentido de que en los modelos empleados actuaba sobre su vía diana con actividad limitada en otros ejes hormonales que los secretagogos anteriores sí tocaban. <a class="cite" href="https://doi.org/10.1530/eje.0.1390552" target="_blank" rel="noopener nofollow">(Referencia: Raun et al., 1998)</a> Para una herramienta de investigación esa propiedad es todo el valor: cuanto más limpio el perfil, con más confianza se atribuye una observación a un receptor y no a varios. La distinción general entre <a href="article/agonist-vs-antagonist/">agonistas y antagonistas</a> se cubre aparte.</p>
        <p>Son observaciones preclínicas, basadas en modelos. La ipamorelina se suministra estrictamente como compuesto de investigación, y este artículo no describe uso en personas ni en animales.</p>

        <h2>Por qué una medición de masa no basta</h2>
        <p>Aquí vuelven los residuos inusuales. Un aminoácido D y su contraparte L tienen la misma fórmula y la misma masa. Nada en un <a href="article/mass-spectrometry-peptide-research/">espectro de masas</a> estándar los separa, así que un lote en el que un residuo D se hubiera suministrado por error en forma L devolvería la masa esperada y la fórmula esperada siendo una molécula distinta.</p>
        <p>Lo que sí los distingue es el comportamiento en columna. Las impurezas diastereoméricas, cadenas que difieren solo en la configuración de un residuo, suelen eluir a un tiempo ligeramente distinto, así que aparecen en la <a href="article/high-performance-liquid-chromatography-hplc/">corrida cromatográfica</a> como un pico cercano al principal. Es un buen ejemplo de por qué pureza e identidad son dos preguntas y por qué un <a href="article/how-to-read-a-certificate-of-analysis/">certificado</a> que responde solo una está incompleto.</p>

        <h2>Manejo y verificación</h2>
        <p>Se despacha <a href="article/lyophilization-freeze-drying/">liofilizada</a>, que es la forma estable. Mantenerla seca y fresca, y dejar que un vial frío alcance la temperatura ambiente antes de abrirlo para que no se forme condensación por dentro; nuestra guía de <a href="article/how-to-store-research-peptides/">conservación</a> cubre el caso general. Un punto propio de los péptidos pequeños: a las masas que se suelen despachar, el material liofilizado puede ser una película fina o unas escamas en el vidrio, y no un polvo visible. Un vial que parece vacío normalmente no ha perdido nada. Cada lote se contrasta con su documentación por <a href="verify/">número de lote</a>.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research, incluida la ipamorelina, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es la ipamorelina, químicamente?",
          "a": "Un pentapéptido sintético de secuencia Aib-His-D-2-Nal-D-Phe-Lys-NH2, fórmula C38H49N9O5 y peso molecular de unos 712 g/mol. Su número CAS es 170851-70-4."
        },
        {
          "q": "¿Por qué contiene aminoácidos que no están entre los veinte estándar?",
          "a": "El Aib rigidiza el esqueleto al llevar dos grupos metilo en el carbono alfa, y la 2-naftilalanina aporta una cadena lateral aromática más voluminosa que cualquiera del set natural. La química sintética no está limitada a los residuos que usa la biología."
        },
        {
          "q": "¿Qué hacen los residuos D?",
          "a": "Son imágenes especulares de las formas que usa la biología. Las enzimas que solo reconocen la configuración L no actúan sobre ellos, lo que es una manera común de hacer más resistente un péptido corto."
        },
        {
          "q": "¿El receptor de grelina es el mismo que el de secretagogos?",
          "a": "Sí. El receptor se identificó en 1996 a través de los compuestos sintéticos que actuaban sobre él y se nombró por ellos. Su ligando natural, la grelina, se identificó en 1999, y por eso el mismo receptor lleva los dos nombres."
        },
        {
          "q": "¿Qué significa selectiva aquí?",
          "a": "Que se caracterizó como actuando sobre su vía diana con actividad limitada en otros ejes hormonales que los secretagogos anteriores sí afectaban. Para una herramienta de investigación eso importa porque facilita atribuir una observación a un receptor y no a varios."
        },
        {
          "q": "¿La espectrometría de masas confirma los residuos D?",
          "a": "No. Un residuo D y su contraparte L tienen fórmulas y masas idénticas, así que una cadena con la configuración equivocada devolvería la masa esperada. Lo que los distingue es el tiempo de retención, porque esos diastereómeros suelen separarse en una columna."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-is-ghk-cu': {
      title: 'GHK-Cu: el tripéptido de cobre, estructura y pureza',
      metaTitle: "Qué es el GHK-Cu: péptido de cobre, qué contiene y fórmula",
      metaDescription: "El GHK-Cu es el complejo de cobre(II) del tripéptido Gli-His-Lis. Qué contiene, por qué su fórmula varía entre fuentes y cómo se verifica su pureza.",
      briefHead: "El GHK-Cu en breve",
      brief: "El GHK-Cu (tripéptido de cobre-1) es el complejo de cobre(II) del tripéptido Gli-His-Lis, un péptido natural con afinidad por el cobre. El tripéptido sin cobre es C14H24N6O4, 340,38 g/mol, y el complejo es un polvo azul. Se estudia en modelos de remodelación de tejidos, síntesis de colágeno y reparación de heridas.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Tres residuos sujetando un ion de cobre, y por qué eso cambia lo que un certificado tiene que probar.',
      imageAlt: 'Por qué el nombre no fija la fórmula y qué huella deja el cobre en el espectro.',
      body: `
        <p class="lead">El GHK-Cu se archiva junto al resto de los péptidos de un catálogo, y eso induce a error. Es un complejo de coordinación: un péptido de tres residuos sujetando un ion de cobre. El metal es parte del compuesto, y eso cambia lo que un certificado tiene que probar.</p>

        <h2>Dos cosas con dos juegos de números</h2>
        <p>El péptido por su cuenta es glicil-L-histidil-L-lisina, de donde salen las letras.</p>
        <ul>
          <li><b>GHK, tripéptido libre:</b> C<sub>14</sub>H<sub>24</sub>N<sub>6</sub>O<sub>4</sub>, unos 340 g/mol, CAS 49557-75-7, PubChem CID 73587.</li>
          <li><b>El complejo de cobre:</b> CAS 89030-95-5, listado en PubChem como C<sub>14</sub>H<sub>23</sub>CuN<sub>6</sub>O<sub>4</sub><sup>+</sup> a unos 403 g/mol (CID 71587328).</li>
        </ul>
        <p>Nótese que el complejo se escribe como catión. No es una rareza tipográfica, y es lo primero que conviene entender de este material.</p>

        <h2>Por qué la fórmula se mueve</h2>
        <p>Un péptido tiene una fórmula. La de un complejo metálico depende de cómo se contabilice: si el péptido se cuenta desprotonado en el nitrógeno que une el metal, cuál es la carga total, qué contraión la equilibra, y si la entrada describe un péptido por cobre o dos. Bases de datos y proveedores resuelven esas elecciones de forma distinta, y por eso se ven varias fórmulas y varias masas atadas al mismo nombre.</p>
        <p>La consecuencia es práctica y no académica. Para un péptido corriente, el nombre más la secuencia definen el material. Para este no, así que el certificado carga más peso del habitual.</p>

        <h2>Cómo se sujeta el cobre</h2>
        <p>Los péptidos cortos con una histidina cerca del extremo amino son una clase conocida de ligandos de cobre, porque permiten colocar varios átomos donadores alrededor del metal a la vez. <a class="cite" href="https://doi.org/10.1021/ar9501535" target="_blank" rel="noopener nofollow">(Referencia: Harford y Sarkar, 1997)</a> Para este tripéptido en concreto, la geometría del complejo de cobre en disolución se resolvió en 1982, y la unión implica la amina terminal, el imidazol de la histidina y un nitrógeno del esqueleto, con el metal sujeto en una disposición aproximadamente plana. <a class="cite" href="https://doi.org/10.1021/bi00262a004" target="_blank" rel="noopener nofollow">(Referencia: Freedman et al., 1982)</a></p>
        <p>Unir un metal a través de un nitrógeno del esqueleto exige que ese nitrógeno pierda su protón, y por eso el complejo lleva una carga distinta de la del péptido libre y por eso el pH influye en cómo se reparte la especie. Nuestra nota sobre <a href="article/what-are-copper-peptides/">péptidos de cobre</a> presenta la familia, y el <a href="article/what-is-ahk-cu/">AHK-Cu</a> es un complejo emparentado construido sobre otro tripéptido.</p>

        <h2>Lo único que se ve</h2>
        <p>Casi nada de un péptido de investigación es visible al ojo. Este compuesto es la excepción, hasta cierto punto. Los complejos de cobre con donadores de nitrógeno absorben en el visible, así que el material es coloreado mientras que el tripéptido libre no. Un vial de complejo auténtico no parece un vial de polvo blanco.</p>
        <p>Es una comprobación de cordura y nada más. El color dice que hay una especie de cobre presente; no dice la estequiometría, ni la pureza del péptido, ni si el complejo es el que se pretendía. Trátalo como tratarías el sello de una caja: digno de notar si está mal, y poca prueba de nada si está bien.</p>

        <h2>El cobre deja huella</h2>
        <p>Esta es la parte que hace este compuesto genuinamente más fácil de verificar que la mayoría, si el método es el adecuado. El cobre tiene dos isótopos estables, cobre-63 y cobre-65, presentes en la naturaleza en torno al 69 y al 31 por ciento. Cualquier especie que contenga un solo átomo de cobre muestra por tanto un par de picos separados por dos unidades de masa en esa proporción.</p>
        <p>Ese patrón es difícil de falsificar y fácil de leer. Un <a href="article/mass-spectrometry-peptide-research/">espectro de masas</a> de material auténtico lo enseña; el del péptido libre sin metal, no. Es uno de los pocos casos en que la medición de identidad lleva dentro una comprobación propia.</p>

        <h2>Por qué la pureza sola dice menos aquí</h2>
        <p>Un porcentaje de pureza de <a href="article/high-performance-liquid-chromatography-hplc/">cromatografía en fase reversa</a> responde una pregunta sobre el péptido: qué proporción del material detectado era la secuencia buscada. No dice por sí solo cuánto cobre hay ni si está unido en la proporción pretendida de uno a uno.</p>
        <p>Hay además una trampa metodológica. Los métodos de fase reversa para péptidos corren normalmente a pH bajo con un aditivo ácido, y las condiciones ácidas pueden desplazar un complejo metálico lábil hacia su forma disociada. Una corrida que reporta un pico limpio puede estar reportando un pico limpio del tripéptido libre. Por eso, para un complejo metálico, las condiciones del análisis son parte del resultado más allá de lo habitual, y el contenido de cobre merece reportarse como cifra propia. Nuestra guía sobre <a href="article/how-to-read-a-certificate-of-analysis/">leer un certificado</a> cubre qué trae un documento completo.</p>

        <h2>De dónde viene la secuencia</h2>
        <p>A diferencia de los agonistas diseñados, el GHK es una secuencia que aparece de forma natural en el plasma humano. El material de investigación se fabrica por <a href="article/peptide-synthesis/">síntesis en fase sólida</a> y después se acompleja con cobre en condiciones controladas, de modo que la proporción y la pureza quedan definidas en vez de heredadas. El origen natural es parte de la historia; no sustituye a un registro de lote.</p>
        <p>Esto es trabajo de laboratorio. El GHK-Cu se suministra estrictamente como compuesto de investigación, y nada aquí describe uso en personas ni en animales.</p>

        <h2>Manejo y verificación</h2>
        <p>El material se despacha <a href="article/lyophilization-freeze-drying/">liofilizado</a> y siguen valiendo las reglas de siempre: seco, fresco, lejos de la luz, y dejar que un vial frío alcance la temperatura ambiente antes de abrirlo para que no se forme condensación por dentro. Cualquier vial de Codex Research se contrasta con su documentación por <a href="verify/">número de lote</a>.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research, incluido el GHK-Cu, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es el GHK-Cu?",
          "a": "Un complejo de coordinación del tripéptido glicil-L-histidil-L-lisina con un ion de cobre. El péptido libre es C14H24N6O4 a unos 340 g/mol, CAS 49557-75-7; el complejo lleva CAS 89030-95-5 y figura en PubChem como un catión de unos 403 g/mol."
        },
        {
          "q": "¿Por qué distintas fuentes dan fórmulas distintas?",
          "a": "Porque la fórmula de un complejo metálico depende de si el nitrógeno que une el metal se cuenta desprotonado, de la carga total, del contraión que la equilibra, y de si la entrada describe un péptido por cobre o dos. El nombre no define el material con la firmeza con que lo haría en un péptido corriente."
        },
        {
          "q": "¿Cómo une el péptido al cobre?",
          "a": "A través de varios átomos donadores colocados a la vez: la amina terminal, el nitrógeno del imidazol de la histidina y un nitrógeno del esqueleto, sujetando el metal en una disposición aproximadamente plana. La geometría del complejo en disolución se determinó en 1982."
        },
        {
          "q": "¿La espectrometría de masas confirma que el cobre está?",
          "a": "Sí, y de forma distintiva. El cobre tiene dos isótopos estables con una abundancia natural en torno al 69 y al 31 por ciento, así que cualquier especie con un átomo de cobre muestra un par de picos característico separado por dos unidades de masa. El péptido libre no muestra ese patrón."
        },
        {
          "q": "¿Basta una cifra de pureza por HPLC para el GHK-Cu?",
          "a": "No. Reporta qué proporción del material detectado era la secuencia buscada, no cuánto cobre hay ni si está unido en la proporción pretendida. El contenido de cobre merece reportarse como cifra propia."
        },
        {
          "q": "¿Puede disociarse el complejo durante el análisis?",
          "a": "Puede. Los métodos de fase reversa para péptidos corren a pH bajo con un aditivo ácido, y las condiciones ácidas pueden desplazar un complejo metálico lábil hacia su forma disociada, de modo que un pico limpio puede corresponder al tripéptido libre."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-is-ahk-cu': {
      title: 'AHK-Cu: un tripéptido de cobre y en qué se diferencia',
      metaTitle: "Qué es el AHK-Cu: péptido de cobre y diferencia con GHK-Cu",
      metaDescription: "El AHK-Cu es el complejo de cobre del tripéptido Ala-His-Lis. Su fórmula, el metilo que lo separa del GHK-Cu y cómo se distinguen los dos en el análisis.",
      briefHead: "El AHK-Cu en breve",
      brief: "El AHK-Cu (tripéptido de cobre-3) es el complejo de cobre(II) del tripéptido Ala-His-Lis. Se diferencia del GHK-Cu en un aminoácido, alanina en lugar de glicina, que suma 14,02 a todas las masas; el tripéptido sin cobre es C15H26N6O4, 354,41 g/mol. Se estudia en modelos de proliferación de células dérmicas, depósito de colágeno y biología del folículo piloso.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Un grupo metilo de diferencia con su pariente conocido, y por qué eso basta para compararlos.',
      imageAlt: 'Un residuo de diferencia con el GHK-Cu, y cómo se distinguen por masa.',
      body: `
        <p class="lead">El AHK-Cu se diferencia de su pariente más conocido por lo que ocupa un grupo metilo. El tripéptido es alanil-histidil-lisina en vez de glicil-histidil-lisina, es decir un metilo donde el otro tiene un hidrógeno. Esa es toda la diferencia estructural, y está justo al lado de la parte de la molécula que sujeta el cobre.</p>

        <h2>Dos juegos de números, como en cualquier complejo metálico</h2>
        <ul>
          <li><b>AHK, el tripéptido libre:</b> C<sub>15</sub>H<sub>26</sub>N<sub>6</sub>O<sub>4</sub>, unos 354 g/mol, CAS 126828-32-8, PubChem CID 7408502.</li>
          <li><b>El complejo de cobre:</b> CAS 682809-81-0, listado en PubChem como C<sub>15</sub>H<sub>24</sub>ClCuN<sub>6</sub>O<sub>4</sub><sup>-</sup> a unos 451 g/mol (CID 168431292).</li>
        </ul>
        <p>La entrada del complejo lleva un cloruro y una carga negativa. Es una manera de escribirlo, no la única: la fórmula de un complejo de coordinación depende del estado de protonación, de la carga total y del contraión elegido. Nuestra nota sobre <a href="article/what-are-copper-peptides/">péptidos de cobre</a> cubre por qué el nombre no fija la fórmula.</p>

        <h2>Dónde se sienta el cobre, y por qué importa el primer residuo</h2>
        <p>Las secuencias cortas con una histidina cerca del extremo amino unen cobre colocando varios átomos donadores alrededor del metal a la vez: la amina terminal, el imidazol de la histidina, y un nitrógeno del esqueleto que tiene que perder su protón para participar. <a class="cite" href="https://doi.org/10.1021/ar9501535" target="_blank" rel="noopener nofollow">(Referencia: Harford y Sarkar, 1997)</a> La geometría de esa disposición se resolvió para la versión con glicina en 1982. <a class="cite" href="https://doi.org/10.1021/bi00262a004" target="_blank" rel="noopener nofollow">(Referencia: Freedman et al., 1982)</a></p>
        <p>El primer residuo aporta la amina terminal, que es uno de esos donadores. Sustituir glicina por alanina añade un grupo metilo en el carbono contiguo. La sustitución no quita ni añade un donador; cambia lo que hay junto al metal, y comparar los dos complejos es como se mide la contribución de esa posición.</p>

        <h2>Qué puede y qué no puede hacer un grupo metilo</h2>
        <p>Conviene ser preciso con la escala del cambio, porque un intercambio de un solo residuo invita a dos errores opuestos. Uno es suponer que los dos compuestos son intercambiables, ya que difieren tan poco. El otro es suponer que la diferencia tiene que ser grande, ya que alguien se molestó en hacer los dos.</p>
        <p>Un grupo metilo cambia tres cosas sobre las que se puede razonar: ocupa espacio junto a la amina terminal, es algo más graso que un hidrógeno, y elimina la flexibilidad inusual que la glicina da a un esqueleto. La glicina, sin cadena lateral alguna, adopta conformaciones que ningún otro residuo puede. Sustituirla restringe por tanto la geometría local además de añadir volumen.</p>
        <p>Si esos cambios importan en un sistema dado es una medición, no una deducción. La diferencia estructural es pequeña y está definida con precisión; las consecuencias son las que reporte un experimento.</p>

        <h2>Por qué comparar secuencias casi idénticas es práctica habitual</h2>
        <p>Cambiar un residuo por vez es el movimiento básico del trabajo de estructura-actividad. Si dos compuestos difieren en una sola posición y se comportan distinto, la diferencia es atribuible. Si se comportan igual, esa posición no está haciendo el trabajo.</p>
        <p>Un par como AHK y GHK sirve justo para eso, y es a la vez una trampa para la documentación de un proveedor: dos compuestos tan parecidos son fáciles de etiquetar mal e imposibles de distinguir a ojo.</p>

        <h2>La lisina del final</h2>
        <p>Los dos tripéptidos terminan en lisina, cuya cadena lateral lleva una amina que permanece protonada a pH ordinario. Esa carga no forma parte del sitio de cobre, y hace la mayor parte del trabajo de mantener solubles estos compuestos.</p>
        <p>Tiene además una consecuencia analítica. Un residuo con carga positiva interactúa con el aditivo ácido de los <a href="article/high-performance-liquid-chromatography-hplc/">métodos de fase reversa</a>, así que la retención depende del aditivo además de la secuencia. Dos laboratorios corriendo la misma muestra con concentraciones distintas de ácido pueden ver el pico en sitios distintos, que es una razón más para que las condiciones del método acompañen a la cifra de pureza.</p>

        <h2>Cómo se distinguen</h2>
        <p>Un grupo metilo son catorce daltons. Tanto los tripéptidos libres como los complejos de cobre difieren en esa cantidad, holgadamente dentro de la resolución de cualquier <a href="article/mass-spectrometry-peptide-research/">espectrómetro de masas</a> usado para este trabajo. La medición de identidad los separa sin dificultad.</p>
        <p>El cobre añade una segunda comprobación independiente. Tiene dos isótopos estables, cobre-63 y cobre-65, presentes en torno al 69 y al 31 por ciento, así que cualquier especie que lleve un átomo de cobre muestra un par de picos separados por dos unidades de masa en esa proporción. El espectro del péptido libre no muestra nada parecido.</p>

        <h2>Qué no cubre una cifra de pureza</h2>
        <p>Un porcentaje de fase reversa reporta qué proporción del material detectado era la secuencia buscada. Para un complejo metálico eso deja dos preguntas abiertas: cuánto cobre hay, y si está unido a razón de un cobre por péptido.</p>
        <p>Las condiciones ácidas lo complican más. Los métodos de fase reversa corren a pH bajo con un aditivo ácido, y el ácido desplaza un complejo lábil hacia su forma disociada, de modo que un pico limpio puede corresponder al tripéptido libre. El contenido de cobre merece reportarse como cifra propia, y las condiciones del análisis pertenecen al <a href="article/how-to-read-a-certificate-of-analysis/">certificado</a> junto al número.</p>

        <h2>Fabricarlo</h2>
        <p>La mitad peptídica son tres ciclos de acoplamiento de <a href="article/peptide-synthesis/">síntesis en fase sólida</a> corriente, sin residuos difíciles. Formar el complejo es el paso donde un lote puede salir mal estando el péptido perfectamente bien: el cobre hay que introducirlo en condiciones controladas para que la proporción salga correcta, y el pH tiene que quedar donde domina la especie pretendida.</p>

        <h2>Manejo y verificación</h2>
        <p>El material se despacha <a href="article/lyophilization-freeze-drying/">liofilizado</a>, que es la forma estable. Seco, fresco y lejos de la luz directa, y dejando que un vial frío alcance la temperatura ambiente antes de abrirlo. Cualquier vial se contrasta con su documentación por <a href="verify/">número de lote</a>.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research, incluido el AHK-Cu, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué significa AHK-Cu?",
          "a": "El complejo de cobre del tripéptido alanil-histidil-lisina, cuyos códigos de una letra son A, H y K. El tripéptido libre es C15H26N6O4 a unos 354 g/mol, CAS 126828-32-8; el complejo lleva CAS 682809-81-0."
        },
        {
          "q": "¿En qué se diferencia del GHK-Cu?",
          "a": "En un residuo. La primera posición es alanina en vez de glicina, lo que añade un grupo metilo junto a la amina terminal que ayuda a sujetar el cobre. Nada más en la secuencia cambia."
        },
        {
          "q": "¿Ese cambio afecta a la unión del cobre?",
          "a": "No quita ni añade un átomo donador. Cambia lo que hay inmediatamente al lado del metal, y comparar los dos complejos es como se mide la contribución de esa posición."
        },
        {
          "q": "¿Cómo se distinguen analíticamente AHK-Cu y GHK-Cu?",
          "a": "Por masa. Un grupo metilo son catorce daltons, una diferencia holgadamente dentro de la resolución de cualquier espectrómetro usado para este trabajo. El patrón isotópico del cobre aporta una segunda comprobación de que el metal está presente."
        },
        {
          "q": "¿Por qué PubChem lista un cloruro en la fórmula?",
          "a": "Porque un complejo de coordinación hay que escribirlo con alguna carga y algún contraión, y esa entrada toma una elección concreta. Otras fuentes escriben el mismo compuesto de otra forma, y por eso el nombre por sí solo no fija una fórmula."
        },
        {
          "q": "¿Basta un porcentaje de pureza para el AHK-Cu?",
          "a": "No. Reporta qué proporción del material detectado era la secuencia buscada y deja abierto cuánto cobre hay y si está unido uno a uno. Las condiciones cromatográficas ácidas además pueden disociar el complejo."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-is-pt-141': {
      title: 'PT-141 (bremelanotida): un péptido cíclico de melanocortina',
      metaTitle: "Qué es el PT-141 (bremelanotida): péptido cíclico y masa",
      metaDescription: "El PT-141 (bremelanotida) es un péptido cíclico de los receptores de melanocortina. Fórmula, CAS y peso molecular, y qué hace la ciclación a la molécula.",
      briefHead: "El PT-141 en breve",
      brief: "El PT-141, también llamado bremelanotida, es un heptapéptido cíclico y un agonista de los receptores de melanocortina: Ac-Nle-ciclo[Asp-His-D-Phe-Arg-Trp-Lys]-OH, cerrado por un puente lactama entre Asp y Lys. Su fórmula es C50H68N14O10 y su peso molecular medio es de 1.025,2 g/mol. Se estudia en modelos de señalización de receptores y vías neuroconductuales.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Dos nombres para la misma molécula, y un anillo que cambia cómo se fabrica y cómo se comprueba.',
      imageAlt: 'El puente lactámico, los dieciocho daltons del cierre y lo que la masa no resuelve.',
      body: `
        <p class="lead">PT-141 y bremelanotida son la misma molécula bajo dos nombres, y eso es lo primero que despista. Lo segundo es que es cíclica. Esa sola característica estructural cambia cómo se fabrica, cómo se comporta en una columna y qué hace falta para probar que un vial contiene lo que dice la etiqueta.</p>

        <h2>La identidad, en datos</h2>
        <ul>
          <li><b>Número CAS:</b> 189691-06-3</li>
          <li><b>Fórmula molecular:</b> C<sub>50</sub>H<sub>68</sub>N<sub>14</sub>O<sub>10</sub></li>
          <li><b>Peso molecular:</b> unos 1.025 g/mol</li>
          <li><b>PubChem CID:</b> 9941379</li>
        </ul>
        <p>PT-141 es la abreviatura de investigación y bremelanotida la denominación común. Ninguno es un identificador como lo son la fórmula y el número CAS, que es el argumento para leer un <a href="article/how-to-read-a-certificate-of-analysis/">certificado</a> en vez de una etiqueta.</p>

        <h2>De dónde viene la estructura</h2>
        <p>El PT-141 pertenece a un linaje de péptidos de melanocortina que empezó con análogos modificados de la hormona natural. Un paso clave de ese linaje fue el diseño de análogos cíclicos en los que un puente entre dos cadenas laterales fija el esqueleto en una forma restringida, estrategia introducida a finales de los ochenta y que demostró producir compuestos notablemente más potentes que sus equivalentes flexibles. <a class="cite" href="https://doi.org/10.1021/ja00191a044" target="_blank" rel="noopener nofollow">(Referencia: Al-Obeidi et al., 1989)</a></p>

        <h2>El puente en sí</h2>
        <p>La forma habitual de restringir un péptido de esta clase es un lactama de cadena lateral a cadena lateral: un enlace amida formado entre la amina de una cadena lateral y el carboxilo de otra, varias posiciones más allá en la secuencia. Es el mismo tipo de enlace que une el esqueleto, construido en otro sitio.</p>
        <p>La elección es deliberada y no cómoda. Un puente disulfuro también cerraría un anillo, pero se puede reducir y reabrir. Un lactama no, así que la restricción aguanta en condiciones que deshacen un disulfuro. Esa estabilidad es la razón de que la estrategia se volviera estándar para esta familia.</p>

        <h2>Qué hace la ciclación</h2>
        <p>Cerrar un péptido en anillo tiene tres consecuencias que importan en el laboratorio, y ninguna trata de potencia.</p>
        <ul>
          <li><b>Restringe la conformación.</b> Una cadena lineal explora muchas formas. Un anillo restringido sostiene un conjunto más estrecho, que es el objetivo de fabricarlo.</li>
          <li><b>Elimina los extremos de cadena.</b> Las enzimas que roen hacia dentro desde un extremo libre no tienen de dónde agarrar, así que los péptidos cíclicos suelen resistir mejor esa vía de degradación.</li>
          <li><b>Cambia el comportamiento cromatográfico.</b> La forma plegada y restringida presenta a una columna de fase reversa una superficie distinta de la que presentaría la cadena abierta, así que el tiempo de retención no es predecible solo a partir de la secuencia.</li>
        </ul>
        <p>Nuestra nota sobre <a href="article/cyclic-vs-linear-peptides/">péptidos cíclicos y lineales</a> cubre el caso general.</p>

        <h2>Los receptores de melanocortina</h2>
        <p>La familia de melanocortina agrupa varios subtipos de receptor repartidos por distintos tejidos y asociados a un rango de procesos de señalización, y su fisiología está revisada en detalle. <a class="cite" href="https://doi.org/10.1210/er.2006-0034" target="_blank" rel="noopener nofollow">(Referencia: Cone, 2006)</a> Como la familia tiene varios miembros con preferencias de ligando solapadas, la pregunta recurrente para cualquier agonista de melanocortina es la selectividad: qué subtipos alcanza y con qué fuerza, en relación con los demás. Nuestra nota sobre <a href="article/what-are-melanocortin-receptors/">receptores de melanocortina</a> presenta la familia, y la distinción general entre <a href="article/agonist-vs-antagonist/">agonistas y antagonistas</a> se cubre aparte.</p>
        <p>Esto es trabajo de laboratorio y de modelos. El PT-141 se suministra estrictamente como compuesto de investigación, y nada aquí describe uso en personas ni en animales.</p>

        <h2>El problema de verificación que crean los péptidos cíclicos</h2>
        <p>Esta es la parte que rara vez se menciona y merece saberse. Formar un anillo es una condensación: se crea un enlace y se libera una molécula de agua. El producto cíclico pesa por tanto unos dieciocho daltons menos que el precursor lineal del que salió.</p>
        <p>Dieciocho daltons es una diferencia fácil de medir, así que una simple comprobación de masa dice si la ciclación ocurrió. Lo que una sola medición de masa no dice es <em>dónde</em> se cerró el anillo, si más de un par de cadenas laterales podía haber reaccionado, porque todos esos productos tienen la misma fórmula y la misma masa. Distinguirlos exige fragmentar, que es lo que aporta la <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> en tándem. Un certificado que reporta una masa coincidente ha respondido una pregunta real, no todas.</p>

        <h2>Cuándo se cierra el anillo</h2>
        <p>La ciclación puede hacerse con la cadena todavía unida a la resina o después de cortarla a disolución. En resina tiene una ventaja práctica: las bolitas mantienen las cadenas separadas físicamente, así que una cadena tiene más probabilidad de encontrar su propio otro extremo que el de una vecina. En disolución, la misma reacción hay que correrla diluida para conseguir el mismo efecto, lo que significa volúmenes grandes para poco producto.</p>
        <p>De una forma u otra el paso tiene un rendimiento, y lo que no ciclara correctamente sigue en la mezcla cuando empieza la purificación.</p>

        <h2>Fabricarlo</h2>
        <p>La cadena se ensambla por <a href="article/peptide-synthesis/">síntesis en fase sólida</a> como cualquier otra secuencia, y la ciclación es un paso adicional con su propio rendimiento. Corrida a concentración alta, las cadenas tienden a reaccionar entre sí y no consigo mismas, produciendo dímeros y especies mayores en vez del anillo pretendido. Esos subproductos son parte de lo que un método de pureza tiene que separar, y por eso un péptido cíclico es más que un péptido lineal con un paso extra.</p>

        <h2>Manejo y verificación</h2>
        <p>El material se despacha <a href="article/lyophilization-freeze-drying/">liofilizado</a>, que es la forma estable. Seco, fresco y lejos de la luz, dejando que un vial frío alcance la temperatura ambiente antes de abrirlo. La pureza se establece por <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> y la identidad por espectrometría de masas, y cualquier vial se contrasta con su documentación por <a href="verify/">número de lote</a>.</p>
        <p>Un detalle propio de este compuesto conviene llevarlo a la documentación. Como parte de la pregunta analítica es si el anillo cerró y cerró en el sitio correcto, un certificado de péptido cíclico que reporta solo un porcentaje de pureza responde menos de lo que aparenta. La línea de identidad hace aquí más trabajo que en una secuencia lineal.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research, incluido el PT-141, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿PT-141 y bremelanotida son lo mismo?",
          "a": "Sí. PT-141 es la abreviatura de investigación y bremelanotida la denominación común del mismo péptido sintético, CAS 189691-06-3, fórmula C50H68N14O10. Se suministra estrictamente para investigación de laboratorio."
        },
        {
          "q": "¿Qué significa que sea un péptido cíclico?",
          "a": "Un puente entre dos cadenas laterales cierra el esqueleto en anillo. Eso restringe las formas que la molécula puede adoptar, elimina los extremos libres que algunas enzimas degradan, y cambia cómo queda retenida en una columna de fase reversa."
        },
        {
          "q": "¿Sobre qué receptores actúa?",
          "a": "Actúa como agonista en receptores de melanocortina, una familia de varios subtipos repartidos por distintos tejidos y asociados a un rango de procesos de señalización. Como los subtipos tienen preferencias de ligando solapadas, la selectividad es la pregunta recurrente."
        },
        {
          "q": "¿Por qué un péptido cíclico pesa menos que su precursor lineal?",
          "a": "Porque formar el anillo es una condensación. Se crea un enlace y se libera una molécula de agua, así que el producto cíclico es unos dieciocho daltons más ligero que la cadena abierta de la que se hizo."
        },
        {
          "q": "¿La espectrometría de masas confirma dónde cicló el péptido?",
          "a": "No con una sola medición de masa. Si más de un par de cadenas laterales podía haber reaccionado, todos los productos posibles tienen la misma fórmula y la misma masa. Separarlos exige fragmentación, que aporta la espectrometría en tándem."
        },
        {
          "q": "¿Qué subproductos produce la ciclación?",
          "a": "Sobre todo dímeros y especies mayores, formados cuando las cadenas reaccionan entre sí en vez de cerrarse sobre sí mismas. Son parte de lo que un método de pureza tiene que separar."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-is-nad-plus': {
      title: 'NAD+: el cofactor, y por qué no es un péptido',
      metaTitle: "Qué es el NAD+: qué contiene y por qué no es un péptido",
      metaDescription: "El NAD+ (nicotinamida adenina dinucleótido) es una coenzima, no un péptido. Su fórmula, qué significa el signo más y qué debe traer su certificado.",
      briefHead: "El NAD+ en breve",
      brief: "El NAD+ (nicotinamida adenina dinucleótido) es una coenzima. Es un dinucleótido y no un péptido: nicotinamida mononucleótido y adenosina monofosfato unidos por un puente pirofosfato. Su fórmula es C21H27N7O14P2 y su peso molecular es de 663,4 g/mol. Se estudia en modelos de metabolismo celular, función mitocondrial y señalización de sirtuinas.",
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Un cofactor pequeño entre péptidos, y por qué sus preguntas analíticas son otras.',
      imageAlt: 'Un cofactor sin secuencia, el signo más de la identidad y qué mide su certificado.',
      body: `
        <p class="lead">El NAD+ está aparte de todo lo demás de este catálogo. No es un péptido, no tiene secuencia ni residuos, y ninguna de las costumbres analíticas construidas alrededor de los péptidos se traslada limpiamente. Es un cofactor orgánico pequeño, y leer una especificación suya significa leer líneas distintas.</p>

        <h2>La identidad, en datos</h2>
        <ul>
          <li><b>Fórmula molecular:</b> C<sub>21</sub>H<sub>27</sub>N<sub>7</sub>O<sub>14</sub>P<sub>2</sub></li>
          <li><b>Peso molecular:</b> unos 663 g/mol</li>
          <li><b>PubChem CID:</b> 5892</li>
        </ul>
        <p>El nombre es la abreviatura de dinucleótido de nicotinamida y adenina, y la estructura sigue al nombre: dos nucleótidos unidos por sus grupos fosfato, uno con nicotinamida y el otro con adenina.</p>

        <h2>El signo más es parte del nombre</h2>
        <p>NAD+ y NADH son la misma molécula en dos estados. El cofactor trabaja aceptando y cediendo electrones, y la notación distingue la forma oxidada de la reducida. Escribir NAD sin signo es ambiguo, porque no dice de qué estado se habla.</p>
        <p>No es pedantería de notación. Las dos formas difieren en masa y en cómo se comportan analíticamente, así que una especificación que omite el signo ha dejado fuera parte de la identidad.</p>

        <h2>Cuatro moléculas emparentadas, cuatro compuestos distintos</h2>
        <p>Las abreviaturas de este rincón de un catálogo se parecen lo bastante como para confundirse de un vistazo, y cada una nombra una sustancia distinta con su propia masa.</p>
        <ul>
          <li><b>NAD+</b> y <b>NADH</b>: las formas oxidada y reducida del mismo cofactor.</li>
          <li><b>NADP+</b> y <b>NADPH</b>: el mismo par llevando un fosfato adicional, lo que los convierte en moléculas distintas usadas por enzimas distintas.</li>
        </ul>
        <p>Una especificación que nombra una de las cuatro nombra algo que una medición de masa puede confirmar, porque el fosfato y el hidruro cambian la masa en cantidades que un instrumento resuelve sin dificultad. Un listado que dice solo NAD no ha especificado a cuál se refiere.</p>

        <h2>Qué hace en una célula</h2>
        <p>El cofactor transporta electrones entre reacciones, lo que lo coloca en el centro del metabolismo energético. Más allá de ese papel, varias familias de enzimas lo consumen como sustrato, así que la célula lo recicla y lo gasta a la vez, y la reserva tiene que reponerse. <a class="cite" href="https://doi.org/10.1016/j.cmet.2015.05.023" target="_blank" rel="noopener nofollow">(Referencia: Cantó et al., 2015)</a></p>
        <p>Como es a la vez transportador reciclado y sustrato consumido, su concentración está regulada en vez de fija, y cómo se mantiene ese equilibrio está revisado en detalle. <a class="cite" href="https://doi.org/10.1038/s42255-019-0161-5" target="_blank" rel="noopener nofollow">(Referencia: Katsyuba et al., 2020)</a> <a class="cite" href="https://doi.org/10.1016/j.tibs.2006.11.006" target="_blank" rel="noopener nofollow">(Referencia: Belenky et al., 2007)</a></p>
        <p>Son observaciones de laboratorio y de modelos. El NAD+ se suministra estrictamente como compuesto de investigación, y nada aquí describe uso en personas ni en animales.</p>

        <h2>De dónde sale el compuesto</h2>
        <p>El material de investigación se produce por síntesis química o enzimática y se purifica, no se extrae en cantidad de tejido. Eso importa para el perfil de impurezas: lo que acompaña al producto refleja la ruta empleada y la purificación posterior, que es la misma lógica que se aplica a un péptido sintético aunque la química no tenga nada que ver con la <a href="article/peptide-synthesis/">síntesis en fase sólida</a>.</p>
        <p>Significa además que el compuesto no lleva secuencia que verificar ni la historia de contraión que complica la <a href="article/excipients-in-peptides/">masa pesada</a> de un péptido. La forma salina, cuando la hay, se indica en la especificación.</p>

        <h2>Por qué las preguntas analíticas son distintas</h2>
        <p>Para un péptido, identidad significa comparar una masa medida contra otra calculada a partir de una secuencia, y pureza significa resolver secuencias de deleción que difieren en un solo residuo. Ninguna de las dos aplica aquí.</p>
        <p>El NAD+ es una molécula pequeña definida, hecha por rutas químicas o enzimáticas y no ensamblada residuo a residuo, así que no hay secuencias de deleción. Sus impurezas probables son sus propios parientes: la forma reducida, la versión fosforilada, y productos de degradación por hidrólisis del enlace entre las dos mitades.</p>
        <p>Eso cambia lo que un método cromatográfico tiene que separar. Los nucleótidos emparentados son polares, y las <a href="article/high-performance-liquid-chromatography-hplc/">condiciones de fase reversa</a> ajustadas para péptidos no son automáticamente las adecuadas para ellos.</p>

        <h2>Absorbe donde los péptidos no</h2>
        <p>Los anillos de nicotinamida y adenina absorben luz ultravioleta con fuerza, con un máximo cerca de 260 nm que procede de la adenina. Es una longitud de onda distinta de las que se usan en trabajo con péptidos, donde la detección se sitúa cerca de 214 nm para el enlace amida o de 280 nm para cadenas laterales aromáticas.</p>
        <p>La forma reducida añade una segunda banda de absorbancia que la oxidada no tiene, lo que es la base del ensayo clásico para seguir estas reacciones y una manera rápida de distinguir los dos estados.</p>

        <h2>Es menos estable que un péptido en disolución</h2>
        <p>El enlace que une las dos mitades nucleotídicas es susceptible de hidrólisis, y la molécula es sensible tanto a ácido como a base. En disolución se degrada más rápido de lo que lo haría un péptido liofilizado típico, y el calor lo acelera.</p>
        <p>Las reglas de manejo son por tanto las de siempre aplicadas con más atención: mantener el material seco seco y fresco, dejar que un vial frío alcance la temperatura ambiente antes de abrirlo para que no se forme condensación por dentro, y tratar una disolución como algo de vida corta. Nuestra guía sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre por qué el estado seco es el estable.</p>

        <h2>Qué debería traer un certificado</h2>
        <p>El mismo principio que en todo lo demás, con las líneas ajustadas al compuesto.</p>
        <ul>
          <li><b>Identidad</b> confirmada contra la fórmula y la masa de arriba, con el estado de oxidación declarado.</li>
          <li><b>Pureza</b> por un método adecuado a nucleótidos polares, con las condiciones nombradas.</li>
          <li><b>Contenido de agua</b>, porque un sólido higroscópico toma humedad y ese agua forma parte de lo que se pesa.</li>
          <li><b>Un número de lote</b> que ate todo eso al vial, y que se puede <a href="verify/">comprobar</a>.</li>
        </ul>
        <p>Nuestra guía sobre <a href="article/how-to-read-a-certificate-of-analysis/">leer un certificado de análisis</a> cubre el caso general; para un cofactor cambian los campos, no la lógica.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research, incluido el NAD+, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es el NAD+?",
          "a": "Dinucleótido de nicotinamida y adenina, un cofactor orgánico pequeño formado por dos nucleótidos unidos por sus fosfatos. Su fórmula es C21H27N7O14P2 y su peso molecular unos 663 g/mol. No es un péptido y no tiene secuencia."
        },
        {
          "q": "¿Qué significa el signo más?",
          "a": "Marca la forma oxidada. NAD+ y NADH son la misma molécula en dos estados, porque el cofactor trabaja aceptando y cediendo electrones. Escribir NAD sin signo deja el estado sin especificar, y las dos formas difieren en masa."
        },
        {
          "q": "¿Por qué se analiza distinto de un péptido?",
          "a": "Porque es una molécula pequeña definida y no una cadena ensamblada residuo a residuo, así que no hay secuencias de deleción. Sus impurezas probables son nucleótidos emparentados y productos de hidrólisis, que son polares y piden condiciones cromatográficas distintas."
        },
        {
          "q": "¿Es estable en disolución?",
          "a": "Menos que un péptido liofilizado. El enlace que une sus dos mitades es susceptible de hidrólisis y la molécula es sensible a ácido y base, así que una disolución debe tratarse como de vida corta y mantenerse fría."
        },
        {
          "q": "¿Por qué importa el contenido de agua?",
          "a": "Porque un sólido higroscópico toma humedad del aire, y esa agua forma parte de lo que se pesa. Es también la razón de dejar que un vial frío alcance la temperatura ambiente antes de abrirlo."
        },
        {
          "q": "¿Qué debería reportar un certificado de NAD+?",
          "a": "Identidad confirmada contra la fórmula y la masa con el estado de oxidación declarado, pureza por un método adecuado a nucleótidos polares con las condiciones nombradas, contenido de agua, y un número de lote que ate todo al vial."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-is-mots-c': {
      title: 'MOTS-c: el péptido codificado en la mitocondria',
      metaTitle: "Qué es el MOTS-c: péptido mitocondrial, secuencia y masa",
      metaDescription: "El MOTS-c es un péptido de 16 aminoácidos codificado en el ADN mitocondrial. Su secuencia, fórmula y masa, y por qué importan sus dos metioninas.",
      briefHead: "El MOTS-c en breve",
      brief: "El MOTS-c es un péptido de 16 aminoácidos codificado por un marco de lectura corto dentro del gen del ARNr 12S del ADN mitocondrial. Su secuencia es MRWQEMGYIFYPRKLR, su fórmula es C101H152N28O22S2 y su peso molecular medio es de 2.174,6 g/mol. Se estudia en modelos de homeostasis metabólica y señalización celular.",
      category: 'Investigación con péptidos',
      date: '02 may 2025',
      excerpt: 'Codificado donde no se esperaba encontrar péptidos, y con dos metioninas que vigilar.',
      imageAlt: 'Un péptido del genoma mitocondrial, y las dos metioninas que se oxidan.',
      body: `
        <p class="lead">Casi todos los péptidos de un catálogo de investigación están codificados en el ADN nuclear. El MOTS-c no. Viene de un marco de lectura abierto corto dentro del genoma mitocondrial, algo bastante inusual como para que su descubrimiento abriera una categoría en vez de sumar a una.</p>

        <h2>La identidad, en datos</h2>
        <ul>
          <li><b>Fórmula molecular:</b> C<sub>101</sub>H<sub>152</sub>N<sub>28</sub>O<sub>22</sub>S<sub>2</sub></li>
          <li><b>Peso molecular:</b> unos 2.175 g/mol</li>
          <li><b>PubChem CID:</b> 146675088</li>
        </ul>
        <p>El nombre abrevia su origen: un marco de lectura abierto dentro del gen del ARN ribosómico 12S mitocondrial. Los dos átomos de azufre de la fórmula vienen de sus dos metioninas, cosa que conviene anotar para la conservación, porque la metionina es de los residuos más propensos a oxidarse.</p>

        <h2>Codificado donde no se buscaban proteínas</h2>
        <p>El genoma mitocondrial es pequeño y durante mucho tiempo se trató como codificante de una lista corta de componentes de la maquinaria respiratoria. No se esperaba que los marcos de lectura abiertos cortos de su interior produjeran péptidos funcionales. El MOTS-c se identificó como uno que sí lo hace. <a class="cite" href="https://doi.org/10.1016/j.cmet.2015.02.009" target="_blank" rel="noopener nofollow">(Referencia: Lee et al., 2015)</a></p>
        <p>El hallazgo importó más allá de la molécula concreta, porque implicaba una clase. El trabajo sobre péptidos de origen mitocondrial como grupo vino después. <a class="cite" href="https://doi.org/10.1113/jp274472" target="_blank" rel="noopener nofollow">(Referencia: Kim et al., 2017)</a></p>

        <h2>Por qué un gen mitocondrial se lee distinto</h2>
        <p>Las mitocondrias usan un código genético que difiere del nuclear en unos pocos codones, consecuencia de su historia evolutiva separada. Una secuencia leída con el código nuclear y la misma secuencia leída con el mitocondrial no siempre dan el mismo péptido.</p>
        <p>El detalle importa a quien compare una secuencia publicada contra la especificación de un proveedor, porque una discrepancia puede venir del código aplicado y no del material. Es además parte de por qué los marcos de lectura cortos del ADN mitocondrial pasaron desapercibidos tanto tiempo: las herramientas que rastreaban genomas buscando secuencias codificantes se construyeron sobre supuestos nucleares.</p>

        <h2>Una clase, no un caso aislado</h2>
        <p>El MOTS-c no es el único péptido atribuido al genoma mitocondrial. La humanina se describió antes, y reconocer que ambos existen impulsó búsquedas sistemáticas de otros. <a class="cite" href="https://doi.org/10.1113/jp274472" target="_blank" rel="noopener nofollow">(Referencia: Kim et al., 2017)</a></p>
        <p>La razón práctica de que eso importe a un catálogo es que los miembros de una clase tienden a estudiarse de forma comparada. Secuencias del mismo origen, examinadas una junto a otra, es la misma lógica experimental que pone dos tripéptidos de cobre uno al lado del otro en otra parte de este catálogo.</p>

        <h2>Un péptido que se desplaza</h2>
        <p>Una línea de trabajo reporta que el péptido se traslada al núcleo bajo estrés metabólico, donde se ha estudiado en el contexto de la expresión génica. <a class="cite" href="https://doi.org/10.1016/j.cmet.2018.06.008" target="_blank" rel="noopener nofollow">(Referencia: Kim et al., 2018)</a> Una molécula fabricada en un compartimento y que actúa en otro es el tipo de observación que hace plausible un papel de señalización, y es la pregunta mecanística alrededor de la que gira la mayor parte de la literatura.</p>
        <p>Trabajo posterior examinó su regulación en el contexto del ejercicio y la edad en sistemas modelo. <a class="cite" href="https://doi.org/10.1038/s41467-020-20790-0" target="_blank" rel="noopener nofollow">(Referencia: Reynolds et al., 2021)</a></p>
        <p>Son observaciones de laboratorio y de modelos. El MOTS-c se suministra estrictamente como compuesto de investigación, y nada aquí describe uso en personas ni en animales.</p>

        <h2>Dieciséis residuos es poco para un péptido de señalización</h2>
        <p>A unos 2.175 daltons es una cadena corta para los estándares del resto de compuestos de aquí, donde cuarenta residuos y un ácido graso unido son comunes. Los péptidos cortos tienden a quedarse flexibles en disolución en vez de sostener un plegamiento, lo que es normal y no un defecto; nuestra nota sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a> cubre por qué.</p>
        <p>El tamaño moldea además el aspecto de un vial. Unos pocos miligramos de material liofilizado pueden quedar en una traza apenas visible en la pared del vidrio, que es una propiedad de <a href="article/lyophilization-freeze-drying/">cómo funciona el secado</a>.</p>

        <h2>Dieciséis residuos es una síntesis corta</h2>
        <p>A esta longitud la <a href="article/peptide-synthesis/">síntesis en fase sólida</a> es directa: dieciséis ciclos de acoplamiento, sin residuos inusuales, sin paso de acilación. El compuesto es bastante más sencillo de fabricar que los péptidos acilados de cuarenta residuos de este mismo catálogo, y el perfil de impurezas es proporcionalmente más simple.</p>
        <p>Las secuencias de deleción siguen siendo la impureza a vigilar. En una cadena de dieciséis residuos, uno que falte es un cambio proporcionalmente mayor que en una de cuarenta, lo que ayuda a que un método de pureza lo resuelva.</p>

        <h2>Las metioninas son el punto de manejo</h2>
        <p>La metionina se oxida. La reacción añade un oxígeno, unos dieciséis daltons, y produce una especie que una <a href="article/mass-spectrometry-peptide-research/">medición de masa</a> separa limpiamente del péptido intacto. Con dos metioninas son posibles tanto una forma mono como una dioxidada.</p>
        <p>La consecuencia práctica es corriente y merece respetarse: mantener el material seco, fresco y lejos de la luz, y dejar que un vial frío alcance la temperatura ambiente antes de abrirlo para que no se forme condensación por dentro. Nuestra guía de <a href="article/how-to-store-research-peptides/">conservación</a> cubre las rutas de degradación en detalle.</p>

        <h2>Qué establece la verificación</h2>
        <p>La pureza por <a href="article/high-performance-liquid-chromatography-hplc/">cromatografía</a> reporta qué proporción del material detectado es el objetivo. La identidad por espectrometría de masas compara la masa medida contra la calculada a partir de la secuencia, y a unos 2.175 daltons la diferencia entre masa monoisotópica y promedio es pequeña pero no nula, así que el criterio usado pertenece al documento.</p>
        <p>Ambas cifras, ligadas a un número de lote, son lo que reporta un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> y lo que se puede <a href="verify/">comprobar</a> contra un vial.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research, incluido el MOTS-c, son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es el MOTS-c?",
          "a": "Un péptido corto codificado por un marco de lectura abierto dentro del gen del ARN ribosómico 12S mitocondrial, y no por ADN nuclear. Su fórmula es C101H152N28O22S2 y su peso molecular unos 2.175 g/mol."
        },
        {
          "q": "¿Por qué es notable su origen mitocondrial?",
          "a": "El genoma mitocondrial se trató mucho tiempo como codificante solo de una lista corta de componentes respiratorios, y no se esperaba que sus marcos de lectura cortos dieran péptidos funcionales. Identificar uno que sí lo hace implicaba toda una clase."
        },
        {
          "q": "¿Qué examina la literatura?",
          "a": "El trabajo mecanístico ha reportado traslado al núcleo bajo estrés metabólico y ha estudiado el péptido en el contexto de la expresión génica, y trabajo posterior examinó su regulación en ejercicio y edad en sistemas modelo. Son observaciones de laboratorio y de modelos."
        },
        {
          "q": "¿Es difícil de sintetizar?",
          "a": "Menos que la mayoría de compuestos de este catálogo. Dieciséis ciclos de acoplamiento, sin residuos inusuales y sin paso de acilación lo hacen una síntesis en fase sólida directa, con un perfil de impurezas proporcionalmente más simple."
        },
        {
          "q": "¿Por qué importan sus dos metioninas al conservarlo?",
          "a": "La metionina se oxida y añade unos dieciséis daltons por residuo, y con dos son posibles tanto la forma mono como la dioxidada. Mantener el material seco, fresco y lejos de la luz limita la reacción."
        },
        {
          "q": "¿La espectrometría de masas detecta el MOTS-c oxidado?",
          "a": "Sí. Cada oxidación añade unos dieciséis daltons, una diferencia que una medición de masa resuelve limpiamente frente al péptido intacto."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'how-to-store-research-peptides': {
      title: 'Conservar péptidos de investigación: vial seco frente a disolución',
      metaTitle: 'Conservar péptidos: el polvo seco aguanta, la disolución no',
      metaDescription: 'Por qué el estado seco es el estable, las cuatro rutas que degradan un péptido, y por qué los ciclos de temperatura pesan más que los días transcurridos.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Por qué el polvo seco perdona y la disolución no, y qué cuenta de verdad en el tránsito.',
      imageAlt: 'El agua como reactivo y como movilidad, y las cuatro rutas por las que un péptido se degrada.',
      body: `
        <p class="lead">Un lote puede ser puro, estar correctamente identificado y venir bien documentado, y aun así no valer nada cuando se use. Ahí es donde entra la conservación, y se reduce a una distinción: un péptido seco y uno disuelto son dos situaciones distintas, gobernadas por reglas distintas.</p>

        <h2>Por qué la forma seca es la estable</h2>
        <p>El agua no es un espectador neutro. Participa en las reacciones que descomponen un péptido, y da a las moléculas la movilidad necesaria para alcanzarse y reaccionar. Retirarla por <a href="article/lyophilization-freeze-drying/">liofilización</a> retira las dos cosas.</p>
        <p>La parte de la movilidad es la que se pasa por alto. Una formulación bien secada es un sólido amorfo, y por debajo de cierta temperatura ese sólido se comporta como un vidrio en el que el movimiento molecular está prácticamente detenido. El agua absorbida baja la temperatura a la que ese vidrio se ablanda, así que un polvo que ha tomado humedad no está más húmedo y ya: se ha convertido en un sistema donde las cosas pueden moverse y por tanto reaccionar. <a class="cite" href="https://doi.org/10.1023/A:1018941810744" target="_blank" rel="noopener nofollow">(Referencia: Hancock y Zografi, 1994)</a></p>
        <p>Esa es la razón de fondo de que la humedad sea el enemigo principal, y de que el contenido de agua aparezca como cifra en un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> completo.</p>

        <h2>Qué se degrada</h2>
        <p>La degradación no es un proceso vago. Unas pocas rutas químicas concretas dan cuenta de casi toda, y conocerlas explica cada consejo de conservación.</p>
        <ul>
          <li><b>Desamidación.</b> Los residuos de asparagina y glutamina pierden su grupo amida y pasan a formas ácidas, a veces a través de un intermedio cíclico que además puede invertir la configuración del residuo. Es la ruta más común en agua, depende mucho del pH, y cambia la masa en torno a un dalton. <a class="cite" href="https://doi.org/10.1073/pnas.98.3.944" target="_blank" rel="noopener nofollow">(Referencia: Robinson y Robinson, 2001)</a></li>
          <li><b>Oxidación.</b> Metionina, cisteína y triptófano son los residuos vulnerables. El oxígeno, la luz y trazas de metales la aceleran.</li>
          <li><b>Hidrólisis.</b> El propio esqueleto se puede cortar, y algunos pares de residuos son mucho más susceptibles que otros.</li>
          <li><b>Agregación.</b> Las moléculas se asocian en especies que ya no se disuelven bien. A diferencia de las otras es física y no química, así que la masa no cambia y solo algunos métodos la ven.</li>
        </ul>
        <p>Estas rutas están bien caracterizadas. <a class="cite" href="https://doi.org/10.1002/bit.260480511" target="_blank" rel="noopener nofollow">(Referencia: Li et al., 1995)</a> <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Referencia: Manning et al., 2010)</a></p>

        <h2>El problema de la condensación</h2>
        <p>Es el error de manejo más común y el más fácil de evitar. Un vial sacado del frío está más frío que la sala, así que la humedad del aire condensa sobre él y dentro de él en cuanto se abre. El agua entra directa al polvo.</p>
        <p>Dejar que un vial frío alcance la temperatura ambiente antes de abrirlo no cuesta nada y elimina el problema por completo. En un clima húmedo importa más, no menos.</p>

        <h2>Temperatura, y por qué los ciclos son peores que el calor</h2>
        <p>Las velocidades de reacción suben con la temperatura, así que guardar más frío ralentiza todas las rutas de arriba. Lo menos evidente es que mover el material repetidamente entre temperaturas puede hacer más daño que mantenerlo a una temperatura estable algo más alta. Cada ciclo es otra oportunidad de condensación y otro paso por el rango en el que la matriz seca se ablanda.</p>
        <p>Sacar un vial una vez y dejarlo fuera suele ser peor. Sacarlo, devolverlo y repetir, peor todavía.</p>

        <h2>La luz</h2>
        <p>La luz impulsa la oxidación, sobre todo la de los residuos aromáticos. Basta con viales ámbar y una caja cerrada; no hace falta nada elaborado. Es la variable que más se ignora porque su efecto es invisible hasta que lo revela un análisis.</p>

        <h2>Qué hace y qué no hace el tránsito</h2>
        <p>Un material que ha pasado semanas moviéndose entre bodegas y vehículos no ha envejecido sin más. Ha atravesado una serie de oscilaciones de temperatura y humedad. La cuenta que importa es cuántos de esos ciclos atravesó y de qué amplitud fue cada uno.</p>
        <p>Un vial seco y bien sellado es genuinamente robusto y tolera un viaje razonable. Lo que tolera peor es calentarse y enfriarse repetidamente en aire húmedo con un sello que no es el que debería. Es una propiedad del material y no una afirmación sobre la logística de nadie: la química de arriba no distingue quién movió la caja, solo qué le pasó a la caja.</p>

        <h2>En disolución el reloj se acelera</h2>
        <p>Disolver el material devuelve todo lo que el secado quitó. Una degradación que tardaba meses en el estado seco puede tardar días. El pH de la disolución influye directamente, porque las velocidades de desamidación dependen de él, y eso es parte de por qué el <a href="article/bacteriostatic-water-usp-specification/">agua bacteriostática</a> se sitúa donde se sitúa en la escala de pH.</p>
        <p>Una disolución es además un envase que se ha abierto, así que la refrigeración y la protección de la luz dejan de ser opcionales. Anotar la fecha no es pulcritud: es la única forma de saber después con qué se está trabajando.</p>
        <p>Una cosa más conviene decirla con claridad, porque provoca alarmas innecesarias: a las masas que se suelen despachar, el material seco puede ser una película fina, unas escamas en el vidrio, o no ser visible en absoluto. Un vial que parece vacío normalmente no ha perdido nada. La apariencia es una propiedad de cómo salió el secado y de si había un <a href="article/excipients-in-peptides/">agente de relleno</a>, no una medida del contenido.</p>

        <h2>La etiqueta manda</h2>
        <p>Todo lo anterior es el caso general. Las condiciones de un compuesto concreto pertenecen a su etiqueta y a su certificado, y esas instrucciones mandan sobre cualquier regla aproximada, incluida esta. Algunas secuencias tienen requisitos propios. Si quieres confirmar que un vial es auténtico antes de fiarte de él, comprueba su <a href="verify/">número de lote</a>.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad. Esta guía describe manejo de laboratorio únicamente.</p>
      `,
      faq: [
        {
          "q": "¿Por qué un péptido liofilizado es más estable que una disolución?",
          "a": "Porque el agua participa en las reacciones que lo descomponen y da a las moléculas la movilidad para reaccionar. Retirarla retira las dos cosas. Una formulación bien secada se comporta como un vidrio en el que el movimiento molecular está prácticamente detenido."
        },
        {
          "q": "¿Por qué importa tanto la humedad?",
          "a": "El agua absorbida baja la temperatura a la que la matriz seca se ablanda. Un polvo que ha tomado humedad no está solo más húmedo: se ha convertido en un sistema donde las moléculas pueden moverse y reaccionar. Es también por lo que el contenido de agua aparece en un certificado completo."
        },
        {
          "q": "¿Por qué hay que dejar templar un vial frío antes de abrirlo?",
          "a": "Porque está más frío que la sala, así que la humedad del aire condensa sobre él y dentro de él al abrirlo, y esa agua entra al polvo. Dejar que alcance la temperatura ambiente elimina el problema por completo."
        },
        {
          "q": "¿Qué reacciones degradan un péptido?",
          "a": "Sobre todo desamidación de asparagina y glutamina, oxidación de metionina, cisteína y triptófano, hidrólisis del esqueleto, y agregación. Las tres primeras cambian la masa; la agregación es física, así que la masa no cambia y solo algunos métodos la detectan."
        },
        {
          "q": "¿Los ciclos de temperatura son peores que el calor estable?",
          "a": "Pueden serlo. Cada ciclo es otra oportunidad de condensación y otro paso por el rango en el que la matriz seca se ablanda. Sacar un vial y devolverlo repetidamente suele ser peor que una condición estable."
        },
        {
          "q": "¿La etiqueta manda sobre las reglas generales?",
          "a": "Sí. Las condiciones de un compuesto concreto pertenecen a su etiqueta y a su certificado de análisis, y esas instrucciones tienen prioridad sobre cualquier regla aproximada."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'endotoxins-in-research-peptides': {
      title: 'Endotoxinas: cuándo debe reportarlas el certificado',
      metaTitle: 'Endotoxinas en péptidos: cuándo se miden y por qué aparte',
      metaDescription: 'Qué es una endotoxina, por qué estéril no es lo mismo que libre de endotoxina, y por qué una cifra de pureza no puede detectarla.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Una tercera medida de calidad, aparte de la pureza y la identidad, y el ensayo que la produce.',
      imageAlt: 'Por qué estéril no es libre de endotoxina y por qué la pureza no la ve.',
      body: `
        <p class="lead">Un certificado que reporta pureza e identidad ha respondido dos preguntas sobre el péptido. El contenido de endotoxina responde una tercera, sobre algo que los otros dos métodos no están construidos para ver, y solo aparece cuando el trabajo previsto es sensible a ello.</p>

        <h2>Qué es una endotoxina</h2>
        <p>El término nombra una molécula concreta: el lipopolisacárido, un componente de la membrana externa de las bacterias gramnegativas. Tiene una porción lipídica anclada en la membrana y una cadena de azúcares que se extiende hacia fuera, y la porción lipídica es la responsable de su actividad biológica. <a class="cite" href="https://doi.org/10.1146/annurev.biochem.71.110601.135414" target="_blank" rel="noopener nofollow">(Referencia: Raetz y Whitfield, 2002)</a></p>
        <p>Dos propiedades la convierten en un problema práctico. La sueltan las bacterias vivas y se libera cuando mueren, así que retirar el organismo no retira la molécula. Y es mucho más robusta que la bacteria: condiciones que esterilizan una disolución dejan la endotoxina intacta.</p>

        <h2>Por qué sobrevive a tanto</h2>
        <p>La robustez tiene explicación estructural. El lipopolisacárido no es una proteína, así que no tiene estructura plegada que desnaturalizar, y los enlaces que lo sostienen son los ordinarios de un lípido y una cadena de azúcares. El calor que despliega y destruye una proteína lo deja en gran medida intacto, y hace falta un tratamiento bastante más duro, calor seco sostenido en vez de las condiciones habituales de esterilización, para descomponerlo.</p>
        <p>Además se agrega en agua, formando ensamblajes en vez de disolverse como moléculas sueltas. Ese comportamiento afecta a lo fácil que resulta retirarlo por filtración y explica por qué un filtro que retiene bacterias no retiene de forma fiable lo que estas dejaron atrás.</p>

        <h2>Estéril y libre de endotoxina son afirmaciones distintas</h2>
        <p>La esterilidad trata de si hay organismos viables. El contenido de endotoxina trata de si hay una molécula bacteriana presente. Una disolución puede ser estéril y llevar una carga de endotoxina significativa, porque la esterilización mató la fuente sin destruir lo que dejó.</p>
        <p>Quien trata las dos cosas como intercambiables está haciendo una sustitución que la química no sostiene.</p>

        <h2>Por qué la pureza no la detecta</h2>
        <p>Una cifra de pureza <a href="article/high-performance-liquid-chromatography-hplc/">cromatográfica</a> mide qué proporción de los picos detectados corresponde al péptido buscado. La endotoxina no es un péptido, no se comporta como tal en una columna de fase reversa, y no tiene absorbancia útil a las longitudes de onda que se usan para detectar péptidos. No aporta nada al total, así que no puede bajar el porcentaje.</p>
        <p>La <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> no está mejor situada. Está montada para confirmar la masa de la molécula pretendida, no para inventariar todo lo demás del vial. Un lote puede ser 99 por ciento puro, estar correctamente identificado, y llevar endotoxina a un nivel que arruinaría un experimento.</p>

        <h2>Cómo se mide</h2>
        <p>La endotoxina se cuantifica con su propio ensayo, basado en una reacción de coagulación de células sanguíneas de cangrejo herradura que la molécula dispara. La reacción es lo bastante sensible como para detectar cantidades muy pequeñas, y los resultados se reportan en unidades de endotoxina por mililitro o por miligramo. <a class="cite" href="https://doi.org/10.1177/096805199400100407" target="_blank" rel="noopener nofollow">(Referencia: Novitsky, 1994)</a></p>
        <p>Una unidad de endotoxina se define contra un patrón de referencia y no como una masa, cosa que conviene saber al comparar cifras: la unidad refleja actividad en el ensayo.</p>

        <h2>Evitarla es más fácil que quitarla</h2>
        <p>Retirar endotoxina de una preparación terminada es difícil, porque la molécula se pega a las superficies y no se parece a nada que una purificación de péptidos esté diseñada para separar. Controlarla aguas arriba es la vía práctica: agua libre de endotoxina, material de vidrio limpio, y un manejo que no introduzca bacterias de entrada.</p>
        <p>La misma lógica aplica después de que el vial salga del proveedor. Un lote medido como bajo en el punto de fabricación puede recoger contaminación del agua con que se disuelva, que es una razón más para prestar atención a la calidad de ese agua. Nuestra nota sobre el <a href="article/bacteriostatic-water-usp-specification/">agua bacteriostática</a> cubre qué contiene el fluido.</p>

        <h2>Cuándo importa y cuándo no</h2>
        <p>La respuesta depende por completo del experimento. El trabajo con células cultivadas, y en particular con células inmunitarias, es el caso clásico: esas células responden a la endotoxina, así que un reactivo contaminado produce una respuesta que parece un efecto del compuesto en estudio. Un resultado aparente puede ser un artefacto del vial y no de la molécula.</p>
        <p>Para una comparación analítica, una medición de unión en un sistema sin células, o un experimento de química, la endotoxina suele ser irrelevante. Por eso la línea aparece en unos certificados y en otros no, y por eso su ausencia de un documento no es automáticamente una carencia.</p>

        <h2>De dónde viene</h2>
        <p>Un péptido sintético hecho por <a href="article/peptide-synthesis/">síntesis en fase sólida</a> no tiene paso bacteriano, así que el compuesto en sí no es una fuente. La contaminación llega de todo lo que lo rodea: agua, tampones, material de vidrio, resinas y manipulación. El agua es la vía más común, porque las bacterias crecen en ella con facilidad y dejan sus membranas al morir.</p>
        <p>La implicación práctica es que el contenido de endotoxina es una propiedad del lote y de su manejo, no de la secuencia, y dos lotes de un mismo compuesto pueden diferir.</p>

        <h2>Cómo leer la línea de un certificado</h2>
        <p>Una entrada útil indica un número, una unidad y un método. Una afirmación sin número adjunto dice menos de lo que aparenta, y un límite no es una medición: «por debajo de 1 EU/mg» reporta un umbral, mientras que un valor medido reporta lo que se encontró.</p>
        <p>El mismo principio recorre cada línea de un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a>: una cifra atada a un método con nombre y a un lote con nombre es un resultado, y cualquier otra cosa es una afirmación. El número de lote es lo que conecta ambos, y se puede <a href="verify/">comprobar</a>. Cuando la endotoxina no se ha medido para un lote, la descripción honesta es que no se midió, no que el material esté libre de ella.</p>
      `,
      faq: [
        {
          "q": "¿Qué son las endotoxinas?",
          "a": "Moléculas de lipopolisacárido de la membrana externa de bacterias gramnegativas. La porción lipídica lleva la actividad biológica. Las sueltan las bacterias vivas y se liberan al morir, así que retirar el organismo no las retira."
        },
        {
          "q": "¿Una disolución estéril está libre de endotoxina?",
          "a": "No. Estéril significa que no hay organismos viables. La endotoxina es una molécula que sobrevive a condiciones que matan bacterias, así que una disolución estéril puede llevar una carga significativa."
        },
        {
          "q": "¿Por qué un resultado de pureza por HPLC no detecta endotoxina?",
          "a": "Porque no es un péptido. No se comporta como tal en una columna de fase reversa y no tiene absorbancia útil a las longitudes de onda usadas para detectar péptidos, así que no aporta nada a las áreas de pico que forman el porcentaje."
        },
        {
          "q": "¿Cómo se mide la endotoxina?",
          "a": "Con un ensayo dedicado basado en una reacción de coagulación de células sanguíneas de cangrejo herradura que la molécula dispara. Los resultados se reportan en unidades de endotoxina, definidas contra un patrón de referencia y no como una masa."
        },
        {
          "q": "¿Cuándo importa el contenido de endotoxina?",
          "a": "Sobre todo en trabajo con células cultivadas, especialmente inmunitarias, que responden a ella. Un reactivo contaminado puede producir una respuesta que parece un efecto del compuesto estudiado. Para trabajo sin células o puramente analítico suele ser irrelevante."
        },
        {
          "q": "¿De dónde viene la endotoxina de un péptido sintético?",
          "a": "No de la síntesis, que no tiene paso bacteriano. Llega del agua, los tampones, el material de vidrio, las resinas y la manipulación, con el agua como vía más común. Es por tanto una propiedad del lote y su manejo, no de la secuencia."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'peptide-length-terminology': {
      title: 'Di, tri, oligo, poli: cómo se nombra la longitud de un péptido',
      metaTitle: 'Longitud de un péptido: residuos, prefijos y el límite',
      metaDescription: 'Residuo no es aminoácido: prefijos, dónde acaba un péptido y empieza una proteína, y por qué la dirección de la secuencia es parte de su identidad.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Un vocabulario que parece una clasificación y funciona como un conjunto de costumbres.',
      imageAlt: 'Residuos, prefijos y la convención de los cincuenta residuos que nada impone.',
      body: `
        <p class="lead">Dipéptido, oligopéptido, polipéptido, proteína. El vocabulario de longitud parece una clasificación y se comporta como un conjunto de costumbres. Saber dónde las convenciones son firmes y dónde son laxas evita leer precisión en una palabra que no la lleva.</p>

        <h2>Residuo, no aminoácido</h2>
        <p>Lo primero que la terminología acierta merece decirse. Una cadena se cuenta en residuos, y un residuo es lo que queda de un aminoácido después de formarse el enlace: la molécula libre menos el agua que retira la condensación. Un tripéptido contiene tres residuos, que no es lo mismo que contener tres aminoácidos.</p>
        <p>La distinción es aritmética tanto como pedante. Un residuo pesa unos dieciocho menos que el aminoácido del que vino, así que contar el equivocado desvía un cálculo de <a href="article/molecular-weight-of-peptides/">peso molecular</a> en dieciocho por posición.</p>

        <h2>Los prefijos de conteo</h2>
        <p>Las cadenas cortas llevan prefijos numéricos griegos: dipéptido para dos residuos, tripéptido para tres, tetrapéptido para cuatro, y así. Son inequívocos, y las convenciones de nomenclatura de aminoácidos y péptidos las fija formalmente la comisión conjunta de IUPAC e IUB. <a class="cite" href="https://doi.org/10.1042/bj2190345" target="_blank" rel="noopener nofollow">(Referencia: IUPAC-IUB, 1984)</a></p>
        <p>Pasados unos diez, los prefijos dejan de ser útiles y toman el relevo dos palabras más vagas. Oligopéptido describe una cadena corta, por convención hasta unos diez o veinte residuos. Polipéptido describe una larga. Ninguna tiene una frontera que nadie haga cumplir.</p>

        <h2>Códigos de una y de tres letras</h2>
        <p>Las secuencias se escriben de dos maneras. El código de tres letras deletrea cada residuo con una abreviatura, Gly-His-Lys, y el de una letra lo comprime a GHK. Las secuencias cortas suelen aparecer en forma de tres letras porque se lee en voz alta sin ambigüedad; las largas, en una letra, porque la versión de tres se vuelve inmanejable.</p>
        <p>Los códigos de una letra no son todos iniciales, porque varios residuos empiezan por la misma letra y solo uno puede quedársela. Por eso el triptófano es W y la asparagina es N. Un nombre de compuesto construido con códigos de una letra, como lo es GHK-Cu, está citando una secuencia y no abreviando una palabra más larga.</p>

        <h2>Residuos fuera del set estándar</h2>
        <p>La química no se limita a los veinte residuos que usa la biología, y una secuencia sintética puede contener unidades que no tienen código de una letra. Esas aparecen en forma de tres letras con sus propias abreviaturas, y los residuos en configuración D se marcan como tales porque la imagen especular es un compuesto distinto con masa idéntica.</p>
        <p>Una secuencia escrita con esos residuos es por tanto más larga de enunciar y más informativa. Nuestra nota sobre la <a href="article/what-is-ipamorelin/">ipamorelina</a> cubre un pentapéptido en el que tres de los cinco residuos quedan fuera del set estándar.</p>

        <h2>Dónde acaba el péptido y empieza la proteína</h2>
        <p>La convención habitual pone la raya alrededor de cincuenta residuos. Ahí no ocurre nada químico. El mismo enlace une el residuo cincuenta y uno que unió el dos, y una cadena no adquiere una propiedad nueva por cruzar una cuenta.</p>
        <p>Lo que cambia a lo largo de ese rango es el comportamiento. Las cadenas cortas tienden a quedarse flexibles en disolución, mientras que las largas tienen suficientes interacciones internas para sostener un plegamiento estable. La convención es un marcador aproximado de ese cambio, y se aplica sin consistencia: la misma molécula es un péptido en un artículo y una proteína pequeña en el siguiente. Nuestra nota sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a> cubre la distinción de fondo.</p>

        <h2>Dirección y numeración</h2>
        <p>Una secuencia se escribe y se numera del extremo amino al carboxilo. El residuo 1 es el del extremo amino. No es decoración arbitraria: leer una secuencia al revés produce una molécula distinta que, en la mayoría de los casos, tiene exactamente la misma masa, así que la dirección es parte de la identidad y una medición de masa no detecta el error.</p>
        <p>La <a href="article/peptide-synthesis/">síntesis química</a> corre al revés, construyendo del extremo carboxilo hacia el amino, que es lo contrario de como trabaja un ribosoma. La numeración sigue a la secuencia, no al orden de ensamblaje.</p>

        <h2>Notación de fragmentos</h2>
        <p>Las hormonas cortadas de un precursor más largo llevan un rango numérico que indica qué parte del padre son. Una notación como 7-36 significa los residuos siete a treinta y seis en la numeración del precursor, y una misma hormona puede existir como más de un fragmento.</p>
        <p>A veces sigue un sufijo, casi siempre para marcar que la cadena termina en amida y no en ácido libre. Ese final cambia la fórmula y la masa en torno a un dalton, así que la notación está citando algo medible. Nuestra nota sobre las <a href="article/what-are-incretins/">incretinas</a> cubre un caso donde esto importa.</p>
        <p>La numeración del precursor además sobrevive al corte. Un fragmento conserva los números que tenía en el padre, así que su primer residuo rara vez es el residuo 1, y dos artículos que describen la misma molécula pueden parecer discrepar cuando uno numera desde el precursor y el otro desde el fragmento.</p>

        <h2>Palabras que describen forma, no longitud</h2>
        <p>Algunos términos que aparecen en la misma frase que una longitud describen otra cosa. Cíclico dice que la cadena está cerrada en anillo, lo que cambia la masa por el agua perdida al cerrarla; ver <a href="article/cyclic-vs-linear-peptides/">péptidos cíclicos y lineales</a>. Ramificado dice que una cadena lateral lleva otra cadena. Ninguno es una longitud.</p>
        <p>Conjugado es otra palabra de esa categoría. Dice que algo va unido a la cadena, un ácido graso o un marcador, sin decir dónde ni cuánto, y la unión cambia la masa en lo que pese.</p>
        <p>Peptidomimético va más lejos y describe algo que no es un péptido en absoluto, construido para presentar una forma parecida sin el mismo esqueleto.</p>

        <h2>Por qué esto llega a una especificación</h2>
        <p>Una especificación que dice tripéptido está indicando la cuenta, lo que fija el rango de masa esperado y dice algo de cómo se fabricó el material. Una cadena de tres residuos son tres ciclos de acoplamiento; una de cuarenta son cuarenta, con proporcionalmente más ocasiones para una secuencia de deleción que un método de pureza tiene luego que resolver.</p>
        <p>El vocabulario describe la molécula. Lo que hay en el vial sale de las mediciones del <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> y de un lote que puedes <a href="verify/">comprobar</a>.</p>
      `,
      faq: [
        {
          "q": "¿Qué diferencia hay entre un residuo y un aminoácido?",
          "a": "Un residuo es lo que queda de un aminoácido tras formarse el enlace peptídico, es decir la molécula libre menos un agua. Un residuo pesa por tanto unos dieciocho menos, y las longitudes de cadena se cuentan en residuos."
        },
        {
          "q": "¿Qué significan dipéptido, oligopéptido y polipéptido?",
          "a": "Dipéptido y tripéptido dan cuentas exactas de dos y tres residuos. Oligopéptido significa cadena corta, por convención hasta unos diez o veinte, y polipéptido significa cadena larga. Los dos últimos no tienen frontera impuesta."
        },
        {
          "q": "¿Dónde está la raya entre péptido y proteína?",
          "a": "Por convención alrededor de cincuenta residuos, aunque ahí no ocurre nada químico. Lo que cambia en ese rango es si la cadena tiene suficientes interacciones internas para sostener un plegamiento estable, y la convención se aplica sin consistencia."
        },
        {
          "q": "¿En qué dirección se escribe una secuencia?",
          "a": "Del extremo amino al carboxilo, con el residuo 1 en el extremo amino. Leerla al revés da una molécula distinta que normalmente tiene la misma masa, así que la dirección es parte de la identidad y la masa no detecta el error."
        },
        {
          "q": "¿Qué significa una notación como 7-36?",
          "a": "Que el péptido son los residuos siete a treinta y seis de un precursor más largo, en la numeración del precursor. Suele seguir un sufijo para marcar una amida en el extremo carboxilo, que cambia la masa en torno a un dalton."
        },
        {
          "q": "¿Cíclico es un término de longitud?",
          "a": "No. Describe forma: la cadena está cerrada en anillo, lo que cambia la masa por el agua perdida al cerrarla. Ramificado y peptidomimético describen igualmente estructura y no longitud."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'cyclic-vs-linear-peptides': {
      title: 'Péptidos cíclicos y lineales: por qué el anillo lo cambia todo',
      metaTitle: 'Cíclicos y lineales: los 18 daltons del cierre y qué prueban',
      metaDescription: 'Tres formas de cerrar un anillo, cuánto cambia la masa, qué gana la molécula con la restricción y qué no puede resolver una sola medición de masa.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Cerrar una cadena sobre sí misma suena cosmético y no lo es.',
      imageAlt: 'Tres formas de cerrar un anillo y lo que la masa sí y no resuelve.',
      body: `
        <p class="lead">Un péptido cíclico es una cadena unida consigo misma. El cambio suena cosmético y no lo es: cerrar el anillo altera la masa, la estabilidad, el comportamiento en columna, y lo que una medición de identidad puede y no puede resolver.</p>

        <h2>Tres formas de cerrar un anillo</h2>
        <ul>
          <li><b>De cabeza a cola.</b> El extremo amino se une al carboxilo, dejando un esqueleto continuo sin extremos libres.</li>
          <li><b>De cadena lateral a cadena lateral.</b> Se unen dos cadenas laterales separadas por varias posiciones, casi siempre como un lactama entre una amina de una y un carboxilo de otra. El esqueleto conserva sus extremos; el lazo queda dentro de la molécula.</li>
          <li><b>Disulfuro.</b> Dos cadenas laterales de cisteína se oxidan juntas. Esta es reversible, y eso importa más abajo.</li>
        </ul>
        <p>Los péptidos cíclicos de este catálogo, como el <a href="article/what-is-pt-141/">PT-141</a>, usan la vía del lactama de cadena lateral. Un lactama es un enlace amida corriente, del mismo tipo que une el esqueleto, construido en otro sitio.</p>

        <h2>La masa cambia, y en una cantidad conocida</h2>
        <p>Unir una amina a un carboxilo libera un agua, así que un péptido cerrado por lactama o de cabeza a cola pesa unos dieciocho daltons menos que el precursor lineal del que salió. Un disulfuro es distinto: retira dos hidrógenos, unos dos daltons.</p>
        <p>Las dos diferencias son fáciles de medir, así que una comprobación de masa confirma que la ciclación ocurrió. Esa es la parte que una <a href="article/mass-spectrometry-peptide-research/">medición de masa</a> resuelve limpiamente.</p>

        <h2>Lo que no resuelve</h2>
        <p>Si más de un par de cadenas laterales podía haber reaccionado, todos los productos posibles tienen la misma fórmula y la misma masa. Una sola medición de masa no dice dónde se cerró el anillo. Distinguir las alternativas exige fragmentar la molécula y leer los pedazos, que es lo que aporta la espectrometría de masas en tándem.</p>
        <p>Por eso un certificado de péptido cíclico lleva más carga de la que aparenta cuando reporta una masa coincidente. El número responde una pregunta real, y no todas.</p>

        <h2>Qué compra la restricción</h2>
        <p>Una cadena lineal explora un número enorme de formas. Cerrarla elimina la mayoría, así que la molécula pasa el tiempo en un conjunto más estrecho de conformaciones. Ese es el objetivo de fabricarla: una forma restringida es una forma definida.</p>
        <p>Quitar los extremos de cadena tiene un segundo efecto. Las enzimas que degradan péptidos royendo hacia dentro desde un extremo libre no tienen de dónde agarrar en un ciclo de cabeza a cola, así que los péptidos cíclicos suelen resistir mejor esa vía. La estrategia está bien documentada en el campo. <a class="cite" href="https://doi.org/10.1038/nchem.1062" target="_blank" rel="noopener nofollow">(Referencia: White y Yudin, 2011)</a></p>
        <p>La restricción fue además el movimiento de diseño que produjo los análogos potentes de melanocortina de finales de los ochenta, de donde varios compuestos de esta familia heredan su estructura. <a class="cite" href="https://doi.org/10.1021/ja00191a044" target="_blank" rel="noopener nofollow">(Referencia: Al-Obeidi et al., 1989)</a></p>

        <h2>El tamaño fija la dificultad</h2>
        <p>No todos los anillos son igual de fáciles de cerrar. Los ciclos muy pequeños tensionan los ángulos de enlace, y los muy grandes dan a los dos extremos demasiado espacio para encontrarse, así que los extremos pasan el tiempo separados. Los tamaños intermedios cierran con más facilidad, y un químico que elige dónde poner un puente está eligiendo en parte un tamaño de anillo que coopere.</p>
        <p>La posición del puente decide además cuánta cadena queda dentro del lazo. Un puente entre los residuos dos y siete restringe una porción distinta de la molécula que uno entre el uno y el ocho, aunque ambos produzcan un péptido cíclico por la misma química. <a class="cite" href="https://doi.org/10.1038/nchem.1062" target="_blank" rel="noopener nofollow">(Referencia: White y Yudin, 2011)</a></p>

        <h2>Parcialmente cíclico es una categoría real</h2>
        <p>Una molécula puede llevar un anillo y conservar extremos libres, que es lo que produce un puente de cadena lateral. Las descripciones a veces llaman a esto cíclico sin matizar, y la diferencia importa: un ciclo de cabeza a cola no tiene extremo del que tirar para una enzima, mientras que un puente de cadena lateral deja los dos expuestos.</p>
        <p>Leyendo una especificación, la pregunta útil es qué enlace cierra el anillo, no si aparece la palabra cíclico sino qué átomos se unieron.</p>

        <h2>La naturaleza también lo hace</h2>
        <p>Los péptidos cíclicos no son solo un truco de laboratorio. Las plantas fabrican péptidos cíclicos de cabeza a cola con disulfuros internos que resisten de forma inusual al calor y a las enzimas, y esos productos naturales se estudian en parte como evidencia de cuánta estabilidad puede aportar la topología. <a class="cite" href="https://doi.org/10.1016/s0041-0101(01)00129-5" target="_blank" rel="noopener nofollow">(Referencia: Craik et al., 2001)</a></p>

        <h2>Fabricar uno es más difícil que fabricar una cadena</h2>
        <p>La secuencia lineal es <a href="article/peptide-synthesis/">síntesis en fase sólida</a> corriente. El cierre es un paso extra con su propio rendimiento, y compite con una reacción no deseada: a concentración alta, las cadenas se unen entre sí en vez de cerrarse sobre sí mismas, produciendo dímeros y especies mayores.</p>
        <p>Dos enfoques lo manejan. Cerrar el anillo con la cadena todavía unida a la resina mantiene las cadenas separadas físicamente, así que cada una tiene más probabilidad de encontrar su propio otro extremo. Cerrarlo en disolución consigue el mismo efecto trabajando diluido, lo que significa volúmenes grandes para poco producto. En cualquier caso, lo que no cicló sigue presente cuando empieza la purificación. <a class="cite" href="https://doi.org/10.1038/nchem.1062" target="_blank" rel="noopener nofollow">(Referencia: White y Yudin, 2011)</a></p>

        <h2>En columna se comportan distinto</h2>
        <p>Una molécula restringida presenta una superficie distinta de la de la cadena abierta, así que el tiempo de retención en una <a href="article/high-performance-liquid-chromatography-hplc/">columna de fase reversa</a> no es predecible solo a partir de la secuencia. El precursor sin ciclar y el producto suelen separarse, lo que es útil, porque significa que la medición de pureza ve el fallo.</p>

        <h2>Cómo leer una especificación</h2>
        <p>Una especificación que dice cíclico debería decir cómo: de cabeza a cola, un puente de cadena lateral con nombre, o un disulfuro. Los tres dan masas y estabilidades distintas, y un disulfuro se puede reducir y reabrir mientras que un lactama no. Diga lo que diga, el material lo establece el <a href="article/how-to-read-a-certificate-of-analysis/">certificado</a> y un lote que puedes <a href="verify/">comprobar</a>.</p>
        <p>La conservación sigue la misma lógica que cualquier péptido seco, con un añadido: un compuesto cerrado por disulfuro debe mantenerse lejos de condiciones que lo reduzcan, porque el anillo dura lo que dure el enlace que lo sujeta. Nuestra guía de <a href="article/how-to-store-research-peptides/">conservación</a> cubre el caso general.</p>
      `,
      faq: [
        {
          "q": "¿Qué hace cíclico a un péptido?",
          "a": "Que la cadena se une consigo misma: extremo amino con carboxilo, una cadena lateral con otra, o dos cisteínas oxidadas en un disulfuro. Cada vía da una estructura distinta y un cambio de masa distinto."
        },
        {
          "q": "¿Cuánto cambia la masa al ciclar?",
          "a": "Unir una amina a un carboxilo libera un agua, así que el producto es unos dieciocho daltons más ligero que el precursor lineal. Un disulfuro en cambio retira dos hidrógenos, unos dos daltons."
        },
        {
          "q": "¿La espectrometría de masas confirma dónde cicló?",
          "a": "No con una sola medición. Si más de un par de cadenas laterales podía reaccionar, todos los productos tienen la misma fórmula y masa. Separarlos exige fragmentar la molécula, que es lo que hace la espectrometría en tándem."
        },
        {
          "q": "¿Para qué fabricar un péptido cíclico?",
          "a": "Una cadena lineal explora muchas formas y una cerrada muchas menos, así que la restricción da una forma definida. Quitar los extremos libres además lo hace más resistente a enzimas que degradan desde un terminal."
        },
        {
          "q": "¿Qué sale mal al ciclar un péptido?",
          "a": "A concentración alta las cadenas reaccionan entre sí en vez de cerrarse sobre sí mismas, produciendo dímeros y especies mayores. Cerrar en resina o trabajar diluido lo reduce, y lo que no cicló queda para que lo retire la purificación."
        },
        {
          "q": "¿Un disulfuro es lo mismo que un puente lactámico?",
          "a": "No. Un disulfuro se puede reducir y reabrir, así que la restricción no aguanta en condiciones reductoras. Un lactama es un enlace amida como los del esqueleto y no se deshace así."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'molecular-weight-of-peptides': {
      title: 'Peso molecular de un péptido: masa promedio y monoisotópica',
      metaTitle: 'Peso molecular de un péptido: dos masas, ambas correctas',
      metaDescription: 'Cómo se calcula desde la secuencia, por qué hay dos masas legítimas y por qué una masa observada puede quedar junto a la esperada sin que haya problema.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'La cifra contra la que se contrasta la identidad, y por qué no es una sola.',
      imageAlt: 'Dos masas para una molécula, y por qué una observada puede quedar al lado de la esperada.',
      body: `
        <p class="lead">El peso molecular de una especificación es la cifra contra la que se contrasta una medición de identidad. Parece un valor único y fijo y no lo es: la misma molécula tiene al menos dos masas legítimas, y la forma que hay en el vial puede diferir de la forma del cálculo.</p>

        <h2>Calcularlo desde la secuencia</h2>
        <p>Un péptido se construye uniendo residuos y perdiendo una molécula de agua en cada enlace. La masa se sigue de ahí: se suman las masas de residuo de la secuencia y se añade la masa de un agua por los dos extremos que nunca se unieron. No hace falta nada más, y por eso una secuencia por sí sola determina una masa.</p>
        <p>Las masas de residuo están tabuladas, y no son las masas de los aminoácidos libres. Un aminoácido libre pesa unos dieciocho más, porque conserva el agua que la condensación retira. Confundir los dos es el error aritmético más común de este cálculo. Nuestra nota sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a> cubre la distinción.</p>

        <h2>De dónde salen las masas de residuo</h2>
        <p>La masa de residuo tabulada de cada aminoácido es la del aminoácido libre menos un agua, porque eso es lo que la condensación deja en una cadena. La glicina aporta unos 57, la alanina unos 71, el triptófano unos 186. El rango entre los veinte residuos estándar va de unos 57 a unos 186, y por eso secuencias de la misma longitud pueden diferir bastante en masa.</p>
        <p>De ahí salen dos consecuencias para quien lee un espectro. La diferencia entre fragmentos consecutivos en una medición en tándem equivale al residuo perdido, que es como se lee una secuencia a partir de un espectro. Y como la leucina y la isoleucina comparten masa de residuo exactamente, una medición de masa no las separa.</p>

        <h2>Dos masas, las dos correctas</h2>
        <p>Los elementos existen como mezclas de isótopos, y los pesos atómicos estándar son promedios sobre esas mezclas. <a class="cite" href="https://doi.org/10.1351/pac200678112051" target="_blank" rel="noopener nofollow">(Referencia: Wieser, 2006)</a> Eso da dos maneras de sumar una fórmula.</p>
        <ul>
          <li><b>La masa promedio</b> usa esos valores ponderados. Es la cifra a citar cuando se pesa material, porque un miligramo de polvo contiene la mezcla isotópica natural.</li>
          <li><b>La masa monoisotópica</b> usa el isótopo más ligero y abundante de cada elemento: carbono-12, hidrógeno-1, nitrógeno-14, oxígeno-16. Es la cifra que reporta un espectrómetro para un pico resuelto, porque el instrumento separa los isótopos y no los promedia.</li>
        </ul>
        <p>Para un péptido corto las dos difieren en una fracción de dalton. La brecha se abre con el tamaño, porque una molécula mayor tiene más átomos de carbono capaces de llevar un isótopo pesado, y por encima de unos pocos miles de daltons supera un dalton. <a class="cite" href="https://doi.org/10.1016/1044-0305(95)00017-8" target="_blank" rel="noopener nofollow">(Referencia: Senko et al., 1995)</a></p>

        <h2>Las modificaciones cambian el número</h2>
        <p>Cualquier cosa unida a la cadena suma su propia masa. Un ácido graso en un péptido acilado aporta un incremento grande; la acetilación del extremo amino añade unos 42; formar un disulfuro retira dos hidrógenos. La ciclación retira un agua, unos 18, porque cerrar el anillo es otra condensación.</p>
        <p>Cada una es lo bastante grande como para verse, así que una especificación que nombra una modificación nombra algo que una medición puede confirmar. Significa además que una masa calculada a partir de la secuencia desnuda discrepará de un compuesto modificado, lo que es una fuente común de desajustes aparentes.</p>

        <h2>Por qué una masa observada puede quedar al lado de la esperada</h2>
        <p>Un valor medido que difiere de la especificación no es automáticamente un problema. Hay varias explicaciones ordinarias que van primero.</p>
        <ul>
          <li><b>Los dos criterios.</b> Una medición monoisotópica comparada contra un cálculo promedio diferirá en torno a la brecha descrita arriba.</li>
          <li><b>El extremo carboxilo.</b> Una cadena terminada en amida pesa aproximadamente un dalton menos que la misma cadena terminada en ácido libre. Son compuestos distintos, y el enlazador usado en la <a href="article/peptide-synthesis/">síntesis</a> decide cuál se tiene.</li>
          <li><b>La forma salina.</b> Los péptidos se aíslan normalmente con un contraión de la purificación. La masa calculada del péptido libre no lo incluye.</li>
        </ul>
        <p>Una especificación que declara qué criterio usa y qué forma describe elimina las tres ambigüedades de una vez.</p>

        <h2>Masa y relación masa-carga son números distintos</h2>
        <p>Un instrumento de electrospray no reporta masa. Reporta relación masa-carga, y un péptido en esa fuente recoge varios protones, así que una molécula produce una serie de picos a distintos estados de carga. El software combina esa serie en una masa única.</p>
        <p>La serie es la razón de que un espectro con varios picos igualmente espaciados sea normalmente un compuesto y no varios. El detalle importa al leer un espectro crudo en un certificado en vez de la cifra resumida. Nuestra nota sobre <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> cubre el lado de la ionización.</p>
        <p>La resolución decide además cuál de los dos criterios puede reportar un instrumento. Uno que separa los picos isotópicos da un valor monoisotópico; uno que no, da una cifra parecida a la promedio para la envolvente sin resolver. Por eso el mismo lote medido en dos instrumentos puede dar dos números que son ambos honestos.</p>

        <h2>Qué hace el número en un certificado</h2>
        <p>La identidad en un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> es una comparación entre una masa calculada y una medida. El cálculo sale de la secuencia pretendida; la medición sale del lote. Que coincidan es evidencia de que el material es la molécula pretendida.</p>
        <p>Es evidencia y no prueba. Dos secuencias construidas con los mismos residuos en otro orden pesan igual, y un aminoácido D pesa exactamente lo que pesa su contraparte L. La masa estrecha las posibilidades mucho sin cerrarlas, y por eso pureza e identidad se reportan juntas y por eso un lote se puede atar a su documentación por <a href="verify/">número de lote</a>.</p>

        <h2>El peso no es el contenido</h2>
        <p>Una distinción más, porque provoca confusión real. El peso molecular describe una molécula. No dice cuánto del polvo de un vial es esa molécula. El contraión, el agua absorbida y cualquier <a href="article/excipients-in-peptides/">excipiente</a> forman parte de la masa pesada, y por eso el contenido neto de péptido es una cifra aparte tanto del peso molecular como de la <a href="article/high-performance-liquid-chromatography-hplc/">pureza cromatográfica</a>.</p>
      `,
      faq: [
        {
          "q": "¿Cómo se calcula el peso molecular de un péptido?",
          "a": "Sumando las masas de residuo de la secuencia y añadiendo un agua por los dos extremos que nunca se unieron. Las masas de residuo son unos dieciocho menores que las de los aminoácidos libres correspondientes, porque la condensación retira un agua en cada enlace."
        },
        {
          "q": "¿Qué diferencia hay entre masa promedio y monoisotópica?",
          "a": "La promedio usa los pesos atómicos estándar, que son promedios sobre las mezclas isotópicas naturales, y es la cifra para pesar material. La monoisotópica usa el isótopo más ligero y abundante de cada elemento y es la que reporta un espectrómetro para un pico resuelto."
        },
        {
          "q": "¿Por qué las dos masas se separan al crecer el péptido?",
          "a": "Una molécula mayor tiene más átomos que pueden llevar un isótopo pesado, así que el promedio se aleja del valor todo-ligero. En un péptido corto la diferencia es una fracción de dalton; por encima de unos miles de daltons supera uno."
        },
        {
          "q": "¿Por qué una masa observada puede diferir de la especificación?",
          "a": "Normalmente por una de tres razones ordinarias: una medición monoisotópica comparada contra un cálculo promedio, un extremo carboxilo amidado en vez de ácido libre, que pesa un dalton menos, o una forma salina cuyo contraión no está en la masa calculada."
        },
        {
          "q": "¿Un espectrómetro mide la masa directamente?",
          "a": "No. Un instrumento de electrospray reporta relación masa-carga, y un péptido recoge varios protones, produciendo una serie de picos a distintos estados de carga que el software combina en una masa."
        },
        {
          "q": "¿El peso molecular dice cuánto péptido hay en el vial?",
          "a": "No. Describe una molécula. El contraión, el agua absorbida y cualquier excipiente forman parte del polvo pesado, y por eso el contenido neto de péptido es una cifra aparte del peso molecular y de la pureza cromatográfica."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-are-melanocortin-receptors': {
      title: 'Receptores de melanocortina: la familia MC1R a MC5R',
      metaTitle: 'Receptores de melanocortina: 5 subtipos y su selectividad',
      metaDescription: 'Cinco receptores de una familia, un precursor que da varias señales, y por qué la selectividad se mide como proporción y nunca como absoluto.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Nombrar la familia no es nombrar una diana, y ahí empieza casi todo el trabajo.',
      imageAlt: 'Cinco receptores de un precursor, y por qué la selectividad se mide como proporción.',
      body: `
        <p class="lead">Llamar a un compuesto agonista de receptores de melanocortina nombra una familia, no una diana. Hay cinco de estos receptores, repartidos por distintos tejidos, y una molécula que alcanza uno normalmente toca alguno de los otros. Cuáles, y con qué fuerza, es la pregunta alrededor de la que se construye casi todo el trabajo con estos compuestos.</p>

        <h2>Cinco receptores, clonados de golpe</h2>
        <p>La familia se etiqueta de MC1R a MC5R. Los primeros miembros se clonaron en 1992 y el resto llegó deprisa, que es por qué tanta literatura fundacional se agrupa en pocos años. <a class="cite" href="https://doi.org/10.1126/science.1325670" target="_blank" rel="noopener nofollow">(Referencia: Mountjoy et al., 1992)</a> Son receptores acoplados a proteína G, y están entre los más pequeños: las porciones extracelulares que muchos receptores usan para agarrar un ligando grande aquí son cortas. El reconocimiento ocurre sobre todo dentro del haz que atraviesa la membrana, lo que pone un límite a cuánto ligando puede leer el receptor.</p>
        <p>Su distribución por tejidos difiere, y esa distribución es la mayor parte de lo que los separa funcionalmente. Un receptor solo actúa donde se expresa.</p>

        <h2>Un precursor, varias señales</h2>
        <p>Los ligandos naturales de estos receptores salen de una sola proteína precursora, la proopiomelanocortina, que se corta en varios péptidos menores. Un gen rinde por tanto varias moléculas de señalización distintas, y cuáles aparecen depende de cómo se procese el precursor en un tejido dado. <a class="cite" href="https://doi.org/10.1210/er.2006-0034" target="_blank" rel="noopener nofollow">(Referencia: Cone, 2006)</a></p>
        <p>Esos fragmentos se solapan en secuencia, y varios de ellos se unen a más de un subtipo. El sistema se construyó con diafonía dentro, y por eso la selectividad es difícil de conseguir e interesante de medir.</p>

        <h2>El núcleo compartido de los ligandos</h2>
        <p>Los péptidos de melanocortina se solapan en un tramo corto de secuencia que carga con la mayor parte del reconocimiento. Un puñado de residuos de ese tramo hace el trabajo esencial, y por eso análogos sintéticos muy cortos pueden activar estos receptores mientras que fragmentos mucho más largos del precursor no hacen falta. <a class="cite" href="https://doi.org/10.1210/er.2006-0034" target="_blank" rel="noopener nofollow">(Referencia: Cone, 2006)</a></p>
        <p>Ese motivo compacto de reconocimiento es cómodo para un químico e incómodo para la selectividad. Un conjunto pequeño de residuos da menos posiciones que variar, así que las diferencias que separan un subtipo de otro hay que encontrarlas en un espacio estrecho. Es además por lo que restringir el esqueleto, y no alargar la secuencia, se convirtió en la estrategia principal de diseño de esta familia.</p>

        <h2>Una familia con antagonistas naturales</h2>
        <p>La mayoría de los sistemas de receptores se estudia con agonistas que existen en la naturaleza y antagonistas que construyen los químicos. La familia de melanocortina tiene además antagonistas endógenos: proteínas que se unen a estos receptores y los bloquean sin encenderlos. <a class="cite" href="https://doi.org/10.1210/er.2006-0034" target="_blank" rel="noopener nofollow">(Referencia: Cone, 2006)</a></p>
        <p>La existencia de un bloqueador natural importa al leer resultados, porque el estado basal del receptor en un tejido lo fija el equilibrio entre dos señales opuestas. Nuestra nota sobre <a href="article/agonist-vs-antagonist/">agonistas y antagonistas</a> cubre el vocabulario, incluido por qué un receptor puede llevar actividad sin nada unido.</p>

        <h2>Con qué se asocian los subtipos</h2>
        <p>Los subtipos se vinculan a procesos distintos. El MC1R es el asociado a la pigmentación, de donde viene el nombre de la familia. Otros se ligan a señalización central en el sistema nervioso, y otros a tejidos periféricos. <a class="cite" href="https://doi.org/10.1210/er.2006-0034" target="_blank" rel="noopener nofollow">(Referencia: Cone, 2006)</a></p>
        <p>El resumen honesto es que un compuesto descrito como actuando sobre receptores de melanocortina no ha sido descrito con precisión. El subtipo, y con qué limpieza se alcanza, es la información que importa.</p>

        <h2>Por qué la selectividad es difícil aquí</h2>
        <p>Los receptores de una familia comparten las regiones que reconocen un ligando, y la de melanocortina las comparte estrechamente. Un péptido moldeado para encajar en un subtipo encaja hasta cierto punto en sus parientes, así que la selectividad se mide como una proporción en vez de afirmarse como un absoluto: este subtipo sobre aquel, por cierto factor, en condiciones declaradas.</p>
        <p>Una vía para rodear el problema es restringir la forma del péptido. Los análogos cíclicos, en los que un puente entre dos cadenas laterales fija el esqueleto, se desarrollaron para esta familia en los ochenta y demostraron ser bastante más potentes que sus equivalentes flexibles. <a class="cite" href="https://doi.org/10.1021/ja00191a044" target="_blank" rel="noopener nofollow">(Referencia: Al-Obeidi et al., 1989)</a> El <a href="article/what-is-pt-141/">PT-141</a> pertenece a ese linaje estructural, y nuestra nota sobre <a href="article/cyclic-vs-linear-peptides/">péptidos cíclicos y lineales</a> cubre qué hace la restricción.</p>

        <h2>Qué no dice un número de receptor</h2>
        <p>Las etiquetas de subtipo son una taquigrafía útil y fácil de sobreinterpretar. MC1R y MC4R son proteínas distintas con distribuciones distintas, pero un compuesto que alcanza uno a cierta concentración puede alcanzar el otro a una concentración solo unas pocas veces mayor. Una selectividad de diez veces y una de mil se reportan las dos como selectivas, y solo una sostiene atribuir una observación a un subtipo.</p>

        <h2>Cómo leer una afirmación de selectividad</h2>
        <p>Una cifra de selectividad es una comparación que produce un ensayo, así que arrastra los supuestos del ensayo. Cuántos receptores había, qué evento descendente se midió y qué subtipos entraron en la comparación moldean el número. Dos artículos pueden reportar selectividades distintas para el mismo compuesto sin que ninguno se equivoque. El número pertenece al experimento tanto como a la molécula.</p>
        <p>La misma cautela vale para la palabra potente. Potencia y selectividad son mediciones separadas, y un compuesto puede ser fuerte en un receptor y malo distinguiéndolo de sus vecinos.</p>

        <h2>Qué no dice nada de esto sobre un vial</h2>
        <p>La farmacología de receptores describe una molécula. No dice nada del material que tienes delante: si este lote contiene esa molécula, y cuánto de él lo es. Eso sale de una medición de pureza por <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> y una de identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, reportadas en un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> ligado a un lote que puedes <a href="verify/">comprobar</a>.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Este artículo es farmacología de fondo para contexto de laboratorio. Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo, no son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué son los receptores de melanocortina?",
          "a": "Una familia de cinco receptores acoplados a proteína G, etiquetados de MC1R a MC5R, repartidos por distintos tejidos. Los primeros miembros se clonaron en 1992. Responden a péptidos derivados de una sola proteína precursora."
        },
        {
          "q": "¿De dónde salen los ligandos naturales?",
          "a": "De una proteína precursora, la proopiomelanocortina, que se corta en varios péptidos menores. Un solo gen rinde por tanto varias moléculas de señalización, y cuáles aparecen depende de cómo se procese el precursor en cada tejido."
        },
        {
          "q": "¿Esta familia tiene antagonistas naturales?",
          "a": "Sí, lo que es inusual. Existen proteínas que se unen a estos receptores y los bloquean en vez de activarlos, así que el estado basal de un receptor en un tejido refleja el equilibrio entre dos señales opuestas."
        },
        {
          "q": "¿Por qué es difícil la selectividad de subtipo aquí?",
          "a": "Porque los receptores de la familia comparten las regiones que reconocen un ligando. Un péptido moldeado para uno encaja hasta cierto punto en sus parientes, así que la selectividad se reporta como una proporción entre subtipos en condiciones declaradas, no como un absoluto."
        },
        {
          "q": "¿Cómo encajan los análogos cíclicos?",
          "a": "Restringir un péptido en anillo con un puente entre dos cadenas laterales estrecha las formas que puede adoptar. Los análogos cíclicos desarrollados para esta familia en los ochenta resultaron bastante más potentes que los flexibles, y los péptidos de melanocortina posteriores pertenecen a ese linaje."
        },
        {
          "q": "¿Dos artículos pueden reportar selectividades distintas del mismo compuesto?",
          "a": "Sí. Una cifra de selectividad viene de un ensayo y arrastra sus supuestos: cuántos receptores había, qué evento descendente se midió y qué subtipos se compararon. Sistemas distintos pueden dar números distintos sin que ninguno se equivoque."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'agonist-vs-antagonist': {
      title: 'Agonista y antagonista: un receptor, dos resultados',
      metaTitle: 'Agonista y antagonista: afinidad, eficacia, agonismo sesgado',
      metaDescription: 'Afinidad y eficacia son independientes: agonistas parciales, antagonistas competitivos, agonistas inversos y por qué la etiqueta depende del ensayo.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Las dos palabras que aparecen en toda descripción de compuesto, y lo que suelen omitir.',
      imageAlt: 'Afinidad y eficacia como propiedades separadas, y los tipos que la dicotomía no recoge.',
      body: `
        <p class="lead">Agonista y antagonista son las dos palabras que aparecen en casi toda descripción de compuesto, y casi todas las explicaciones se detienen en «uno enciende el receptor, el otro lo bloquea». Es cierto y no basta, porque un compuesto puede unirse perfectamente a un receptor y no hacer nada, y dos compuestos pueden ser ambos agonistas y producir resultados distintos en el mismo receptor.</p>

        <h2>Unirse y actuar son propiedades separadas</h2>
        <p>La imagen de la llave y la cerradura esconde la idea más útil de la farmacología de receptores: la capacidad de una molécula de engancharse a un receptor y su capacidad de producir una respuesta son dos cosas independientes.</p>
        <p>La primera es la afinidad, que describe con qué facilidad el compuesto ocupa el sitio. La segunda es la eficacia, que describe qué ocurre una vez está ahí. La distinción se formalizó en los años cincuenta y es la razón de que exista la clasificación: agonistas y antagonistas pueden tener afinidad idéntica y diferir por completo en eficacia. <a class="cite" href="https://doi.org/10.1111/j.1476-5381.1956.tb00006.x" target="_blank" rel="noopener nofollow">(Referencia: Stephenson, 1956)</a></p>

        <h2>Los agonistas vienen en grados</h2>
        <p>Un agonista se une y activa. Pero la activación no es de todo o nada.</p>
        <ul>
          <li><b>Un agonista pleno</b> produce la respuesta máxima que el sistema puede dar.</li>
          <li><b>Un agonista parcial</b> produce una respuesta submáxima incluso con todos los receptores ocupados. Añadir más no cierra la brecha, porque el techo es una propiedad del compuesto y no de la cantidad.</li>
        </ul>
        <p>Un agonista parcial en presencia de uno pleno se comporta por tanto en parte como un bloqueador, porque ocupa sitios que de otro modo darían respuesta plena. Las categorías no son tan limpias como sugiere el vocabulario.</p>

        <h2>Los antagonistas bloquean de más de una forma</h2>
        <p>Un antagonista ocupa el receptor sin activarlo. Cómo bloquea importa.</p>
        <ul>
          <li><b>Los antagonistas competitivos</b> compiten por el mismo sitio. Suficiente agonista los desplaza, así que el bloqueo se puede superar.</li>
          <li><b>Los no competitivos y alostéricos</b> actúan en otro punto del receptor, cambiando su comportamiento sin disputar el sitio de unión. Añadir más agonista no restaura la respuesta plena.</li>
        </ul>
        <p>En el laboratorio la diferencia aparece como un desplazamiento de la curva de concentración-respuesta en el primer caso y como una reducción de su máximo en el segundo.</p>

        <h2>Los receptores pueden estar activos sin nada unido</h2>
        <p>La imagen clásica supone que un receptor está callado hasta que llega algo. Muchos no. Una fracción de receptores adopta la conformación activa de forma espontánea, produciendo lo que se llama actividad constitutiva, y un compuesto puede unirse y reducir esa línea base por debajo de donde estaría sin nada presente. Ese compuesto es un agonista inverso, una tercera categoría para la que el marco de encendido o apagado no tiene sitio. <a class="cite" href="https://doi.org/10.1124/mol.64.6.1271" target="_blank" rel="noopener nofollow">(Referencia: Milligan, 2003)</a></p>
        <p>La consecuencia práctica es histórica tanto como técnica. Compuestos catalogados como antagonistas neutros antes de que la actividad constitutiva se reconociera ampliamente se reexaminaron después, y varios resultaron ser agonistas inversos. La clasificación depende de lo que el ensayo pudo ver.</p>

        <h2>Dos agonistas en un receptor no son necesariamente equivalentes</h2>
        <p>Un receptor suele tener más de una ruta descendente disponible. Un compuesto puede engancharse a un receptor y favorecer una de esas rutas sobre otra, así que dos agonistas de la misma diana pueden producir patrones de actividad genuinamente distintos y no más o menos de lo mismo. Esto se llama agonismo sesgado o selectividad funcional. <a class="cite" href="https://doi.org/10.1124/jpet.110.173948" target="_blank" rel="noopener nofollow">(Referencia: Kenakin, 2011)</a></p>
        <p>No es un caso exótico. La <a href="article/what-is-tirzepatide/">tirzepatida</a> se ha caracterizado exactamente en esos términos: actúa sobre dos receptores, y lo hace de forma desigual. Llamarla agonista dual es exacto y no dice nada del equilibrio.</p>

        <h2>Dónde encaja la selectividad</h2>
        <p>Pocos receptores existen solos. La mayoría pertenece a familias cuyos miembros comparten suficiente estructura como para que un compuesto moldeado para uno toque a menudo a sus parientes, y selectividad es la palabra para lo limpiamente que lo evita. Es una comparación, nunca un absoluto: un compuesto es selectivo por un subtipo frente a otro por cierto factor, en ciertas condiciones.</p>
        <p>Por eso la <a href="article/what-is-ipamorelin/">ipamorelina</a> se describe como selectiva, y por eso la pregunta recurrente para cualquier agonista de melanocortina como el <a href="article/what-is-pt-141/">PT-141</a> es qué <a href="article/what-are-melanocortin-receptors/">subtipos</a> alcanza y con qué fuerza. Para una herramienta de investigación, la selectividad es lo que hace atribuible una observación: cuanto más limpio el perfil, menos explicaciones alternativas de lo que se midió.</p>

        <h2>La etiqueta es en parte una propiedad del experimento</h2>
        <p>Aquí está lo que la mayoría de explicaciones omite. Que un compuesto parezca agonista pleno o parcial depende del compuesto y del sistema en que se mide: cuántos receptores hay presentes, con qué fuerza amplifica la lectura, y qué evento descendente se observa. Existen marcos formales para separar lo que pertenece a la molécula de lo que pertenece al ensayo. <a class="cite" href="https://doi.org/10.1098/rspb.1983.0093" target="_blank" rel="noopener nofollow">(Referencia: Black y Leff, 1983)</a> <a class="cite" href="https://doi.org/10.1016/j.tips.2004.02.012" target="_blank" rel="noopener nofollow">(Referencia: Kenakin, 2004)</a></p>
        <p>La lectura práctica: un compuesto descrito como agonista en un artículo y como agonista parcial en otro puede no ser una contradicción. Pueden ser dos sistemas.</p>

        <h2>Qué dice la palabra sobre un vial, y qué no</h2>
        <p>Casi todos los compuestos de este catálogo se describen como agonistas de receptor. La ipamorelina en el receptor de grelina, el PT-141 en los de melanocortina, la tirzepatida en los de incretina. El término describe lo que se entiende que hace la molécula en su diana, a partir de trabajo publicado.</p>
        <p>Lo que no describe es el material que tienes delante. «Agonista» es una afirmación sobre una estructura; no dice si este lote contiene esa estructura, qué tan puro está, ni si la molécula correcta está en el vial. Esas preguntas las responden un <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> y comprobar un <a href="verify/">número de lote</a>, no una palabra de una descripción.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Este artículo es farmacología de fondo para contexto de laboratorio. Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo, no son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué diferencia hay entre un agonista y un antagonista?",
          "a": "Un agonista se une a un receptor y lo activa. Un antagonista se une pero no lo activa, ocupando el sitio para que un agonista no pueda actuar ahí. La distinción va de eficacia, no de lo bien que el compuesto se une."
        },
        {
          "q": "¿Qué diferencia hay entre afinidad y eficacia?",
          "a": "La afinidad describe con qué facilidad un compuesto ocupa un receptor. La eficacia describe qué ocurre una vez unido. Son independientes, y por eso dos compuestos pueden unirse igual de bien y producir resultados completamente distintos."
        },
        {
          "q": "¿Qué es un agonista parcial?",
          "a": "Uno que produce una respuesta submáxima incluso con todos los receptores ocupados. Añadir más no cierra la brecha, porque el techo pertenece al compuesto. En presencia de un agonista pleno puede comportarse en parte como un bloqueador."
        },
        {
          "q": "¿Qué es un agonista inverso?",
          "a": "Un compuesto que reduce un receptor por debajo de la actividad basal que muestra sin nada unido. Solo tiene sentido para receptores con actividad constitutiva, es decir una fracción que adopta la conformación activa de forma espontánea."
        },
        {
          "q": "¿Qué significa agonismo sesgado?",
          "a": "Que un compuesto que se engancha a un receptor puede favorecer una ruta descendente sobre otra. Dos agonistas de la misma diana pueden por tanto producir patrones de actividad distintos y no más o menos de la misma respuesta."
        },
        {
          "q": "¿Llamar agonista a un péptido dice algo del vial?",
          "a": "No. Describe lo que se entiende que hace la molécula en su diana según trabajo publicado. Si un lote concreto contiene esa molécula, y qué tan puro está, lo responden un certificado de análisis y una comprobación de lote."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-is-a-growth-hormone-secretagogue': {
      title: 'Secretagogos de hormona de crecimiento: qué nombra esa categoría',
      metaTitle: 'Secretagogos: el receptor huérfano y qué significa selectivo',
      metaDescription: 'Una categoría definida por la diana y no por la estructura: el receptor que se encontró antes que su señal natural, y qué significa selectivo aquí.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Una etiqueta que nombra una diana, no una estructura ni un efecto.',
      imageAlt: 'Una categoría nombrada por su diana, y el receptor hallado antes que su ligando.',
      body: `
        <p class="lead">Secretagogo de hormona de crecimiento nombra una categoría por lo que un compuesto tiene como diana. La palabra secretagogo significa algo que induce a una célula a liberar una sustancia, así que la etiqueta dice dónde actúa la molécula y deja todo lo demás abierto.</p>

        <h2>El receptor se encontró antes que su señal natural</h2>
        <p>El orden habitual en farmacología es que se identifica una hormona y después se encuentra su receptor. Esta clase fue al revés. Primero se conocieron compuestos sintéticos que disparaban la liberación de hormona de crecimiento, y el receptor sobre el que actuaban se identificó en 1996 y se nombró por ellos: receptor de secretagogos de hormona de crecimiento. <a class="cite" href="https://doi.org/10.1126/science.273.5277.974" target="_blank" rel="noopener nofollow">(Referencia: Howard et al., 1996)</a></p>
        <p>Siguió siendo un receptor huérfano hasta 1999, cuando se identificó su ligando endógeno, la grelina. <a class="cite" href="https://doi.org/10.1038/45230" target="_blank" rel="noopener nofollow">(Referencia: Kojima et al., 1999)</a> Esa historia es por qué el mismo receptor lleva dos nombres en la literatura, y por qué un compuesto de esta clase se describe tanto como secretagogo de hormona de crecimiento como agonista del receptor de grelina. Ambas son correctas.</p>

        <h2>Por qué un receptor huérfano es un hallazgo útil</h2>
        <p>A un receptor identificado antes de saber qué se le une de forma natural se le llama huérfano. Encontrar uno plantea una pregunta inmediata, ya que un receptor que existe presumiblemente responde a algo, y la búsqueda de ese algo es un proyecto bien definido con un final claro.</p>
        <p>Los compuestos sintéticos que llevaron al receptor conservaron su utilidad después. Una molécula que activa un receptor es una herramienta para preguntar qué hace ese receptor, con independencia de si se parece al ligando natural, y los compuestos de esta clase se usaron así durante años antes de que se encontrara la grelina.</p>

        <h2>El ligando natural lleva un ácido graso</h2>
        <p>La grelina tiene una característica poco común entre hormonas peptídicas: un ácido graso unido a uno de sus residuos, añadido por una enzima dedicada. El péptido sin modificar no activa el receptor como lo hace el modificado. <a class="cite" href="https://doi.org/10.1038/45230" target="_blank" rel="noopener nofollow">(Referencia: Kojima et al., 1999)</a></p>
        <p>El detalle conviene tenerlo al comparar compuestos, porque un secretagogo sintético no necesita imitar esa modificación para alcanzar el mismo receptor. Varios de ellos son péptidos pequeños sin ácido graso alguno.</p>

        <h2>«Aguas arriba» está trabajando en esa frase</h2>
        <p>Describir un receptor como situado aguas arriba de una vía dice que la señal pasa por varios pasos antes de que ocurra algo medible al otro extremo. Cada uno de esos pasos es un punto donde algo más puede intervenir, y donde el estado del sistema decide cuánta señal pasa.</p>
        <p>Por eso las observaciones con estos compuestos dependen mucho del modelo en que se hicieron. Un resultado en células cultivadas y uno en un animal intacto responden preguntas emparentadas pero distintas, y ninguno se traslada automáticamente al otro.</p>

        <h2>La clase es químicamente heterogénea</h2>
        <p>La pertenencia la define la diana y no la estructura, así que los compuestos agrupados bajo esta etiqueta tienen poco en común como moléculas. Algunos son péptidos cortos, algunos son parecidos a péptidos, y algunos no son péptidos. Nuestra nota sobre la <a href="article/what-is-ipamorelin/">ipamorelina</a> cubre un pentapéptido de la clase cuyos cinco residuos incluyen unidades que ningún organismo construye.</p>
        <p>La consecuencia para leer un catálogo es que la etiqueta no predice nada del material: ni el tamaño, ni la estabilidad, ni lo que exigieron la síntesis o el análisis.</p>

        <h2>Qué significa selectivo aquí</h2>
        <p>Los compuestos anteriores de la clase alcanzaban su diana y tocaban además otros ejes hormonales. Selectividad, en este contexto, describe un compuesto que actúa sobre su vía diana con actividad limitada en otros sitios, y la ipamorelina se caracterizó como el primero con ese perfil. <a class="cite" href="https://doi.org/10.1530/eje.0.1390552" target="_blank" rel="noopener nofollow">(Referencia: Raun et al., 1998)</a></p>
        <p>Para una herramienta de investigación el valor de un perfil limpio es interpretativo. Cuantas menos vías toca un compuesto, menos explicaciones alternativas hay para una observación. La selectividad es siempre una comparación en condiciones declaradas, nunca un absoluto, cosa que cubre nuestra nota sobre <a href="article/agonist-vs-antagonist/">agonistas y antagonistas</a> junto a por qué dos artículos pueden reportar cifras distintas para un compuesto.</p>
        <p>Son observaciones preclínicas, basadas en modelos. Los compuestos de esta clase se suministran estrictamente como compuestos de investigación, y nada aquí describe uso en personas ni en animales.</p>

        <h2>Un secretagogo no es la hormona</h2>
        <p>Una distinción que merece decirse con claridad, porque el nombre de la categoría invita a la confusión. Un secretagogo no es hormona de crecimiento. Es una molécula aparte, estudiada por su acción sobre un receptor situado aguas arriba de esa vía, y la hormona de crecimiento en sí es una proteína de alrededor de doscientos residuos, un material por completo distinto de fabricar y de verificar.</p>
        <p>Nuestra nota sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a> cubre por qué esa diferencia de tamaño lo cambia todo en el manejo.</p>

        <h2>Qué dice la etiqueta de un vial</h2>
        <p>Nada. Coloca una molécula en una categoría a partir de trabajo publicado sobre su diana. La categoría sale de farmacología publicada, no de nada medido en el vial. Si un lote contiene esa molécula, y qué proporción del polvo representa, sale de una medición de pureza por <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> y una de identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>.</p>
        <p>Para los péptidos cortos de esta clase la pregunta de identidad tiene un matiz específico: varios contienen residuos en configuración D, y un residuo D tiene exactamente la misma masa que su contraparte L. La masa sola no detecta esa sustitución, que es una razón más para que pureza e identidad se reporten juntas en un <a href="article/how-to-read-a-certificate-of-analysis/">certificado</a> ligado a un lote que puedes <a href="verify/">comprobar</a>. Donde una especificación nombra un residuo D de forma explícita, está nombrando algo que el proveedor tuvo que controlar durante la síntesis.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Este artículo es farmacología de fondo para contexto de laboratorio. Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo, no son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es un secretagogo de hormona de crecimiento?",
          "a": "Un compuesto estudiado por su acción sobre el receptor situado aguas arriba de la liberación de hormona de crecimiento. Secretagogo es algo que induce a una célula a liberar una sustancia, así que la etiqueta nombra la diana y no una estructura ni un efecto."
        },
        {
          "q": "¿El receptor de grelina es el mismo que el de secretagogos?",
          "a": "Sí. El receptor se identificó en 1996 a través de los compuestos sintéticos que actuaban sobre él y se nombró por ellos. Su ligando natural, la grelina, se identificó en 1999, y por eso el mismo receptor lleva los dos nombres."
        },
        {
          "q": "¿Qué tiene de inusual la grelina?",
          "a": "Lleva un ácido graso unido a uno de sus residuos, añadido por una enzima dedicada, y el péptido sin modificar no activa el receptor como lo hace el modificado. Los secretagogos sintéticos no necesitan esa modificación para alcanzar el mismo receptor."
        },
        {
          "q": "¿Los compuestos de esta clase se parecen entre sí?",
          "a": "No necesariamente. La pertenencia la define la diana, así que el grupo incluye péptidos cortos, moléculas parecidas a péptidos y compuestos que no son péptidos. La etiqueta no predice tamaño, estabilidad ni cómo se fabricó el material."
        },
        {
          "q": "¿Qué significa selectivo para un secretagogo?",
          "a": "Que el compuesto actúa sobre su vía diana con actividad limitada en otros ejes hormonales que los compuestos anteriores sí afectaban. Es una comparación en condiciones declaradas, no una propiedad absoluta."
        },
        {
          "q": "¿Un secretagogo es lo mismo que la hormona de crecimiento?",
          "a": "No. La hormona de crecimiento es una proteína de alrededor de doscientos residuos. Un secretagogo es una molécula aparte y normalmente mucho menor, estudiada por su acción sobre un receptor aguas arriba de esa vía."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'glp-1-vs-gip': {
      title: 'GLP-1 y GIP: dos incretinas, dos perfiles de receptor',
      metaTitle: 'GLP-1 y GIP: dos genes, dos receptores y una enzima común',
      metaDescription: 'Qué comparten y en qué difieren las dos incretinas principales, por qué la misma enzima las recorta, y por qué contar receptores no es medir actividad.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'Dos hormonas de dos genes, y la razón de que compararlas tenga sentido.',
      imageAlt: 'Dos genes, dos poblaciones de células, dos receptores y una vía de degradación común.',
      body: `
        <p class="lead">GLP-1 y GIP aparecen juntas tan a menudo que se leen como una sola cosa con dos nombres. Son dos hormonas, de dos genes, liberadas por dos tipos de célula, actuando sobre dos receptores. Las diferencias son lo que hace que merezca la pena estudiar un compuesto que actúa sobre las dos.</p>

        <h2>Qué comparten</h2>
        <p>Las dos son <a href="article/what-are-incretins/">incretinas</a>: hormonas intestinales liberadas cuando llegan nutrientes, que contribuyen a la respuesta de insulina que sigue. Las dos actúan a través de receptores de la misma familia estructural, la que contiene además los del glucagón y la secretina. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Referencia: Mayo et al., 2003)</a> Y a las dos las recorta la misma enzima en la misma posición, cosa que se cubre más abajo.</p>

        <h2>Orígenes distintos</h2>
        <p>Cada hormona sale de su propia proteína precursora, codificada por su propio gen, y cada una la libera una población distinta de células enteroendocrinas. Las que liberan GIP se concentran en el intestino delgado alto. Las que liberan GLP-1 abundan más adelante. <a class="cite" href="https://doi.org/10.1053/j.gastro.2007.03.054" target="_blank" rel="noopener nofollow">(Referencia: Baggio y Drucker, 2007)</a></p>
        <p>Esa geografía tiene una consecuencia práctica al leer la literatura. Un experimento que cambia dónde se absorben los nutrientes cambia el equilibrio entre las dos señales, así que dos estudios pueden describir el mismo sistema y ver mezclas distintas.</p>

        <h2>Receptores distintos, y ahí está todo el asunto</h2>
        <p>El receptor de GIP y el de GLP-1 son proteínas separadas con distribuciones separadas por los tejidos. Activar uno no activa el otro. Las dos alimentan la regulación de la glucosa y las dos pertenecen a la misma clase de receptor, pero no son dos puertas a la misma habitación.</p>
        <p>Eso es lo que hace posible una pregunta de laboratorio concreta: qué cambia cuando una sola molécula actúa sobre los dos a la vez, comparado con actuar sobre cualquiera por separado. Una pregunta así solo tiene sentido porque los receptores son genuinamente distintos.</p>
        <p>La distribución por tejidos es la segunda mitad de esa respuesta. Un receptor solo importa donde se expresa, así que dos receptores que regulan glucosa pueden llegar a tejidos distintos y producir patrones de actividad distintos a partir de la misma señal inicial.</p>

        <h2>Cómo sujetan los receptores a su ligando</h2>
        <p>Los receptores de esta familia se construyen en dos partes: un dominio grande fuera de la célula y las siete hélices habituales que atraviesan la membrana. El péptido se une a lo largo de las dos. Un extremo de la hormona lo agarra el dominio extracelular, y el otro alcanza el núcleo del haz transmembrana, donde hace el trabajo de encender el receptor. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Referencia: Mayo et al., 2003)</a></p>
        <p>La disposición explica dos cosas a la vez. Es por lo que las dos hormonas son péptidos largos y no moléculas pequeñas, ya que un ligando corto no alcanza los dos sitios. Y es por lo que un químico tiene margen: una molécula que toca el receptor a lo largo de una interfaz extensa tolera sustituciones en posiciones que no están uniendo, que es donde van las modificaciones de los compuestos sintéticos.</p>

        <h2>A las dos las corta la misma enzima</h2>
        <p>La dipeptidil peptidasa-4 retira los dos primeros residuos del extremo de ambas hormonas, y el producto recortado ya no activa el receptor como lo hace la forma intacta. <a class="cite" href="https://doi.org/10.1016/s0167-0115(99)00089-0" target="_blank" rel="noopener nofollow">(Referencia: Mentlein, 1999)</a></p>
        <p>La vulnerabilidad compartida explica un patrón de diseño compartido. Los compuestos sintéticos dirigidos a cualquiera de los dos receptores suelen llevar una sustitución cerca de ese sitio de corte, y muchos llevan además una cadena de ácido graso que les permite asociarse con la albúmina sérica y eliminarse más despacio. <a class="cite" href="https://doi.org/10.1007/s13318-020-00664-y" target="_blank" rel="noopener nofollow">(Referencia: Hijazi, 2021)</a> Las dos modificaciones son visibles en la molécula, y las dos cambian su masa y su comportamiento en columna.</p>

        <h2>Nombres y números</h2>
        <p>Las dos hormonas aparecen en la literatura con rangos numéricos adjuntos, porque cada una es un fragmento cortado de un precursor más largo y existe más de un fragmento. Algunas formas circulantes terminan en amida y no en ácido libre. Esos detalles no son contabilidad: cambian la fórmula y por tanto la masa, así que una especificación que cita un rango y un final está citando algo que una medición de identidad puede confirmar o contradecir.</p>

        <h2>Cuál está mejor estudiada</h2>
        <p>La GLP-1 tiene la literatura mayor por amplio margen, y durante años el brazo de GIP atrajo menos atención. Ese desequilibrio es parte de por qué la actuación dual se volvió una pregunta activa: el receptor menos estudiado era la variable abierta.</p>
        <p>Quien lea trabajo antiguo debería tener las fechas presentes. Las conclusiones sacadas cuando un brazo apenas estaba caracterizado no son erróneas, pero se sacaron con menos cuadro disponible.</p>

        <h2>Contar receptores no es medir actividad</h2>
        <p>Los compuestos de este espacio se describen a menudo por cuántos receptores alcanzan: uno para un agonista de GLP-1, dos para un <a href="article/what-is-tirzepatide/">agonista dual</a>, tres para un <a href="article/what-is-retatrutide/">agonista triple</a> que añade el del glucagón. La cuenta es fácil de enunciar y fácil de sobreinterpretar. Describe cuántas dianas se diseñó una molécula para alcanzar, y no dice nada de con qué fuerza alcanza cada una.</p>
        <p>Un compuesto puede actuar sobre dos receptores de forma desigual, y puede favorecer una ruta descendente sobre otra en el mismo receptor. Un agonista dual se ha caracterizado exactamente en esos términos. <a class="cite" href="https://doi.org/10.1172/jci.insight.140532" target="_blank" rel="noopener nofollow">(Referencia: Willard et al., 2020)</a> El vocabulario está en nuestra nota sobre <a href="article/agonist-vs-antagonist/">agonistas y antagonistas</a>, y la versión corta es que «dual» es una etiqueta, no una medición.</p>

        <h2>Qué no resuelve la comparación</h2>
        <p>Saber en qué difieren las dos hormonas dice para qué está diseñado un compuesto. No dice nada del material de un vial. Si un lote dado contiene la molécula pretendida, y cuánto de él lo es, sale de una medición de pureza por <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> y una de identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, reportadas en un <a href="article/how-to-read-a-certificate-of-analysis/">certificado</a> ligado a un lote que puedes <a href="verify/">comprobar</a>.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Este artículo es biología de fondo para contexto de laboratorio. Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo, no son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿GLP-1 y GIP son lo mismo?",
          "a": "No. Son dos hormonas de dos genes, liberadas por poblaciones distintas de células intestinales, actuando a través de dos receptores separados. Comparten familia de receptor y una vía común de degradación."
        },
        {
          "q": "¿Dónde se libera cada hormona?",
          "a": "Las células que liberan GIP se concentran en el intestino delgado alto, y las que liberan GLP-1 abundan más adelante. Un experimento que cambia dónde se absorben los nutrientes cambia el equilibrio entre las dos señales."
        },
        {
          "q": "¿Los dos receptores se solapan?",
          "a": "Son proteínas separadas con distribuciones separadas por los tejidos, y activar uno no activa el otro. Los dos pertenecen a la misma familia y los dos alimentan la regulación de la glucosa."
        },
        {
          "q": "¿Por qué las dos hormonas duran poco?",
          "a": "La dipeptidil peptidasa-4 retira los dos primeros residuos de cada una, y el producto recortado ya no activa el receptor como la forma intacta. Esa vulnerabilidad compartida explica un patrón de diseño compartido en los compuestos sintéticos."
        },
        {
          "q": "¿Cuál de las dos está mejor estudiada?",
          "a": "La GLP-1, por amplio margen. El brazo de GIP atrajo menos atención durante años, que es parte de por qué actuar sobre los dos a la vez se volvió una pregunta activa: el receptor menos estudiado era la variable abierta."
        },
        {
          "q": "¿Un agonista dual afecta igual a los dos receptores?",
          "a": "No necesariamente. Un agonista dual se ha caracterizado como desequilibrado entre sus dos dianas y como favorecedor de unas rutas descendentes sobre otras. La cuenta de receptores de una descripción es una etiqueta, no una medición."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-are-incretins': {
      title: 'Incretinas: qué hacen GIP y GLP-1 en la investigación metabólica',
      metaTitle: 'Incretinas: el efecto que nombran y por qué se diseñan así',
      metaDescription: 'Qué observación nombra la palabra incretina, las dos hormonas principales, la enzima que las recorta y de dónde sale el diseño de los péptidos sintéticos.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'La observación que da nombre a la palabra, y la razón de que exista toda esta familia.',
      imageAlt: 'El efecto incretina, la enzima que recorta las dos hormonas y el diseño que se sigue.',
      body: `
        <p class="lead">La palabra incretina aparece en cada descripción de un péptido metabólico moderno, casi siempre sin explicación. Nombra una observación concreta sobre cómo el organismo maneja la glucosa, y esa observación es la razón de que exista toda esta familia de compuestos.</p>

        <h2>La observación que nombra la palabra</h2>
        <p>Dar la misma cantidad de glucosa de dos formas, por boca y directamente a vena, produce una respuesta de insulina mayor cuando llega por el intestino. La diferencia entre esas dos respuestas es el efecto incretina, y se cuantificó comparando las dos vías a niveles de glucosa equiparados. <a class="cite" href="https://doi.org/10.1210/jcem-63-2-492" target="_blank" rel="noopener nofollow">(Referencia: Nauck et al., 1986)</a></p>
        <p>Algo liberado por el intestino contribuye por tanto a la respuesta. Las incretinas son las hormonas que lo hacen.</p>

        <h2>Las dos en las que se concentra la investigación</h2>
        <ul>
          <li><b>GIP</b>, polipéptido insulinotrópico dependiente de glucosa, liberado por células enteroendocrinas concentradas en el intestino delgado alto.</li>
          <li><b>GLP-1</b>, péptido similar al glucagón tipo 1, liberado por células que se encuentran más adelante en el intestino y la más estudiada de las dos.</li>
        </ul>
        <p>Cada una actúa a través de su propio receptor, y los dos receptores pertenecen a la misma familia estructural que el del glucagón. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Referencia: Mayo et al., 2003)</a> Nuestra nota sobre <a href="article/glp-1-vs-gip/">GLP-1 y GIP</a> las compara directamente.</p>

        <h2>Por qué los ligandos son péptidos largos</h2>
        <p>Los receptores de incretinas están en la clase de receptores acoplados a proteína G que incluye los del glucagón y la secretina. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Referencia: Mayo et al., 2003)</a> Los receptores de esta clase llevan un dominio extracelular grande delante de la parte que atraviesa la membrana, y el ligando se une a lo largo de ambas: un extremo del péptido lo sujeta ese dominio externo mientras el otro alcanza el núcleo transmembrana.</p>
        <p>De ahí salen dos consecuencias. El ligando tiene que ser lo bastante largo para abarcar los dos sitios, y por eso estas hormonas y los compuestos construidos a partir de ellas llegan a treinta o cuarenta residuos en vez de un puñado. Y una molécula que se une a lo largo de una interfaz extensa da al químico muchas posiciones que modificar, que es lo que hace practicable sustituir en el sitio de corte y acilar en un residuo elegido.</p>

        <h2>De dónde viene cada una</h2>
        <p>Las dos hormonas las liberan células distintas en partes distintas del intestino, y por eso nutrientes que llegan a puntos distintos no producen señales idénticas. El GIP viene de células concentradas en el intestino delgado alto. El GLP-1, de células más frecuentes más adelante. La distribución importa a quien lee la literatura, porque un estudio que manipula dónde se absorben los nutrientes está manipulando el equilibrio entre las dos. <a class="cite" href="https://doi.org/10.1053/j.gastro.2007.03.054" target="_blank" rel="noopener nofollow">(Referencia: Baggio y Drucker, 2007)</a></p>

        <h2>A las dos las corta la misma enzima, y rápido</h2>
        <p>Este es el hecho que explica casi todo el aspecto de los péptidos sintéticos de esta familia. Una enzima llamada dipeptidil peptidasa-4 retira los dos primeros residuos del extremo de ambas hormonas, y esa forma recortada ya no activa el receptor como lo hace la intacta. La enzima está muy extendida, así que las hormonas naturales duran poco. <a class="cite" href="https://doi.org/10.1016/s0167-0115(99)00089-0" target="_blank" rel="noopener nofollow">(Referencia: Mentlein, 1999)</a></p>
        <p>Una molécula pensada para estudiarse durante horas en vez de minutos tiene que sobrevivir a eso. De ahí salen dos movimientos de diseño, y los dos son visibles en los compuestos.</p>
        <ul>
          <li><b>Cambiar los residuos que la enzima lee.</b> Sustituir cerca del sitio de corte le quita el agarre.</li>
          <li><b>Unir un ácido graso.</b> La acilación permite a la molécula asociarse de forma reversible con la albúmina sérica, y los péptidos unidos a albúmina se eliminan más despacio. <a class="cite" href="https://doi.org/10.1007/s13318-020-00664-y" target="_blank" rel="noopener nofollow">(Referencia: Hijazi, 2021)</a></li>
        </ul>
        <p>Los dos cambios hacen además la molécula más grande y más hidrofóbica, que es por lo que estos compuestos se comportan distinto de un péptido corto corriente en una <a href="article/high-performance-liquid-chromatography-hplc/">columna de fase reversa</a>.</p>

        <h2>Una nota sobre los números que siguen al nombre</h2>
        <p>La GLP-1 aparece en la literatura con un rango numérico adjunto, porque la hormona activa es un fragmento cortado de un precursor mayor y existe más de un fragmento. Una de las formas circulantes termina además en amida y no en ácido libre. Esos números y ese final son parte de la identidad de la molécula, y cambian su masa, así que una especificación que los cita está citando algo que una medición puede confirmar. <a class="cite" href="https://doi.org/10.1053/j.gastro.2007.03.054" target="_blank" rel="noopener nofollow">(Referencia: Baggio y Drucker, 2007)</a></p>

        <h2>Por qué los receptores se volvieron dianas</h2>
        <p>Una vez se sabe que dos receptores están en la misma vía, la pregunta de laboratorio evidente es qué cambia cuando una sola molécula actúa sobre uno, sobre el otro, o sobre ambos. Esa pregunta produjo la generación actual de compuestos: agonistas selectivos de GLP-1, <a href="article/what-is-tirzepatide/">agonistas duales</a> que actúan también sobre GIP, y <a href="article/what-is-retatrutide/">agonistas triples</a> que añaden el receptor del glucagón.</p>
        <p>Actuar sobre dos receptores no es actuar igual sobre los dos. El trabajo de farmacología de receptores ha descrito al menos un agonista dual como desequilibrado entre sus dos dianas, así que la cuenta de receptores de una descripción dice menos de lo que aparenta. <a class="cite" href="https://doi.org/10.1172/jci.insight.140532" target="_blank" rel="noopener nofollow">(Referencia: Willard et al., 2020)</a> El vocabulario general está en nuestra nota sobre <a href="article/agonist-vs-antagonist/">agonistas y antagonistas</a>.</p>

        <h2>Dependencia de glucosa</h2>
        <p>El nombre GIP lleva dentro un detalle que conviene leer: dependiente de glucosa. La actividad liberadora de insulina de estas hormonas está ligada a que haya glucosa presente, así que la señal es condicional al estado en que ya se encuentra el sistema. Es parte de por qué el eje de las incretinas se estudia como mecanismo regulador y no como un simple interruptor. <a class="cite" href="https://doi.org/10.1053/j.gastro.2007.03.054" target="_blank" rel="noopener nofollow">(Referencia: Baggio y Drucker, 2007)</a></p>

        <h2>Qué significa esto para un vial</h2>
        <p>Conocer la biología explica por qué estos compuestos están diseñados como lo están. No dice nada del material que tienes delante. Un péptido largo y acilado es más difícil de sintetizar limpio que uno corto, así que la cifra de pureza y la medición de identidad de su <a href="article/how-to-read-a-certificate-of-analysis/">certificado de análisis</a> cargan aquí más peso, y un lote se puede contrastar con su documentación por <a href="verify/">número de lote</a>.</p>

        <h2>Alcance</h2>
        <p>Todo lo anterior es biología de fondo y contexto de laboratorio. Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué son las incretinas?",
          "a": "Hormonas liberadas por el intestino que contribuyen a la respuesta de insulina cuando los nutrientes llegan por esa vía. La misma cantidad de glucosa produce una respuesta mayor por boca que directamente a vena, y esa diferencia es el efecto incretina."
        },
        {
          "q": "¿Cuáles son las dos incretinas principales?",
          "a": "GIP, polipéptido insulinotrópico dependiente de glucosa, y GLP-1, péptido similar al glucagón tipo 1. Cada una actúa a través de su propio receptor, y los dos pertenecen a la misma familia estructural que el del glucagón."
        },
        {
          "q": "¿Por qué las incretinas naturales duran poco?",
          "a": "Una enzima llamada dipeptidil peptidasa-4 retira los dos primeros residuos de ambas hormonas, y la forma recortada ya no activa el receptor como la intacta. La enzima está muy extendida, así que las hormonas naturales no duran."
        },
        {
          "q": "¿Por qué los péptidos sintéticos de incretina llevan un ácido graso?",
          "a": "La acilación permite a la molécula asociarse de forma reversible con la albúmina sérica, y los péptidos unidos a albúmina se eliminan más despacio. La vuelve además más hidrofóbica, lo que cambia su comportamiento en una columna de fase reversa."
        },
        {
          "q": "¿Qué significa dependiente de glucosa en el nombre GIP?",
          "a": "Que la actividad liberadora de insulina está ligada a que haya glucosa presente, así que la señal depende del estado en que ya se encuentra el sistema. Se estudia como mecanismo regulador y no como un simple interruptor."
        },
        {
          "q": "¿Actuar sobre dos receptores de incretina duplica el efecto?",
          "a": "No. El trabajo de farmacología ha descrito al menos un agonista dual como desequilibrado entre sus dos dianas, así que el número de receptores que nombra una descripción dice poco sobre cómo se reparte la actividad entre ellos."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'what-are-copper-peptides': {
      title: 'Péptidos de cobre: complejos de coordinación, no péptidos corrientes',
      metaTitle: 'Péptidos de cobre: por qué el nombre no fija la fórmula',
      metaDescription: 'Por qué el cobre nunca anda suelto, qué hace que una secuencia lo una, por qué la fórmula varía entre fuentes y qué huella deja el metal en el espectro.',
      category: 'Investigación con péptidos',
      date: '03 ago 2026',
      excerpt: 'El metal es parte del compuesto, y eso cambia lo que hay que probar.',
      imageAlt: 'Complejos de coordinación en vez de péptidos, y el patrón isotópico que lo demuestra.',
      body: `
        <p class="lead">Los péptidos de cobre se archivan con el resto de los péptidos de investigación, y pertenecen a otra categoría química. Son complejos de coordinación: una secuencia corta sujetando un ion metálico. El metal es parte del compuesto, lo que cambia cómo se fabrican, cómo se comportan en una columna y qué tiene que establecer un certificado.</p>

        <h2>Por qué cobre, y por qué nunca anda suelto</h2>
        <p>El cobre es un oligoelemento esencial. Las enzimas lo usan para mover electrones, que es justo lo que lo hace útil y lo que lo hace peligroso: un metal que cambia de estado de oxidación con facilidad impulsa reacciones a las que nadie lo invitó. <a class="cite" href="https://doi.org/10.1016/j.cub.2011.09.040" target="_blank" rel="noopener nofollow">(Referencia: Festa y Thiele, 2011)</a></p>
        <p>La biología lo resuelve no dejándolo nunca libre. El cobre se pasa entre proteínas de unión y se entrega a su destino sin soltarse, de modo que la reserva de cobre no unido dentro de una célula es prácticamente nula. <a class="cite" href="https://doi.org/10.1016/j.cbpa.2010.01.003" target="_blank" rel="noopener nofollow">(Referencia: Lutsenko, 2010)</a> Un péptido que une cobre con fuerza está haciendo por tanto algo que el sistema hace constantemente, y esa es parte de la razón de que estas secuencias atraigan atención.</p>

        <h2>Qué hace que una secuencia una cobre</h2>
        <p>Sujetar un metal requiere varios átomos donadores colocados a su alrededor a la vez. Los péptidos cortos con una histidina cerca del extremo amino son una clase reconocida de ligandos de cobre, porque la amina terminal, el imidazol de la histidina y uno o más nitrógenos del esqueleto pueden colocarse juntos. <a class="cite" href="https://doi.org/10.1021/ar9501535" target="_blank" rel="noopener nofollow">(Referencia: Harford y Sarkar, 1997)</a></p>
        <p>Usar un nitrógeno del esqueleto como donador tiene una consecuencia que conviene entender: ese nitrógeno tiene que perder su protón para unir el metal. El complejo lleva por tanto una carga distinta de la del péptido libre, y cuánto complejo hay presente depende del pH. Un péptido de cobre no es una especie fija sino un equilibrio que se sitúa en algún punto según las condiciones.</p>

        <h2>Los dos que vas a encontrarte</h2>
        <ul>
          <li><b><a href="article/what-is-ghk-cu/">GHK-Cu</a></b>, el complejo de cobre de la glicil-histidil-lisina, y el más estudiado del grupo. La geometría de su complejo de cobre en disolución se determinó en 1982. <a class="cite" href="https://doi.org/10.1021/bi00262a004" target="_blank" rel="noopener nofollow">(Referencia: Freedman et al., 1982)</a></li>
          <li><b><a href="article/what-is-ahk-cu/">AHK-Cu</a></b>, donde el primer residuo es alanina en vez de glicina.</li>
        </ul>
        <p>Un residuo de diferencia es justo por lo que se compara el par. Cambiar la primera posición cambia el entorno inmediato de uno de los átomos donadores, y comparar secuencias casi idénticas es una forma estándar de preguntar qué aporta un residuo concreto.</p>

        <h2>Fabricar uno son dos problemas</h2>
        <p>La mitad peptídica es rutina. Un tripéptido es una <a href="article/peptide-synthesis/">síntesis en fase sólida</a> corta, tres ciclos de acoplamiento y un corte, y las secuencias implicadas no llevan residuos difíciles.</p>
        <p>Formar el complejo es la otra mitad, y es donde un lote puede salir mal sin que el péptido tenga la culpa. El metal hay que introducirlo en condiciones controladas para que la proporción salga a un cobre por péptido, y el pH tiene que quedar donde domina la especie pretendida. Una preparación escasa de cobre contiene péptido libre; una sobrada lleva cobre que la secuencia no sujeta. Las dos son invisibles para una cifra de pureza que solo mira al péptido.</p>

        <h2>El color es una comprobación débil</h2>
        <p>Los complejos de cobre con donadores de nitrógeno absorben en el visible, así que el material es coloreado mientras el péptido libre no lo es. Un vial de complejo auténtico no parece un vial de polvo blanco.</p>
        <p>Útil como comprobación de cordura y nada más. El color dice que hay una especie de cobre presente. No dice la estequiometría, ni la pureza del péptido, ni si el complejo es el pretendido.</p>

        <h2>El nombre no fija la fórmula</h2>
        <p>Para un péptido corriente, la secuencia define el material. Para un complejo metálico no. La fórmula escrita depende de si el nitrógeno que une se cuenta desprotonado, de cuál es la carga total, de qué contraión la equilibra, y de si la entrada describe un péptido por cobre o dos. Las bases de datos públicas resuelven esas elecciones de forma distinta, así que un mismo nombre arrastra varias fórmulas y varias masas.</p>
        <p>No es descuido de las bases. Refleja que lo que se nombra es una especie en equilibrio. La consecuencia práctica es que la documentación del lote carga aquí más peso que la etiqueta.</p>

        <h2>El cobre deja huella en el espectro</h2>
        <p>El cobre tiene dos isótopos estables, cobre-63 y cobre-65, presentes en la naturaleza en torno al 69 y al 31 por ciento. Cualquier especie que contenga un solo átomo de cobre muestra por tanto un par de picos separados por dos unidades de masa en aproximadamente esa proporción, y el péptido libre no muestra nada parecido.</p>
        <p>Ese patrón es una comprobación interna incorporada a la medición de identidad, y es uno de los pocos sitios donde la <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> confirma más que el número que reporta.</p>

        <h2>Por qué una cifra de pureza responde menos aquí</h2>
        <p>Un porcentaje de pureza de <a href="article/high-performance-liquid-chromatography-hplc/">cromatografía en fase reversa</a> reporta qué proporción del material detectado era la secuencia buscada. No reporta cuánto cobre hay ni si está unido en la proporción pretendida.</p>
        <p>Hay además una trampa metodológica. Los métodos de fase reversa para péptidos corren a pH bajo con un aditivo ácido, y las condiciones ácidas desplazan un complejo metálico lábil hacia su forma disociada. Un pico limpio puede ser un pico limpio del tripéptido libre. Para un complejo metálico las condiciones del análisis son parte del resultado, y el contenido de cobre merece reportarse como cifra propia. Nuestra guía sobre <a href="article/how-to-read-a-certificate-of-analysis/">leer un certificado</a> cubre qué trae un documento completo.</p>

        <h2>Manejo</h2>
        <p>Estos compuestos se despachan <a href="article/lyophilization-freeze-drying/">liofilizados</a> y siguen las reglas de siempre: secos, frescos, lejos de la luz, y dejando que un vial frío alcance la temperatura ambiente antes de abrirlo para que no se forme condensación por dentro. Cualquier vial de Codex Research se contrasta con su documentación por <a href="verify/">número de lote</a>.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es un péptido de cobre?",
          "a": "Un complejo de coordinación: una secuencia peptídica corta sujetando un ion de cobre. El metal es parte del compuesto, lo que los coloca en una categoría química distinta de la de los péptidos de investigación corrientes."
        },
        {
          "q": "¿Por qué la biología mantiene el cobre unido?",
          "a": "Porque el cobre cambia de estado de oxidación con facilidad, lo que lo hace útil en enzimas y reactivo donde no se le quiere. Se pasa entre proteínas de unión y se entrega sin soltarse, de modo que la reserva de cobre no unido dentro de una célula es prácticamente nula."
        },
        {
          "q": "¿Qué hace que una secuencia una cobre?",
          "a": "Varios átomos donadores colocados alrededor del metal a la vez. Las secuencias cortas con una histidina cerca del extremo amino pueden colocar juntos la amina terminal, el imidazol de la histidina y uno o más nitrógenos del esqueleto."
        },
        {
          "q": "¿Por qué distintas fuentes dan fórmulas distintas para el mismo péptido de cobre?",
          "a": "Porque la fórmula escrita depende de si el nitrógeno que une se cuenta desprotonado, de la carga total, del contraión y de si la entrada describe un péptido por cobre o dos. El compuesto es una especie en equilibrio, no una fórmula fija."
        },
        {
          "q": "¿La espectrometría de masas confirma que hay cobre?",
          "a": "Sí, y de forma distintiva. El cobre tiene dos isótopos estables con una abundancia natural en torno al 69 y al 31 por ciento, así que una especie con un átomo de cobre muestra un par de picos característico separado por dos unidades de masa. El péptido libre no lo muestra."
        },
        {
          "q": "¿Basta una cifra de pureza por HPLC para un péptido de cobre?",
          "a": "No. Reporta la proporción del material detectado que era la secuencia buscada, no cuánto cobre hay ni si está unido como se pretendía. Las condiciones ácidas de fase reversa además pueden desplazar el complejo hacia su forma disociada."
        }
      ],
      cta: '<a href="verify/">Verifica un número de lote</a> o mira el <a href="catalog/">catálogo de Codex Research</a>. Cada lote sale con su certificado de análisis.',
    },

    'verifying-a-peptide-supplier-checklist': {
      title: 'Verificar a un proveedor de péptidos: la lista',
      metaTitle: 'Verificar a un proveedor de péptidos antes de pagar',
      metaDescription: 'Siete comprobaciones antes de pagar: número de lote, método declarado, fecha, quién firma, el cromatograma, contenido neto y lo que el papel omite.',
      category: 'Investigación con péptidos',
      date: '28 sep 2026',
      excerpt: 'Siete cosas que se pueden comprobar antes de pagar, y qué resuelve cada una.',
      imageAlt: 'Siete comprobaciones que se pueden hacer antes de pagar, y qué resuelve cada una.',
      body: `
        <p class="lead">Todas las comprobaciones de abajo se pueden hacer antes de que cambie el dinero de manos, a partir de documentos que un proveedor tiene o no tiene. Ninguna exige confiar en nadie y ninguna habla de una empresa en particular: son propiedades de un documento, y un documento las cumple o no.</p>

        <h2>1. ¿El número de lote del papel coincide con el del vial?</h2>
        <p>Va primero porque de ella dependen todas las demás. Un certificado describe un lote. Si el número impreso en la etiqueta no coincide con el del documento, el documento describe material de otro, por buenas que sean las cifras que trae.</p>
        <p>Pide el certificado del lote que vas a recibir, no un certificado de muestra. Un proveedor que solo puede enseñar un documento genérico está diciendo que el análisis no es por lote. Nuestra nota sobre <a href="article/how-to-read-a-certificate-of-analysis/">cómo leer un certificado</a> repasa los campos uno a uno.</p>

        <h2>2. ¿Hay un método declarado junto a cada cifra?</h2>
        <p>«Pureza: 99 %» es una afirmación. «Pureza: 99,2 % por RP-HPLC, C18, TFA 0,1 %, gradiente 20-60 % de acetonitrilo en 30 min, detección a 214 nm» es un resultado, porque otro podría repetirlo.</p>
        <p>Las condiciones no son adorno. La columna, el gradiente y la longitud de onda de detección cambian el número que sale, y el mismo lote analizado de dos maneras devuelve dos cifras honestas. Las guías para validar procedimientos analíticos existen justamente porque un resultado es inseparable del procedimiento que lo produjo. <a class="cite" href="https://doi.org/10.1201/b12039" target="_blank" rel="noopener nofollow">(Ref.: Swartz y Krull, 2012)</a> Nuestra nota sobre <a href="article/peptide-purity-hplc-explained/">qué mide una cifra de pureza</a> lo desarrolla.</p>

        <h2>3. ¿Tiene fecha de análisis?</h2>
        <p>Un resultado sin fecha no está atado a un momento en la vida de ese lote. Los péptidos se degradan por rutas conocidas y todas avanzan con el tiempo y la temperatura, así que una medición de hace dieciocho meses describe el material como era entonces. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a></p>
        <p>La fecha además deja ver algo que su ausencia tapa: si el documento se produjo para este lote o se reutilizó.</p>

        <h2>4. ¿Quién lo firma, y vende el material?</h2>
        <p>Un certificado es una afirmación de quien lo emite. El análisis independiente importa porque separa a quien hace la afirmación de quien cobra, y los laboratorios que trabajan bajo normas de competencia reconocidas se evalúan contra criterios definidos de competencia e imparcialidad.</p>
        <p>Qué dice el número es una pregunta. Quién lo produjo, y con qué método, es la otra. Un documento sin laboratorio nombrado y sin firma no deja a nadie respondiendo por él.</p>

        <h2>5. ¿Informa identidad además de pureza?</h2>
        <p>Responden preguntas distintas y un documento con una sola es medio documento. La pureza que sale de la <a href="article/high-performance-liquid-chromatography-hplc/">cromatografía</a> dice qué proporción del material detectado corresponde a un componente principal. No tiene opinión sobre cuál es ese componente.</p>
        <p>La identidad viene de la <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, comparando una masa medida contra la masa calculada a partir de la secuencia pretendida. Una muestra puede ser 99 % pura y ser 99 % de la molécula equivocada, y el cromatograma se vería idéntico.</p>

        <h2>6. ¿Separa pureza de contenido neto?</h2>
        <p>La pureza cromatográfica pregunta por los picos: de todo lo que el método detectó, ¿qué proporción era el objetivo? El contenido neto de péptido pregunta por el polvo: de lo que pesaste, ¿cuánto es péptido y cuánto contraión y agua?</p>
        <p>La diferencia es real. El material purificado por fase reversa se aísla como sal, así que parte del polvo es contraión y parte es agua absorbida. Un lote puede ser 99 % puro por área y estar bastante por debajo del 99 % de péptido en masa, sin contradicción entre las dos cifras. Un certificado que informa solo una no está mal, está incompleto. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> cubre el resto de la masa.</p>

        <h2>7. Si viene la traza, ¿aguanta la mirada?</h2>
        <p>Un pico alto y simétrico sobre una línea base plana es la imagen que quieres. Los picos pequeños cerca del principal son frecuentes en síntesis y suelen corresponder a especies muy emparentadas, como las secuencias de deleción, que se diferencian del objetivo en un solo residuo. Un hombro significa que el método apenas separó algo.</p>
        <p>Una imagen con resolución insuficiente para leer los ejes no es evidencia. Un cromatograma sin escala tampoco.</p>

        <h2>Qué significa que falte una línea</h2>
        <p>Algunos campos son opcionales de verdad. El contenido de endotoxina importa para trabajar con células en cultivo y es irrelevante en un experimento de química, así que su ausencia en un documento no es automáticamente un hueco. <a class="cite" href="https://doi.org/10.1146/annurev.biochem.71.110601.135414" target="_blank" rel="noopener nofollow">(Ref.: Raetz y Whitfield, 2002)</a></p>
        <p>La descripción honesta de un parámetro no medido es que no se midió, no que el material esté libre de él. Un proveedor que lo dice así es más fácil de creer que uno cuyo documento insinúa una medición que nunca ocurrió.</p>

        <h2>Una especificación no es un resultado</h2>
        <p>Conviene decirlo aparte porque en la página se parecen. «≥99 % por HPLC» enuncia el umbral que el lote tenía que cumplir. «99,2 %, medido el 14 de marzo, lote CDX-1017» es la medición de un lote un día concreto.</p>
        <p>Las dos tienen su sitio. Solo una te habla del material que vas a comprar, y el número de lote es el hilo que conecta una afirmación con una medición que puedes <a href="verify/">comprobar</a>.</p>

        <h2>Lo que esta lista no es</h2>
        <p>No es un juicio sobre ningún proveedor. Cada punto describe una propiedad de un documento, y cualquier proveedor puede cumplir los siete produciendo mejores documentos. De eso se trata: las comprobaciones son sobre lo que se puede verificar, no sobre quién vende.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué hay que pedirle a un proveedor de péptidos antes de comprar?",
          "a": "Que el número de lote del certificado coincida con el del vial, que junto a cada cifra haya un método y una fecha, quién firma el documento, si informa identidad además de pureza, y si separa el contenido neto de péptido de la pureza cromatográfica."
        },
        {
          "q": "¿Por qué el número de lote es lo más importante?",
          "a": "Porque un certificado describe un lote. Si el número del documento no coincide con el de la etiqueta, el documento describe otro material, por buenas que parezcan sus cifras."
        },
        {
          "q": "¿Qué convierte una cifra de pureza en un resultado y no en una afirmación?",
          "a": "El método declarado al lado. La columna, el gradiente y la longitud de onda de detección cambian el número, así que un porcentaje citado sin sus condiciones no lo puede repetir nadie más."
        },
        {
          "q": "¿Por qué no basta con la pureza?",
          "a": "La pureza dice qué proporción del material detectado es un componente principal, sin identificarlo. Una muestra podría ser 99 % pura y ser 99 % de la molécula equivocada. La identidad viene de una medición de masa."
        },
        {
          "q": "¿Cuál es la diferencia entre pureza y contenido neto de péptido?",
          "a": "La pureza es el área del pico objetivo sobre el área total detectada. El contenido neto es la proporción del polvo pesado que es péptido y no contraión ni agua absorbida. Un lote puede ser 99 % puro por área y estar bastante por debajo en masa."
        },
        {
          "q": "¿Es mala señal que falte la línea de endotoxinas?",
          "a": "No necesariamente. La endotoxina importa al trabajar con células en cultivo y es irrelevante en muchos experimentos de química. Lo que importa es que un parámetro no medido se describa como no medido, y no se insinúe que está ausente."
        }
      ],
      cta: 'Pide el certificado de cualquier lote antes de encargar, o <a href="verify/">comprueba un número de lote</a> contra su papelería.',
    },

    'certificate-of-analysis-glossary': {
      title: 'Certificado de análisis: glosario de términos',
      metaTitle: 'Certificado de análisis: glosario de cada término',
      metaDescription: 'Definiciones claras de lo que aparece en un certificado: RP-HPLC, ESI-MS, contenido neto de péptido, TFA, LAL, especificación, normalización de área y más.',
      category: 'Investigación con péptidos',
      date: '28 sep 2026',
      excerpt: 'Las abreviaturas de un certificado, definidas una por una.',
      imageAlt: 'Las abreviaturas de un certificado de análisis, definidas una por una.',
      body: `
        <p class="lead">Un certificado es un documento corto lleno de abreviaturas, y la mayoría son nombres de métodos más que jerga. Cuando sabes qué pregunta responde cada una, la página se lee rápido. Van agrupadas por lo que dicen, no en orden alfabético, porque así se lee un certificado.</p>

        <h2>Términos sobre qué es el material</h2>

        <h3>ESI-MS</h3>
        <p>Espectrometría de masas con ionización por electrospray. La muestra se pulveriza desde una disolución a través de una aguja cargada, lo que produce iones sin romper la molécula, y el instrumento mide su relación masa-carga. <a class="cite" href="https://doi.org/10.1126/science.2675315" target="_blank" rel="noopener nofollow">(Ref.: Fenn et al., 1989)</a> Los péptidos suelen aparecer con varias cargas a la vez, así que un compuesto da una familia de señales emparentadas que el programa convierte de vuelta a una sola masa.</p>

        <h3>MALDI-TOF</h3>
        <p>Desorción/ionización láser asistida por matriz, con analizador de tiempo de vuelo. Otra forma de fabricar iones: la muestra se mezcla con una matriz que absorbe la luz del láser, y el tiempo de vuelo hasta el detector da la masa. <a class="cite" href="https://doi.org/10.1021/ac00171a028" target="_blank" rel="noopener nofollow">(Ref.: Karas y Hillenkamp, 1988)</a> Tiende a producir iones con una sola carga, lo que deja un espectro más sencillo de leer.</p>

        <h3>Masa observada y masa teórica</h3>
        <p>La masa teórica se calcula a partir de la secuencia pretendida, átomo por átomo. La observada es la que midió el instrumento. La comprobación de identidad es la comparación de las dos, y el certificado debería enseñar ambas en vez de un «conforme» a secas. Nuestra nota sobre <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> explica por qué las dos cifras casi nunca coinciden hasta el último decimal.</p>

        <h3>Masa monoisotópica y masa media</h3>
        <p>Dos maneras legítimas de calcular la masa de la misma molécula. La monoisotópica usa el isótopo más ligero de cada elemento; la media usa la mezcla isotópica natural. En un péptido se diferencian en unas pocas unidades, suficiente para parecer un error si comparas una medición monoisotópica contra un cálculo de masa media.</p>

        <h2>Términos sobre cuánto hay</h2>

        <h3>RP-HPLC</h3>
        <p>Cromatografía líquida de alta resolución en fase reversa. La separación que hay detrás de casi toda cifra de pureza: la muestra atraviesa una columna rellena de una fase estacionaria apolar, y los componentes salen en momentos distintos según con cuánta fuerza se retengan. <a class="cite" href="https://doi.org/10.1002/0471973106" target="_blank" rel="noopener nofollow">(Ref.: Dong, 2006)</a> Lo de «fase reversa» es histórico: la fase estacionaria es la apolar, al revés de como se hacía antes.</p>

        <h3>C18</h3>
        <p>La fase estacionaria más común, una cadena de dieciocho carbonos unida a partículas de sílice. Las cadenas más cortas, C8 y C4, retienen menos y se eligen a menudo para péptidos grandes.</p>

        <h3>Gradiente</h3>
        <p>La mezcla de disolventes que cambia a lo largo de la carrera, normalmente subiendo el acetonitrilo en un tiempo fijado. La forma del gradiente cambia lo bien que se separan dos picos cercanos, y por eso va al lado de una cifra de pureza.</p>

        <h3>Normalización de área</h3>
        <p>Cómo se calcula casi siempre un porcentaje de pureza: el área del pico objetivo dividida entre el área total de todos los picos detectados. La expresión importa porque define lo que el número no incluye. Todo lo que el método no detectó está ausente del numerador y del denominador, así que las sales y el agua no aparecen. Nuestra nota sobre <a href="article/peptide-purity-hplc-explained/">la pureza por HPLC</a> lo detalla.</p>

        <h3>Longitud de onda de detección</h3>
        <p>En péptidos suele ser 214 nm o 220 nm, donde absorbe el propio enlace peptídico, así que todo péptido de la muestra es visible. A 280 nm solo absorben los residuos aromáticos, de modo que un péptido sin triptófano, tirosina ni fenilalanina apenas se registraría.</p>

        <h3>Tiempo de retención</h3>
        <p>Cuánto tarda un componente en salir de la columna, en minutos. Es una propiedad del método más que de la molécula, así que solo significa algo junto a las condiciones que lo produjeron.</p>

        <h2>Términos sobre masa frente a pureza</h2>

        <h3>Contenido neto de péptido</h3>
        <p>La proporción del polvo pesado que es péptido, frente a contraión, agua absorbida y cualquier excipiente. Distinto de la pureza, que describe los picos detectados. Un lote puede ser 99 % puro por área y estar bastante por debajo en masa, sin que ninguna cifra esté mal.</p>

        <h3>TFA</h3>
        <p>Ácido trifluoroacético, el aditivo de casi toda purificación en fase reversa. Deja el péptido como sal de TFA, así que parte del peso del polvo es contraión. Por eso a veces se informa el contenido de TFA. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> cubre el resto.</p>

        <h3>Contraión</h3>
        <p>El ion emparejado con los grupos cargados del péptido. Normalmente trifluoroacetato, a veces acetato o cloruro. Es una parte real de la masa del sólido y es la razón de que el contenido neto y la pureza se separen.</p>

        <h3>Pérdida por secado y contenido de agua</h3>
        <p>Dos formas de medir el agua de un sólido. La pérdida por secado pesa la muestra antes y después de calentarla; la valoración de Karl Fischer mide el agua específicamente por una reacción química. El material liofilizado es <a href="article/lyophilization-freeze-drying/">higroscópico</a> y toma agua del aire, así que esta cifra se mueve con el manejo.</p>

        <h2>Términos sobre contaminación</h2>

        <h3>LAL y UE/mg</h3>
        <p>El ensayo con lisado de amebocitos de Limulus, que detecta endotoxina bacteriana, en unidades de endotoxina por miligramo. Importa al trabajar con células en cultivo, donde la endotoxina activa la señalización inmunitaria a concentraciones muy bajas, y es irrelevante en muchos experimentos de química. <a class="cite" href="https://doi.org/10.1146/annurev.biochem.71.110601.135414" target="_blank" rel="noopener nofollow">(Ref.: Raetz y Whitfield, 2002)</a> Nuestra nota sobre <a href="article/endotoxins-in-research-peptides/">endotoxinas</a> explica por qué no la quita una esterilización corriente.</p>

        <h3>Disolventes residuales</h3>
        <p>Restos de los disolventes usados en la síntesis y la purificación, sobre todo acetonitrilo. Se informan en partes por millón cuando se miden.</p>

        <h3>Secuencia de deleción</h3>
        <p>Un péptido al que le falta un residuo, producido cuando un acoplamiento no se completa durante la <a href="article/peptide-synthesis/">síntesis</a>. Es el motivo más frecuente de un pico pequeño pegado al principal, porque se diferencia del objetivo en un solo aminoácido.</p>

        <h2>Términos sobre el documento mismo</h2>

        <h3>Especificación</h3>
        <p>El umbral que el lote tenía que cumplir, escrito como «≥98 %» o «no más de 1 %». Una especificación es una regla, no una medición. Un certificado que solo lista especificaciones te dice qué se exigía, no qué se encontró.</p>

        <h3>Resultado</h3>
        <p>El valor medido para este lote ese día: «99,2 %». Esta es la cifra que describe tu material.</p>

        <h3>Número de lote</h3>
        <p>El identificador que ata el documento a una cantidad física de material. Sin él, el certificado no se puede pegar a nada que puedas sostener, y es lo que usas para <a href="verify/">buscar un lote</a>.</p>

        <h3>Validación del método</h3>
        <p>La evidencia de que un procedimiento analítico hace lo que dice, evaluada por especificidad, exactitud, precisión y otras características definidas. <a class="cite" href="https://doi.org/10.1201/b12039" target="_blank" rel="noopener nofollow">(Ref.: Swartz y Krull, 2012)</a> Es la razón de que «por RP-HPLC» sea una frase con contenido y no un adorno.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué significa RP-HPLC en un certificado de análisis?",
          "a": "Cromatografía líquida de alta resolución en fase reversa, la técnica de separación detrás de casi toda cifra de pureza. La muestra atraviesa una columna con fase estacionaria apolar y sus componentes salen en momentos distintos según con cuánta fuerza se retengan."
        },
        {
          "q": "¿Qué es el contenido neto de péptido?",
          "a": "La proporción del polvo pesado que es péptido de verdad y no contraión, agua absorbida ni excipiente. Responde una pregunta distinta de la pureza, que describe los picos detectados y no la masa."
        },
        {
          "q": "¿Por qué aparece TFA en el certificado de un péptido?",
          "a": "El ácido trifluoroacético es el aditivo habitual en la purificación por fase reversa, así que el péptido se aísla como sal de TFA y parte del peso del polvo es contraión trifluoroacetato."
        },
        {
          "q": "¿Cuál es la diferencia entre una especificación y un resultado?",
          "a": "Una especificación es el umbral que el lote tenía que cumplir, por ejemplo ≥98 %. Un resultado es el valor medido para ese lote un día concreto. Solo el resultado describe el material que vas a comprar."
        },
        {
          "q": "¿Qué significa UE/mg?",
          "a": "Unidades de endotoxina por miligramo, del ensayo LAL. Cuantifica la endotoxina bacteriana, que importa al trabajar con células en cultivo y suele ser irrelevante en experimentos de química."
        },
        {
          "q": "¿Qué es una secuencia de deleción?",
          "a": "Un péptido al que le falta un residuo porque un acoplamiento de la síntesis no terminó. Como se diferencia del objetivo en un solo aminoácido, suele salir como un pico pequeño pegado al principal."
        }
      ],
      cta: 'Cada lote que enviamos lleva un certificado con estos campos rellenos. <a href="verify/">Busca uno</a>.',
    },

    'documents-that-accompany-a-peptide-batch': {
      title: 'Los documentos que acompañan a un lote',
      metaTitle: 'Qué documentos trae un lote de péptido y qué prueba cada uno',
      metaDescription: 'Certificado, cromatograma, espectro de masas, ficha de seguridad y etiqueta responden preguntas distintas. Qué prueba cada uno y qué deja abierto.',
      category: 'Investigación con péptidos',
      date: '28 sep 2026',
      excerpt: 'Cinco documentos, cinco preguntas distintas. Qué resuelve cada uno y qué deja abierto.',
      imageAlt: 'Los documentos que acompañan a un lote de péptido y qué prueba cada uno.',
      body: `
        <p class="lead">Un lote de material puede llegar con varios documentos, y no son versiones unos de otros. Cada uno responde una pregunta que los demás no responden, y saber cuál es cuál te ahorra leer un documento como prueba de algo de lo que nunca trató.</p>

        <h2>El certificado de análisis</h2>
        <p>El documento resumen. Nombra el lote, lista qué se midió, da el resultado de cada parámetro y el método que lo produjo, y lleva fecha y firma.</p>
        <p>Es el documento al que se refiere la gente cuando dice que un péptido «tiene COA», y el que más se enseña cuando se pide. Por eso vale la pena ser preciso sobre sus límites.</p>
        <p>Establece qué encontró alguien al analizar este lote. No establece que el material que tienes delante sea ese lote, para lo cual está el número de la etiqueta, y no dice nada de los parámetros que no lista. Los campos van uno a uno en nuestra nota sobre <a href="article/how-to-read-a-certificate-of-analysis/">cómo leer un certificado</a>, y las abreviaturas en el <a href="article/certificate-of-analysis-glossary/">glosario</a>.</p>

        <h2>El cromatograma</h2>
        <p>La traza cruda detrás de la cifra de pureza: respuesta del detector contra tiempo, con el objetivo como pico grande y todo lo demás que el método detectó como picos menores.</p>
        <p>Un certificado puede informar 99,2 % sin enseñarte dónde está el 0,8 % restante. La traza lo enseña. Un hombro en el pico principal significa que el método apenas separó algo; varios picos pequeños repartidos a lo largo de la carrera son una imagen distinta de un solo pico pegado al objetivo, que en péptidos sintéticos suele corresponder a una <a href="article/peptide-synthesis/">secuencia de deleción</a> que se diferencia en un residuo.</p>
        <p>Los ejes son parte de la evidencia. Una traza sin escala en el eje de tiempo no se puede comparar contra nada, y una imagen con resolución insuficiente para leer las etiquetas es una foto de un cromatograma más que un cromatograma.</p>
        <p>Lo que no te puede decir es qué son esos picos. La cromatografía ordena por con cuánta fuerza se pega algo a una columna, no por identidad. <a class="cite" href="https://doi.org/10.1002/0471973106" target="_blank" rel="noopener nofollow">(Ref.: Dong, 2006)</a> Tampoco te puede enseñar nada que el detector no viera: a 214 nm absorbe el enlace peptídico, pero las sales y el agua pasan invisibles.</p>

        <h2>El espectro de masas</h2>
        <p>La evidencia de identidad. El instrumento mide relaciones masa-carga, y la masa medida se compara contra la masa calculada a partir de la secuencia pretendida. <a class="cite" href="https://doi.org/10.1126/science.2675315" target="_blank" rel="noopener nofollow">(Ref.: Fenn et al., 1989)</a></p>
        <p>Es el único de estos documentos que trata de qué es la molécula. Un cromatograma con un solo pico limpio es compatible con una muestra pura de un compuesto completamente equivocado, y solo una medición de masa cierra ese hueco. Nuestra nota sobre <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> explica cómo funciona la comparación.</p>
        <p>Su punto ciego es el espejo del anterior: un espectro puede confirmar que la masa es la correcta y decir poco de cuánto más hay presente. Dos moléculas de masa idéntica son indistinguibles solo por masa, y por eso identidad y pureza se leen juntas.</p>

        <h2>La ficha de datos de seguridad</h2>
        <p>Un documento de comunicación de peligros, normalizado en dieciséis secciones por el Sistema Globalmente Armonizado, que cubre identificación, peligros, composición, primeros auxilios, manejo, almacenamiento, toxicología y eliminación en un orden fijo. <a class="cite" href="https://doi.org/10.18356/9789210019071c006" target="_blank" rel="noopener nofollow">(Ref.: UNECE, 2023)</a> El orden es fijo para que cualquiera encuentre la misma información en el mismo sitio, la escriba quien la escriba.</p>
        <p>Se confunde a menudo con un documento de calidad. No lo es. Una ficha describe una sustancia como clase, no un lote, así que dos lotes de purezas muy distintas llevan fichas idénticas. Te dice cómo manejar el material con seguridad y nada sobre qué hay en el vial.</p>

        <h2>La etiqueta</h2>
        <p>El documento más corto y el que ata los demás a un objeto físico. Nombre del compuesto, número de lote, cantidad, condición de conservación y una declaración de para qué es el material.</p>
        <p>El número de lote es todo el asunto. Es el hilo que conecta un certificado con algo que puedes sostener, y sin él la papelería describe material en abstracto. Las condiciones de conservación van ahí por la misma razón: un péptido se degrada por rutas conocidas que avanzan con el tiempo y la temperatura, así que un documento que nunca llega a quien guarda el vial no sirve de mucho. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> desarrolla el razonamiento.</p>

        <h2>Lo que ningún documento establece</h2>
        <p>Ninguno prueba que el material sea hoy el mismo que cuando se analizó. Un certificado lleva fecha porque un resultado pertenece a un momento, y el hueco entre esa fecha y el vial que tienes en la mano lo llena la conservación y el transporte, no la papelería.</p>
        <p>Tampoco dice ninguno nada sobre un segundo vial. Los análisis se hacen sobre un lote. Un documento del lote CDX-1017 no te dice nada del CDX-1018, y por eso el número de lote se comprueba antes que nada en la página.</p>

        <h2>Cuáles puedes pedir con razón</h2>
        <p>Un certificado del lote y una etiqueta con el número de lote son el mínimo, y cualquier proveedor puede producir los dos. La ficha de seguridad es estándar y no cuesta nada enviarla, porque pertenece al compuesto y no al lote.</p>
        <p>El cromatograma y el espectro crudos son un pedido mayor, porque salen de los archivos del propio instrumento del laboratorio y no de una plantilla. Un proveedor que los tiene te los manda. Uno que solo tiene siempre un resumen está diciendo algo sobre de dónde salió el resumen.</p>

        <h2>Cómo encajan</h2>
        <p>La etiqueta dice qué lote es. El certificado dice qué se encontró en ese lote y con qué método. El cromatograma enseña el resultado de pureza en vez de afirmarlo. El espectro de masas dice que el componente principal es la molécula pretendida. La ficha de seguridad describe la clase de compuesto, sea cual sea el lote.</p>
        <p>Un proveedor que aporta los cinco no ha demostrado que su material sea bueno. Ha hecho posible que lo compruebes, que es otra cosa y la única que un documento puede hacer.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué documentos deberían venir con un péptido de investigación?",
          "a": "Un certificado de análisis del lote, idealmente el cromatograma y el espectro de masas que hay detrás, una ficha de datos de seguridad y una etiqueta con el número de lote y la condición de conservación."
        },
        {
          "q": "¿La ficha de seguridad es un documento de calidad?",
          "a": "No. Describe una sustancia como clase y cubre manejo, conservación, primeros auxilios y eliminación. Dos lotes de purezas muy distintas llevan fichas idénticas, así que no dice nada sobre qué hay en un vial concreto."
        },
        {
          "q": "¿Para qué pedir el cromatograma si el certificado ya da la pureza?",
          "a": "La cifra es un solo número; la traza enseña dónde está el resto. Un hombro en el pico principal, o un pico pequeño pegado a él, es una imagen distinta de impurezas repartidas a lo largo de la carrera."
        },
        {
          "q": "¿Qué añade un espectro de masas?",
          "a": "La identidad. La cromatografía separa por retención, no por lo que un compuesto es, así que un solo pico limpio es compatible con una muestra pura de la molécula equivocada. Comparar la masa medida contra la calculada desde la secuencia cierra ese hueco."
        },
        {
          "q": "¿Un certificado prueba que el material sigue en esa pureza?",
          "a": "No. Un resultado pertenece a la fecha en que se midió. Lo que pasó entre esa fecha y el vial que tienes en la mano es cuestión de conservación y transporte, y eso no lo cubre ningún documento."
        },
        {
          "q": "¿Por qué importa más el número de lote que las cifras?",
          "a": "Porque es lo que ata la papelería a un objeto físico. Un documento de un lote no dice nada de otro, así que si el número de la etiqueta no coincide, las cifras describen otro material."
        }
      ],
      cta: 'Cada lote que enviamos lleva su propio certificado. <a href="verify/">Comprueba un número de lote</a> antes de encargar.',
    },

    'tirzepatide-vs-retatrutide': {
      title: 'Tirzepatida y retatrutida: dos receptores frente a tres',
      metaTitle: 'Tirzepatida vs retatrutida: receptores, masa y verificación',
      metaDescription: 'En qué se diferencian: qué receptores activa cada una, sus fórmulas y masas, qué debe mostrar el certificado y por qué una es más difícil de verificar.',
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Dos receptores contra tres, y lo que cada caso le hace al problema de verificar.',
      imageAlt: 'Un agonista dual y uno triple, comparados por identidad y papelería.',
      body: `
        <p class="lead">Las dos son péptidos sintéticos largos estudiados en señalización metabólica, y la diferencia de titular es cuántos receptores activa cada una. Esa diferencia es real, pero la que te afecta al comprar es cuál de las dos se puede contrastar contra un registro público.</p>

        <h2>El recuento de receptores</h2>
        <p>La tirzepatida activa dos receptores, GIP y GLP-1. La retatrutida activa esos dos y además el de glucagón.</p>
        <p>GIP y GLP-1 son las dos hormonas incretinas, liberadas en el intestino y actuando sobre sus propios receptores. <a class="cite" href="https://doi.org/10.1053/j.gastro.2007.03.054" target="_blank" rel="noopener nofollow">(Ref.: Baggio y Drucker, 2007)</a> El glucagón pertenece a la misma familia de receptores pero es otra señal, liberada en el páncreas. Así que el paso de dos a tres añade un receptor cuyo ligando natural viene de otro sitio, que es otro tipo de añadido. Nuestras notas sobre <a href="article/what-are-incretins/">incretinas</a> y sobre <a href="article/glp-1-vs-gip/">GLP-1 frente a GIP</a> cubren la familia.</p>
        <p>«Agonista» en los tres no significa igual en los tres. Una molécula puede ser agonista completo en un receptor y parcial en otro, y puede además favorecer una vía corriente abajo sobre otra en el mismo receptor, algo descrito para la tirzepatida en GLP-1. <a class="cite" href="https://doi.org/10.1172/jci.insight.140532" target="_blank" rel="noopener nofollow">(Ref.: Willard et al., 2020)</a> Un recuento de receptores es una etiqueta, no un perfil.</p>

        <h2>Por qué el receptor de glucagón es el añadido interesante</h2>
        <p>Los receptores de GIP, GLP-1 y glucagón pertenecen a la misma clase estructural, la familia de receptores acoplados a proteína G del tipo secretina, y por eso es plausible diseñar una molécula que encaje en los tres. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Ref.: Mayo et al., 2003)</a> El parecido de familia es lo que hace un agonista triple químicamente concebible en lugar de fantasioso.</p>
        <p>También hace la selectividad más difícil de afirmar. Receptores que se parecen son receptores a los que una molécula puede unirse sin querer, así que una afirmación sobre cuáles tres activa un compuesto es una afirmación sobre unión medida, no sobre intención. Esa es cuestión de la farmacología publicada y no de un certificado de análisis, y conviene no mezclar los dos tipos de documento: un certificado dice qué hay en el vial, nunca qué hace.</p>

        <h2>La identidad sobre el papel</h2>
        <p>La tirzepatida es C<sub>225</sub>H<sub>348</sub>N<sub>48</sub>O<sub>68</sub>, 4813,45 g/mol, CAS 2023788-19-2, con registro en PubChem.</p>
        <p>En la retatrutida es donde aparece la asimetría. No tiene número CAS en nuestro catálogo ni entrada en PubChem; el identificador que resuelve es su registro en ChEMBL. Eso no es un defecto del compuesto: es el aspecto que tiene un compuesto reciente en las bases de referencia, porque un identificador se asigna cuando una sustancia se ha indexado, y la indexación va detrás de la publicación.</p>
        <p>La consecuencia es práctica. Para la tirzepatida puedes coger el número CAS, pasar el <a href="tools/cas-number-check/">dígito de control</a>, buscarlo y leer qué sustancia devuelve. Para la retatrutida esa vía no existe, así que la evidencia de identidad tiene que salir del propio certificado y no de un registro público.</p>

        <h2>Lo que eso le hace a la verificación</h2>
        <p>Con un compuesto que tiene registro público, un certificado dispone de una segunda opinión: la masa medida se puede comparar contra una masa calculada desde una fórmula publicada, y puedes comprobar las dos por separado.</p>
        <p>Sin él, el espectro de masas del certificado es la evidencia de identidad y no hay nada externo contra lo que cruzarlo. Eso sube el peso que carga el resto del documento: si hay un método al lado de cada cifra, si hay fecha, si se nombra un laboratorio. Nuestra <a href="article/verifying-a-peptide-supplier-checklist/">lista de verificación de proveedor</a> lo recorre, y la <a href="tools/coa-checklist/">versión interactiva</a> son las mismas siete comprobaciones.</p>
        <p>Conviene ser claro con esta parte. Que un compuesto sea más reciente que su papelería es normal. Que un proveedor lo tome como motivo para enseñarte menos, no.</p>

        <h2>Masa, y por qué las cifras se parecen tanto</h2>
        <p>La tirzepatida son 4813,45 g/mol y la retatrutida 4731,4, una diferencia de unas 82 unidades en moléculas de casi cinco mil. A esa escala una comprobación de identidad no puede descansar en un número redondeado: dos péptidos largos pueden diferenciarse en un residuo y seguir pareciéndose a un decimal.</p>
        <p>Aquí es donde la distinción entre masa media y monoisotópica deja de ser pedantería. Un espectrómetro informa el valor monoisotópico del primer pico del grupo isotópico, mientras que un catálogo da el medio, y en moléculas de este tamaño se diferencian en varias unidades. Comparar uno contra el otro es una forma fiable de concluir que un lote correcto está mal. Nuestra <a href="tools/peptide-molecular-weight/">calculadora de peso molecular</a> devuelve las dos, y nuestra nota sobre <a href="article/molecular-weight-of-peptides/">masa media frente a monoisotópica</a> explica la distancia.</p>

        <h2>La conservación es el mismo problema en las dos</h2>
        <p>Nada de la diferencia de receptores cambia cómo se comporta cada una en un vial. Las dos llegan liofilizadas, las dos son higroscópicas y las dos se degradan por rutas que avanzan con el tiempo y la temperatura. Un certificado lleva fecha porque un resultado pertenece a un momento, y lo que pasa entre esa fecha y tu mesa es cuestión de conservación, no de papelería. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> desarrolla el razonamiento.</p>

        <h2>Qué debe mostrar un certificado de cualquiera de las dos</h2>
        <p>Los mismos campos, por las mismas razones. Pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con sus condiciones escritas, porque la columna y el gradiente cambian el número. Identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, con masa observada y teórica a la vista. Contenido neto de péptido separado de la pureza cromatográfica, porque un lote puede ser 99 % puro por área y estar bastante por debajo en masa.</p>
        <p>Las dos son péptidos largos, y eso importa para la cifra de pureza: cuanto más larga la <a href="article/peptide-synthesis/">síntesis</a>, más ocasiones de que un acoplamiento no termine, y las secuencias de deleción se diferencian del objetivo en un solo residuo y salen pegadas al pico principal.</p>

        <h2>Lo que esta comparación no es</h2>
        <p>No es un ranking y no dice nada de lo que hace cualquiera de los dos compuestos en un organismo. Los dos se venden aquí para investigación de laboratorio, y la única comparación que pinta algo en una tienda es entre lo que se puede documentar de cada uno.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Cuál es la diferencia entre tirzepatida y retatrutida?",
          "a": "La tirzepatida activa dos receptores, GIP y GLP-1. La retatrutida activa esos dos más el de glucagón. El glucagón pertenece a la misma familia de receptores pero es otra señal, liberada en el páncreas y no en el intestino."
        },
        {
          "q": "¿Activar tres receptores significa el triple de actividad?",
          "a": "No. Una molécula puede ser agonista completo en un receptor y parcial en otro, y puede favorecer una vía corriente abajo sobre otra en el mismo receptor. Un recuento de receptores es una etiqueta, no un perfil."
        },
        {
          "q": "¿Por qué la retatrutida no tiene número CAS?",
          "a": "Un identificador se asigna cuando una sustancia se ha indexado en la literatura química, y la indexación va detrás de la publicación. Un compuesto reciente puede no tenerlo todavía, y eso no es un defecto."
        },
        {
          "q": "¿Es la retatrutida más difícil de verificar que la tirzepatida?",
          "a": "El contraste público lo es. La tirzepatida tiene CAS y registro en PubChem, así que una masa medida se puede comparar de forma independiente contra una fórmula publicada. En la retatrutida la evidencia de identidad tiene que salir del propio certificado."
        },
        {
          "q": "¿Qué debe mostrar el certificado de cualquiera de las dos?",
          "a": "Pureza por RP-HPLC con sus condiciones, identidad por espectrometría de masas con masa observada y teórica a la vista, contenido neto de péptido declarado aparte de la pureza cromatográfica, una fecha y un laboratorio nombrado."
        },
        {
          "q": "¿Por qué importa aquí la longitud del péptido?",
          "a": "Las dos son péptidos largos. Cuanto más larga la síntesis, más ocasiones de que un acoplamiento no termine, y las secuencias de deleción resultantes se diferencian del objetivo en un residuo y salen de la columna pegadas al pico principal."
        }
      ],
      cta: 'Los dos compuestos se envían con certificado de lote. <a href="verify/">Comprueba un número de lote</a> antes de encargar.',
    },

    'ghk-cu-vs-ahk-cu': {
      title: 'GHK-Cu y AHK-Cu: un residuo de diferencia',
      metaTitle: 'GHK-Cu vs AHK-Cu: qué cambia un solo residuo',
      metaDescription: 'Dos tripéptidos de cobre que difieren en una posición. Qué cambia eso en el sitio de unión del metal, en la masa y en lo que debe mostrar el certificado.',
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Glicina o alanina en la primera posición, y todo lo que se sigue de ahí.',
      imageAlt: 'Dos tripéptidos de cobre que se diferencian en una sola posición, comparados.',
      body: `
        <p class="lead">GHK y AHK son tripéptidos que se diferencian en una posición: glicina en el primero, alanina en el segundo. Los dos unen cobre y los dos se venden como el complejo. Un solo grupo metilo es toda la diferencia química, y eso convierte a la pareja en un buen sitio para ver cuánto puede y cuánto no puede hacer un cambio pequeño.</p>

        <h2>Las secuencias</h2>
        <p>GHK es glicil-histidil-lisina. AHK es alanil-histidil-lisina. La alanina es glicina con un grupo metilo en el carbono alfa, así que los dos péptidos son idénticos salvo por ese añadido en el residuo del extremo N.</p>
        <p>Nuestra <a href="tools/peptide-molecular-weight/">calculadora de peso molecular</a> devuelve C<sub>14</sub>H<sub>24</sub>N<sub>6</sub>O<sub>4</sub> para GHK y C<sub>15</sub>H<sub>26</sub>N<sub>6</sub>O<sub>4</sub> para AHK: un carbono y dos hidrógenos de distancia, unas 14 unidades de masa. Las dos cifras son del péptido libre, sin cobre.</p>

        <h2>Dónde se sienta el cobre</h2>
        <p>Esta es la parte que la sustitución no cambia, y es la razón de que los dos se comporten como pareja y no como compuestos ajenos. En péptidos de esta forma el cobre lo sujeta un motivo de unión del extremo amino, en el que la amina terminal, el nitrógeno siguiente del esqueleto y el imidazol de la histidina convergen sobre el metal. <a class="cite" href="https://doi.org/10.1021/ar9501535" target="_blank" rel="noopener nofollow">(Ref.: Harford y Sarkar, 1997)</a> La histidina de la posición dos es la que hace el trabajo estructural, y está en los dos.</p>
        <p>El trabajo espectroscópico sobre el complejo de cobre de GHK estableció la geometría de ese sitio. <a class="cite" href="https://doi.org/10.1021/bi00262a004" target="_blank" rel="noopener nofollow">(Ref.: Freedman et al., 1982)</a> Lo que el cambio de glicina a alanina añade es un metilo en un carbono contiguo al sitio, no un átomo donador nuevo. Nuestra nota sobre <a href="article/what-are-copper-peptides/">péptidos de cobre</a> cubre la familia.</p>

        <h2>Por qué «GHK-Cu» no es una fórmula</h2>
        <p>El nombre es una abreviatura, y la abreviatura tapa la pregunta que importa en un certificado. GHK es el tripéptido. GHK-Cu es un complejo de ese tripéptido con cobre, con su propia fórmula, su propia masa, su propio registro en PubChem y su propio número CAS, 89030-95-5.</p>
        <p>Sobre el papel no son intercambiables. Un certificado que informa la masa del tripéptido libre para un producto vendido como complejo está informando de la molécula equivocada, y se verá del todo normal salvo que sepas cuál de los dos números deberías estar viendo. Lo mismo vale para AHK y AHK-Cu, CAS 682809-81-0. Puedes pasar cualquiera de los dos por el <a href="tools/cas-number-check/">validador del dígito de control</a> y luego buscar el número para leer qué sustancia devuelve.</p>

        <h2>El cobre es además un problema analítico</h2>
        <p>Un metal unido cambia lo que ven los métodos habituales. En <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> el cobre tiene dos isótopos estables en proporciones apreciables, así que un complejo de cobre da un patrón isotópico claramente distinto del de una molécula orgánica de masa nominal parecida. Ese patrón es evidencia por derecho propio: es difícil de falsificar y fácil de leer.</p>
        <p>También significa que una masa calculada desde las tres letras de la secuencia no va a coincidir con una medición sobre el complejo, y no debe. Una calculadora que trabaja desde una secuencia de letras no puede ver un metal unido, que es un límite del método y no una discrepancia sobre el compuesto.</p>

        <h2>Qué debe mostrar un certificado de cualquiera de los dos</h2>
        <p>Qué especie se analizó, dicho de forma explícita: péptido libre o complejo de cobre. Pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con sus condiciones escritas. Identidad por una medición de masa, con valores observado y teórico de la especie de la que trate el documento. Contenido de cobre, si el producto es el complejo, porque ésa es la diferencia entre los dos productos y es medible.</p>
        <p>El contenido neto de péptido importa aquí también, y por un motivo extra. Son péptidos cortos, así que el contraión y el agua absorbida son una porción mayor del polvo de lo que serían en uno largo. Un 99 % de pureza por área sigue sin decir cuánto de la masa pesada es péptido. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> lo cubre.</p>

        <h2>Los péptidos cortos son más fáciles de hacer limpios</h2>
        <p>Tres residuos son dos acoplamientos. Cada paso es una ocasión de reacción incompleta, así que un tripéptido parte de una posición mucho mejor que un quincemero, y las cifras altas de pureza en compuestos tan cortos son poco llamativas. Nuestra nota sobre <a href="article/peptide-synthesis/">síntesis</a> explica de dónde salen las impurezas.</p>
        <p>Qué significa eso en la práctica: en un péptido corto la pureza es el número fácil y la identidad es el que vale la pena leer. Un documento que te da el 99 % y ninguna masa te ha dado la mitad fácil.</p>

        <h2>Lo que el metilo no resuelve</h2>
        <p>Una diferencia de un residuo se lee como una diferencia pequeña en todo, y esa inferencia no se sostiene en ninguna de las dos direcciones. Una sola sustitución junto a un sitio de unión de metal puede cambiar con cuánta fuerza se sujeta el metal, cómo se comporta el complejo a un pH dado y cómo se sitúa la molécula en un disolvente, sin cambiar nada que se vea en una fórmula.</p>
        <p>También puede no cambiar nada que importe. Cuál de los dos casos es se responde midiendo, no razonando sobre estructuras, y es el tipo de pregunta que una página de catálogo no está en posición de contestar. Lo que un catálogo sí puede declarar es la secuencia, la especie, la masa y el lote, y ése es el límite dentro del que se queda esta página.</p>

        <h2>Leer los dos certificados en paralelo</h2>
        <p>Si tienes los dos documentos, los campos que deberían diferir son pocos y concretos: la secuencia, la fórmula y la masa, el número CAS, y el contenido de cobre si los dos son complejos. Todo lo demás, desde las condiciones del método hasta la línea de contenido neto y el formato de fecha, debería parecer trabajo del mismo laboratorio.</p>
        <p>Un par de certificados que difiera en más que eso merece una pregunta. Dos documentos del mismo proveedor para dos compuestos tan emparentados, hechos con plantillas distintas y campos distintos, suele querer decir que vinieron de sitios distintos. No es una acusación: es una observación que cualquiera puede hacer con las dos páginas abiertas, y es de las cosas que solo un par deja ver.</p>

        <h2>Lo que esta comparación no es</h2>
        <p>No afirma que uno sea mejor y no dice nada de lo que hace cualquiera de los dos en un organismo. La comparación que cabe aquí es entre lo que se puede documentar de cada uno, que es la única que un vendedor puede hacer con honestidad.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Cuál es la diferencia entre GHK-Cu y AHK-Cu?",
          "a": "El primer residuo. GHK es glicil-histidil-lisina y AHK es alanil-histidil-lisina, y la alanina es glicina con un metilo añadido. Todo lo demás, incluida la histidina que organiza el sitio del cobre, es igual."
        },
        {
          "q": "¿Los dos unen el cobre igual?",
          "a": "Los dos usan un motivo de unión del extremo amino en el que la amina terminal, el nitrógeno siguiente del esqueleto y el imidazol de la histidina convergen sobre el metal. El cambio de glicina a alanina añade un metilo junto a ese sitio, no un átomo donador nuevo."
        },
        {
          "q": "¿GHK es lo mismo que GHK-Cu?",
          "a": "No. GHK es el tripéptido libre; GHK-Cu es su complejo con cobre, con otra fórmula, otra masa, otro registro en PubChem y otro número CAS. Un certificado que informa la masa del péptido libre para un producto vendido como complejo describe la especie equivocada."
        },
        {
          "q": "¿Por qué el cobre cambia el espectro de masas?",
          "a": "El cobre tiene dos isótopos estables en proporciones apreciables, así que un complejo de cobre produce un patrón isotópico claramente distinto del de una molécula orgánica de masa nominal parecida. Ese patrón es evidencia útil por sí solo."
        },
        {
          "q": "¿Por qué una calculadora de secuencia no da la masa de GHK-Cu?",
          "a": "Porque el cobre no forma parte de la secuencia de letras. Una calculadora que trabaja con tres letras devuelve la masa del tripéptido libre, y el complejo necesariamente difiere."
        },
        {
          "q": "¿Es llamativa una pureza alta en un tripéptido?",
          "a": "No especialmente. Tres residuos son dos acoplamientos, así que hay muchas menos ocasiones de reacción incompleta que en un péptido largo. En compuestos cortos la pureza es el número fácil y la identidad es el que vale la pena leer."
        }
      ],
      cta: 'Los dos se envían con un certificado de lote que dice qué especie se analizó. <a href="verify/">Comprueba un número de lote</a>.',
    },

    'bpc-157-vs-ghk-cu': {
      title: 'BPC-157 y GHK-Cu: dos clases de evidencia',
      metaTitle: 'BPC-157 vs GHK-Cu: estructura, registros y documentación',
      metaDescription: 'Un péptido de 15 residuos y un tripéptido de cobre comparados por lo documentable: longitud, metal unido, registros públicos y qué exige el certificado.',
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Un quincemero y un tripéptido de cobre, y por qué sus papeles no se parecen en nada.',
      imageAlt: 'Un péptido de quince residuos junto a un tripéptido de cobre, comparados por su documentación.',
      body: `
        <p class="lead">A estos dos se los compara porque los dos aparecen en literatura sobre reparación de tejidos, que es una razón para leerlos juntos y una mala razón para tratarlos como alternativas. Químicamente no tienen casi nada en común, y la diferencia se ve mejor que en ningún sitio en lo que su documentación puede y no puede establecer.</p>

        <h2>La longitud, y lo que se sigue de ella</h2>
        <p>BPC-157 son quince residuos, GEPPPGKPADDAGLV. GHK son tres. En la <a href="article/peptide-length-terminology/">escala de nombres</a> uno es un oligopéptido del extremo largo y el otro un tripéptido, y la distancia no es cosmética.</p>
        <p>Quince residuos son catorce acoplamientos en la <a href="article/peptide-synthesis/">síntesis</a>; tres son dos. Cada paso es una ocasión de que una reacción no se complete, y el resultado habitual es una secuencia de deleción, una cadena a la que le falta un residuo, que se diferencia del objetivo en un solo aminoácido y sale de la columna casi a la vez. Así que un 99 % en un quincemero representa trabajo real, mientras que la misma cifra en un tripéptido está cerca del punto de partida. Los porcentajes de pureza no son comparables entre longitudes, y eso es lo primero que hay que saber antes de poner dos certificados en paralelo.</p>

        <h2>Uno lleva metal y el otro no</h2>
        <p>BPC-157 es un péptido a secas. GHK-Cu es un complejo de un péptido con cobre, sujeto por un motivo de unión del extremo amino en el que la amina terminal, el nitrógeno siguiente del esqueleto y el imidazol de la histidina convergen sobre el metal. <a class="cite" href="https://doi.org/10.1021/ar9501535" target="_blank" rel="noopener nofollow">(Ref.: Harford y Sarkar, 1997)</a></p>
        <p>Eso les da modos de fallo distintos en un certificado. En BPC-157 la pregunta es si la cadena es la cadena correcta, y una medición de masa la responde. En GHK-Cu hay una pregunta anterior: si el documento trata del tripéptido libre o del complejo de cobre, que tienen fórmulas, masas y números CAS distintos. Un certificado que informa el péptido libre para un producto vendido como complejo describe la especie equivocada y se verá perfectamente corriente. Nuestra nota sobre <a href="article/what-are-copper-peptides/">péptidos de cobre</a> cubre la distinción.</p>

        <h2>Lo que te da el registro público</h2>
        <p>Los dos tienen registro en PubChem, así que los dos admiten el mismo contraste externo: coges la fórmula del registro, calculas la masa y la comparas contra la masa del certificado. Nuestra <a href="tools/peptide-molecular-weight/">calculadora de peso molecular</a> hace la primera mitad desde una secuencia, con la salvedad de que no puede ver un metal unido, así que en GHK-Cu devuelve el tripéptido y no el complejo.</p>
        <p>Los dos tienen además número CAS, 137525-51-0 y 89030-95-5, que se pueden pasar por el <a href="tools/cas-number-check/">validador del dígito de control</a> y luego buscar. Tener registro público es el caso corriente, no una distinción, y lo que merecería pregunta es su ausencia.</p>

        <h2>En qué se diferencian las dos literaturas</h2>
        <p>Esto pesa menos para comprar y más para leer, y conviene ser preciso. El sitio de unión del cobre en GHK-Cu está caracterizado estructuralmente, que es una afirmación física concreta y asentada sobre dónde se sienta el metal. <a class="cite" href="https://doi.org/10.1021/bi00262a004" target="_blank" rel="noopener nofollow">(Ref.: Freedman et al., 1982)</a> No dice nada sobre actividad biológica, pero es el tipo de resultado que no hay que volver a discutir.</p>
        <p>BPC-157 tiene un rastro más largo de trabajo biológico y, en correspondencia, un conjunto más débil de afirmaciones estructurales, con buena parte del material publicado en modelos animales. <a class="cite" href="https://pubmed.ncbi.nlm.nih.gov/8298609/" target="_blank" rel="noopener nofollow">(Ref.: Sikiric et al., 1993)</a> El resumen honesto es que los dos compuestos están documentados de maneras distintas, y que ninguna de las dos clases de documentación te dice qué hay en un vial concreto. Para eso solo habla un certificado de lote.</p>

        <h2>Qué tiene que mostrar cada certificado</h2>
        <p>En BPC-157: pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con las condiciones escritas, el cromatograma si lo consigues, e identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> con masa observada y teórica. En un péptido tan largo la traza vale más de lo normal, porque enseña dónde está el porcentaje que falta y si está pegado al pico principal.</p>
        <p>En GHK-Cu: la especie, dicha explícitamente, más contenido de cobre, más los mismos campos de pureza e identidad. El contenido neto de péptido importa en los dos pero muerde más en el tripéptido, donde el contraión y el agua absorbida son una porción mayor del polvo pesado. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> lo cubre.</p>

        <h2>La conservación tampoco es la misma pregunta</h2>
        <p>Los dos llegan liofilizados y los dos son higroscópicos, así que los dos toman agua del aire en cuanto se abre un vial. Más allá de ahí la comparación deja de ser simétrica: BPC-157 tiene quince residuos de cadena por los que degradarse, y un complejo metálico tiene una variable extra en si el metal sigue unido. Un certificado lleva fecha justamente por esto, y lo que pasa entre esa fecha y tu mesa es una pregunta de conservación y no de papelería. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> expone las rutas.</p>

        <h2>Por qué los dos certificados no se van a parecer</h2>
        <p>Puestos en paralelo, las diferencias son estructurales y no cosméticas. El documento de BPC-157 debería llevar una historia de impurezas más larga: más picos, una nota sobre dónde están, y una cifra de pureza que se gane sus decimales. El de GHK-Cu debería llevar una declaración de especie y una línea de contenido metálico que no tienen equivalente en la otra página.</p>
        <p>Ninguna ausencia es un problema en la página que toca. Una línea de cobre que falta en un certificado de BPC-157 es correcta; en uno de GHK-Cu es un hueco. Saber qué campos exige cada compuesto es la mayor parte de lo que consiste en leer un certificado, y es la razón de que una plantilla única para todo un catálogo sea informativa de por sí.</p>

        <h2>Lo que esta comparación no es</h2>
        <p>No es una recomendación y no afirma nada sobre lo que hace cualquiera de los dos compuestos. Los dos se venden aquí para investigación de laboratorio, y la comparación que un vendedor puede hacer con honestidad es entre lo documentado, no entre resultados.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿BPC-157 y GHK-Cu son alternativas entre sí?",
          "a": "Aparecen en literatura que se solapa pero son químicamente ajenos: uno es un péptido de quince residuos y el otro un péptido de tres unido a cobre. Tratarlos como sustitutos es leer un tema compartido como un mecanismo compartido."
        },
        {
          "q": "¿Por qué un 99 % de pureza vale más en BPC-157?",
          "a": "Quince residuos son catorce acoplamientos frente a dos de un tripéptido, y cada paso es una ocasión de reacción incompleta. El mismo porcentaje representa mucho más trabajo en la cadena larga, así que las cifras de pureza no son comparables entre longitudes."
        },
        {
          "q": "¿Qué tiene que declarar de más un certificado de GHK-Cu?",
          "a": "Qué especie se analizó. El tripéptido libre y el complejo de cobre tienen fórmulas, masas y números CAS distintos, y un documento sobre el equivocado se ve del todo corriente salvo que sepas qué cifra esperar."
        },
        {
          "q": "¿Los dos tienen registros públicos contra los que contrastar?",
          "a": "Sí. Los dos tienen entrada en PubChem y número CAS, así que una masa medida se puede comparar contra una fórmula publicada al margen del vendedor. Ése es el caso corriente; lo que merecería pregunta es su ausencia."
        },
        {
          "q": "¿Una calculadora de secuencia sirve para los dos?",
          "a": "Con BPC-157 sirve directamente desde sus quince letras. Con GHK-Cu devuelve el tripéptido libre, porque el cobre no forma parte de una secuencia de letras y ninguna calculadora puede deducirlo."
        },
        {
          "q": "¿La literatura publicada me dice qué hay en mi vial?",
          "a": "No. El trabajo publicado describe compuestos en general; un certificado de análisis describe un lote. Responden preguntas distintas y solo el segundo trata del material que recibiste."
        }
      ],
      cta: 'Cada compuesto se envía con su propio certificado de lote. <a href="verify/">Comprueba un número de lote</a> antes de encargar.',
    },

    'nad-plus-vs-mots-c': {
      title: 'NAD+ y MOTS-c: una coenzima y un péptido',
      metaTitle: 'NAD+ vs MOTS-c: por qué no son la misma categoría',
      metaDescription: 'Una es una coenzima; el otro, un péptido codificado en la mitocondria. Qué le hace esa diferencia a sus fórmulas y a cómo se verifica cada uno.',
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'A los dos se los archiva bajo mitocondria. Solo uno de ellos es un péptido.',
      imageAlt: 'Una coenzima y un péptido codificado en la mitocondria, comparados por categoría y papelería.',
      body: `
        <p class="lead">Estos dos acaban en la misma conversación porque de los dos se habla en relación con las mitocondrias. Ahí se acaba el parecido. Una es una coenzima que toda célula ya fabrica; el otro es un péptido codificado en el ADN mitocondrial. Tratarlos como dos opciones del mismo estante es un error de categoría, y se ve enseguida en sus certificados.</p>

        <h2>Dos clases distintas de molécula</h2>
        <p>NAD+ es nicotinamida adenina dinucleótido, una coenzima construida con una nicotinamida, una adenina, dos ribosas y dos fosfatos. No es un péptido y no tiene secuencia. Es central en la química redox de todo el metabolismo y su recambio es un asunto bien cartografiado. <a class="cite" href="https://doi.org/10.1016/j.cmet.2015.05.023" target="_blank" rel="noopener nofollow">(Ref.: Cantó et al., 2015)</a></p>
        <p>MOTS-c es un péptido de dieciséis residuos, MRWQEMGYIFYPRKLR, y lo llamativo es dónde está su gen: en el genoma mitocondrial y no en el nuclear, que no era donde se esperaba encontrar péptidos cortos. <a class="cite" href="https://doi.org/10.1016/j.cmet.2015.02.009" target="_blank" rel="noopener nofollow">(Ref.: Lee et al., 2015)</a> Nuestra nota sobre <a href="article/what-is-mots-c/">MOTS-c</a> cuenta el descubrimiento.</p>
        <p>Una es un cofactor de molécula pequeña y el otro un fragmento proteico corto. Casi nada se traslada de uno a otro en lo analítico.</p>

        <h2>Lo que eso le hace a la papelería</h2>
        <p>Un certificado de péptido y uno de molécula pequeña son documentos distintos que comparten nombre.</p>
        <p>En MOTS-c la pregunta de identidad es si la cadena es la pretendida, y se responde comparando una masa medida contra una masa calculada desde la secuencia. Nuestra <a href="tools/peptide-molecular-weight/">calculadora</a> devuelve C<sub>101</sub>H<sub>152</sub>N<sub>28</sub>O<sub>22</sub>S<sub>2</sub> para esas dieciséis letras, que coincide con su registro en PubChem, y la pregunta de pureza es sobre subproductos de <a href="article/peptide-synthesis/">síntesis</a> como las secuencias de deleción.</p>
        <p>En NAD+ no hay secuencia desde la que calcular ni secuencias de deleción que buscar. La identidad descansa en que el compuesto coincida con una referencia conocida, y las impurezas de interés son las especies emparentadas de su propia química, sobre todo su forma reducida y sus productos de degradación. Un certificado que aplica vocabulario de péptidos a NAD+ se ha sacado de la plantilla equivocada.</p>

        <h2>Dos metioninas, y por qué solo uno las tiene</h2>
        <p>MOTS-c lleva dos residuos de metionina, y la metionina se oxida. Cada oxidación añade dieciséis unidades de masa, lo bastante grande para verse en un espectro y lo bastante pequeño para pasar desapercibido si nadie lo busca, así que la fracción oxidada es algo concreto que preguntar sobre este compuesto.</p>
        <p>NAD+ no tiene metionina ni esa ruta. Su pregunta de estabilidad es otra: es sensible a su propia química, no a la oxidación de cadenas laterales. El principio general sobrevive a la diferencia, y es que los dos llevan fecha en su certificado porque un resultado pertenece a un momento, y los dos se degradan por rutas que avanzan con el tiempo y la temperatura. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre el lado de los péptidos.</p>

        <h2>Registros públicos</h2>
        <p>Los dos están bien indexados. NAD+ es CAS 53-84-9 con PubChem CID 5892; MOTS-c es CAS 1627580-64-6 con su propio registro. Cualquiera de los dos números se puede pasar por el <a href="tools/cas-number-check/">validador del dígito de control</a> y luego buscar para leer qué sustancia devuelve.</p>
        <p>NAD+ es con mucho el más antiguo y mejor documentado de los dos, que es lo que cabe esperar de una coenzima descrita hace décadas al lado de un péptido reportado en 2015. La profundidad de la literatura es una propiedad de la historia de un compuesto, no una medida del cuidado con el que se hizo un lote concreto.</p>

        <h2>Escalas de masa distintas, expectativas distintas</h2>
        <p>NAD+ ronda los 663 g/mol; MOTS-c anda por 2174. Un orden de magnitud de diferencia cambia lo que puede resolver una medición de masa. En una molécula del tamaño de NAD+, un espectrómetro distingue especies que se diferencian en un átomo con holgura. En un péptido de dieciséis residuos el grupo isotópico es lo bastante ancho como para que haya que declarar la distinción entre masa monoisotópica y media, o dos cifras correctas van a parecer una discrepancia.</p>
        <p>Ésta es la razón práctica de que un certificado deba nombrar su método e informar valores observado y teórico en lugar de un veredicto. Nuestra nota sobre <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> cubre la comparación.</p>

        <h2>La solubilidad es una conversación aparte para cada uno</h2>
        <p>Un péptido de dieciséis residuos tiene una carga neta que se mueve con el pH, y la solubilidad suele estar en su mínimo cerca del pH donde esa carga se anula. Nuestra <a href="tools/peptide-isoelectric-point/">calculadora de punto isoeléctrico</a> devuelve esa cifra desde la secuencia, con la salvedad de que es teórica y de que nombra el juego de pKa que usó.</p>
        <p>NAD+ tiene fosfatos ionizables y se comporta de forma bastante distinta, y nada del razonamiento de péptidos se traslada. Se menciona aquí solo para dejar el punto de que dos compuestos archivados bajo un mismo epígrafe pueden exigir manejos del todo separados, y que el epígrafe no es lo que te lo dice.</p>

        <h2>Por qué se emparejan siquiera</h2>
        <p>De los dos se habla en relación con la función mitocondrial, y esa única palabra compartida hace mucho trabajo en cómo se organizan los catálogos. Conviene separar dos sentidos. NAD+ participa directamente en la química redox que llevan las mitocondrias; su relación es química e inmediata. MOTS-c está relacionado por origen, porque la secuencia se transcribe desde ADN mitocondrial.</p>
        <p>Una molécula es parte de la maquinaria y el otro sale del plano. Ninguna relación implica la otra, y una etiqueta de estante que los junta está organizando por tema, no por mecanismo. Para leer es inofensivo; para decidir qué debe contener un certificado es toda la diferencia.</p>

        <h2>Qué debe mostrar un certificado de cualquiera</h2>
        <p>Pureza con método nombrado y sus condiciones, identidad como medición y no como palabra, una fecha, un laboratorio nombrado, y un número de lote que coincida con el vial. Eso es común a los dos. Lo que cambia es el vocabulario: el contenido neto de péptido y las secuencias de deleción tienen sentido en MOTS-c y no lo tienen en NAD+, mientras que NAD+ necesita su propio perfil de sustancias emparentadas. Nuestro <a href="article/certificate-of-analysis-glossary/">glosario</a> define los campos.</p>

        <h2>Lo que esta comparación no es</h2>
        <p>No es una elección entre dos cosas que hacen el mismo trabajo, porque no están en la misma categoría. Los dos se venden aquí para investigación de laboratorio, y la única comparación que hay es de lo que se puede documentar de cada uno.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿NAD+ es un péptido?",
          "a": "No. Es una coenzima construida con una nicotinamida, una adenina, dos ribosas y dos fosfatos. No tiene secuencia de aminoácidos, y por eso los campos de certificado propios de péptidos no se le aplican."
        },
        {
          "q": "¿Qué tiene MOTS-c de inusual?",
          "a": "Su gen está en el genoma mitocondrial y no en el nuclear. No se esperaba que hubiera péptidos cortos codificados ahí, y eso es lo que hizo notable el trabajo de 2015."
        },
        {
          "q": "¿Por qué sus certificados no se parecen?",
          "a": "Porque las preguntas difieren. Un certificado de péptido pregunta si la cadena es la pretendida e informa subproductos de síntesis como las secuencias de deleción. Uno de molécula pequeña informa sustancias emparentadas de la propia química del compuesto. Vocabulario de péptidos aplicado a NAD+ significa que se usó la plantilla equivocada."
        },
        {
          "q": "¿Por qué importan las dos metioninas de MOTS-c?",
          "a": "La metionina se oxida, y cada oxidación añade dieciséis unidades de masa. Es lo bastante grande para verse en un espectro y lo bastante pequeño para pasar desapercibido si nadie lo busca, así que la fracción oxidada es algo concreto que preguntar sobre este compuesto."
        },
        {
          "q": "¿Que NAD+ tenga más literatura significa que está mejor hecho?",
          "a": "No. La profundidad del trabajo publicado refleja la historia de un compuesto, no el cuidado puesto en un lote concreto. De lo segundo solo habla un certificado de lote."
        },
        {
          "q": "¿Puedo usar una calculadora de secuencia con los dos?",
          "a": "Solo con MOTS-c. Una calculadora de secuencia trabaja con letras de aminoácido, y NAD+ no tiene ninguna, así que su fórmula y su masa salen de su registro químico."
        }
      ],
      cta: 'Cada compuesto se envía con su propio certificado de lote. <a href="verify/">Comprueba un número de lote</a> antes de encargar.',
    },

    'how-codex-verifies-a-batch': {
      title: 'Cómo un lote recibe su número y su papelería',
      metaTitle: 'Cómo verifica Codex un lote: numeración y documentos',
      metaDescription: 'Qué significa el número de lote de un vial de Codex, qué contiene su certificado, qué confirma la búsqueda y las tres cosas que no puede confirmar.',
      category: 'Guía de compra',
      date: '02 oct 2026',
      excerpt: 'Para qué sirve el número de la etiqueta, y las tres cosas que no demuestra.',
      imageAlt: 'Cómo se asigna un número de lote y qué prueba, y qué no, su papelería.',
      body: `
        <p class="lead">Esto describe nuestro propio proceso, lo que la convierte en la única página del sitio donde el sujeto somos nosotros y no el método. Está escrita con el mismo criterio que le exigimos a un certificado: todo lo que se afirma aquí se puede comprobar, y los límites se exponen con la misma claridad que las capacidades.</p>

        <h2>El número de la etiqueta</h2>
        <p>Cada vial lleva un número de lote con el formato CDX-NNNN, por ejemplo CDX-1017, impreso bajo el nombre del compuesto. El mismo número aparece en el certificado de análisis de ese lote.</p>
        <p>Ese par que coincide es todo el mecanismo. Un certificado describe un lote, así que un documento cuyo número no coincide con tu etiqueta describe otro material, y nada de lo que diga viene al caso. Es la primera comprobación de nuestra <a href="article/verifying-a-peptide-supplier-checklist/">lista de verificación de proveedor</a> justamente por eso, y la razón nos aplica a nosotros igual que a cualquiera.</p>

        <h2>Quién hace los análisis</h2>
        <p>Un laboratorio independiente, contratado y pagado por nosotros, que cubre pureza por HPLC e identidad por espectrometría de masas en cada lote. No analizamos nuestro propio material para luego informar sobre él.</p>
        <p>La distinción merece decirse porque «analizado» y «viene con análisis» son afirmaciones distintas, y en la distancia entre las dos vive buena parte del marketing impreciso de este sector. Pagar el análisis, y no heredarlo, es lo que pone un número de lote en el documento y no una etiqueta de muestra.</p>
        <p>La independencia es el sentido del montaje. Un certificado es una afirmación de quien lo emite, así que un laboratorio sin interés en la venta es lo que separa a quien hace la afirmación de quien cobra por el producto. Un lote sin esa documentación no se lista.</p>

        <!--LAB-TABLE-->
        <h2>Qué hace la búsqueda</h2>
        <p>Meter un número en <a href="verify/">la búsqueda</a> confirma tres cosas: que el número existe en nuestros registros, a qué compuesto y presentación corresponde, y qué análisis se corrieron sobre ese lote.</p>
        <p>Es una comprobación de trazabilidad. La evidencia de fondo es el certificado en sí, que enviamos completo si se pide, también antes de que hayas encargado nada.</p>

        <h2>Tres cosas que la búsqueda no hace</h2>
        <p><b>No analiza tu vial.</b> Ninguna búsqueda puede. Te dice qué dicen los registros sobre un lote; si el polvo que tienes delante es de ese lote es una pregunta que solo responde un análisis de ese polvo. Esto vale para la página de verificación de cualquier proveedor, la nuestra incluida.</p>
        <p><b>No demuestra que el material siga igual.</b> Un certificado lleva fecha porque un resultado pertenece a un momento. Los péptidos se degradan por rutas que avanzan con el tiempo y la temperatura, y lo que pasó entre la fecha del análisis y tu mesa es cuestión de manejo. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre las rutas.</p>
        <p><b>No sustituye a leer el certificado.</b> Un resumen dice que se corrieron análisis. El documento dice qué encontraron, con qué método y en qué fecha. Son cantidades distintas de información, y nuestra <a href="article/how-to-read-a-certificate-of-analysis/">guía para leer uno</a> va campo por campo.</p>

        <h2>Qué debe contener el certificado</h2>
        <p>Los mismos campos que te decimos que le exijas a cualquiera. Pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con sus condiciones, porque la columna y el gradiente cambian el número. Identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, con masa observada y teórica a la vista en lugar de un veredicto. Una fecha. Un laboratorio nombrado. El número de lote.</p>
        <p>Cuando un compuesto tiene registro público hay además una comprobación que no nos involucra en absoluto: coge la fórmula de PubChem, calcula la masa con nuestra <a href="tools/peptide-molecular-weight/">calculadora</a> o con cualquier otra, y compárala contra la cifra medida del documento. Un vendedor que te pide que confíes en él y no te enseña cómo comprobar está pidiendo lo que no toca.</p>

        <h2>Por qué publicamos comprobaciones que se pueden usar contra nosotros</h2>
        <p>La <a href="tools/coa-checklist/">lista</a> y el <a href="tools/cas-number-check/">validador de CAS</a> funcionan sobre la papelería de cualquier proveedor, la nuestra incluida. La generosidad no tiene nada que ver: ésa es la única versión de este argumento que se sostiene. Una afirmación de verificación hecha por un vendedor vale lo que el comprador pueda confirmar por su cuenta, así que publicar el método es la afirmación.</p>
        <p>Además fija un listón que luego tenemos que cumplir. Si un documento nuestro suspende una comprobación de nuestra propia página, eso es un problema real para nosotros, que es el sentido de ponerlo por escrito.</p>

        <h2>Lo que un número de lote no es</h2>
        <p>Es un identificador, no una nota. CDX-1017 dice de qué tirada de producción salió un vial y nada sobre lo buena que fue esa tirada, igual que un número CAS identifica una sustancia sin describir una muestra de ella. Nuestra nota sobre <a href="article/cas-numbers-explained/">números CAS</a> hace la misma distinción un nivel más arriba.</p>
        <p>La numeración secuencial tampoco lleva información sobre calidad ni sobre edad por sí sola. Un número más bajo es un lote anterior, que es un hecho cronológico. Si un lote anterior sigue en las cifras de su certificado es una pregunta de conservación, y la fecha del documento es lo que te permite hacerla.</p>

        <h2>Dónde tiene que aparecer el número</h2>
        <p>En tres sitios, y los tres tienen que coincidir: la etiqueta del vial, el certificado y nuestros registros. Dos de tres no es un aprobado. Una etiqueta y un certificado que coinciden entre sí pero no corresponden a nada en ningún registro es la situación que la numeración de lotes existe para hacer visible, y por eso la búsqueda es un paso aparte y no un trámite.</p>
        <p>Nuestra nota sobre <a href="article/documents-that-accompany-a-peptide-batch/">los documentos que acompañan a un lote</a> expone qué establece cada uno por su cuenta.</p>

        <h2>Si un número no resuelve</h2>
        <p>Comprueba primero el tecleo: el formato son tres letras, un guion y cuatro dígitos. Si sigue sin salir, mándanos una foto de la etiqueta y lo rastreamos. Un número que no está en nuestros registros no es un lote nuestro, y preferimos saberlo.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué formato tiene un número de lote de Codex?",
          "a": "CDX-NNNN, por ejemplo CDX-1017, impreso en la etiqueta del vial bajo el nombre del compuesto. El mismo número aparece en el certificado de análisis de ese lote."
        },
        {
          "q": "¿Quién hace los análisis de un lote de Codex?",
          "a": "Un laboratorio independiente que contratamos y pagamos, que cubre pureza por HPLC e identidad por espectrometría de masas en cada lote. No analizamos nuestro propio material para luego informar sobre él."
        },
        {
          "q": "¿Qué confirma exactamente la búsqueda de lote?",
          "a": "Que el número existe en nuestros registros, a qué compuesto y presentación corresponde, y qué análisis se corrieron sobre ese lote. Es una comprobación de trazabilidad; la evidencia es el certificado en sí."
        },
        {
          "q": "¿Puedo ver el certificado antes de encargar?",
          "a": "Sí. Pídelo con un número de lote, o con el nombre del compuesto si aún no has encargado, y enviamos el documento completo."
        },
        {
          "q": "¿Una búsqueda con éxito demuestra que mi vial es auténtico?",
          "a": "Demuestra que el número pertenece a un lote real nuestro y dice cuál fue ese lote. Si el polvo que tienes delante salió de ese lote es una pregunta que solo responde un análisis de ese polvo, y eso vale para la página de verificación de cualquier proveedor."
        },
        {
          "q": "¿Por qué publicar comprobaciones que se pueden usar contra Codex?",
          "a": "Porque una afirmación de verificación hecha por un vendedor vale solo lo que un comprador pueda confirmar por su cuenta. Publicar el método es la afirmación, y fija un listón que luego tenemos que cumplir."
        }
      ],
      cta: '<a href="verify/">Busca un número de lote</a>, o pide el certificado completo antes de encargar.',
    },

    'why-peptide-prices-differ': {
      title: 'Por qué dos viales del mismo péptido cuestan distinto',
      metaTitle: 'Por qué varían tanto los precios de los péptidos',
      metaDescription: 'Contenido neto de péptido, longitud de la síntesis, tamaño de lote y si alguien pagó los análisis. Qué hay de verdad detrás de una diferencia de precio.',
      category: 'Guía de compra',
      date: '02 oct 2026',
      excerpt: 'Cuatro razones reales, y por qué los miligramos de la etiqueta no son la unidad que compras.',
      imageAlt: 'Qué hay detrás de una diferencia de precio entre dos viales con etiquetas idénticas.',
      body: `
        <p class="lead">Dos fichas, el mismo compuesto, los mismos miligramos declarados, y una diferencia de precio de tres o cuatro veces. Parte de esa diferencia es margen y parte es real. Éstas son las partes que son reales, y conviene conocerlas porque además te dicen qué preguntar.</p>

        <h2>Los miligramos de la etiqueta no son miligramos de péptido</h2>
        <p>Es el factor más grande y el menos visible. El material purificado por fase reversa se aísla como sal, normalmente trifluoroacetato, y el polvo liofilizado además retiene agua absorbida. Las dos cosas añaden peso sin añadir péptido.</p>
        <p>Así que «10 mg» puede querer decir diez miligramos de polvo, del que la fracción de péptido ronde el ochenta y pico por ciento, o diez miligramos de péptido con la sal encima. Son productos distintos con la misma etiqueta. La cifra que lo resuelve es el contenido neto de péptido, que es una línea aparte de la pureza cromatográfica: la pureza habla de los picos detectados, el contenido neto de la masa pesada. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> cubre el resto.</p>
        <p>Un vial que parece un treinta por ciento más barato y no informa contenido neto puede estar al mismo precio por miligramo de péptido real, o más caro. Sin esa línea no se puede saber, que es justo el punto.</p>

        <h2>La longitud, y el coste del último puñado de puntos</h2>
        <p>Cada residuo de una <a href="article/peptide-synthesis/">síntesis</a> es un acoplamiento, y cada acoplamiento puede no completarse. El fallo habitual da una secuencia de deleción, una cadena a la que le falta un residuo, que se diferencia del objetivo en un solo aminoácido y sale de la columna casi a la vez.</p>
        <p>Separar eso del producto es donde vive el coste de purificación, y no es lineal. Llevar una mezcla cruda al 95 % es rutina; llevar ese mismo material del 95 al 99 puede significar descartar buena parte de lo que hiciste. Así que un péptido largo con una cifra alta de pureza es caro por razones que nada tienen que ver con la marca, y uno corto con la misma cifra no lo es. Los porcentajes de pureza no son comparables entre longitudes, algo que nuestra nota sobre <a href="article/peptide-length-terminology/">longitud de péptidos</a> pone en contexto.</p>

        <h2>Alguien pagó el análisis</h2>
        <p>La HPLC y la espectrometría de masas son tiempo de instrumento, y analizar por lote significa pagarlo en cada lote en lugar de una vez sobre uno representativo. Un certificado genérico sale más barato porque se produce una sola vez.</p>
        <p>Eso aparece directamente en el precio, y es la diferencia que estás viendo cuando un proveedor te puede dar un documento con tu número de lote y otro te da un ejemplar de muestra. Nuestra nota sobre <a href="article/how-to-read-a-certificate-of-analysis/">cómo leer un certificado</a> cubre la distinción entre una especificación y un resultado.</p>

        <h2>El tamaño del lote mueve el número en los dos sentidos</h2>
        <p>Los costes fijos por lote se reparten entre más viales, así que una tirada mayor sale más barata por unidad. Es aritmética de fabricación corriente y juega a favor del comprador.</p>
        <p>También pone un suelo a lo que puede costar el material de lote pequeño, algo que conviene recordar cuando un precio parece inverosímil y no meramente bajo. Un precio muy por debajo de lo que costarían la química más los análisis es información, aunque la versión honesta de esa observación es que da motivo para preguntar qué se saltó, no para concluir qué se saltó.</p>

        <h2>El envío y la conservación también son precio</h2>
        <p>Los péptidos liofilizados se envían en frío y se guardan en frío, y las dos cosas cuestan dinero que aterriza en algún punto de la cifra que ves. Un vendedor que envía desde stock local ya pagó por mantener ese stock en condición; uno que hace envío directo desde el extranjero no, y la diferencia aparece como un precio menor y un viaje más largo y menos controlado.</p>
        <p>Ninguno de los dos montajes está mal, y la pregunta pertinente es cuál estás comprando. La degradación avanza con el tiempo y la temperatura, así que un vial más barato que pasó tres semanas en tránsito a temperatura ambiente es otro producto que el mismo vial guardado en frío, aun con certificados idénticos. El certificado lleva fecha por esto. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre las rutas.</p>

        <h2>Lo que no es una razón</h2>
        <p>Tres cosas se meten en el precio sin tener que estar.</p>
        <p>Un <b>número CAS</b> no encarece la fabricación de un compuesto. Es una entrada de índice, asignada cuando una sustancia se cataloga, y nuestro <a href="tools/cas-number-check/">validador</a> más una búsqueda es todo lo que hace falta para comprobar uno.</p>
        <p>La <b>profundidad de la literatura publicada</b> es una propiedad de la historia de un compuesto. Uno descrito hace décadas y uno reportado hace poco pueden costar lo mismo de sintetizar.</p>
        <p>El <b>peso molecular</b> por sí solo dice poco. Una molécula pesada no es automáticamente más difícil de hacer que una ligera; lo que pesa es el número de acoplamientos y la dificultad de la purificación, y eso no se sigue de la masa.</p>

        <h2>Qué significa esto al comparar dos fichas</h2>
        <p>La unidad comparable son miligramos de péptido, no de polvo, y no se puede calcular sin una cifra de contenido neto. Así que la primera pregunta ante una ficha barata es «cuál es el contenido neto de péptido, y de qué lote».</p>
        <p>Después, pregunta si el certificado lleva tu número de lote, si hay un método al lado de cada cifra y si informa identidad además de pureza. Nuestra <a href="tools/coa-checklist/">lista</a> son esas siete comprobaciones en un formato que puedes ir marcando. Un proveedor que responde a todas y aun así es más caro te ha dicho adónde se fue el dinero.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Por qué varía tanto el precio de los péptidos de investigación de un mismo compuesto?",
          "a": "Sobre todo por el contenido neto de péptido, la longitud de la síntesis, si se pagaron análisis por lote y el tamaño del lote. El primero es el mayor y el menos visible, porque los miligramos de una etiqueta son miligramos de polvo y no de péptido."
        },
        {
          "q": "¿Qué es el contenido neto de péptido y por qué afecta al precio?",
          "a": "La proporción del polvo pesado que es péptido y no contraión ni agua absorbida. Un vial que no informa contenido neto no se puede comparar por precio por miligramo de péptido, que es la unidad que de verdad compras."
        },
        {
          "q": "¿Por qué la longitud del péptido cambia el coste?",
          "a": "Cada residuo es un acoplamiento que puede fallar, y eso produce secuencias de deleción difíciles de separar. Pasar del 95 al 99 % de pureza puede significar descartar buena parte de lo hecho, y ese coste sube con la longitud."
        },
        {
          "q": "¿Analizar por lote encarece un producto?",
          "a": "Sí. Analizar cada lote significa pagar tiempo de instrumento en cada uno, en lugar de una vez sobre una tirada representativa. Esa diferencia se ve como la distancia entre un certificado con tu número de lote y un documento de muestra."
        },
        {
          "q": "¿Tener número CAS encarece un compuesto?",
          "a": "No. Un número CAS es una entrada de índice que se asigna cuando una sustancia se cataloga. No dice nada sobre lo difícil que es sintetizar o purificar el compuesto."
        },
        {
          "q": "¿Un precio muy bajo prueba que se saltaron algo?",
          "a": "Da motivo para preguntar, no para concluir. Las preguntas útiles son cuál es el contenido neto de péptido y si el certificado lleva tu número de lote."
        }
      ],
      cta: 'Pide el contenido neto de péptido y el certificado de tu lote antes de comparar precios. <a href="catalog/">Ver el catálogo</a>.',
    },

    'buy-research-peptides-usa': {
      title: 'Comprar péptidos de investigación en Estados Unidos',
      metaTitle: 'Comprar péptidos de investigación en EE. UU.: stock y COA',
      metaDescription: 'Stock y envío dentro de Estados Unidos, pago con Zelle, tarjeta o cripto, y cómo comprobar el certificado de análisis del lote antes de pagar.',
      category: 'Guía de compra',
      date: '02 oct 2026',
      excerpt: 'Stock doméstico, pago con Zelle, tarjeta o cripto y qué comprobar antes de pagar.',
      imageAlt: 'Comprar péptidos de investigación en Estados Unidos: stock, pago y verificación.',
      body: `
        <p class="lead">Comprar dentro de EE. UU. plantea tres preguntas prácticas que nada tienen que ver con la química: desde dónde sale el material, si hay que hablar con alguien para encargar, y qué puedes comprobar antes de pagar. Así funciona cada una aquí.</p>

        <h2>Stock doméstico, no un envío transfronterizo</h2>
        <p>Tenemos stock en Estados Unidos y enviamos desde ahí dentro del país. Eso importa menos por la velocidad que por la condición: un paquete doméstico pasa días en tránsito y no semanas, y no se queda en una cola de aduana a la temperatura que haya en esa cola.</p>
        <p>Los péptidos liofilizados se degradan por rutas que avanzan con el tiempo y la temperatura, así que el tránsito no es un periodo neutro. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> Un certificado lleva fecha porque un resultado pertenece a un momento, y el viaje entre esa fecha y tu mesa es parte de lo que compras aunque no figure en ningún documento. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre la química.</p>
        <p>La versión práctica: una ficha más barata porque hace envío directo desde el extranjero vende otro montaje logístico, no solo otro precio. Conviene saber cuál estás mirando.</p>

        <h2>El pedido se hace en el sitio</h2>
        <p>El pedido se hace en este sitio, sin pasar antes por un chat. La cripto (USDC o USDT en Ethereum) se paga en el mismo checkout desde tu propia wallet. Con Zelle haces el pedido, te mandamos por correo los datos de pago y el pedido sale en cuanto se confirma el pago. Con tarjeta de crédito te enviamos por correo un enlace de pago seguro y se suma un cargo del 3% al total.</p>
        <p>El soporte es 1 a 1, por correo o WhatsApp, para preguntas y para pedir un certificado completo.</p>

        <h2>Qué comprobar antes de pagar</h2>
        <p>Todo lo de nuestra <a href="article/verifying-a-peptide-supplier-checklist/">lista de verificación de proveedor</a> se puede hacer antes de mover dinero, y nada de ello exige confiar en nosotros. La versión corta:</p>
        <p>Pide el certificado <b>del lote que vas a recibir</b>, no un documento de muestra. Comprueba que hay un método al lado de cada cifra, que hay fecha y que se informa identidad además de pureza. Comprueba que el contenido neto de péptido está declarado aparte de la pureza cromatográfica, porque ésa es la diferencia entre miligramos de polvo y miligramos de péptido.</p>
        <p>También puedes comprobar sin nosotros. Coge el número CAS, pásalo por el <a href="tools/cas-number-check/">validador del dígito de control</a>, búscalo y lee qué sustancia devuelve. Coge la fórmula del registro público, calcula la masa con nuestra <a href="tools/peptide-molecular-weight/">calculadora</a> y compárala contra la cifra del certificado. La <a href="tools/coa-checklist/">lista interactiva</a> funciona sobre la papelería de cualquiera, la nuestra incluida.</p>

        <!--LAB-TABLE-->
        <h2>Números de lote y la búsqueda</h2>
        <p>Cada vial lleva un número con el formato CDX-NNNN bajo el nombre del compuesto, y el mismo número aparece en el certificado de ese lote. La <a href="verify/">búsqueda</a> confirma que el número existe en nuestros registros, de qué compuesto y presentación se trata, y qué análisis se corrieron.</p>
        <p>Es una comprobación de trazabilidad y no un análisis de tu vial, y <a href="article/how-codex-verifies-a-batch/">la página sobre nuestro proceso</a> es explícita sobre lo que no establece.</p>

        <h2>Precio por miligramo de péptido, no por vial</h2>
        <p>La comparación que importa entre fichas estadounidenses es el precio por miligramo de <em>péptido</em>, y la etiqueta de un vial no te lo da. El polvo purificado por fase reversa se aísla como sal y el polvo liofilizado retiene agua absorbida, así que parte del peso declarado no es ninguna de las dos cosas.</p>
        <p>El contenido neto de péptido es la línea que lo resuelve, y es distinta de la pureza cromatográfica: la pureza describe los picos detectados, el contenido neto describe la masa pesada. Una ficha un treinta por ciento más barata sin cifra de contenido neto puede estar al mismo precio por miligramo de péptido o peor, y desde la página no hay forma de saberlo. Nuestra nota sobre <a href="article/why-peptide-prices-differ/">por qué varían los precios</a> recorre las cuatro razones reales.</p>

        <h2>Uso en investigación, y por qué lo dicen las etiquetas</h2>
        <p>Todo lo que se vende aquí es para investigación y desarrollo de laboratorio. Eso no es un descargo pegado al final: determina qué publica y qué no publica este sitio. No damos volúmenes de reconstitución, dosis, pautas de administración ni nada más que solo tendría sentido para su uso en una persona, y por mucho que se pida eso no cambia.</p>
        <p>La otra cara es que todo lo que <em>sí</em> es verificable se publica entero, y por eso las herramientas y las listas son gratis y funcionan también sobre los documentos de la competencia.</p>

        <h2>Dos mercados, un solo criterio</h2>
        <p>También enviamos en Panamá, desde stock que tenemos allí, y la documentación es la misma en los dos sitios: la misma numeración de lotes, los mismos campos de certificado, la misma búsqueda. Nuestra nota sobre <a href="article/buy-research-peptides-panama/">comprar en Panamá</a> cubre lo que cambia, que son tiempos de entrega y pago local, nada del material.</p>
        <p>Vale la pena decirlo porque un proveedor con criterios distintos por mercado es un patrón real, y la forma en que suele verse es en la papelería y no en la ficha de producto: un certificado por lote en un país y un documento de muestra en el otro. Un comprador de cualquiera de los dos mercados puede pedir el documento del otro y comparar.</p>

        <h2>Qué se envía y qué aspecto tiene</h2>
        <p>Los viales van sellados y etiquetados con compuesto, presentación y número de lote, en embalaje protector y con seguimiento hasta la entrega. La etiqueta es un documento por derecho propio: es lo que ata un certificado a un objeto que puedes sostener, y sin número de lote la papelería describe material en abstracto. Nuestra nota sobre <a href="article/documents-that-accompany-a-peptide-batch/">los documentos que acompañan a un lote</a> expone qué prueba cada uno.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Envían péptidos de investigación dentro de Estados Unidos?",
          "a": "Sí, desde stock doméstico que tenemos en EE. UU. Eso deja el tránsito en días y no en semanas y evita una cola de aduana, lo que importa porque la degradación avanza con el tiempo y la temperatura."
        },
        {
          "q": "¿Tengo que escribir por WhatsApp para encargar?",
          "a": "No. El pedido se hace en el sitio. La cripto se paga en el checkout; con Zelle o tarjeta de crédito te mandamos por correo los datos de pago o un enlace de pago después de pedir, y el pedido sale en cuanto se confirma el pago."
        },
        {
          "q": "¿Puedo ver el certificado de análisis antes de pagar?",
          "a": "Sí. Pide el certificado del lote que vas a recibir, no un documento de muestra, y lo enviamos completo."
        },
        {
          "q": "¿Cómo compruebo a un proveedor sin tener que confiar en él?",
          "a": "Pasa el número CAS por un validador de dígito de control y búscalo. Coge la fórmula del registro público, calcula la masa y compárala contra el certificado. Esas comprobaciones no involucran a nadie más que a ti."
        },
        {
          "q": "¿Qué aspecto tiene el número de lote?",
          "a": "CDX-NNNN, impreso bajo el nombre del compuesto en la etiqueta del vial, y el mismo número aparece en el certificado de análisis de ese lote."
        },
        {
          "q": "¿Por qué este sitio no publica pautas de reconstitución ni de dosis?",
          "a": "Porque todo lo que se vende aquí es para investigación y desarrollo de laboratorio. Los volúmenes de reconstitución y las pautas de dosis solo tienen sentido para el uso en una persona, así que no se publican lo pida quien lo pida."
        }
      ],
      cta: 'Pide el certificado de cualquier lote antes de encargar, o <a href="catalog/">mira qué hay en stock</a>.',
    },

    'research-peptide-cold-chain': {
      title: 'La cadena de frío y el hueco que ningún certificado cubre',
      metaTitle: 'Cadena de frío en péptidos: envío, tránsito y calor',
      metaDescription: 'Un certificado describe un lote en una fecha. Lo que pasa entre esa fecha y tu mesa es tránsito, y no lo cubre ningún documento. Qué preguntar en su lugar.',
      category: 'Guía de compra',
      date: '02 oct 2026',
      excerpt: 'El único tramo de la vida de un vial que ningún papel describe.',
      imageAlt: 'El hueco de tránsito entre la fecha de un certificado y el vial en tu mesa.',
      body: `
        <p class="lead">Un certificado de análisis lleva fecha, y esa fecha es anterior a que se empaquetara el vial. Todo lo que viene después, el almacén, el transportista, la cola de aduana y el portal de tu casa, ocurre sin documentación. Es el único tramo de la vida de un vial que ningún papel cubre, y en un clima cálido no es corto.</p>

        <h2>Por qué tiempo y temperatura son la misma variable</h2>
        <p>Los péptidos se degradan por rutas químicas conocidas, y las que importan son química corriente: hidrólisis del esqueleto, oxidación de cadenas laterales susceptibles, desamidación de asparagina y glutamina. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> Todas avanzan más rápido cuanto más calor hace, así que una semana a 30 °C no equivale a una semana a 4 °C.</p>
        <p>Por eso un resultado pertenece a un momento. Un certificado que informa 99,2 % describe un lote el día en que se midió, y sigue siendo cierto sobre ese día pase lo que pase después. El documento no está mal. Trata de una medición, no del tránsito. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre las rutas con más detalle.</p>

        <h2>La liofilización compra tiempo, no inmunidad</h2>
        <p>La liofilización quita casi toda el agua, y el agua participa en varias de las rutas de degradación, así que un sólido seco es bastante más estable que el mismo péptido en disolución. Ésa es toda la razón de enviar polvo.</p>
        <p>Lo que no hace es parar el reloj. Una torta liofilizada es <a href="article/lyophilization-freeze-drying/">higroscópica</a>, y va a tirar de humedad del aire a través de cualquier sellado imperfecto. En un clima cálido y húmedo a la vez, los dos factores se suman: más agua disponible y más energía para empujar las reacciones que esa agua permite.</p>

        <h2>Dónde se abre el hueco</h2>
        <p>En tres sitios, por orden aproximado de cuánto tiempo suponen.</p>
        <p><b>El tránsito de larga distancia.</b> Un paquete que cruza fronteras pasa de días a semanas moviéndose, y la mayor parte de ese tiempo no va refrigerado por mucho que lo pida la etiqueta. La diferencia entre un envío doméstico y uno internacional es sobre todo duración, y la duración es la variable.</p>
        <p><b>La retención en aduana.</b> Una espera impredecible en condiciones que nadie controla ni registra. Ésta es la parte que vuelve difícil de razonar una llegada transfronteriza: la duración no se puede saber de antemano.</p>
        <p><b>La última milla.</b> Un paquete en un portal toda una tarde al sol puede alcanzar una temperatura mayor que nada de lo anterior del viaje, y es el tramo sobre el que el vendedor tiene menos control y el comprador más.</p>

        <h2>Qué cambia enviar desde stock local</h2>
        <p>Quita los dos primeros. El material guardado en el país y enviado dentro de él llega en días, sin cola de aduana, lo que significa que el tramo sin documentar es corto y razonablemente predecible en lugar de largo e imposible de saber.</p>
        <p>No quita el tercero, y no vuelve el material inmune a nada. Lo que hace es encoger la parte de la historia de un vial que ningún documento describe, que es una afirmación más pequeña que «cadena de frío garantizada» y bastante más exacta.</p>

        <h2>Por qué el problema es más agudo en clima cálido</h2>
        <p>La velocidad depende de la temperatura, así que el mismo viaje cuesta más en Panamá que en un país templado, y los dos tramos de riesgo son justo los que alarga una ruta tropical: un almacén sin aire acondicionado y una tarde en un portal. La humedad añade el segundo factor, porque una torta higroscópica tiene más agua disponible de la que tirar.</p>
        <p>Nada de esto es dramático en días. Se vuelve material en semanas, que es el argumento para que importe dónde está el stock y no solo qué dice el certificado. Un documento y un viaje son dos cosas distintas por las que preguntar, y solo una de ellas va impresa.</p>

        <h2>Qué preguntar, y qué no puede contestar nadie</h2>
        <p>Contestable: desde dónde sale el stock, cuánto tarda el tránsito doméstico, si el vial va sellado y protegido, y qué fecha lleva el certificado. La última es la más útil y la menos pedida. Un documento de hace dieciocho meses describe el lote como era hace dieciocho meses, hiciera lo que hiciera la cadena de frío desde entonces.</p>
        <p>No contestable con honestidad por nadie: el historial de temperatura de un paquete concreto, salvo que viajara con un registrador. Un vendedor que afirma una cadena de frío ininterrumpida en un viaje internacional está afirmando conocimiento de las condiciones de un almacén de aduana. Lo exacto es hablar de cómo se guardó el material y cómo se envió, que es decir algo más estrecho.</p>

        <h2>Qué puedes hacer al recibirlo</h2>
        <p>Llévalo pronto a su condición de conservación en lugar de dejarlo en la mesa, y mantén el vial sellado hasta que lo necesites, porque la torta tira agua del aire en cuanto se abre.</p>
        <p>Comprueba primero el número de lote de la etiqueta contra el certificado de ese lote, ya que esa comprobación es de identidad y no de condición, y es la que se puede hacer de inmediato. Nuestra <a href="tools/coa-checklist/">lista</a> cubre el resto del documento, y la <a href="verify/">búsqueda</a> confirma que el número pertenece a un lote real.</p>

        <h2>Por qué existe esta página</h2>
        <p>Porque la respuesta honesta a «¿está garantizada la cadena de frío?» es que ningún vendedor puede garantizar el tramo sin documentar, y la respuesta útil es cuán largo es ese tramo y qué se hizo para acortarlo. Nuestra nota sobre <a href="article/documents-that-accompany-a-peptide-batch/">los documentos que acompañan a un lote</a> hace el mismo razonamiento desde el lado de la papelería: hay una pregunta que ninguno responde.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Un certificado de análisis cubre las condiciones de envío?",
          "a": "No. Un certificado describe un lote en la fecha en que se midió, que es anterior a que se empaquetara el vial. El tránsito y la conservación posteriores no los cubre ningún documento."
        },
        {
          "q": "¿La liofilización hace estable un péptido a temperatura ambiente?",
          "a": "Quita casi toda el agua y con ello frena las rutas que dependen de ella, y por eso se envía polvo y no disolución. Frena el reloj sin pararlo, y la torta seca es higroscópica."
        },
        {
          "q": "¿Dónde pasa un envío más tiempo sin documentar?",
          "a": "En el tránsito de larga distancia y en la retención de aduana, que juntos pueden sumar semanas en una ruta internacional. La última milla es más corta pero puede alcanzar la temperatura más alta del viaje."
        },
        {
          "q": "¿Qué cambia de verdad enviar desde stock local?",
          "a": "Quita el tránsito de larga distancia y la cola de aduana, así que el tramo sin documentar son días y no semanas y es razonablemente predecible. No vuelve el material inmune a nada."
        },
        {
          "q": "¿Puede un vendedor garantizar una cadena de frío ininterrumpida?",
          "a": "En un viaje internacional no, porque eso supondría afirmar conocimiento de las condiciones de un almacén de aduana. Lo que sí se puede declarar con exactitud es cómo se guardó el material y cómo se envió."
        },
        {
          "q": "¿Cuál es la pregunta más útil sobre un certificado en esto?",
          "a": "Su fecha. Un documento de hace dieciocho meses describe el lote como era entonces, y eso es cierto con independencia de lo bien que se haya manejado el material desde ese día."
        }
      ],
      cta: 'Pregunta por la fecha del certificado de tu lote. <a href="verify/">Busca un número de lote</a>.',
    },

    'what-is-tesamorelin': {
      title: 'Tesamorelina: un análogo de GHRH con un ácido graso al final',
      metaTitle: "Qué es la tesamorelina: péptido, estructura, masa y COA",
      metaDescription: "La tesamorelina es un análogo de GHRH de 44 residuos con un grupo trans-3-hexenoilo. Su fórmula, masa, número CAS y qué debe mostrar su certificado.",
      briefHead: "La tesamorelina en breve",
      brief: "La tesamorelina es un análogo sintético de la hormona liberadora de hormona de crecimiento: los 44 aminoácidos de la GHRH humana con un grupo trans-3-hexenoilo en la tirosina del extremo N y el extremo C amidado. Su fórmula es C221H366N72O67S y su peso molecular medio es de 5.135,9 g/mol. Se estudia en modelos de señalización del receptor de GHRH y regulación de la hormona de crecimiento.",
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Cuarenta y cuatro residuos más un ácido graso corto, y por qué esa última parte es todo el diseño.',
      imageAlt: 'Un análogo de GHRH de 44 residuos con un grupo de ácido graso, y qué muestra su certificado.',
      body: `
        <p class="lead">La tesamorelina es un análogo sintético de la hormona liberadora de hormona de crecimiento, la señal hipotalámica que le dice a la hipófisis que libere hormona de crecimiento. La molécula es la secuencia natural de 44 residuos con una adición: un ácido graso corto e insaturado unido al extremo N. <a class="cite" href="https://doi.org/10.1517/13543780802707658" target="_blank" rel="noopener nofollow">(Ref.: Wang y Chanoine, 2009)</a></p>

        <h2>Para qué sirve el ácido graso</h2>
        <p>La GHRH nativa se elimina rápido. Sus dos primeros residuos son un punto de corte conocido para la dipeptidil peptidasa IV, la misma enzima que limita cuánto duran las incretinas en circulación. <a class="cite" href="https://doi.org/10.1016/s0167-0115(99)00089-0" target="_blank" rel="noopener nofollow">(Ref.: Mentlein, 1999)</a></p>
        <p>Unir un grupo trans-3-hexenoilo al extremo N bloquea ese extremo. El objetivo de diseño es una molécula que se comporte como la GHRH en su receptor y sobreviva más que la secuencia nativa. <a class="cite" href="https://doi.org/10.1345/aph.1q629" target="_blank" rel="noopener nofollow">(Ref.: Spooner y Olin, 2012)</a> Químicamente es la misma estrategia que una sustitución por un residuo D o una restricción del esqueleto: se modifica el péptido donde corta la enzima, no donde se une el receptor.</p>

        <h2>Qué familia de receptores</h2>
        <p>El receptor de GHRH pertenece a la clase tipo secretina de receptores acoplados a proteína G, la misma familia estructural que los de GIP, GLP-1 y glucagón. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Ref.: Mayo et al., 2003)</a> Pertenecer a la familia es la razón de que la selectividad dentro del grupo sea una medición y no un supuesto, algo que desarrolla nuestra nota sobre <a href="article/agonist-vs-antagonist/">agonistas y antagonistas</a>.</p>
        <p>La tesamorelina actúa directamente sobre el receptor, lo que la separa de los secretagogos de hormona de crecimiento, que trabajan a través del receptor de grelina. Dos compuestos descritos como elevadores de hormona de crecimiento pueden estar haciéndolo por receptores distintos, y nuestra nota sobre <a href="article/what-is-a-growth-hormone-secretagogue/">secretagogos</a> cubre la distinción.</p>

        <h2>«Análogo de GHRH» nombra una familia, no una molécula</h2>
        <p>Varios compuestos de catálogo se describen así, y difieren en cuánta secuencia natural conservan y qué se hizo con los extremos. La tesamorelina conserva los cuarenta y cuatro residuos y modifica el extremo N. Otros usan los primeros veintinueve, el fragmento más corto que sigue actuando en el receptor, con sustituciones dentro de la cadena.</p>
        <p>Dos productos con la misma descripción pueden entonces diferenciarse en quince residuos y varias sustituciones, lo que cambia la fórmula, la masa y lo que un certificado tiene que informar. La etiqueta es una categoría; la secuencia es el compuesto. Comparar dos de ellos es comparar secuencias, no descripciones.</p>

        <h2>La identidad sobre el papel</h2>
        <p>La tesamorelina es C<sub>221</sub>H<sub>366</sub>N<sub>72</sub>O<sub>67</sub>S, 5135,9 g/mol, CAS 218949-48-5. El número pasa el dígito de control y resuelve en PubChem a un registro cuya fórmula coincide, que es el par de comprobaciones que merece la pena hacer con cualquier compuesto: la aritmética con nuestro <a href="tools/cas-number-check/">validador</a>, y después buscar el número y leer qué sustancia devuelve.</p>
        <p>Con cuarenta y cuatro residuos es un péptido largo, y el único azufre de la fórmula viene de su única metionina. Ese residuo se oxida, y cada oxidación añade dieciséis unidades de masa, que es algo concreto que buscar en un espectro.</p>
        <p>Una calculadora de secuencia no puede con este compuesto, y la razón es instructiva. Nuestra <a href="tools/peptide-molecular-weight/">calculadora de peso molecular</a> trabaja con los veinte aminoácidos estándar, y el grupo hexenoilo no es uno de ellos. Devolvería el péptido sin modificar, que es otra molécula. Es el mismo límite que le impide ver un metal unido o un extremo amidado.</p>

        <h2>Dos presentaciones, un compuesto</h2>
        <p>La tesamorelina aparece aquí a 10 mg y a 20 mg por vial. Eso es una diferencia de envasado y nada más: misma secuencia, misma fórmula, mismo número CAS, mismos campos de certificado. Lo que distingue un lote de otro es el número de lote, y un vial de 20 mg lleva el suyo igual que uno de 10 mg.</p>
        <p>Vale la pena decirlo porque un gramaje en una etiqueta es una cantidad de polvo, y qué proporción de ese polvo es péptido es una cifra aparte. Dos viales de gramaje distinto e idéntico porcentaje de contenido neto guardan cantidades proporcionalmente distintas de péptido; dos del mismo gramaje y distinto contenido neto no guardan la misma cantidad en absoluto.</p>

        <h2>Qué debe mostrar un certificado</h2>
        <p>Pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con la columna, el gradiente y la longitud de onda escritos. Identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, con masa observada y teórica a la vista, porque en una molécula de cinco mil dalton una cifra redondeada no distingue parientes cercanos.</p>
        <p>La longitud es la razón de que la pureza merezca atención aquí. Cuarenta y cuatro residuos son cuarenta y tres acoplamientos en la <a href="article/peptide-synthesis/">síntesis</a>, cada uno una ocasión de reacción incompleta, y las secuencias de deleción resultantes se diferencian del objetivo en un residuo y salen de la columna casi a la vez. Los péptidos largos se montan a menudo desde fragmentos unidos después por este motivo.</p>
        <p>El contenido neto de péptido va en el documento aparte de la pureza cromatográfica. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> explica la distancia.</p>

        <h2>La acilación también es una pregunta analítica</h2>
        <p>Una modificación en un extremo de una cadena larga es una fracción pequeña de la masa total, así que la diferencia entre la molécula acilada y la no acilada son unos noventa y seis dalton sobre cinco mil. Eso cae de sobra dentro de lo que resuelve un espectrómetro, pero solo si el documento informa el valor medido y no un veredicto.</p>
        <p>Un certificado que dice «conforme» te ha dicho que alguien miró. Uno que da la masa observada al lado de la teórica te ha dicho qué vio, y lo segundo se puede contrastar con el registro público.</p>

        <h2>La conservación es una conversación más larga en un péptido largo</h2>
        <p>Las rutas de degradación que dependen de la longitud tienen aquí más cadena sobre la que actuar. La hidrólisis del esqueleto, la desamidación de asparagina y glutamina y la oxidación de la única metionina avanzan todas con el tiempo y la temperatura. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a></p>
        <p>El grupo acilo añade un sitio más en el que pensar, ya que un enlace éster o amida es hidrolizable de por sí. Un certificado lleva fecha porque un resultado pertenece a un momento, y lo que pasa entre esa fecha y tu mesa es cuestión de manejo. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> expone las rutas.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es la tesamorelina?",
          "a": "Un análogo sintético de la hormona liberadora de hormona de crecimiento: la secuencia natural de 44 residuos con un ácido graso corto e insaturado, el trans-3-hexenoilo, unido al extremo N."
        },
        {
          "q": "¿Por qué lleva la tesamorelina un grupo de ácido graso?",
          "a": "Los dos primeros residuos de la GHRH nativa son un punto de corte para la dipeptidil peptidasa IV. Bloquear ese extremo con un grupo acilo es un diseño orientado a sobrevivir más que la secuencia nativa sin dejar de actuar en el receptor."
        },
        {
          "q": "¿Cuál es la fórmula y la masa de la tesamorelina?",
          "a": "C221H366N72O67S, 5135,9 g/mol, CAS 218949-48-5. El número pasa el dígito de control y resuelve en PubChem a un registro con fórmula coincidente."
        },
        {
          "q": "¿Puede una calculadora de secuencia dar su masa?",
          "a": "No. Una calculadora trabaja con los veinte aminoácidos estándar, y el grupo hexenoilo no es uno de ellos, así que devolvería el péptido sin modificar, que es otra molécula."
        },
        {
          "q": "¿Actúa la tesamorelina por el mismo receptor que un secretagogo?",
          "a": "No. Actúa en el receptor de GHRH, mientras que los secretagogos de hormona de crecimiento actúan por el receptor de grelina. Dos compuestos descritos como elevadores de hormona de crecimiento pueden hacerlo por receptores distintos."
        },
        {
          "q": "¿Por qué importa la longitud para la pureza?",
          "a": "Cuarenta y cuatro residuos son cuarenta y tres acoplamientos, cada uno una ocasión de reacción incompleta. Las secuencias de deleción resultantes se diferencian en un residuo y salen casi a la vez, y por eso los péptidos largos se montan a menudo desde fragmentos."
        }
      ],
      cta: 'Cada lote se envía con su propio certificado. <a href="verify/">Comprueba un número de lote</a> antes de encargar.',
    },

    'what-is-cjc-1295-no-dac': {
      title: 'CJC-1295 sin DAC: qué es la parte que falta',
      metaTitle: "Qué es el CJC-1295 sin DAC: el péptido y qué significa DAC",
      metaDescription: "El CJC-1295 sin DAC (Mod GRF 1-29) es un fragmento de GHRH de 29 residuos con cuatro sustituciones. Qué es el enlazador DAC y qué exige su certificado.",
      briefHead: "El CJC-1295 sin DAC en breve",
      brief: "El CJC-1295 sin DAC, también llamado Mod GRF 1-29, es un análogo con cuatro sustituciones de los primeros 29 aminoácidos de la hormona liberadora de hormona de crecimiento, con el extremo C amidado. Su fórmula es C152H252N44O42 y su peso molecular medio es de 3.367,9 g/mol. DAC es el grupo que une albúmina en el CJC-1295 completo, y esta forma no lo lleva. Se estudia en modelos de señalización del receptor de GHRH y regulación de la hormona de crecimiento.",
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Un producto que lleva en el nombre algo que no contiene, y por qué eso importa en un certificado.',
      imageAlt: 'Un fragmento de GHRH de 29 residuos nombrado por un enlazador que no lleva.',
      body: `
        <p class="lead">Éste es el raro compuesto cuyo nombre común describe una parte que no tiene. Entender qué es el DAC, y qué cambia su ausencia, es la mayor parte de lo que hace falta para leer bien un certificado de este producto.</p>

        <h2>La secuencia de partida</h2>
        <p>El punto de partida es la GHRH(1-29), los primeros veintinueve residuos de la hormona liberadora de hormona de crecimiento. Ese fragmento es el trozo más corto de la hormona natural que sigue actuando en el receptor, y por eso los análogos se construyen desde él y no desde los cuarenta y cuatro completos.</p>
        <p>El CJC-1295 sin DAC es ese fragmento con cuatro sustituciones, lo que suele escribirse como el análogo tetrasustituido. Cada sustitución apunta a una debilidad conocida: el residuo de la posición dos que corta la dipeptidil peptidasa IV, y residuos propensos a oxidarse o isomerizarse. <a class="cite" href="https://doi.org/10.1016/s0167-0115(99)00089-0" target="_blank" rel="noopener nofollow">(Ref.: Mentlein, 1999)</a> El patrón es el mismo que hay detrás de casi todo diseño de análogos peptídicos: cambiar la cadena donde se rompe y dejar en paz la parte que lee el receptor.</p>

        <h2>Qué es el DAC</h2>
        <p>DAC son las siglas de Drug Affinity Complex, un enlazador de maleimida unido al péptido para que se enlace de forma covalente a la albúmina en circulación. El trabajo publicado sobre el CJC-1295 describe ese constructo, con el enlazador presente. <a class="cite" href="https://doi.org/10.1210/jc.2006-1702" target="_blank" rel="noopener nofollow">(Ref.: Ionescu y Frohman, 2006)</a></p>
        <p>Quitar el enlazador deja el fragmento modificado de GHRH(1-29) por su cuenta. Así que el producto sin DAC no es una variante del compuesto con DAC en el sentido de otra sal u otro gramaje: es una molécula más corta, con otra fórmula, otra masa y otro número CAS. Un certificado de uno no describe al otro.</p>

        <h2>La identidad sobre el papel</h2>
        <p>El CJC-1295 sin DAC es C<sub>152</sub>H<sub>252</sub>N<sub>44</sub>O<sub>42</sub>, 3367,9 g/mol, CAS 863288-34-0. El número pasa el dígito de control y resuelve en PubChem a un registro cuya fórmula coincide, que son las dos comprobaciones a hacer: la aritmética con nuestro <a href="tools/cas-number-check/">validador</a>, y después una búsqueda para leer qué sustancia devuelve el número.</p>
        <p>La fórmula no lleva azufre, y eso es un dato legible de por sí: esta molécula no tiene ni metionina ni cisteína, así que la ruta de oxidación que importa en péptidos con metionina no se aplica. Es el tipo de cosa que una fórmula te dice gratis.</p>
        <p>Una calculadora de secuencia no puede producir esta masa. Nuestra <a href="tools/peptide-molecular-weight/">calculadora</a> maneja los veinte aminoácidos estándar, y las sustituciones de aquí incluyen residuos fuera de ese juego. Rechazaría la secuencia en lugar de inventar una masa, que es el comportamiento correcto y la razón de que la herramienta se niegue en vez de adivinar.</p>

        <h2>Por qué el nombre es un problema de verificación</h2>
        <p>Una ficha de catálogo que diga solo «CJC-1295» es ambigua entre dos moléculas que se diferencian en un enlazador y unos mil dalton. La forma de resolverlo es leer el certificado, no confiar en el título del producto: la fórmula y la masa medida deciden qué compuesto hay en el vial, y lo deciden de un modo que un nombre no puede.</p>
        <p>Es el caso general de algo que cubre nuestra nota sobre <a href="article/cas-numbers-explained/">números CAS</a>. Un compuesto puede tener varios nombres, y los nombres se mueven; un identificador y una masa medida, no. Cuando el nombre común de un producto es de por sí ambiguo, el documento hace el trabajo que la etiqueta no puede.</p>

        <h2>Por qué un fragmento funciona siquiera</h2>
        <p>Que veintinueve de cuarenta y cuatro residuos basten es un hecho sobre dónde lee el receptor la molécula. La información de unión está en la parte N-terminal de la secuencia, así que el resto se puede quitar sin perder la unión. Nuestra nota sobre <a href="article/peptide-length-terminology/">longitud de péptidos</a> cubre por qué una cadena más corta no es una versión débil de una larga.</p>
        <p>También tiene una consecuencia práctica para quien compra. Una cadena más corta es más barata de sintetizar y más fácil de purificar, así que una cifra alta de pureza en un veintinuevemero representa menos trabajo que la misma cifra en un cuarenta y cuatromero. Los porcentajes de pureza no son comparables entre longitudes, algo que desarrolla nuestra nota sobre <a href="article/why-peptide-prices-differ/">por qué varían los precios</a>.</p>

        <h2>Qué debe mostrar un certificado</h2>
        <p>Pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con sus condiciones, ya que la columna y el gradiente cambian el número. Identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> con masa observada y teórica a la vista, que es lo que distingue este compuesto del constructo con DAC. Contenido neto de péptido declarado aparte, porque veintinueve residuos purificados por fase reversa salen como sal y el polvo lleva contraión y agua absorbida.</p>
        <p>Veintinueve residuos son veintiocho acoplamientos en la <a href="article/peptide-synthesis/">síntesis</a>. Es lo bastante largo para que las secuencias de deleción sean una parte real del perfil de impurezas, y salen pegadas al pico principal porque se diferencian del objetivo en un residuo. El cromatograma vale la pena pedirlo en un péptido de esta longitud.</p>

        <h2>Qué no son las cuatro sustituciones</h2>
        <p>Son cambios en la cadena, no añadidos, así que la molécula sigue siendo un péptido de 29 residuos. No se atornilla nada, no hay metal unido, no hay una segunda cadena. Eso deja el certificado simple: una secuencia, una fórmula, una masa que comparar.</p>
        <p>Merece el contraste con los análogos acilados y los que llevan enlazador en la misma familia, donde el grupo añadido es algo aparte que medir y algo aparte en lo que equivocarse. Aquí toda la molécula son aminoácidos, y la medición de masa los cubre de una vez.</p>

        <h2>Conservación</h2>
        <p>Las sustituciones se eligieron en parte por estabilidad en circulación, y ésa es otra pregunta distinta de la estabilidad en un vial. Un residuo modificado que resiste una enzima no resiste la hidrólisis, la desamidación ni la química corriente que avanza con el tiempo y la temperatura. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre las rutas, y la fecha de un certificado es lo que te permite situar un resultado en la vida del material.</p>

        <h2>Qué receptor</h2>
        <p>El de GHRH, miembro de la clase tipo secretina de receptores acoplados a proteína G. <a class="cite" href="https://doi.org/10.1124/pr.55.1.6" target="_blank" rel="noopener nofollow">(Ref.: Mayo et al., 2003)</a> Eso sitúa a este compuesto en un mecanismo distinto del de los secretagogos de hormona de crecimiento, que actúan en el receptor de grelina. Nuestra nota sobre <a href="article/what-is-a-growth-hormone-secretagogue/">secretagogos</a> cubre por qué dos compuestos asociados a la misma hormona corriente abajo pueden actuar en receptores sin relación.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué significa DAC en CJC-1295?",
          "a": "Drug Affinity Complex, un enlazador de maleimida unido al péptido para que se enlace de forma covalente a la albúmina en circulación. El producto sin DAC es el péptido sin ese enlazador."
        },
        {
          "q": "¿Es el CJC-1295 sin DAC el mismo compuesto que el CJC-1295?",
          "a": "No. Quitar el enlazador deja una molécula más corta con otra fórmula, otra masa y otro número CAS. Un certificado de uno no describe al otro."
        },
        {
          "q": "¿Cuál es la fórmula y la masa del CJC-1295 sin DAC?",
          "a": "C152H252N44O42, 3367,9 g/mol, CAS 863288-34-0. El número pasa el dígito de control y resuelve en PubChem a un registro con fórmula coincidente."
        },
        {
          "q": "¿En qué secuencia se basa?",
          "a": "En la GHRH(1-29), los primeros veintinueve residuos de la hormona liberadora de hormona de crecimiento, con cuatro sustituciones. Ese fragmento es el trozo más corto de la hormona natural que sigue actuando en el receptor."
        },
        {
          "q": "¿Por qué importa que la fórmula no lleve azufre?",
          "a": "Significa que la molécula no tiene ni metionina ni cisteína, así que la ruta de oxidación de la metionina, que añade dieciséis unidades de masa, no se aplica aquí. Una fórmula te lo dice sin ninguna medición más."
        },
        {
          "q": "¿Puede una calculadora de secuencia dar su masa?",
          "a": "No. Las sustituciones incluyen residuos fuera de los veinte aminoácidos estándar, así que una calculadora rechaza la secuencia en lugar de inventarle una masa."
        }
      ],
      cta: 'Pregunta qué compuesto describe un certificado antes de encargar. <a href="verify/">Comprueba un número de lote</a>.',
    },

    'what-is-igf-1-lr3': {
      title: 'IGF-1 LR3: una proteína, no un péptido',
      metaTitle: "Qué es el IGF-1 LR3: proteína de 83 residuos, no un péptido",
      metaDescription: "El IGF-1 LR3 es un análogo recombinante de 83 residuos. Por qué exige otros análisis que un péptido sintético y por qué su CAS no resiste una búsqueda.",
      briefHead: "El IGF-1 LR3 en breve",
      brief: "El IGF-1 LR3 es un análogo recombinante del factor de crecimiento similar a la insulina tipo 1: los 70 aminoácidos del IGF-1 humano con una arginina en la posición 3 y una extensión N-terminal de 13 aminoácidos, 83 en total y unos 9.111 g/mol. Los cambios reducen su afinidad por las proteínas de unión a IGF. Se estudia en cultivo celular y en modelos de señalización del receptor de IGF-1.",
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Ochenta y tres residuos hechos en células, no en una resina, y todo lo que se sigue de eso.',
      imageAlt: 'Un análogo recombinante de 83 residuos y por qué su papelería es distinta.',
      body: `
        <p class="lead">Casi todo lo que este sitio dice sobre certificados da por supuesto un péptido sintético: una cadena montada sobre una resina, purificada por cromatografía, comprobada por masa. El IGF-1 LR3 rompe ese supuesto, y cómo lo rompe es el contenido útil de esta página.</p>

        <h2>Qué codifica el nombre</h2>
        <p>El factor de crecimiento similar a la insulina 1 es una proteína de 70 residuos. LR3 describe dos cambios: una extensión de 13 residuos en el extremo N, que es la «L» de Long, y una arginina sustituida en la posición tres, que es el «R3». El resultado son 83 residuos.</p>
        <p>La sustitución es el objetivo del diseño. El IGF-1 nativo circula unido a una familia de proteínas de unión que controlan cuánto queda libre, y los análogos con afinidad reducida por esas proteínas se comportan distinto en un sistema de cultivo solo por eso. <a class="cite" href="https://doi.org/10.1007/978-1-4684-5949-4_3" target="_blank" rel="noopener nofollow">(Ref.: Cascieri et al., 1991)</a> El trabajo sobre el Long [R3] IGF-I describe específicamente un análogo con afinidad reducida por las proteínas de unión. <a class="cite" href="https://doi.org/10.1677/joe.0.1550559" target="_blank" rel="noopener nofollow">(Ref.: Dunaiski et al., 1997)</a></p>

        <h2>Por qué no se hace como un péptido</h2>
        <p>Con 83 residuos esto queda fuera del rango cómodo de la <a href="article/peptide-synthesis/">síntesis en fase sólida</a> paso a paso. Cada acoplamiento lleva una probabilidad de no completarse, y esas probabilidades se componen, así que una cadena así de larga hecha residuo a residuo llegaría enterrada en secuencias de deleción.</p>
        <p>Se produce de forma recombinante: la secuencia se expresa en células y se purifica de lo que fabrican. Eso cambia el cuadro de impurezas entero. Las impurezas de un péptido sintético son parientes químicos del objetivo, sobre todo deleciones y desprotecciones incompletas. Las de una proteína recombinante son proteínas de la célula huésped, ADN del huésped y formas mal plegadas o truncadas del producto.</p>

        <h2>Así que el certificado hace otras preguntas</h2>
        <p>La pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> sigue aplicando y sigue significando la proporción del área detectada que es el objetivo. Lo que no va a cazar es una cadena del tamaño correcto mal plegada, porque el plegamiento no es algo sobre lo que informe una columna de fase reversa.</p>
        <p>Aquí importan tres campos que en un péptido sintético corto no significan nada. La <b>proteína de célula huésped</b> y el <b>ADN residual</b> son subproductos del sistema de producción y no tienen equivalente en la síntesis en fase sólida. La <b>endotoxina</b> sube de importancia porque los sistemas de expresión bacterianos son una fuente directa, y la endotoxina activa la señalización inmunitaria a concentraciones muy bajas en células en cultivo. <a class="cite" href="https://doi.org/10.1146/annurev.biochem.71.110601.135414" target="_blank" rel="noopener nofollow">(Ref.: Raetz y Whitfield, 2002)</a> Nuestra nota sobre <a href="article/endotoxins-in-research-peptides/">endotoxinas</a> explica por qué una esterilización corriente no la quita.</p>
        <p>Un certificado que informa solo pureza por HPLC y una masa para una proteína recombinante está usando una plantilla de péptido sobre algo que no es un péptido.</p>

        <h2>Dónde está el límite entre péptido y proteína</h2>
        <p>No hay una línea química en la que una cadena deje de ser un péptido. La convención sitúa el cambio alrededor de los cincuenta residuos, y es un marcador aproximado de un desplazamiento real: las cadenas cortas se quedan flexibles en disolución, las largas tienen interacciones internas suficientes para sostener un plegamiento estable. Nuestra nota sobre <a href="article/amino-acids-peptides-proteins-difference/">aminoácidos, péptidos y proteínas</a> cubre la distinción.</p>
        <p>Con 83 residuos esta molécula cae del lado de la proteína, y la consecuencia práctica es la que importa: un plegamiento puede estar bien o mal, y si está bien es una pregunta que no responde ninguna de las mediciones habituales de péptidos. Un péptido corto no tiene plegamiento que estropear.</p>

        <h2>Un número CAS que no sobrevive a una búsqueda</h2>
        <p>Este producto estaba listado aquí con el CAS 946870-92-4. Ese número pasa el dígito de control, así que nuestro <a href="tools/cas-number-check/">validador</a> acepta la aritmética. Buscarlo es otra cosa: en PubChem resuelve a un lípido ionizable de fórmula C<sub>80</sub>H<sub>154</sub>N<sub>4</sub>O<sub>6</sub>S<sub>2</sub>, un compuesto sin relación con el IGF-1 en ningún aspecto.</p>
        <p>Lo quitamos de la ficha en lugar de dejar un número apuntando a la molécula equivocada. Éste es el fallo exacto que advierte la página de nuestro validador: la aritmética nunca ve el nombre del compuesto, así que un CAS real emparejado con la sustancia equivocada pasa siempre. El segundo paso, buscar el número y leer qué devuelve, es el que lo caza.</p>
        <p>A las proteínas recombinantes grandes les falta con frecuencia una entrada limpia en los registros de moléculas pequeñas, que es un hecho corriente sobre cómo funcionan esos registros y no un problema del material. La posición honesta es decir que no hay número verificado en vez de aportar uno que resuelve a otra cosa.</p>

        <h2>Qué deja eso para la identidad</h2>
        <p>Sin registro público, la identidad descansa en lo que mide el certificado. En una proteína de este tamaño eso suele significar una medición de masa con una tolerancia más ancha de la que admite un péptido corto, ya que la envolvente isotópica de una molécula de nueve kilodalton es amplia, más la confirmación de secuencia por mapeo peptídico, donde la proteína se corta en fragmentos y esos fragmentos se identifican.</p>
        <p>Nuestra nota sobre <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> cubre la comparación de masa observada contra teórica. El principio se traslada; la precisión no, y una tolerancia citada para un péptido corto no significaría nada aquí.</p>

        <h2>Conservación de una molécula que puede desplegarse</h2>
        <p>Las rutas de degradación que afectan a los péptidos también aplican aquí, y con 83 residuos hay más cadena sobre la que actuar: hidrólisis del esqueleto, desamidación, oxidación de cadenas laterales susceptibles, todas avanzando con el tiempo y la temperatura. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a></p>
        <p>Una proteína plegada añade una ruta que un péptido no tiene. Puede perder su estructura sin perder un solo átomo, lo que significa que una medición de masa posterior se vería sin cambios. Ése es el argumento para tratar el manejo como parte de lo que compras y no como algo que cubre el certificado, y nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> expone la química.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué significa LR3 en IGF-1 LR3?",
          "a": "Dos modificaciones del factor de crecimiento similar a la insulina 1: una extensión de 13 residuos en el extremo N (Long) y una arginina sustituida en la posición tres (R3). El resultado son 83 residuos frente a los 70 nativos."
        },
        {
          "q": "¿Es el IGF-1 LR3 un péptido?",
          "a": "Con 83 residuos cae en territorio de proteína, y se produce de forma recombinante y no por síntesis paso a paso. Eso cambia lo que su certificado tiene que informar."
        },
        {
          "q": "¿Por qué un producto recombinante necesita otros campos de certificado?",
          "a": "Sus impurezas vienen del sistema de producción: proteína de célula huésped, ADN residual y formas mal plegadas o truncadas. Eso no tiene equivalente en la síntesis en fase sólida, donde las impurezas son parientes químicos del objetivo."
        },
        {
          "q": "¿Por qué importa más la endotoxina aquí?",
          "a": "Los sistemas de expresión bacterianos son una fuente directa, y la endotoxina activa la señalización inmunitaria en células en cultivo a concentraciones muy bajas. Una esterilización corriente no la quita."
        },
        {
          "q": "¿Por qué se quitó el número CAS de esta ficha?",
          "a": "El CAS 946870-92-4 pasa el dígito de control pero resuelve en PubChem a un lípido ionizable sin relación. Lo quitamos en lugar de dejar un número apuntando a la molécula equivocada."
        },
        {
          "q": "¿Puede la pureza por HPLC confirmar que la proteína está bien plegada?",
          "a": "No. La cromatografía de fase reversa informa la proporción del área detectada que es el objetivo. Una cadena del tamaño correcto mal plegada no es algo que trate esa medición."
        }
      ],
      cta: 'Pregunta qué informa el certificado de un producto recombinante más allá de la pureza. <a href="verify/">Comprueba un número de lote</a>.',
    },

    'what-is-tb-500': {
      title: 'TB-500: un fragmento de siete residuos de una proteína mayor',
      metaTitle: "Qué es el TB-500: péptido fragmento de la timosina beta-4",
      metaDescription: "El TB-500 es un fragmento corto de la timosina beta-4, no la proteína. Qué es el fragmento, por qué se confunden y qué tiene que declarar su certificado.",
      briefHead: "El TB-500 en breve",
      brief: "El TB-500 es un péptido sintético derivado de la timosina beta-4, una proteína que secuestra actina. El fragmento es el heptapéptido acetilado Ac-LKKTETQ, los residuos 17-23 de la timosina β4, con una masa monoisotópica de 888,49. Se estudia en modelos de regulación de la actina, migración celular y reparación de tejidos.",
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Siete residuos vendidos bajo el nombre de una proteína de 43, y por qué eso es lo primero que hay que comprobar.',
      imageAlt: 'Un fragmento de siete residuos vendido bajo el nombre de la proteína mayor de la que salió.',
      body: `
        <p class="lead">El TB-500 y la timosina beta-4 se tratan de forma rutinaria como la misma cosa. No lo son. Una es una proteína de 43 residuos; el otro, un fragmento corto sacado de ella. Cuál de las dos hay en un vial lo responde el certificado y no el nombre del producto.</p>

        <h2>Qué es la timosina beta-4</h2>
        <p>Una proteína de 43 residuos presente de forma amplia en las células, caracterizada como un péptido secuestrador de actina: une actina monomérica y la mantiene en un depósito que no está disponible para polimerizar. <a class="cite" href="https://doi.org/10.1016/s0021-9258(20)64278-8" target="_blank" rel="noopener nofollow">(Ref.: Safer et al., 1991)</a> Esa función se estableció con trabajo que la identificó con un factor secuestrador de actina descrito antes, y se demostró que otros miembros de la familia comparten la propiedad. <a class="cite" href="https://doi.org/10.1016/s0021-9258(18)54179-x" target="_blank" rel="noopener nofollow">(Ref.: Yu et al., 1993)</a></p>

        <h2>Qué es el TB-500</h2>
        <p>Un fragmento de siete residuos, dado normalmente como la secuencia acetilada Ac-LKKTETQ, correspondiente a una región de la timosina beta-4 asociada a la unión con actina. Los fragmentos de la proteína se han estudiado aparte de la molécula entera. <a class="cite" href="https://doi.org/10.1007/s00109-007-0243-9" target="_blank" rel="noopener nofollow">(Ref.: Rossdeutsch et al., 2007)</a></p>
        <p>Siete residuos frente a cuarenta y tres no es una diferencia pequeña. Nuestra <a href="tools/peptide-molecular-weight/">calculadora de peso molecular</a> devuelve C<sub>36</sub>H<sub>66</sub>N<sub>10</sub>O<sub>13</sub> y unos 847 g/mol para el heptapéptido libre; acetilar el extremo N añade C<sub>2</sub>H<sub>2</sub>O y deja unos 889. La proteína completa anda por los 4.900. Una medición de masa los distingue de inmediato, y por eso una masa pertenece al certificado.</p>

        <h2>Por qué se vende un fragmento</h2>
        <p>Las cadenas cortas son más baratas de hacer y bastante más fáciles de purificar, que es la respuesta práctica. Una proteína de 43 residuos hecha por <a href="article/peptide-synthesis/">síntesis</a> paso a paso llegaría cargando una cola larga de secuencias de deleción; siete residuos no tienen ese problema.</p>
        <p>La respuesta científica es que los fragmentos de una proteína son una forma estándar de preguntar qué parte de ella lleva una propiedad. Es una línea de trabajo legítima, y es también por lo que un fragmento y su proteína madre no deberían describirse de forma intercambiable: toda la gracia de hacer el fragmento es que puede comportarse distinto.</p>

        <h2>El problema del nombre es el problema de verificación</h2>
        <p>Nuestra ficha no lleva número CAS para este compuesto, y ésa es la posición exacta, no una omisión por la que disculparse. Un número se asigna cuando una sustancia se indexa en la literatura química, y un fragmento vendido bajo un nombre de estilo comercial puede no tener el suyo. Aportar un número que pertenece a la proteína madre sería peor que no aportar ninguno, porque pasaría un <a href="tools/cas-number-check/">dígito de control</a> y resolvería a la molécula equivocada.</p>
        <p>Ese modo de fallo es real y lo hemos visto en nuestro propio catálogo: otro producto de aquí llevaba un número CAS que pasaba la aritmética y resolvía en PubChem a un lípido sin relación. La aritmética nunca ve el nombre del compuesto. Buscar el número es el paso que lo caza, y no tener ninguno es más honesto que tener uno que despista.</p>

        <h2>Leer los dos nombres en una página</h2>
        <p>Los catálogos usan «TB-500», «timosina beta-4» y «TB4» de formas que no se corresponden con una sola molécula. Una ficha titulada con un nombre y un certificado que informa el otro no es necesariamente deshonesta; a menudo es una plantilla rellenada sin cuidado. En cualquier caso el vial contiene uno de los dos y la masa medida dice cuál.</p>
        <p>La regla general que expone nuestra nota sobre <a href="article/cas-numbers-explained/">números CAS</a> aplica aquí con fuerza: un compuesto puede llevar varios nombres y los nombres se mueven, mientras que un identificador y una masa medida no. Cuando los nombres de un mercado están así de sueltos, la medición hace todo el trabajo.</p>

        <h2>Qué tiene que declarar un certificado</h2>
        <p>Qué molécula se analizó, de forma explícita: el fragmento o la proteína. Después la secuencia, incluido si el extremo N está acetilado, porque esa modificación cambia la masa en cuarenta y dos dalton y es invisible en una secuencia de letras.</p>
        <p>Pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con sus condiciones escritas. Identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> con masa observada y teórica a la vista, que es la medición que decide entre fragmento y proteína.</p>
        <p>Contenido neto de péptido aparte de la pureza. Esto importa más en péptidos cortos que en largos: el contraión y el agua absorbida son una porción mayor del polvo pesado cuando el péptido en sí es ligero. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> lo cubre.</p>

        <h2>Por qué una pureza alta no llama la atención aquí</h2>
        <p>Siete residuos son seis acoplamientos en la síntesis. Cada paso es una ocasión de reacción incompleta, así que un heptapéptido parte de una posición mucho mejor que una cadena de cuarenta. Una cifra del 99 % en este compuesto representa bastante menos trabajo que la misma cifra en un péptido largo, y los porcentajes de pureza no son comparables entre longitudes.</p>
        <p>En un péptido corto el número que vale la pena leer es la medición de identidad, no el porcentaje de pureza. Un documento que te da el 99 % y ninguna masa te ha dado la mitad fácil de la respuesta.</p>

        <h2>Conservación</h2>
        <p>Un péptido corto tiene menos sitios donde degradarse que uno largo, lo que ayuda, y sigue siendo higroscópico en cuanto se abre el vial. Las rutas habituales avanzan con el tiempo y la temperatura. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> La treonina y la glutamina de esta secuencia le dan a la desamidación dónde actuar, que es una razón para leer la fecha de un certificado. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre la química.</p>

        <h2>Lo que esta página no afirma</h2>
        <p>La propiedad de secuestrar actina descrita en la literatura pertenece a la proteína completa. Si un fragmento de siete residuos la reproduce es otra pregunta, y una que una página de catálogo no está en posición de resolver. Lo que un vendedor puede declarar es la secuencia, la masa y el lote, que es donde esta página se detiene.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Es el TB-500 lo mismo que la timosina beta-4?",
          "a": "No. La timosina beta-4 es una proteína de 43 residuos. El TB-500 es un fragmento de siete residuos sacado de ella, normalmente la secuencia acetilada Ac-LKKTETQ. Sus masas se diferencian en un factor de unos cinco."
        },
        {
          "q": "¿Cuál es la masa del TB-500?",
          "a": "El heptapéptido libre LKKTETQ es C36H66N10O13, unos 847 g/mol. Acetilar el extremo N añade C2H2O y deja unos 889. La proteína completa anda por los 4.900."
        },
        {
          "q": "¿Por qué este producto no tiene número CAS?",
          "a": "Un número se asigna cuando una sustancia se indexa en la literatura química, y un fragmento vendido bajo un nombre comercial puede no tenerlo. Aportar el de la proteína madre pasaría un dígito de control y resolvería a la molécula equivocada."
        },
        {
          "q": "¿Qué tiene que declarar el certificado que el nombre no dice?",
          "a": "Qué molécula se analizó, la secuencia, y si el extremo N está acetilado. La acetilación cambia la masa en cuarenta y dos dalton y es invisible en una secuencia de letras."
        },
        {
          "q": "¿Es llamativo un 99 % de pureza en el TB-500?",
          "a": "No especialmente. Siete residuos son seis acoplamientos, muchas menos ocasiones de reacción incompleta que una cadena larga. En péptidos cortos la medición de identidad es el número que vale la pena leer."
        },
        {
          "q": "¿Hace el fragmento lo que hace la proteína?",
          "a": "La propiedad de secuestrar actina descrita en la literatura pertenece a la proteína completa. Si un fragmento de siete residuos la reproduce es otra pregunta, que una página de catálogo no puede resolver."
        }
      ],
      cta: 'Pregunta qué molécula describe el certificado, el fragmento o la proteína. <a href="verify/">Comprueba un número de lote</a>.',
    },

    'what-is-ss-31': {
      title: 'SS-31: cuatro residuos, dos de ellos no estándar',
      metaTitle: "Qué es el SS-31 (elamipretida): péptido, estructura y masa",
      metaDescription: "El SS-31 (elamipretida) tiene cuatro residuos, uno es un aminoácido D, y una tirosina modificada. Fórmula, masa, CAS y qué debe mostrar su certificado.",
      briefHead: "El SS-31 en breve",
      brief: "El SS-31, también llamado elamipretida, es un tetrapéptido dirigido a la mitocondria con la secuencia D-Arg-Dmt-Lys-Phe-NH2. Lleva un aminoácido D y una tirosina modificada (Dmt); su fórmula es C32H49N9O5 y su peso molecular medio es de 639,8 g/mol. Se asocia a la cardiolipina de la membrana mitocondrial interna y se estudia en modelos de función mitocondrial y estrés oxidativo.",
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Un tetrapéptido donde la mitad de los residuos está fuera de los veinte estándar.',
      imageAlt: 'Un péptido de cuatro residuos con un aminoácido D y una tirosina modificada.',
      body: `
        <p class="lead">El SS-31 tiene cuatro residuos, lo que suena al compuesto más simple de cualquier catálogo. Dos de esos cuatro no son aminoácidos estándar, y ese solo hecho decide cómo hay que documentar la molécula.</p>

        <h2>La secuencia y qué tiene de raro</h2>
        <p>El péptido es D-Arg-Dmt-Lys-Phe-NH<sub>2</sub>. Tres cosas de esa línea corta quedan fuera de la notación peptídica corriente.</p>
        <p>El primer residuo es <b>D-arginina</b>, la imagen especular de la forma L habitual. La posición dos es <b>Dmt</b>, 2',6'-dimetiltirosina, una tirosina con dos metilos extra en el anillo. El extremo C está <b>amidado</b>, así que la cadena termina en amida y no en ácido.</p>
        <p>El compuesto viene del trabajo sobre péptidos antioxidantes dirigidos a la mitocondria, una serie descrita por Szeto y Schiller, de donde sale la designación SS. <a class="cite" href="https://doi.org/10.1208/aapsj080362" target="_blank" rel="noopener nofollow">(Ref.: Szeto, 2006)</a> También se conoce como elamipretida, y PubChem lo indexa con ese nombre.</p>

        <h2>Por qué eso vuelve inútil aquí una calculadora de secuencia</h2>
        <p>Nuestra <a href="tools/peptide-molecular-weight/">calculadora de peso molecular</a> maneja los veinte aminoácidos estándar y nada más. La Dmt no tiene código acordado de una letra, así que la calculadora rechaza la secuencia en vez de devolver un número.</p>
        <p>Ese rechazo es el comportamiento correcto y merece detenerse. Una calculadora que sustituyera en silencio por tirosina normal devolvería una masa veintiocho dalton más baja, y esa cifra equivocada parecería después una discrepancia con el certificado. Una herramienta que se niega a responder es más útil que una que responde a ojo.</p>
        <p>La quiralidad agrava el punto. La D-arginina y la L-arginina tienen masas y fórmulas idénticas, así que ninguna medición de masa las distingue. Un certificado que afirma la forma D está afirmando algo que la espectrometría no puede comprobar, y el método que sí puede es la cromatografía quiral. Nuestra nota sobre <a href="article/what-is-ipamorelin/">ipamorelina</a> cubre el mismo asunto en un compuesto que también lleva residuos D.</p>

        <h2>La identidad sobre el papel</h2>
        <p>El SS-31 es C<sub>32</sub>H<sub>49</sub>N<sub>9</sub>O<sub>5</sub>, 639,8 g/mol, CAS 736992-21-5. El número pasa el dígito de control y resuelve en PubChem al registro de la elamipretida, cuya fórmula coincide. Los dos pasos importan: la aritmética con nuestro <a href="tools/cas-number-check/">validador</a>, y después la búsqueda para leer qué sustancia devuelve.</p>
        <p>Con 639,8 ésta es una molécula pequeña para lo que es un péptido, lo bastante ligera como para que un espectrómetro resuelva diferencias de un átomo con holgura. La envolvente isotópica es estrecha, así que la distinción entre masa monoisotópica y media es menor aquí que en un péptido largo, aunque un certificado debería decir cuál informa.</p>

        <h2>Dos nombres, un compuesto</h2>
        <p>SS-31 y elamipretida son la misma molécula bajo una designación de investigación y un nombre de fármaco. Es una situación corriente y no una trampa, pero tiene una consecuencia práctica: una búsqueda con un nombre puede no devolver nada mientras la otra devuelve un registro completo. PubChem lo indexa como elamipretida.</p>
        <p>Nuestra nota sobre <a href="article/cas-numbers-explained/">números CAS</a> cubre por qué un identificador de registro gana a un nombre justo por esto. Un compuesto puede acumular un código, un nombre genérico, una marca y varias grafías de catálogo; el número se queda quieto.</p>

        <h2>Qué debe mostrar un certificado</h2>
        <p>La secuencia escrita con las modificaciones nombradas, no un código de producto a secas. Pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con las condiciones. Identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a>, observada contra teórica.</p>
        <p>Después, la que un péptido corto modificado necesita y uno simple no: evidencia de la estereoquímica. Si el documento afirma un residuo D y solo ofrece una masa, ha afirmado algo que no ha medido.</p>
        <p>Contenido neto de péptido aparte de la pureza, como siempre, y aquí muerde más. En una molécula de 640 dalton el contraión de la purificación por fase reversa es una porción grande del polvo pesado. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> cubre la aritmética.</p>

        <h2>Qué tienen en común las modificaciones</h2>
        <p>Los tres cambios están donde una enzima cortaría o donde la molécula se leería como corriente. Un residuo D no lo reconocen las proteasas que actúan sobre cadenas L, un extremo amidado quita el ácido libre que esas enzimas buscan, y un anillo metilado cambia la química local de la posición dos.</p>
        <p>Ésta es la gramática estándar del diseño de análogos peptídicos, la misma que hay detrás de un residuo D en la ipamorelina o de un grupo acilo en un análogo de GHRH: modificar la cadena donde la atacan y dejar en paz la parte que lleva la información. Reconocer la gramática ayuda al leer una secuencia desconocida, porque los residuos raros casi nunca son decorativos.</p>

        <h2>Por qué cuatro residuos tampoco es trivial de hacer</h2>
        <p>Tres acoplamientos no son nada. La dificultad está en otro sitio: un residuo no estándar hay que conseguirlo o fabricarlo, un aminoácido D tiene que seguir siendo D a lo largo de la <a href="article/peptide-synthesis/">síntesis</a>, y la amidación tiene que ser completa. Cada una de esas cosas es un sitio donde un lote puede estar parcialmente mal y parecer del todo normal por pureza.</p>
        <p>La regla general se invierte aquí. En casi todo péptido corto la pureza es fácil y la identidad es el número a leer. Aquí la identidad también es más difícil de lo normal, y el documento tiene que llevar más de dos cifras para resolverla.</p>

        <h2>Conservación</h2>
        <p>Un péptido pequeño se degrada igual por las rutas corrientes, que avanzan con el tiempo y la temperatura. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> El extremo amidado es hidrolizable de por sí, y perder la amida convertiría la molécula en el ácido libre: un cambio de alrededor de un dalton, lo bastante pequeño para pasar desapercibido y lo bastante grande para importar en la identidad.</p>
        <p>Es un buen argumento para leer la fecha de un certificado y no solo sus cifras. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> expone las rutas.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es el SS-31?",
          "a": "Un péptido de cuatro residuos, D-Arg-Dmt-Lys-Phe-NH2, de una serie de péptidos dirigidos a la mitocondria descrita por Szeto y Schiller. También se conoce como elamipretida."
        },
        {
          "q": "¿Qué significa Dmt en la secuencia?",
          "a": "2',6'-dimetiltirosina, una tirosina con dos metilos extra en el anillo. No tiene código acordado de una letra, y por eso las calculadoras de secuencia no pueden con este compuesto."
        },
        {
          "q": "¿Cuál es la fórmula y la masa del SS-31?",
          "a": "C32H49N9O5, 639,8 g/mol, CAS 736992-21-5. El número pasa el dígito de control y resuelve en PubChem al registro de la elamipretida, con fórmula coincidente."
        },
        {
          "q": "¿Puede la espectrometría de masas confirmar la D-arginina?",
          "a": "No. La D y la L arginina tienen masas y fórmulas idénticas, así que ninguna medición de masa las distingue. La cromatografía quiral es el método que sí puede."
        },
        {
          "q": "¿Por qué una calculadora rechaza esta secuencia en lugar de estimarla?",
          "a": "Porque sustituir la Dmt por tirosina normal devolvería una masa unos veintiocho dalton más baja, y esa cifra equivocada parecería después una discrepancia con el certificado. Negarse es más útil que responder a ojo."
        },
        {
          "q": "¿Es más fácil hacer bien un péptido corto?",
          "a": "Menos acoplamientos, sí. Pero hay que conseguir un residuo no estándar, un aminoácido D tiene que seguir siendo D durante la síntesis, y la amidación tiene que ser completa. Cada una es un sitio donde un lote puede estar parcialmente mal y parecer normal por pureza."
        }
      ],
      cta: 'Pide la evidencia de estereoquímica, no solo la masa. <a href="verify/">Comprueba un número de lote</a>.',
    },

    'what-is-epithalon': {
      title: 'Epitalón: cuatro residuos y una literatura delgada',
      metaTitle: "Qué es el epitalón (epitalon): péptido, estructura y masa",
      metaDescription: "El epitalón (epitalon) es el tetrapéptido Ala-Glu-Asp-Gly. Su fórmula y su masa cuadran por dos vías independientes, y qué respalda lo publicado.",
      briefHead: "El epitalón en breve",
      brief: "El epitalón, que también se escribe epitalon o epithalon, es un tetrapéptido sintético con la secuencia Ala-Glu-Asp-Gly (AEDG), basado en la epitalamina, un extracto de la glándula pineal. Su fórmula es C14H22N4O9 y su peso molecular es de 390,35 g/mol. Se estudia en modelos de actividad de la telomerasa y envejecimiento celular.",
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'La química es fácil de verificar. La literatura es la parte con la que hay que tener cuidado.',
      imageAlt: 'Un péptido de cuatro residuos cuya química cuadra y cuya literatura es delgada.',
      body: `
        <p class="lead">El epitalón está entre los compuestos más simples de cualquier catálogo de péptidos: cuatro residuos, todos estándar, sin modificaciones. Eso vuelve su identidad inusualmente fácil de confirmar, y deja en primer plano la pregunta difícil, que es qué respalda el trabajo publicado.</p>

        <h2>La secuencia</h2>
        <p>Ala-Glu-Asp-Gly, escrito AEDG en código de una letra. Cuatro de los veinte aminoácidos estándar, extremo N libre y extremo C libre, nada unido y nada metilado.</p>
        <p>Esa simplicidad significa que puedes comprobar las cifras del catálogo por dos vías independientes, lo cual es raro. Mete AEDG en nuestra <a href="tools/peptide-molecular-weight/">calculadora de peso molecular</a> y devuelve C<sub>14</sub>H<sub>22</sub>N<sub>4</sub>O<sub>9</sub> a 390,35 g/mol. Busca el CAS 307297-39-8 y PubChem devuelve un registro con la misma fórmula y la misma masa. Dos rutas que no dependen una de otra, las dos de acuerdo con lo que dice la ficha.</p>
        <p>El número CAS pasa además el dígito de control, que puedes confirmar con nuestro <a href="tools/cas-number-check/">validador</a>. Tres comprobaciones sobre un compuesto, todas disponibles antes de que nadie pague nada.</p>

        <h2>Qué te dice la composición</h2>
        <p>Dos de los cuatro residuos son ácidos, el glutamato y el aspartato, y ninguno de los otros dos lleva carga. Así que éste es un péptido marcadamente ácido. Nuestra <a href="tools/peptide-isoelectric-point/">calculadora de punto isoeléctrico</a> sitúa su pI cerca de 3,6 con el juego de pKa de EMBOSS, y la solubilidad suele estar en su mínimo alrededor de ese pH, donde se anula la carga neta.</p>
        <p>La composición dice también qué no puede salir mal. Sin metionina ni cisteína no hay azufre, así que la ruta de oxidación que añade dieciséis unidades de masa a los péptidos con metionina no tiene dónde actuar. Una fórmula sin S te lo dice gratis.</p>
        <p>La asparagina y la glutamina son los residuos más propensos a desamidarse, y esta secuencia no tiene ninguno. Sí tiene aspartato, que puede isomerizarse, así que la secuencia no es inerte, pero la lista corta habitual de rutas de degradación es más corta de lo normal.</p>

        <h2>Un compuesto que puedes comprobar sin el vendedor</h2>
        <p>Casi todo este sitio defiende que un comprador debería poder confirmar una afirmación por su cuenta. El epitalón es el caso más claro del estante, porque toda afirmación estructural sobre él se alcanza desde fuentes públicas en menos de un minuto.</p>
        <p>La secuencia da la fórmula. La fórmula da la masa. El número CAS da un registro que declara las dos. Si un certificado de este compuesto discrepa de algo de eso, la discrepancia es sobre el documento y no sobre qué es la molécula. Pocos compuestos dejan trazar esa línea con tanta limpieza, y donde se puede conviene usarla.</p>

        <h2>Por qué una pureza alta se espera, no impresiona</h2>
        <p>Tres acoplamientos. Ésa es la <a href="article/peptide-synthesis/">síntesis</a> entera, y cada paso es el único tipo de ocasión que tiene un péptido de salir mal al montarse. Un tetrapéptido de residuos estándar es más o menos lo más fácil que da esta química, así que una cifra del 99 % aquí representa muy poco trabajo comparado con la misma cifra en una cadena larga.</p>
        <p>Los porcentajes de pureza no son comparables entre longitudes, y en un compuesto tan corto el número de pureza es la mitad fácil de la respuesta. La medición de identidad es la que vale la pena leer, y en este compuesto es además fácil de contrastar con un registro público.</p>

        <h2>La parte que merece cautela</h2>
        <p>La química está asentada; la biología no. El trabajo publicado sobre este compuesto es más delgado y está más concentrado en un conjunto menor de grupos que el de compuestos como las incretinas o los péptidos de cobre, y las revisiones son recientes. <a class="cite" href="https://doi.org/10.3390/ijms26062691" target="_blank" rel="noopener nofollow">(Ref.: Araj et al., 2025)</a></p>
        <p>Aquí no se resumen afirmaciones sobre lo que hace, por la misma razón que este sitio no lo hace con nada: una página de catálogo no es donde se resuelve esa pregunta, y una literatura delgada es justo la situación donde un vendedor que repite afirmaciones aporta menos y arriesga más.</p>
        <p>Un vendedor puede declarar la secuencia, la fórmula, la masa, el lote y el método. En este compuesto las cinco se pueden comprobar contra fuentes que no tienen nada que ver con nosotros, que es mejor cosa que ofrecer un resumen.</p>

        <h2>Dos nombres para la misma molécula</h2>
        <p>Los catálogos escriben este compuesto como epitalón y como epithalon, y PubChem lo indexa con la segunda grafía. Ninguna está mal y nada depende de cuál use un vendedor, pero una búsqueda con una puede devolver menos que con la otra.</p>
        <p>Es el caso corriente que describe nuestra nota sobre <a href="article/cas-numbers-explained/">números CAS</a>: los nombres se mueven y se multiplican, mientras que un número de registro se queda quieto. En un compuesto cuya química es así de fácil de confirmar, ir por el número y no por el nombre quita el último sitio donde podría esconderse una ambigüedad.</p>

        <h2>Qué debe mostrar un certificado</h2>
        <p>Pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con la columna, el gradiente y la longitud de onda escritos. Identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> con masa observada y teórica a la vista, para que puedas comparar la primera contra la fórmula de PubChem por tu cuenta.</p>
        <p>Contenido neto de péptido como línea aparte. Esto importa aquí más que en un péptido largo: con 390 dalton la molécula es ligera, así que el contraión trifluoroacetato que deja la purificación por fase reversa es una porción grande del polvo pesado. Nuestra nota sobre <a href="article/excipients-in-peptides/">qué más hay en el vial</a> recorre la aritmética.</p>

        <h2>Conservación</h2>
        <p>Cuatro residuos le dan poco material a las rutas de degradación corrientes, y la secuencia no lleva las dos que suelen dar problemas. La hidrólisis del esqueleto sigue aplicando, y avanza con el tiempo y la temperatura como todo lo demás. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a></p>
        <p>El sólido seco es higroscópico en cuanto se abre un vial, algo cierto del material liofilizado en general. Un certificado lleva fecha porque un resultado pertenece a un momento, y lo que pasa después es manejo. Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> cubre las rutas.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es el epitalón?",
          "a": "El tetrapéptido Ala-Glu-Asp-Gly, escrito AEDG, formado por cuatro aminoácidos estándar sin modificaciones en ninguno de los dos extremos."
        },
        {
          "q": "¿Cuál es la fórmula y la masa del epitalón?",
          "a": "C14H22N4O9, 390,35 g/mol, CAS 307297-39-8. Una calculadora de secuencia y el registro de PubChem coinciden en las dos cifras, que son dos confirmaciones independientes."
        },
        {
          "q": "¿Puedo verificar el epitalón yo mismo antes de comprar?",
          "a": "Sí, de tres formas que no involucran al vendedor: calcular la fórmula desde AEDG, buscar el número CAS y comparar, y pasar el dígito de control a ese número."
        },
        {
          "q": "¿Por qué no llama la atención una pureza alta en el epitalón?",
          "a": "Tres acoplamientos componen la síntesis entera, y los cuatro residuos son estándar. Un tetrapéptido es más o menos lo más fácil que da esta química, así que un 99 % aquí representa mucho menos trabajo que en una cadena larga."
        },
        {
          "q": "¿Qué rutas de degradación evita esta secuencia?",
          "a": "No tiene metionina ni cisteína, así que no hay azufre que oxidar, ni asparagina ni glutamina, los residuos más propensos a desamidarse. Sí lleva aspartato, que puede isomerizarse."
        },
        {
          "q": "¿Qué tan sólida es la literatura publicada sobre el epitalón?",
          "a": "Más delgada y concentrada en un conjunto menor de grupos que la de compuestos como las incretinas o los péptidos de cobre, con revisiones recientes. La química está asentada; la biología no, y por eso esta página declara la química y se detiene."
        }
      ],
      cta: 'Éste es un compuesto que puedes verificar sin nosotros. <a href="tools/peptide-molecular-weight/">Calcúlalo desde la secuencia</a> y compara el certificado.',
    },

    'what-is-kisspeptin-10': {
      title: 'Kisspeptina-10: nombrada por un gen supresor de tumores',
      metaTitle: "Qué es la kisspeptina-10: péptido, origen y estructura",
      metaDescription: "La kisspeptina-10 es un decapéptido amidado del gen KiSS-1 y ligando de GPR54. Su fórmula, su masa y por qué una calculadora no ve la amidación.",
      briefHead: "La kisspeptina-10 en breve",
      brief: "La kisspeptina-10 es el decapéptido C-terminal de la kisspeptina, los residuos 45-54 de la kisspeptina-54 humana, con la secuencia YNWNSFGLRF-NH2 y el extremo C amidado. Es agonista del receptor KISS1 (GPR54); su fórmula es C63H83N17O14 y su peso molecular medio es de 1.302,4 g/mol. Se estudia en modelos de señalización del eje hipotálamo-hipófisis-gónadas.",
      category: 'Investigación con péptidos',
      date: '02 oct 2026',
      excerpt: 'Un péptido del eje reproductivo que llegó desde la investigación del cáncer, y una modificación que no se ve.',
      imageAlt: 'Un decapéptido amidado, ligando de GPR54, y cómo se verifica su masa.',
      body: `
        <p class="lead">La kisspeptina se encontró dos veces, en dos campos sin relación, antes de que nadie conectara los hallazgos. El nombre viene del primero y el uso viene del segundo, que es un buen recordatorio de que el nombre de un compuesto codifica su historia y no su función.</p>

        <h2>De dónde viene el nombre</h2>
        <p>El KiSS-1 se identificó como un gen supresor de metástasis. Más tarde se demostró que los péptidos en los que se corta su producto son los ligandos naturales de GPR54, por entonces un receptor huérfano acoplado a proteína G. <a class="cite" href="https://doi.org/10.1074/jbc.m104847200" target="_blank" rel="noopener nofollow">(Ref.: Kotani et al., 2001)</a> Ese hallazgo unió dos literaturas separadas.</p>
        <p>El trabajo posterior situó el sistema kisspeptina-GPR54 en el control neuroendocrino de la reproducción, donde hoy se describe como regulador corriente arriba del eje. <a class="cite" href="https://doi.org/10.1530/rep.1.00368" target="_blank" rel="noopener nofollow">(Ref.: Smith et al., 2006)</a> Después llegaron las revisiones sobre su papel en el eje humano. <a class="cite" href="https://doi.org/10.1159/000312689" target="_blank" rel="noopener nofollow">(Ref.: Silveira et al., 2010)</a></p>

        <h2>Por qué el número 10</h2>
        <p>El producto del gen se procesa en péptidos de varias longitudes que comparten una región C-terminal. La kisspeptina-10 es el más corto, diez residuos, y es el fragmento que lleva la parte que lee el receptor.</p>
        <p>La familia funciona entonces como los fragmentos de GHRH: una cadena más corta que conserva el extremo activo. La consecuencia práctica es idéntica, y es que «kisspeptina» en una etiqueta no dice qué longitud hay en el vial, y solo una masa lo resuelve.</p>

        <h2>La modificación que no se ve en la secuencia</h2>
        <p>La secuencia es YNWNSFGLRF, y el extremo C está amidado. Ese último detalle es el interesante para quien comprueba un certificado.</p>
        <p>Mete YNWNSFGLRF en nuestra <a href="tools/peptide-molecular-weight/">calculadora de peso molecular</a> y devuelve C<sub>63</sub>H<sub>82</sub>N<sub>16</sub>O<sub>15</sub> a 1303,45 g/mol. La cifra del catálogo es C<sub>63</sub>H<sub>83</sub>N<sub>17</sub>O<sub>14</sub> a 1302,4, y el registro de PubChem coincide con el catálogo. Esos dos resultados se diferencian en alrededor de un dalton y en un átomo de oxígeno, uno de nitrógeno y uno de hidrógeno, que es exactamente lo que hace la amidación: sustituye el OH terminal por NH<sub>2</sub>.</p>
        <p>Ninguna de las dos cifras está mal. La calculadora informa el ácido libre porque una secuencia de letras no contiene información sobre modificaciones de los extremos, un límite que comparte con toda calculadora de secuencia. Saberlo es lo que impide que una diferencia de un dalton parezca una discrepancia, y es por lo que un certificado debería decir qué especie midió.</p>

        <h2>Por qué la lección del dalton se generaliza</h2>
        <p>Las modificaciones de los extremos son frecuentes en péptidos hechos para investigación, y ninguna aparece en una secuencia de letras. Amidación en el extremo C, acetilación en el N, un enlace que cierra un ciclo, un metal unido: cada una cambia la masa y cada una es invisible para cualquier cosa que trabaje solo con letras.</p>
        <p>La regla práctica que sale de ahí es corta. Cuando una masa calculada y un certificado discrepan en poco, busca una modificación antes de concluir nada sobre el lote. Cuando discrepan en mucho, la pregunta es otra. Nuestra nota sobre <a href="article/molecular-weight-of-peptides/">masa media frente a monoisotópica</a> cubre la otra fuente habitual de discrepancia aparente.</p>

        <h2>La identidad sobre el papel</h2>
        <p>La kisspeptina-10 es C<sub>63</sub>H<sub>83</sub>N<sub>17</sub>O<sub>14</sub>, 1302,4 g/mol, CAS 374675-21-5. El número pasa el dígito de control, que puedes confirmar con nuestro <a href="tools/cas-number-check/">validador</a>, y resuelve en PubChem a un registro con fórmula coincidente. Los dos pasos, porque la aritmética nunca ve el nombre del compuesto.</p>
        <p>La secuencia contiene triptófano y dos fenilalaninas, lo que conviene anotar por un motivo práctico: el triptófano absorbe fuerte a 280 nm, así que este péptido es visible a una longitud de onda donde muchos no lo son. Casi toda la cromatografía de péptidos corre a 214 nm, donde absorbe el propio enlace peptídico. Nuestra nota sobre <a href="article/high-performance-liquid-chromatography-hplc/">HPLC</a> cubre por qué la longitud de onda de detección pertenece al lado de una cifra de pureza.</p>

        <h2>Qué debe mostrar un certificado</h2>
        <p>Qué longitud y qué extremo. Un documento de este compuesto debería declarar la secuencia de diez residuos y decir que el extremo C está amidado, porque sin eso la masa teórica que informe no se puede contrastar con nada.</p>
        <p>Después lo de siempre: pureza por <a href="article/peptide-purity-hplc-explained/">RP-HPLC</a> con condiciones, identidad por <a href="article/mass-spectrometry-peptide-research/">espectrometría de masas</a> con masa observada y teórica, contenido neto de péptido declarado aparte de la pureza.</p>
        <p>Una impureza es propia de los péptidos amidados y merece preguntarse: una amidación incompleta deja ácido libre en el lote, que se diferencia del objetivo en un dalton. En una molécula de 1300 dalton eso es resoluble, pero solo si alguien lo buscó.</p>

        <h2>Diez residuos, nueve acoplamientos</h2>
        <p>Lo bastante corto como para que la <a href="article/peptide-synthesis/">síntesis</a> sea directa y las secuencias de deleción sean menos problema que en una cadena larga. Eso no vuelve trivial el compuesto, porque la amidación es un paso aparte y la lista de residuos incluye uno que se queja. El triptófano es el más propenso a dar guerra, ya que su anillo indol es sensible a las condiciones ácidas de la escisión y la desprotección, así que una traza de triptófano modificado es una impureza plausible aquí de un modo que no lo sería en una secuencia sin él.</p>

        <h2>Conservación</h2>
        <p>Las rutas habituales aplican y avanzan con el tiempo y la temperatura. <a class="cite" href="https://doi.org/10.1007/s11095-009-0045-6" target="_blank" rel="noopener nofollow">(Ref.: Manning et al., 2010)</a> Esta secuencia tiene dos asparaginas, el residuo más propenso a desamidarse, y la desamidación convierte una amida en un ácido con un cambio de masa de alrededor de un dalton. Es el mismo tamaño que la diferencia de la amidación, lo cual es una buena razón para que un certificado declare qué midió y cuándo.</p>
        <p>Nuestra nota sobre <a href="article/how-to-store-research-peptides/">conservación</a> expone la química. La fecha del documento es lo que te permite situar un resultado en la vida del material.</p>

        <h2>Solo para uso en investigación</h2>
        <p>Todos los productos que vende Codex Research son estrictamente para investigación y desarrollo de laboratorio. No son para consumo humano ni animal, y no están destinados a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.</p>
      `,
      faq: [
        {
          "q": "¿Qué es la kisspeptina-10?",
          "a": "Un péptido amidado de diez residuos, secuencia YNWNSFGLRF, derivado del producto del gen KiSS-1. Las kisspeptinas se identificaron como los ligandos naturales del receptor GPR54."
        },
        {
          "q": "¿Por qué se llama kisspeptina?",
          "a": "El KiSS-1 se identificó como un gen supresor de metástasis, y más tarde se demostró que los péptidos en los que se corta su producto son los ligandos de GPR54. El nombre viene de la literatura del cáncer; el uso, de la neuroendocrinología reproductiva."
        },
        {
          "q": "¿Por qué una calculadora da otra masa que el catálogo?",
          "a": "La calculadora devuelve el ácido libre, C63H82N16O15 a 1303,45, porque una secuencia de letras no lleva información sobre modificaciones de los extremos. La forma amidada es C63H83N17O14 a 1302,4, que es lo que informan el catálogo y PubChem."
        },
        {
          "q": "¿Qué cambia la amidación?",
          "a": "Sustituye el OH terminal por NH2, quitando un oxígeno y añadiendo un nitrógeno y un hidrógeno. La diferencia de masa es de alrededor de un dalton, suficiente para parecer una discrepancia si no sabes que está ahí."
        },
        {
          "q": "¿Qué impureza es propia de los péptidos amidados?",
          "a": "La amidación incompleta, que deja ácido libre en el lote y se diferencia del objetivo en un dalton. En una molécula de 1300 dalton eso es resoluble, siempre que alguien lo haya buscado."
        },
        {
          "q": "¿Por qué importa el triptófano?",
          "a": "Por dos motivos. Absorbe fuerte a 280 nm, así que este péptido es visible a una longitud de onda donde muchos no lo son, y su anillo indol es sensible a las condiciones ácidas de la escisión, lo que vuelve plausible una impureza de triptófano modificado."
        }
      ],
      cta: 'Pregunta si el certificado declara la amidación. <a href="verify/">Comprueba un número de lote</a>.',
    },
  };

  window.REA = window.REA || {};
  window.REA.POSTS_ES = POSTS_ES;
  window.REA.BLOG_DISCLAIMER_ES =
    'Todos los productos que vende Codex Research son estrictamente para uso en investigación de ' +
    'laboratorio. No están destinados al consumo humano ni animal, ni a uso médico o terapéutico. ' +
    'La información de este sitio es únicamente educativa e informativa.';
})();

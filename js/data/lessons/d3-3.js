(function (root) {
  'use strict';
  const D = (root.Drill = root.Drill || {});
  const { parse, words, vocabItems, conj } = D.lessonKit;

  // Descubre 3, Lección 3: La vida diaria. Vocabulary from the lesson's Contextos (en casa, de compras,
  // expresiones, la vida diaria); Estructuras 3.1 the preterite, 3.2 the imperfect, 3.3 preterite vs. imperfect.

  const GROUPS = [
    { id: 'casa', name: 'en casa', example: 'quitar el polvo', text: `
      el balcón = balcony
      la escalera = staircase
      el hogar = home; fireplace
      la limpieza = cleaning
      los muebles = furniture
      los quehaceres = chores
      apagar = to turn off
      barrer = to sweep
      calentar = to warm up
      cocinar = to cook
      encender = to turn on
      freír = to fry
      hervir = to boil
      lavar = to wash
      limpiar = to clean
      pasar la aspiradora = to vacuum
      poner la mesa = to set the table
      quitar la mesa = to clear the table
      quitar el polvo = to dust
      tocar el timbre = to ring the doorbell
    ` },
    { id: 'compras', name: 'de compras', example: 'el reembolso', text: `
      el centro comercial = mall
      el dinero en efectivo = cash = el efectivo / en efectivo
      la ganga = bargain
      el probador = dressing room
      el reembolso = refund
      el supermercado = supermarket
      la tarjeta de crédito = credit card
      la tarjeta de débito = debit card
      devolver = to return (items)
      hacer mandados = to run errands
      ir de compras = to go shopping
      probarse = to try on
      seleccionar = to select; to pick out
      auténtico = real; genuine
      barato = cheap; inexpensive
      caro = expensive
    ` },
    { id: 'expresiones', name: 'expresiones', example: 'de vez en cuando', text: `
      a menudo = frequently; often
      a propósito = on purpose
      a tiempo = on time
      a veces = sometimes
      apenas = hardly; scarcely
      así = like this; so
      bastante = quite; enough
      casi = almost
      casi nunca = rarely
      de repente = suddenly
      de vez en cuando = now and then; once in a while
      en aquel entonces = at that time
      en el acto = immediately; on the spot
      enseguida = right away
      por casualidad = by chance
    ` },
    { id: 'vida', name: 'la vida diaria', example: 'soler', text: `
      la agenda = datebook
      la costumbre = custom; habit
      el horario = schedule
      la rutina = routine
      la soledad = solitude; loneliness
      acostumbrarse (a) = to get used to; to grow accustomed to = acostumbrarse
      arreglarse = to get ready
      averiguar = to find out; to check
      probar (a) = to try = probar
      soler = to be in the habit of; to be used to
      atrasado = late
      cotidiano = everyday
      diario = daily
      inesperado = unexpected
    ` },
  ];

  const list = GROUPS.flatMap((g) => words(g.id, g.text));

  const q = (kind, text, options, extra) => ({ kind, q: text, options, ...extra });
  const tf = (text, isTrue, why) => q('tf', text, ['cierto', 'falso'], { why, fixed: true, correct: isTrue ? 0 : 1 });

  D.addLesson({
    id: 'D3.3',
    title: 'La vida diaria',
    skills: [
      { id: 'es-en', name: 'es → en', example: 'la ganga → bargain' },
      { id: 'en-es', name: 'en → es', example: 'bargain → la ganga' },
      { id: 'contexto', name: 'en contexto', example: 'quiero un ___ (refund)' },
      { id: 'preterito', name: 'el pretérito', example: 'barrí, hirvió, trajeron' },
      { id: 'imperfecto', name: 'el imperfecto', example: 'solía, íbamos, era' },
      { id: 'pret-imp', name: 'pretérito o imperfecto', example: 'barría cuando sonó el timbre' },
      { id: 'sentido', name: 'cambian de sentido', example: 'conocí · conocía, supe · sabía' },
      { id: 'traduccion', name: 'traducción', example: 'I used to get up early' },
      { id: 'espantapajaros', name: 'el espantapájaros', example: 'había una vez · cayó un cuervo' },
    ],
    groups: GROUPS.map(({ id, name, example }) => ({ id, name, example })),
    build: () => [
      ...vocabItems('D3.3', list),
      ...parse('D3.3', 'contexto', `
        c | Los sábados por la mañana hacemos los ___: barrer, lavar y planchar. | quehaceres / reembolsos / probadores / horarios | los quehaceres = chores
        c | Antes de comer, mi hermano siempre pone la ___. | mesa / limpieza / escalera / agenda | poner la mesa = to set the table
        c | Después de cenar, yo quito la mesa y mi padre ___ los platos. | lava / barre / enciende / devuelve | lavar los platos
        c | Hay mucho polvo en los muebles; tengo que ___ el polvo. | quitar / pasar / poner / tocar | quitar el polvo = to dust
        c | La alfombra está sucia. Voy a pasar la ___. | aspiradora / escalera / ganga / limpieza | pasar la aspiradora = to vacuum
        c | Primero hay que ___ el agua y después echar la pasta. | hervir / freír / barrer / apagar | hervir = to boil
        c | Para hacer papas fritas, hay que ___ las papas en aceite. | freír / hervir / barrer / encender | freír = to fry
        c | La sopa está fría; voy a ___ en el microondas. | calentarla / apagarla / devolverla / seleccionarla | calentar = to warm up
        c | Hace frío; ¿puedes ___ la calefacción? | encender / apagar / barrer / devolver | encender = to turn on
        c | Ya es tarde: ___ la luz y duérmete. | apaga / enciende / hierve / tocas | apagar = to turn off
        c | Alguien está tocando el ___. ¿Quién será? | timbre / balcón / hogar / probador | tocar el timbre = to ring the doorbell
        c | Subimos la ___ hasta el tercer piso porque no hay ascensor. | escalera / aspiradora / limpieza / ganga | la escalera = staircase
        c | Desde el ___ se ve todo el parque. | balcón / probador / timbre / horario | el balcón = balcony
        c | Este suéter cuesta solo cinco dólares. ¡Es una ___! | ganga / ventana / agenda / costumbre | la ganga = bargain
        c | Antes de comprar los pantalones, me los ___ en el probador. | pruebo / devuelvo / selecciono / averiguo | probarse = to try on
        c | La camisa no me queda bien; voy a ___ a la tienda. | devolverla / probarla / hervirla / encenderla | devolver = to return (items)
        c | Devolví los zapatos y me dieron un ___. | reembolso / probador / timbre / horario | el reembolso = refund
        c | ¿Paga con tarjeta o en ___? | efectivo / probador / hogar / ganga | en efectivo = in cash
        c | Fui al ___ a comprar leche, pan y huevos. | supermercado / probador / balcón / hogar | el supermercado
        c | Hoy tengo que hacer ___: ir al banco, al correo y a la farmacia. | mandados / quehaceres / probadores / timbres | hacer mandados = to run errands
        c | Este bolso no es falso; es de cuero ___. | auténtico / barato / atrasado / diario | auténtico = genuine
        c | No llegues tarde: el tren sale ___. | a tiempo / a propósito / por casualidad / de repente | a tiempo = on time
        c | No lo hice ___; fue un accidente. | a propósito / a tiempo / enseguida / a menudo | a propósito = on purpose
        c | Estaba leyendo tranquilamente y ___ se fue la luz. | de repente / a menudo / casi nunca / de vez en cuando | de repente = suddenly
        c | Encontré a mi profesora en el supermercado ___. | por casualidad / a propósito / a tiempo / bastante | por casualidad = by chance
        c | No como mucha carne; solo la como ___. | de vez en cuando / en el acto / enseguida / a tiempo | de vez en cuando = once in a while
        c | El médico la atendió ___: no tuvo que esperar. | en el acto / casi nunca / a menudo / en aquel entonces | en el acto = on the spot
        c | Espérame; vuelvo ___. | enseguida / en aquel entonces / casi nunca / a menudo | enseguida = right away
        c | En 1990 yo vivía en Madrid; ___ no había teléfonos móviles. | en aquel entonces / enseguida / en el acto / a tiempo | en aquel entonces = at that time
        c | Estaba tan cansada que ___ podía abrir los ojos. | apenas / bastante / así / a menudo | apenas = hardly
        c | ___ nunca voy al centro comercial; no me gusta. | Casi / Apenas / Bastante / Así | casi nunca = rarely
        c | Mi abuela ___ dormir la siesta después de comer. | suele / averigua / prueba / selecciona | soler + infinitivo = to usually do
        c | Al principio no me gustaba el horario, pero ya me ___. | acostumbré / arreglé / averigüé / probé | acostumbrarse a = to get used to
        c | Mi hermana tarda una hora en ___ antes de salir. | arreglarse / acostumbrarse / averiguar / soler | arreglarse = to get ready
        c | Voy a ___ a qué hora abre la tienda. | averiguar / soler / arreglarme / probarme | averiguar = to find out
        c | Apunté la cita con el dentista en mi ___. | agenda / costumbre / soledad / ganga | la agenda = datebook
        c | Levantarme a las seis es parte de mi ___. | rutina / soledad / ganga / limpieza | la rutina = routine
        c | Tomar café por la mañana es una ___ de mi familia. | costumbre / limpieza / ganga / soledad | la costumbre = custom; habit
        c | Vivía sola en el campo y a veces sufría de ___. | soledad / costumbre / limpieza / rutina | la soledad = loneliness
        c | El autobús llegó ___: veinte minutos tarde. | atrasado / a tiempo / auténtico / cotidiano | atrasado = late
        c | Preparar la comida es una tarea ___. | cotidiana / inesperada / auténtica / atrasada | cotidiano = everyday
        c | La visita de mi tío fue ___: nadie sabía que venía. | inesperada / cotidiana / diaria / auténtica | inesperado = unexpected
        c | ¡No está mal! Se hace ___, mira. | así / apenas / casi / a menudo | así = like this
        c | Leo el periódico ___: todas las mañanas. | a diario / a propósito / por casualidad / en el acto | diario / a diario = daily
      `),

      ...conj('D3.3', 'preterito', { tense: 'preterite', verbs: ['barrer', 'limpiar', 'cocinar', 'apagar', 'encender', 'hervir', 'devolver', 'probarse', 'seleccionar', 'averiguar', 'arreglarse', 'tocar', 'llegar', 'empezar', 'buscar', 'pagar', 'leer', 'oír', 'caerse', 'pedir', 'dormir', 'divertirse', 'ir', 'ser', 'dar', 'ver', 'tener', 'estar', 'poder', 'poner', 'saber', 'hacer', 'querer', 'venir', 'decir', 'traer', 'conducir'] }),
      ...parse('D3.3', 'preterito', `
        g | Ayer yo ___ (barrer) toda la casa. | barrí | -er: yo -í
        g | Anoche ___ (apagar, yo) la luz a las once. | apagué | -gar: yo -gué
        g | Esta mañana ___ (tocar, yo) el timbre tres veces. | toqué | -car: yo -qué
        g | Ayer ___ (empezar, yo) a limpiar el balcón. | empecé | -zar: yo -cé
        g | ___ (averiguar, yo) a qué hora abría la tienda. | Averigüé | -guar: yo -güé
        g | El agua ___ (hervir) en cinco minutos. | hirvió | -ir e→i en él/ellos
        g | Mi madre ___ (freír) unos huevos. | frió / frio | freír: frió (también frio)
        g | Los niños ___ (dormir) diez horas. | durmieron | -ir o→u en ellos
        g | ¿Tú ___ (devolver) la chaqueta? | devolviste | sin cambio de raíz en el pretérito
        g | Nosotros ___ (hacer) los mandados por la mañana. | hicimos | hacer: hic-
        g | ¿Qué ___ (decir) el vendedor? | dijo | decir: dij-
        g | Mis primos ___ (traer) la comida. | trajeron | -j: trajeron (sin i)
        g | Ayer no ___ (poder, yo) ir al supermercado. | pude | poder: pud-
        g | Ella ___ (ponerse) el vestido nuevo. | se puso | poner: pus-
        g | ¿Dónde ___ (estar) ustedes anoche? | estuvieron | estar: estuv-
        g | Mi padre ___ (conducir) hasta el centro comercial. | condujo | -ducir: -duj-
        g | Ellos ___ (leer) el horario. | leyeron | leer: leyeron
        g | El vaso ___ (caerse) al suelo. | se cayó | caer: cayó
        g | ¿Quién ___ (ir) de compras contigo? | fue | ir: fue
        g | Anoche ___ (haber) un problema con la luz. | hubo | hay → hubo
        g | La semana pasada me ___ (dar, ellos) un reembolso. | dieron | dar: dieron (sin tilde)
        g | Nosotros ___ (venir) en autobús. | vinimos | venir: vin-
        c | Ayer ___ a mi abuela al mercado. | llevé / llevaba / llevo / llevaré | acción completa: pretérito
        c | El año pasado ___ a París dos veces. | fui / iba / voy / fuera | número de veces: pretérito
        t | I swept the floor yesterday. | Barrí el suelo ayer. / Ayer barrí el suelo. | barrí
        t | She returned the shoes. | Devolvió los zapatos. / Ella devolvió los zapatos. | devolvió
        t | We did the chores. | Hicimos los quehaceres. | hicimos
        t | What did you (tú) buy? | ¿Qué compraste? | compraste
      `),

      ...conj('D3.3', 'imperfecto', { tense: 'imperfect', verbs: ['soler', 'vivir', 'cocinar', 'limpiar', 'barrer', 'hacer', 'tener', 'querer', 'estar', 'poder', 'jugar', 'levantarse', 'acostarse', 'ir', 'ser', 'ver'] }),
      ...parse('D3.3', 'imperfecto', `
        g | De niña, yo ___ (soler) levantarme a las siete. | solía | soler en el imperfecto: hábito
        g | Cuando éramos pequeños, nosotros ___ (ir) al parque todos los días. | íbamos | ir: íbamos (tilde)
        g | Mi abuela ___ (ser) muy trabajadora. | era | ser: era
        g | Antes ___ (ver, nosotros) la tele después de cenar. | veíamos | ver: veía-
        g | En aquel entonces no ___ (haber) supermercados en el pueblo. | había | hay → había
        g | ___ (Ser) las ocho de la mañana. | Eran | la hora: imperfecto
        g | Mi madre ___ (tener) treinta años cuando nací. | tenía | la edad: imperfecto
        g | Siempre ___ (llover) en noviembre. | llovía | hábito
        g | Los domingos mi padre ___ (cocinar) para toda la familia. | cocinaba | -ar: -aba
        g | De vez en cuando, nosotros ___ (comer) en un restaurante. | comíamos | -er: -íamos
        g | La casa ___ (estar) muy limpia. | estaba | descripción: estaba
        g | Mi hermano siempre ___ (llegar) atrasado a la escuela. | llegaba | hábito con siempre
        g | ¿Dónde ___ (vivir) tú en aquel entonces? | vivías | -ir: -ías
        g | Yo ___ (estar) cansada y no tenía ganas de salir. | estaba | estado: imperfecto
        g | Hacía sol y los pájaros ___ (cantar). | cantaban | escena de fondo
        c | Cuando ___ niño, me encantaba ir de compras. | era / fui / soy / sea | etapa de la vida: imperfecto
        c | Los veranos ___ en la playa. | pasábamos / pasamos / pasemos / pasaremos | hábito: imperfecto
        t | I used to get up early. | Me levantaba temprano. / Solía levantarme temprano. | used to → imperfecto
        t | When I was ten, I lived in Chile. | Cuando tenía diez años, vivía en Chile. | edad y situación: imperfecto
        t | It was raining and it was cold. | Llovía y hacía frío. / Estaba lloviendo y hacía frío. | descripción: imperfecto
      `),

      ...parse('D3.3', 'pret-imp', `
        c | Yo ___ la escalera cuando sonó el timbre. | barría / barrí / barro / barreré | acción en curso interrumpida: imperfecto
        c | Yo barría la escalera cuando ___ el timbre. | sonó / sonaba / suena / sonará | la interrupción: pretérito
        c | Mientras mi padre cocinaba, mi madre ___ la mesa. | ponía / puso / pone / pondrá | mientras + dos acciones simultáneas: imperfecto
        c | De niña, ___ al supermercado con mi abuela todos los sábados. | iba / fui / voy / iré | todos los sábados (hábito): imperfecto
        c | El sábado pasado ___ al supermercado con mi abuela. | fui / iba / voy / vaya | una vez, completa: pretérito
        c | ___ las once de la noche cuando por fin terminamos la limpieza. | Eran / Fueron / Son / Serán | la hora en el pasado: imperfecto
        c | Cuando era joven, mi abuelo ___ en una fábrica. | trabajaba / trabajó / trabaja / trabaje | situación de fondo: imperfecto
        c | Mi abuelo ___ en esa fábrica durante cuarenta años. | trabajó / trabajaba / trabaja / trabajara | período cerrado (durante 40 años): pretérito
        c | De repente, ___ la luz. | se fue / se iba / se va / se vaya | de repente: pretérito
        c | En aquel entonces la gente no ___ tarjetas de crédito. | usaba / usó / usa / usará | en aquel entonces: imperfecto
        c | Ayer ___ tres horas en el centro comercial. | estuve / estaba / estoy / estaré | duración cerrada: pretérito
        c | ___ mucho frío, así que encendí la calefacción. | Hacía / Hizo / Hace / Hará | descripción del tiempo: imperfecto
        c | Cuando ___ al probador, vi que la camisa tenía un agujero. | entré / entraba / entro / entraré | acción puntual: pretérito
        c | La tienda ___ cerrada cuando llegamos. | estaba / estuvo / está / esté | descripción: imperfecto
        c | Anoche ___ las ventanas, apagué la luz y me acosté. | cerré / cerraba / cierro / cerraré | serie de acciones completas: pretérito
        c | Mi madre siempre ___ que la limpieza es importante. | decía / dijo / dice / diga | siempre (hábito): imperfecto
        c | Ese día mi madre ___: «Hoy no limpiamos». | dijo / decía / dice / diga | un momento concreto: pretérito
        c | Cuando ___ diez años, aprendí a cocinar. | tenía / tuve / tengo / tenga | la edad: imperfecto
        c | ___ diez años el lunes pasado. (cumplir) | Cumplí / Cumplía / Cumplo / Cumpliré | el cambio en un momento: pretérito
        c | Los niños ___ en el balcón cuando empezó a llover. | jugaban / jugaron / juegan / jueguen | acción en progreso: imperfecto
        c | Empezó a llover y los niños ___ enseguida. | entraron / entraban / entran / entren | reacción puntual: pretérito
        c | Yo no ___ que la tienda cerraba a las seis. | sabía / supe / sé / sepa | estado mental de fondo: imperfecto
        c | Por casualidad ___ un billete de veinte dólares en la calle. | encontré / encontraba / encuentro / encontrara | por casualidad, una vez: pretérito
        c | Antes, a menudo ___ la cena juntos. | preparábamos / preparamos / prepararemos / preparemos | antes + a menudo: imperfecto
        c | La casa ___ grande y tenía un jardín precioso. | era / fue / es / será | descripción: imperfecto
        c | Estábamos cenando cuando ___ el teléfono. | sonó / sonaba / suena / sonará | interrupción: pretérito
        c | El vendedor me ___ un descuento en el acto. | dio / daba / da / dé | en el acto: pretérito
        c | Mientras yo ___ el polvo, mi hermano pasaba la aspiradora. | quitaba / quité / quito / quite | mientras: imperfecto
        c | Ayer ___ a las siete, me duché y salí. | me levanté / me levantaba / me levanto / me levante | secuencia: pretérito
        c | Antes yo casi nunca ___ el desayuno. | tomaba / tomé / tomo / tome | casi nunca (hábito): imperfecto
        c | La semana pasada ___ que devolver tres cosas. | tuve / tenía / tengo / tenga | obligación cumplida: pretérito
        c | ¿Qué hora ___ cuando llegaste a casa? | era / fue / es / será | la hora: imperfecto
        c | Cuando yo trabajaba allí, el horario de la tienda ___ de nueve a cinco. | era / fue / es / será | descripción en el pasado: imperfecto
        c | Ayer me ___ la cabeza todo el día. | dolió / dolía / duele / duela | todo el día (período cerrado): pretérito
        c | Cuando era pequeño, siempre me ___ la cabeza. | dolía / dolió / duele / duela | siempre: imperfecto
        g | Mi hermano ___ (dormir) cuando yo llegué. | dormía | acción en progreso: imperfecto
        g | Cuando ___ (llegar, yo), mi hermano dormía. | llegué | la acción que interrumpe: pretérito
        g | Todos los días mi abuela ___ (barrer) el patio. | barría | todos los días: imperfecto
        g | El lunes pasado ___ (barrer, yo) el patio. | barrí | un día concreto: pretérito
        g | ___ (Hacer) sol, pero hacía frío. | Hacía | descripción del tiempo: imperfecto
        g | El verano pasado ___ (hacer) mucho calor. | hizo | período cerrado: pretérito
        g | En aquel entonces ___ (haber) muchas tiendas pequeñas. | había | descripción: imperfecto
        g | Ayer ___ (haber) una gran rebaja en el centro comercial. | hubo | evento: pretérito
        g | Mientras yo me ___ (arreglar), mi novio esperaba. | arreglaba | mientras: imperfecto
        g | Antes, yo siempre ___ (soler) hacer los mandados los viernes. | solía | soler en el pasado: imperfecto
        g | Ella ___ (estar) leyendo cuando la llamé. | estaba | progresivo del pasado: estaba + gerundio
        g | Nosotros ___ (vivir) en Lima durante cinco años. | vivimos | durante + tiempo cerrado: pretérito
        g | De repente, el perro ___ (empezar) a ladrar. | empezó | de repente: pretérito
        g | La tienda estaba llena porque ___ (haber) rebajas. | había | causa de fondo: imperfecto
      `),

      ...parse('D3.3', 'sentido', `
        c | Ayer ___ a la novia de mi hermano. (I met) | conocí / conocía / supe / sabía | conocer en pretérito = to meet
        c | Yo ya ___ a la vendedora; es mi vecina. (I knew) | conocía / conocí / sabía / supe | conocer en imperfecto = to know
        c | Anoche ___ que la tienda cerró. (found out) | supe / sabía / conocí / conocía | saber en pretérito = to find out
        c | Yo no ___ que tenías tarjeta de crédito. (didn't know) | sabía / supe / conocí / conocía | saber en imperfecto = to know
        c | Después de mucho esfuerzo, ___ abrir la puerta. (managed to) | pude / podía / quise / quería | poder en pretérito = to manage
        c | No ___ abrir la puerta y llamé a un cerrajero. (failed) | pude / podía / quise / sabía | no poder en pretérito = to fail
        c | De joven, ___ correr diez kilómetros. (was able to, in general) | podía / pude / quise / supe | poder en imperfecto = to be able (capacidad)
        c | ___ devolver la falda, pero no tenía el recibo. (tried to) | Quise / Quería / Pude / Supe | querer en pretérito = to try
        c | Mi hermano ___ ayudarme con los quehaceres. (refused) | no quiso / no quería / no pudo / no supo | no querer en pretérito = to refuse
        c | Yo ___ comprar un coche, pero no tenía dinero. (wanted) | quería / quise / pude / supe | querer en imperfecto = to want
        c | Ayer ___ que ir al banco. (had to, and did) | tuve / tenía / tengo / tendré | tener que en pretérito: lo hice
        c | ___ que ir al banco, pero se me olvidó. (was supposed to) | Tenía / Tuve / Tengo / Tendré | tener que en imperfecto: no sabemos si lo hice
        t | I met my best friend in 2019. | Conocí a mi mejor amigo en 2019. / Conocí a mi mejor amiga en 2019. | conocer (pret.) = to meet
        t | She found out the truth. | Supo la verdad. / Ella supo la verdad. | saber (pret.) = to find out
        t | They refused to clean. | No quisieron limpiar. | no querer (pret.) = to refuse
        t | We managed to finish on time. | Pudimos terminar a tiempo. | poder (pret.) = to manage
      `),

      ...parse('D3.3', 'traduccion', `
        t | When I was a child, I used to do the chores on Saturdays. | Cuando era niño, hacía los quehaceres los sábados. / Cuando era niña, hacía los quehaceres los sábados. / De niño, hacía los quehaceres los sábados. / De niña, hacía los quehaceres los sábados. | hábito: imperfecto
        t | I was sweeping when the doorbell rang. | Barría cuando sonó el timbre. / Estaba barriendo cuando sonó el timbre. / Estaba barriendo cuando tocaron el timbre. / Barría cuando tocaron el timbre. | en curso (imp.) + interrupción (pret.)
        t | Yesterday I went shopping and bought a bargain. | Ayer fui de compras y compré una ganga. | acciones completas: pretérito
        t | The store was closed. | La tienda estaba cerrada. | descripción: imperfecto
        t | It was ten o'clock. | Eran las diez. | la hora: imperfecto
        t | We usually eat at two. | Solemos comer a las dos. | soler + infinitivo
        t | I used to go to the mall often. | Iba al centro comercial a menudo. / Solía ir al centro comercial a menudo. / A menudo iba al centro comercial. | a menudo: imperfecto
        t | Suddenly the light went out. | De repente se fue la luz. / De repente, se fue la luz. / De repente se apagó la luz. | de repente: pretérito
        t | I returned the jacket and they gave me a refund. | Devolví la chaqueta y me dieron un reembolso. | pretérito
        t | My mother set the table while I cooked. | Mi madre puso la mesa mientras yo cocinaba. / Mi madre ponía la mesa mientras yo cocinaba. | mientras
        t | I couldn't get used to the schedule. | No pude acostumbrarme al horario. / No me pude acostumbrar al horario. | acostumbrarse a
        t | Did you (tú) find out the price? | ¿Averiguaste el precio? | averiguar: averiguaste
        t | She tried on three dresses. | Se probó tres vestidos. / Ella se probó tres vestidos. | probarse
        t | At that time we lived in a small house. | En aquel entonces vivíamos en una casa pequeña. | en aquel entonces: imperfecto
        t | I hardly slept last night. | Apenas dormí anoche. / Anoche apenas dormí. | apenas
        t | The bus arrived late. | El autobús llegó atrasado. / El autobús llegó tarde. | atrasado
        t | He paid in cash. | Pagó en efectivo. / Él pagó en efectivo. | en efectivo
        t | We were tired, so we went to bed early. | Estábamos cansados, así que nos acostamos temprano. / Estábamos cansadas, así que nos acostamos temprano. | estado (imp.) + acción (pret.)
      `),
      // La leyenda del espantapájaros (cortometraje): every verb of the class worksheet, in story order, plus why.
      ...parse('D3.3', 'espantapajaros', `
        g | ___ (haber) una vez un espantapájaros que no tenía amigos. | Había | había una vez: el comienzo de un cuento, imperfecto
        g | Había una vez un espantapájaros que no ___ (tener) amigos. | tenía | descripción de su situación: imperfecto
        g | ___ (trabajar) en un campo de trigo. | Trabajaba | situación de fondo: imperfecto
        g | No ___ (ser) un trabajo difícil, pero sí, muy solitario. | era | descripción: imperfecto
        g | Sin nadie con quien hablar, sus días y sus noches se ___ (hacer) eternas. | hacían | descripción que se repetía: imperfecto
        g | Lo único que ___ (poder) hacer era mirar los pájaros. | podía | capacidad en general: imperfecto
        g | Cada vez que ___ (pasar) los pájaros, él los saludaba. | pasaban | cada vez que (hábito): imperfecto
        g | Cada vez que pasaban, él los ___ (saludar). | saludaba | cada vez que (hábito): imperfecto
        g | Pero ellos nunca ___ (responder). | respondían | nunca, acción repetida: imperfecto
        g | Era como si le ___ (tener) miedo. | tuvieran / tuviesen | como si + imperfecto de subjuntivo (ni pretérito ni imperfecto)
        g | Un día el espantapájaros ___ (hacer) algo que estaba prohibido. | hizo | un día: acción concreta, pretérito
        g | Un día el espantapájaros hizo algo que ___ (estar) prohibido. | estaba | descripción (estado): imperfecto
        g | Les ___ (ofrecer) unas semillas. | ofreció | acción completa: pretérito
        g | Pero aun así, ellos no ___ (querer) saber nada. | quisieron | no querer en pretérito = to refuse
        g | El espantapájaros se ___ (preguntar) por qué nadie quería ser su amigo. | preguntaba / preguntó | se preguntaba: estado mental de fondo (imperfecto); se preguntó también se acepta
        g | El espantapájaros se preguntaba por qué nadie ___ (querer) ser su amigo. | quería | deseo / estado: imperfecto
        g | Así ___ (pasar) el tiempo hasta que una noche fría cayó a sus pies un cuervo ciego. | pasó | período cerrado (hasta que…): pretérito
        g | Una noche fría ___ (caer) a sus pies un cuervo ciego. | cayó | una noche: evento puntual, pretérito
        g | El cuervo ___ (estar) tiritando y hambriento. | estaba | descripción / estado: imperfecto
        g | El cuervo estaba tiritando y hambriento; el espantapájaros ___ (decidir) cuidar de él. | decidió | decisión en un momento: pretérito
        g | Tras varios días el cuervo ciego ___ (mejorar). | mejoró | cambio completo: pretérito
        g | Antes de despedirse, el espantapájaros le ___ (preguntar) por qué los pájaros nunca querían ser sus amigos. | preguntó | acción completa: pretérito
        g | Le preguntó por qué los pájaros nunca ___ (querer) hacerse amigos de los espantapájaros. | querían | nunca, actitud habitual: imperfecto
        g | El cuervo le ___ (explicar) que el trabajo de los espantapájaros era asustar a los pájaros. | explicó | acción completa: pretérito
        g | El cuervo le explicó que el trabajo de los espantapájaros ___ (ser) asustar a los pobres pájaros. | era | descripción: imperfecto
        g | …asustar a los pobres pájaros que sólo ___ (querer) comer. | querían | deseo / estado: imperfecto
        g | ___ (ser) unos seres malvados y despreciables. Unos monstruos. | Eran | descripción: imperfecto
        g | ___ (ofender, participio), el espantapájaros le explicó que él no era malo. | Ofendido | participio como adjetivo: ofendido
        g | Ofendido, el espantapájaros le ___ (explicar) que él no era malo. | explicó | acción completa: pretérito
        g | El espantapájaros le explicó que él no ___ (ser) malo a pesar de ser un espantapájaros. | era | descripción: imperfecto
        g | Una vez más, el espantapájaros se ___ (quedar) sin amigos. | quedó | cambio de estado en un momento: pretérito
        g | Esa misma noche ___ (decidir) cambiar su vida. | decidió | esa noche, decisión: pretérito
        g | ___ (despertar) a su amo y le dijo que quería otro oficio. | Despertó | acción completa: pretérito
        g | Despertó a su amo y le ___ (decir) que quería otro oficio. | dijo | acción completa: pretérito
        g | Le dijo que ___ (querer) otro oficio. | quería | deseo (estilo indirecto): imperfecto
        g | Le dijo que ya no ___ (querer) asustar más a los pájaros. | quería | deseo (estilo indirecto): imperfecto
        g | ___ (aterrorizar, participio), el amo despertó a todos los vecinos. | Aterrorizado | participio como adjetivo: aterrorizado
        g | Aterrorizado, el amo ___ (despertar) a todos los vecinos. | despertó | acción completa: pretérito
        g | Les ___ (contar) que su espantapájaros había cobrado vida. | contó | acción completa: pretérito
        g | Les contó que su espantapájaros ___ (cobrar, haber + participio) vida. | había cobrado | antes de otro pasado: pluscuamperfecto
        g | …y que esto sólo ___ (poder) ser obra del diablo. | podía | posibilidad / opinión: imperfecto
        g | Cerca del molino ___ (estar) el cuervo ciego. | estaba | ubicación / descripción: imperfecto
        g | Sus compañeros le ___ (explicar) que los vecinos estaban quemando un molino. | explicaron | acción completa: pretérito
        g | Le explicaron que los vecinos de la aldea ___ (estar) quemando un molino. | estaban | acción en progreso: imperfecto (estaban + gerundio)
        g | …un molino donde se ___ (intentar) esconder un espantapájaros con una bufanda muy larga. | intentaba | acción en progreso: imperfecto
        g | El cuervo ciego entonces les ___ (explicar) que ése era el espantapájaros bueno. | explicó | entonces, acción completa: pretérito
        g | …ése era el espantapájaros bueno, el que le ___ (salvar, haber + participio) la vida. | había salvado | antes de otro pasado: pluscuamperfecto
        g | Conmocionados por la historia, los cuervos ___ (querer) salvar al espantapájaros. | quisieron | querer en pretérito = to try
        g | Pero ___ (ser) demasiado tarde. | era | descripción de la situación: imperfecto
        g | Pero era demasiado tarde, y ya no ___ (poder) hacer nada. | pudieron / podían | no poder en pretérito = to fail (pudieron); podían también se acepta
        g | El espantapájaros ___ (morir) quemado. | murió | evento completo: pretérito
        g | Los cuervos ___ (esperar) hasta el amanecer. | esperaron | hasta el amanecer, período cerrado: pretérito
        g | Cuando no ___ (haber) llamas, se acercaron a los restos del molino. | había | descripción: imperfecto
        g | Cuando no había llamas, se ___ (acercar) a los restos del molino. | acercaron | serie de acciones: pretérito
        g | Se acercaron a los restos del molino, ___ (coger) las cenizas del espantapájaros… | cogieron | serie de acciones: pretérito
        g | …cogieron las cenizas del espantapájaros, y ___ (volar) alto, muy alto. | volaron | serie de acciones: pretérito
        g | Y desde lo más alto, ___ (esparcir) las cenizas por el aire. | esparcieron | acción completa: pretérito
        g | El viento ___ (llevar) las cenizas por toda la comarca. | llevó | acción completa: pretérito
        g | Las cenizas ___ (volar) junto con todos los pájaros. | volaron / volaban | acción completa (volaron); volaban también se acepta
        g | De esta manera el espantapájaros nunca ___ (volver) a estar solo. | volvió | nunca volvió a…: resultado completo, pretérito
        g | El cuervo ciego y todos sus compañeros ___ (decidir) vestir de luto. | decidieron | decisión: pretérito
        c | «Había una vez un espantapájaros…». ¿Por qué imperfecto? | Presenta el escenario del cuento. / Es una acción que interrumpe. / Pasó una sola vez y terminó. / Es una serie de acciones. | había una vez: el escenario, imperfecto
        c | «Cada vez que pasaban, él los saludaba». ¿Qué expresa el imperfecto? | una acción que se repetía / una acción que pasó una vez / una interrupción / el final de la historia | hábito: imperfecto
        c | «Un día el espantapájaros hizo algo que estaba prohibido». ¿Por qué «hizo» en pretérito? | «Un día» marca un momento concreto. / Es una costumbre. / Describe al espantapájaros. / Es una acción en progreso. | un día: pretérito
        c | «Ellos no quisieron saber nada». ¿Qué significa «no quisieron»? | se negaron (refused) / no tenían ganas en general / no sabían / no pudieron | no querer en pretérito = to refuse
        c | «Una noche fría cayó a sus pies un cuervo ciego». ¿Por qué «cayó»? | Es un evento que pasó y terminó. / Describe la noche. / Es un hábito. / Es la hora. | evento puntual: pretérito
        c | «El cuervo estaba tiritando y hambriento». ¿Qué expresa «estaba»? | el estado del cuervo (descripción) / una acción completa / una acción repetida / una interrupción | estado / descripción: imperfecto
        c | Una noche fría ___ a sus pies un cuervo ciego. | cayó / caía / cae / caerá | evento puntual: pretérito
        c | El cuervo ___ tiritando y hambriento. | estaba / estuvo / está / estará | descripción: imperfecto
        c | Tras varios días el cuervo ciego ___. | mejoró / mejoraba / mejora / mejorará | cambio completo: pretérito
        c | Los espantapájaros ___ unos seres malvados, según el cuervo. | eran / fueron / son / serán | descripción: imperfecto
        c | «Los cuervos quisieron salvar al espantapájaros». ¿Qué significa «quisieron» aquí? | intentaron (tried) / se negaron / tenían ganas en general / supieron | querer en pretérito = to try
        c | «Ya no pudieron hacer nada». ¿Qué significa «no pudieron»? | No lo lograron (failed). / No tenían permiso. / No querían. / No sabían. | no poder en pretérito = to fail
        c | Los vecinos ___ quemando un molino cuando llegaron los cuervos. | estaban / estuvieron / están / estarán | acción en progreso: imperfecto
        c | «El que le había salvado la vida». ¿Por qué «había salvado»? | Pasó antes de otra acción pasada. / Es un hábito. / Es una descripción. / Pasa ahora. | pluscuamperfecto: pasado antes del pasado
        c | Le dijo a su amo que ya no ___ asustar más a los pájaros. | quería / quiso / quiere / querrá | deseo en estilo indirecto: imperfecto
        c | Pero ___ demasiado tarde. | era / fue / es / será | descripción de la situación: imperfecto
        c | Los cuervos ___ hasta el amanecer. | esperaron / esperaban / esperan / esperarán | período cerrado (hasta): pretérito
        c | Cuando no ___ llamas, se acercaron a los restos del molino. | había / hubo / hay / habrá | descripción: imperfecto
        c | Se acercaron al molino, cogieron las cenizas y ___ alto, muy alto. | volaron / volaban / vuelan / volarán | serie de acciones completas: pretérito
        c | ¿Por qué todos los cuervos son negros, según la leyenda? | Visten de luto por el espantapájaros. / Se quemaron en el molino. / Las cenizas los mancharon. / Siempre lo fueron. | decidieron vestir de luto
      `),
    ],
    readings: [
      {
        id: 'sabado',
        title: 'Un sábado de limpieza',
        tag: 'en casa',
        text: `Cuando yo {{era|t1}} pequeña, los sábados en mi casa {{eran|t2}} días de [[limpieza|cleaning]]. Mi madre nos [[despertaba|woke up]] a las ocho y cada uno tenía sus [[quehaceres|chores]]. Mi hermano Diego [[pasaba la aspiradora|vacuumed]], mi padre lavaba los platos y yo [[quitaba el polvo|dusted]] de los muebles. No me gustaba nada, pero así era la [[costumbre|custom]] de la familia.

Un sábado de marzo, todo {{fue|t3}} diferente. Yo {{estaba barriendo|t4}} la [[escalera|staircase]] cuando alguien [[tocó el timbre|rang the doorbell]]. Era mi tía Clara, que vivía en Argentina y no venía desde hacía cinco años. ¡Fue una visita totalmente [[inesperada|unexpected]]!

Mi madre se puso a llorar [[en el acto|on the spot]]. Mi padre [[apagó|turned off]] la radio, Diego dejó la aspiradora en medio del salón y nadie volvió a limpiar ese día. Mi tía nos traía regalos para todos: a mí me dio un libro y a Diego, una camiseta de fútbol.

Esa noche cenamos todos juntos en el [[balcón|balcony]]. Mi padre [[frió|fried]] empanadas y mi madre preparó un flan. Desde entonces, cada vez que suena el timbre un sábado, pienso en mi tía Clara.`,
        questions: [
          q('mc', '¿Qué hacía la narradora los sábados?', ['Quitaba el polvo de los muebles.', 'Pasaba la aspiradora.', 'Lavaba los platos.', 'Cocinaba para todos.']),
          q('tiempo', '«Cuando yo era pequeña». ¿Por qué imperfecto?', ['Describe una etapa de la vida.', 'Es una acción que interrumpe.', 'Es una acción completa.', 'Pasó de repente.'], { ref: 't1', why: 'edad / etapa: imperfecto' }),
          q('tiempo', '«Los sábados eran días de limpieza». ¿Qué expresa el imperfecto?', ['una costumbre que se repetía', 'algo que pasó una vez', 'el final de una acción', 'una orden'], { ref: 't2', why: 'hábito: imperfecto' }),
          q('tiempo', '«Todo fue diferente». ¿Por qué pretérito?', ['Habla de un día concreto y completo.', 'Describe la casa.', 'Es una costumbre.', 'Es la hora.'], { ref: 't3', why: 'un día concreto: pretérito' }),
          q('tiempo', '«Estaba barriendo cuando alguien tocó el timbre». ¿Qué acción interrumpe a la otra?', ['tocó el timbre', 'estaba barriendo', 'las dos a la vez', 'ninguna'], { ref: 't4', why: 'en curso: imperfecto · interrupción: pretérito' }),
          tf('La tía Clara visitaba a la familia todos los meses.', false, 'No venía desde hacía cinco años.'),
          q('vocab', 'Una visita «inesperada» es una visita…', ['que nadie esperaba', 'muy larga', 'aburrida', 'que llega tarde']),
          tf('Después de la visita, la familia terminó la limpieza.', false, 'Nadie volvió a limpiar ese día.'),
        ],
      },
      {
        id: 'ganga',
        title: 'La ganga que no fue',
        tag: 'de compras',
        text: `El viernes pasado Marta {{fue|t1}} al [[centro comercial|mall]] con su amiga Inés. Las dos [[solían|used to]] ir de compras juntas una vez al mes, y siempre buscaban [[gangas|bargains]].

En una tienda de ropa, Marta vio una chaqueta de cuero [[auténtico|genuine]]. Antes costaba doscientos dólares, pero ese día la vendían por cincuenta. «¡Es una ganga!», gritó Marta. Fue al [[probador|dressing room]] y {{se la probó|t2}}. Le quedaba un poco grande, pero no le importó. La pagó con su [[tarjeta de débito|debit card]] y salió muy contenta.

Esa noche, mientras {{se arreglaba|t3}} para salir, Marta notó que la chaqueta tenía un agujero en la manga. Además, la etiqueta decía «cuero sintético». ¡No era auténtica! Al día siguiente volvió a la tienda para [[devolverla|return it]].

El vendedor le dijo que en las rebajas no hacían [[reembolsos|refunds]]. Marta {{insistió|t4}} y pidió hablar con la gerente. Por fin, la gerente le dio un vale para comprar otra cosa. Ahora Marta revisa cada prenda con cuidado y [[casi nunca|rarely]] compra algo sin averiguar de qué está hecho.`,
        questions: [
          q('mc', '¿Con qué frecuencia iban de compras Marta e Inés?', ['una vez al mes', 'todos los días', 'casi nunca', 'cada viernes']),
          q('tiempo', '«Marta fue al centro comercial». ¿Por qué pretérito?', ['Es una acción completa en un momento concreto.', 'Es una costumbre.', 'Describe a Marta.', 'Es una acción en progreso.'], { ref: 't1', why: 'el viernes pasado: pretérito' }),
          q('ref', '«Se la probó». ¿Qué es «la»?', ['la chaqueta', 'la tarjeta', 'la tienda', 'la manga'], { ref: 't2', why: 'la = la chaqueta (OD)' }),
          q('tiempo', '«Mientras se arreglaba, notó…». ¿Por qué «se arreglaba» va en imperfecto?', ['Es la acción de fondo que estaba pasando.', 'Es la acción principal y completa.', 'Pasó de repente.', 'Es una costumbre de todos los días.'], { ref: 't3', why: 'mientras + acción en curso: imperfecto' }),
          tf('La chaqueta era de cuero auténtico.', false, 'La etiqueta decía «cuero sintético».'),
          q('mc', '¿Qué le dio la gerente a Marta?', ['un vale para comprar otra cosa', 'un reembolso en efectivo', 'otra chaqueta igual', 'nada']),
          q('vocab', '«Casi nunca» quiere decir…', ['rara vez', 'siempre', 'a menudo', 'de repente']),
        ],
      },
      {
        id: 'abuela',
        title: 'Así era la vida de mi abuela',
        tag: 'vida diaria',
        text: `Mi abuela Pilar nació en un pueblo pequeño de Asturias en 1950. [[En aquel entonces|At that time]], la vida diaria {{era|t1}} muy distinta. No había lavadora ni [[aspiradora|vacuum cleaner]], así que todo se hacía a mano. Su madre lavaba la ropa en el río y Pilar la ayudaba [[a menudo|often]].

Cada mañana, Pilar se levantaba a las seis, [[encendía|lit]] el fuego del [[hogar|fireplace]] y [[calentaba|warmed up]] la leche para sus hermanos. Después caminaba tres kilómetros hasta la escuela. [[Apenas|Hardly]] había coches en el pueblo y nadie tenía teléfono.

Un invierno, cuando tenía doce años, {{hubo|t2}} una tormenta terrible. La nieve cerró el camino durante una semana y la familia no pudo salir de casa. Pilar dice que fue la semana más feliz de su infancia: no {{fue|t3}} a la escuela, jugó a las cartas con su padre y aprendió a hacer pan.

Hoy mi abuela vive en la ciudad y tiene de todo, pero dice que a veces echa de menos esa vida [[cotidiana|everyday]] tan sencilla. «No teníamos casi nada», me cuenta, «pero nunca sentí la [[soledad|loneliness]]».`,
        questions: [
          q('mc', '¿Por qué se hacía todo a mano?', ['No había lavadora ni aspiradora.', 'Pilar prefería hacerlo así.', 'Las máquinas eran muy caras en la ciudad.', 'Su madre no sabía usar máquinas.']),
          q('tiempo', '«La vida diaria era muy distinta». ¿Qué expresa «era»?', ['una descripción del pasado', 'una acción que interrumpe', 'un evento puntual', 'una orden'], { ref: 't1', why: 'descripción: imperfecto' }),
          q('mc', '¿Qué hacía Pilar cada mañana?', ['Encendía el fuego y calentaba la leche.', 'Lavaba la ropa en el río.', 'Iba a la escuela en coche.', 'Llamaba por teléfono a sus hermanos.']),
          q('tiempo', '«Un invierno… hubo una tormenta terrible». ¿Por qué «hubo» y no «había»?', ['Es un evento concreto que ocurrió.', 'Es una descripción habitual.', 'Es la hora.', 'Es la edad de Pilar.'], { ref: 't2', why: 'evento: hubo' }),
          q('tiempo', '«No fue a la escuela». ¿Ser o ir?', ['ir', 'ser'], { ref: 't3', why: 'fue a + lugar: ir', fixed: true, correct: 0 }),
          tf('Pilar recuerda la semana de la tormenta como algo muy triste.', false, 'Dice que fue la semana más feliz de su infancia.'),
          q('vocab', '«Apenas había coches» quiere decir que…', ['casi no había coches', 'había muchos coches', 'los coches eran nuevos', 'los coches llegaban tarde']),
        ],
      },
      {
        id: 'espantapajaros',
        title: 'La leyenda del espantapájaros',
        tag: 'cuento',
        text: `{{Había|t1}} una vez un [[espantapájaros|scarecrow]] que no tenía amigos. Trabajaba en un campo de [[trigo|wheat]]. No era un trabajo difícil, pero sí, muy solitario. Sin nadie con quien hablar, sus días y sus noches se hacían eternas. Lo único que podía hacer era mirar los pájaros. Cada vez que pasaban, él los {{saludaba|t2}}. Pero ellos nunca respondían. Era como si le tuvieran miedo. Un día el espantapájaros {{hizo|t3}} algo que estaba prohibido. Les ofreció unas [[semillas|seeds]]. Pero aun así, ellos no {{quisieron|t4}} saber nada. El espantapájaros se preguntaba por qué nadie quería ser su amigo.

Así pasó el tiempo hasta que una noche fría {{cayó|t5}} a sus pies un [[cuervo ciego|blind crow]]. El cuervo {{estaba|t6}} [[tiritando|shivering]] y hambriento; el espantapájaros decidió cuidar de él. Tras varios días el cuervo ciego mejoró. Antes de [[despedirse|saying goodbye]], el espantapájaros le preguntó por qué los pájaros nunca querían hacerse amigos de los espantapájaros, y el cuervo le explicó que el trabajo de los espantapájaros era [[asustar|to scare]] a los pobres pájaros que sólo querían comer; eran unos seres [[malvados|evil]] y [[despreciables|despicable]]. Unos monstruos. Ofendido, el espantapájaros le explicó que él no era malo a pesar de ser un espantapájaros.

Una vez más, el espantapájaros se quedó sin amigos. Esa misma noche decidió cambiar su vida. Despertó a su [[amo|master]] y le dijo que {{quería|t7}} otro [[oficio|trade; job]], que ya no quería asustar más a los pájaros. Aterrorizado, el amo despertó a todos los vecinos. Les contó que su espantapájaros {{había cobrado vida|t8}} y que esto sólo podía ser obra del diablo. Cerca del [[molino|mill]] estaba el cuervo ciego. Sus compañeros le explicaron que los vecinos de la [[aldea|village]] {{estaban quemando|t9}} un molino donde se intentaba esconder un espantapájaros con una [[bufanda|scarf]] muy larga. El cuervo ciego entonces les explicó que ése era el espantapájaros bueno, el que le había salvado la vida. [[Conmocionados|Shocked]] por la historia, los cuervos {{quisieron|t10}} salvar al espantapájaros. Pero era demasiado tarde, y ya no {{pudieron|t11}} hacer nada.

El espantapájaros murió quemado. Los cuervos esperaron hasta el [[amanecer|dawn]] y cuando no había [[llamas|flames]], se acercaron a los restos del molino, [[cogieron|grabbed]] las [[cenizas|ashes]] del espantapájaros, y {{volaron|t12}} alto, muy alto. Y desde lo más alto, [[esparcieron|scattered]] las cenizas por el aire. El viento llevó las cenizas por toda la [[comarca|region]]. Las cenizas volaron junto con todos los pájaros y de esta manera el espantapájaros nunca volvió a estar solo, porque sus cenizas, ahora, volaban con sus nuevos amigos.

Y en recuerdo de la trágica muerte del espantapájaros, el cuervo ciego y todos sus compañeros decidieron vestir de [[luto|mourning]]. Y por eso, desde entonces, en memoria del espantapájaros, todos los cuervos son negros.`,
        questions: [
          q('tiempo', '«Había una vez…». ¿Por qué imperfecto?', ['Presenta el escenario del cuento.', 'Es una acción que interrumpe.', 'Es una acción completa.', 'Pasó de repente.'], { ref: 't1', why: 'había una vez: escenario, imperfecto' }),
          q('tiempo', '«Cada vez que pasaban, él los saludaba». ¿Qué expresa «saludaba»?', ['una acción que se repetía', 'una acción que pasó una vez', 'una interrupción', 'el final de la historia'], { ref: 't2', why: 'cada vez que: hábito, imperfecto' }),
          q('tiempo', '«Un día el espantapájaros hizo algo…». ¿Por qué pretérito?', ['«Un día» marca un momento concreto.', 'Es una costumbre.', 'Describe al espantapájaros.', 'Es una acción en progreso.'], { ref: 't3', why: 'un día: pretérito' }),
          q('tiempo', '«Ellos no quisieron saber nada». ¿Qué significa?', ['Se negaron (they refused).', 'No tenían ganas en general.', 'No sabían nada.', 'No pudieron.'], { ref: 't4', why: 'no querer en pretérito = to refuse' }),
          q('tiempo', '«Una noche fría cayó… un cuervo ciego». ¿Por qué «cayó»?', ['Es un evento que pasó y terminó.', 'Describe la noche.', 'Es un hábito.', 'Es la hora.'], { ref: 't5', why: 'evento puntual: pretérito' }),
          q('tiempo', '«El cuervo estaba tiritando y hambriento». ¿Qué expresa «estaba»?', ['el estado del cuervo (descripción)', 'una acción completa', 'una acción repetida', 'una interrupción'], { ref: 't6', why: 'estado: imperfecto' }),
          q('tiempo', '«Le dijo que quería otro oficio». ¿Por qué «quería»?', ['Expresa un deseo (estado), no una acción.', 'Es una acción completa.', 'Pasó de repente.', 'Es una serie de acciones.'], { ref: 't7', why: 'deseo: imperfecto' }),
          q('tiempo', '«Su espantapájaros había cobrado vida». ¿Por qué pluscuamperfecto?', ['Pasó antes de que el amo lo contara.', 'Es una costumbre.', 'Es una descripción.', 'Pasa ahora.'], { ref: 't8', why: 'pasado antes del pasado' }),
          q('tiempo', '«Los vecinos estaban quemando un molino». ¿Qué expresa?', ['una acción en progreso', 'una acción terminada', 'un hábito', 'una orden'], { ref: 't9', why: 'estaban + gerundio: en progreso' }),
          q('tiempo', '«Los cuervos quisieron salvar al espantapájaros». ¿Qué significa «quisieron»?', ['intentaron (tried)', 'se negaron', 'tenían ganas en general', 'supieron'], { ref: 't10', why: 'querer en pretérito = to try' }),
          q('tiempo', '«Ya no pudieron hacer nada». ¿Qué significa?', ['No lo lograron (they failed).', 'No tenían permiso.', 'No querían.', 'No sabían.'], { ref: 't11', why: 'no poder en pretérito = to fail' }),
          q('tiempo', '«Se acercaron, cogieron las cenizas y volaron». ¿Por qué pretérito?', ['Es una serie de acciones completas.', 'Son descripciones.', 'Son hábitos.', 'Son acciones en progreso.'], { ref: 't12', why: 'serie de acciones: pretérito' }),
          q('mc', '¿Dónde trabajaba el espantapájaros?', ['en un campo de trigo', 'en un molino', 'en una aldea', 'en un bosque']),
          q('mc', '¿Qué les ofreció a los pájaros?', ['unas semillas', 'una bufanda', 'agua', 'un nido']),
          q('mc', '¿Cómo estaba el cuervo cuando cayó a sus pies?', ['tiritando y hambriento', 'enfadado y cansado', 'contento y sano', 'herido en un ala']),
          q('mc', 'Según el cuervo, ¿por qué los pájaros no eran amigos de los espantapájaros?', ['Porque los espantapájaros los asustaban cuando querían comer.', 'Porque los espantapájaros no hablaban.', 'Porque los pájaros eran ciegos.', 'Porque el amo lo prohibía.']),
          q('mc', '¿Qué le pidió el espantapájaros a su amo?', ['otro oficio', 'más semillas', 'una bufanda', 'un amigo']),
          q('mc', '¿Qué pensó el amo?', ['que era obra del diablo', 'que era un milagro', 'que el espantapájaros estaba enfermo', 'que era una broma']),
          tf('El cuervo reconoció al espantapájaros porque lo vio.', false, 'El cuervo era ciego; sus compañeros le contaron lo de la bufanda.'),
          tf('Los cuervos salvaron al espantapájaros.', false, 'Era demasiado tarde: murió quemado.'),
          q('mc', '¿Qué hicieron los cuervos con las cenizas?', ['Las esparcieron por el aire.', 'Las enterraron.', 'Las llevaron al amo.', 'Las dejaron en el molino.']),
          q('mc', 'Según la leyenda, ¿por qué todos los cuervos son negros?', ['Visten de luto por el espantapájaros.', 'Se quemaron en el molino.', 'Las cenizas los mancharon.', 'Siempre lo fueron.']),
        ],
      },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);

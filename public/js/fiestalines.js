// Frases según el momento del calendario:
//  vispera  → últimas 24 h antes del aguinaldo (ya están festejando)
//  cobro    → 15 de diciembre: ¿ya cobraste? ¿en qué lo estás gastando?
//  navidad  → 16 al 24: la cuenta principal es Navidad (y del aguinaldo… ya no queda nada)
//  anio     → 25 al 31: la cuenta principal es Año Nuevo
//  fin      → desde el 1 de enero
// {falta} = lo que falta para la cuenta principal · {nav} / {an} = para Navidad / Año Nuevo

export const PHASE_LINES = {
  vispera: {
    ask: ['¿Ya estás festejando? ¡Faltan {falta}! 🎉', '¿Vas a esperar las 00:00 despierto? 🌙', '¿Lista la billetera para mañana? 👛', '¿Sentís eso? ¡Es el aguinaldo que se acerca! ✨', '¿Ya inflaste tu globo? ¡Esta noche se cobra! 🎈'],
    reply: ['¡Ya estamos festejando, che! 🎉', '¡Obvio! Puse la alarma a las 00:00 ⏰', '¡Faltan horas nomás! 🥳', 'Billetera lista, home banking abierto 📱', '¡A festejar, que ya falta poquito! 🎈', '¡Esta noche no duerme nadie! 🎶'],
    solo: {
      bear: ['¡Ya estamos festejando, gente! Faltan {falta} 🐻🎉', 'Ya prendí el carbón… por las dudas 🔥🐻', 'Esta noche no duermo: ¡a las 00:00 se cobra! 🐻'],
      bird: ['«Ára ohasáva ndojevyvéi»: el tiempo que pasa no vuelve… ¡y hoy pasa a favor nuestro! 🐦🎉', 'Mitãnguéra, faltan {falta}: festejen, pero con juicio 🐦', '«Mbeguekatúpe»: despacito llegamos… ¡y ya llegamos! 🐦✨'],
      octo: ['¿Ya estamos festejando? ¡SEEEEEE! 🐙🎉', '¡Ocho brazos para aplaudir! Faltan {falta} ¡SEEEEEE!', '¿Esta noche se cobra? ¡SEEEEEE! 🐙🎈'],
      rabbit: ['¡Ya inflé las cubiertas… y los globos! 🎈🚲', 'Faltan {falta}: ¡a las 00:00 pedaleo al cajero! 🐰', '¡La bici ya tiene serpentinas! 🚲🎉'],
      duck: ['¡CUAC! Inflé un globo y casi salgo volando 🎈🦆', 'Faltan {falta}… ¡nadie rompa nada hasta mañana! (lo digo por mí) 🦆', '¡Fiesta! …¿dónde dejé el casco? 🦆⛑️'],
      pinscher: ['¡GUAU! ¡Fiesta! …¿y si alguien revienta un globo? 😰🎈', '¡Faltan {falta}! ¡No aguanto más! ¡GRR de felicidad! 🐕🎉', '¡Ladro de alegría! ¡GUAU GUAU! 🐕🥳'],
      pig: ['Ya está la chipa en el horno: ¡se festeja con la panza llena! 🐷🎉', 'Faltan {falta}… ¡el pan dulce no llega vivo a mañana! 🐷🍞', '¡A festejar! Primero la picadita 🐷🧀'],
      mouse: ['Los globos ya son míos… digo, del taller 🐭🎈', 'Faltan {falta}: el cofre de la cueva ya está abierto 🐭💰', 'Esta noche hay fiesta… y queso para todos (menos para el pinscher) 🐭🧀'],
      parrot: ['¡Fiesta! ¡Fiesta! ¡Esta noche se cobra! 🦜🎉', '¡Atención! ¡Faltan {falta}! ¡Repito: {falta}! 🦜', '¡Pío pío, aguinaldo! ¡Pío pío, aguinaldo! 🦜🎶'],
      monkey: ['¡Ya armé la playlist para las 00:00! 🐒🔊', 'Selfie con los globos: «#EstaNocheSeCobra» 🤳🎈', '¡La previa del aguinaldo arrancó! 🐒🎶'],
    },
  },
  cobro: {
    ask: ['¿Ya cobraste? 💸', '¿Ya te cayó el aguinaldo? 📱', 'Che, ¿ya te acreditaron?', '¿Y? ¿En qué estás gastando tu aguinaldo? 💸', '¿Ya le diste uso al aguinaldo? 😏', '¿Te queda algo del aguinaldo o ya volaste? 💨'],
    ans: {
      bear: ['¡Ya cobré! Esta noche asado para todo el taller 🐻🔥', 'Sí, ya cayó. Careta nueva y carne pa’l 24 🐻', 'Ya lo gasté todo en el asado… ahora espero el fin de mes 😩🐻'],
      bird: ['Cobré, mitã. La mitad guardada… la otra mitad, hendapaité 🐦', 'Pagué las deudas y me quedó para el pan dulce. Sabio y feliz 🐦', '«Pirapire ndaha’éi opa mba’e»: la plata no lo es todo… pero ayuda 🐦💸'],
      octo: ['¿Si ya cobré? ¡SEEEEEE! 🐙💸', '¿Si ya lo gasté todo? …¡SEEEEEE! Ahora a esperar fin de mes 🐙😅', 'Ocho pares de zapatillas… ¿y el aguinaldo? ¡Se fue! ¡SEEEEEE! 👟'],
      rabbit: ['¡Ya cobré! Cubiertas nuevas y cambio de 21 velocidades 🚲', 'Todavía no me cayó… actualizo el home banking cada 5 minutos 📱🐰', 'Ya lo gasté en la bici. Ahora pedaleo hasta fin de mes 🚲😅'],
      duck: ['Ya cobré… y ya pagué todo lo que rompí en el año. Me quedó cero 🦆😩', 'Todavía no me cayó… ¿habré puesto mal la cuenta? ¡CUAC! 🦆', 'Me compré un casco nuevo… y se me cayó. Ya no queda nada 🦆⛑️'],
      pinscher: ['¡Ya cobré! ¡Y NADIE me pregunte en qué lo gasto! 😤', 'Todavía NO me acreditaron… ¡GRRR! ¡Llamo al banco ya! 🐕📞', 'Ya gasté todo en una llave de torque y un psicólogo. Espero fin de mes 🐕'],
      pig: ['¡Ya cobré! Chipa, sopa, milanesa y pan dulce: inversión segura 🐷', 'Pagué la tarjeta… y ya la volví a usar. Ahora espero el fin de mes 🐷💳', 'Hice el súper para el 24… y el 25… y el 31. Me quedé sin nada 🐷🛒'],
      mouse: ['¿Aguinaldo? Ya se fue todo en queso importado. Espero el fin de mes 🐭🧀', 'Cobré… y lo guardé en la cueva. Nadie sabe dónde. Ni yo 🐭', 'Me compré un candado para el cofre… y ya no me queda nada para guardar 🐭🔒'],
      parrot: ['¡Ya cobré! ¡Ya cobré! ¡Y ya gasté! ¡Y ya gasté! 🦜', '¡Hendapaité! ¡Hendapaité! ¡Fin de mes, vení rápido! 🦜📅', 'Clases de canto y un espejo nuevo. ¡Fin de mes, te espero! 🦜'],
      monkey: ['Celular nuevo, parlante y la previa del 24. Ya no me queda nada 🐒📱', '¿Aguinaldo? Fue lindo mientras duró… como 3 horas. Fin de mes, te espero 🐒', '¡Ya cobré! Bananas para todo el taller 🍌🐒'],
    },
    // respuesta del que preguntó, según lo que le contestaron
    reactSpent: ['¡¿YA?! ¡Si cobramos hoy! 😂', 'Igual que yo, che 😂 ¡Fin de mes, vení rápido!', '¡Hendapaitéma, como dice el loro! 😂', 'Tranqui: faltan como dos semanas para fin de mes… 😅', '¡Récord del taller! 🏆😂'],
    reactWait: ['Tranqui, ya va a caer: los bancos están a full hoy 📱', 'Paciencia, que hoy cae seguro 💪', '¡Actualizá de vuelta! A mí me cayó recién 📱'],
    reactOk: ['¡Qué bien! Disfrutalo, te lo ganaste 💪', '¡Ah, pero entonces invitás el tereré! 🧉', '¡Así se habla! 🎉', '¡Buenísimo! Yo también ya cobré 💸'],
    solo: {
      bear: ['¡ES HOY! ¡ES HOY! 🐻🎉', 'Ya cobré y ya huele a asado 🐻🔥'],
      bird: ['«Ko’ẽrõ»… no, mitã: ¡es HOY! 🐦🎉', 'Aguinaldo cobrado: ahora, la sabiduría está en no gastarlo todo hoy 🐦'],
      octo: ['¿Es hoy? ¡SEEEEEE! 🐙🎉', '¿Ya cobraron todos? ¡SEEEEEE! 🐙💸'],
      rabbit: ['¡Pedaleé al cajero a las 00:01! 🚲💸', '¡ES HOY! ¡ES HOY! 🐰🎉'],
      duck: ['¡ES HOY! …¿o era mañana? ¡CUAC! 🦆', 'Revisé la cuenta 14 veces. ¡CUAC! 📱'],
      pinscher: ['¡ES HOY! ¡GUAU! ¡ES HOY! 🐕🎉', '¿Y si me lo descuentan? ¡GRR! …no, ya cayó 😅'],
      pig: ['¡Hoy se cobra y hoy se come! 🐷🍗', '¡ES HOY! Ya reservé mesa para el 24 🐷'],
      mouse: ['Hoy es el único día que no necesito «tomar prestado» nada 🐭💸', 'Ya cobré… y ya gasté 😏'],
      parrot: ['¡ES HOY! ¡ES HOY! ¡ES HOY! 🦜', '¡Atención taller! ¿Ya cobraron? ¿Ya cobraron? 🦜'],
      monkey: ['Selfie con el comprobante de pago 🤳💸', '¡ES HOY! ¡ES HOY! 🐒🎶'],
    },
  },
  navidad: {
    // [pregunta, cuál respuesta]: 0 = lo que queda del aguinaldo · 1 = la cena / Nochebuena · 2 = ¿está todo listo?
    ask: [['¿Te queda algo del aguinaldo? 😅', 0], ['¿Qué vas a cenar el 24? 🍗', 1], ['¿Dónde pasás la Nochebuena? 🎄', 1], ['¿Y? ¿Ya está todo listo para Navidad? 🎄', 2], ['Faltan {falta} para Navidad… ¿ya tenés todo? 🎁', 2]],
    ans: {
      bear: ['¿Del aguinaldo? Ni el recuerdo. Espero el fin de mes 🐻', 'Asado el 24 en lo de mi mamá 🐻🔥', '¡Listo! Ya compré el carbón para la Nochebuena 🐻'],
      bird: ['Me queda la mitad que guardé, mitã. El sabio planifica 🐦', 'Nochebuena en el nido, con toda la familia 🐦🎄', '«Oñondivepa», mitã: lo mejor de la Navidad es estar todos juntos 🐦'],
      octo: ['¿Si ya no me queda nada? ¡SEEEEEE! 🐙', '¿Sopa paraguaya y clericó el 24? ¡SEEEEEE! 🐙🍹', '¿Regalos? ¡Ocho! ¡SEEEEEE! 🎁'],
      rabbit: ['Nada… se fue todo en la bici. Espero fin de mes 🚲😅', 'Ensalada rusa con mucha zanahoria 🥕🎄', 'Pesebre armado: la flor de coco ya perfuma la casa 🌼'],
      duck: ['Del aguinaldo me queda… el comprobante 🦆📄', 'Cena en casa… si no se me quema el pollo 🦆🍗', '¡Armé el pesebre! Bueno, el burrito se cayó un par de veces 🦆'],
      pinscher: ['¡NADA! ¡No queda NADA! ¡GRR! Espero fin de mes 🐕', 'Nochebuena… con los cohetes de los vecinos 😰🎆', '¡Ya compré los regalos! Bueno, uno: para mí 🐕🎁'],
      pig: ['¿Aguinaldo? Me lo comí. Literal 🐷', 'Lechón, sopa paraguaya, chipa guasu y pan dulce 🐷🎄', '¡Listo para la cena del 24! Estoy en ayunas desde ayer 🐷'],
      mouse: ['Algo me queda… en la cueva. Por si acaso 🐭', 'Queso navideño importado 🧀🎄', '¿Regalos? Los «encontré» en el depósito 😏🎁'],
      parrot: ['¡Nada! ¡Nada! ¡Fin de mes! ¡Fin de mes! 🦜', '¡Nochebuena con villancicos! ¡Jingle bells! 🦜🎶', '¡Pesebre armado! ¡Pesebre armado! 🌼🦜'],
      monkey: ['Me queda… el celular nuevo y las ganas 🐒📱', 'La previa del 24 la organizo yo: ¡playlist lista! 🐒🔊', 'Regalos comprados por internet… llegan el 26 🐒📦'],
    },
    reactSpent: ['Igual que todos, che 😂', '¡Fin de mes, vení rápido! 📅😂', 'Hendapaité, como siempre 😂'],
    reactWait: ['¡Qué rico! ¿A qué hora paso? 😋'],
    reactOk: ['¡Qué lindo! ¡Feliz Navidad desde ya! 🎄', '¡Buenísimo! Guardame un pedacito 🍞', '¡Así se pasa la Navidad! 🎄✨'],
    solo: {
      _all: ['¡Faltan {falta} para Navidad! 🎄', 'Ya huele a flor de coco en el pesebre 🌼', 'Nochebuena con sopa paraguaya y clericó 🍹🎄', 'Del aguinaldo ya no queda nada… ¡pero la Navidad llega igual! 🎅', 'Contando los días: Navidad en {falta} y Año Nuevo en {an} 🎆'],
      octo: ['¿Navidad en {falta}? ¡SEEEEEE! 🐙🎄'],
      bird: ['Mitãnguéra: la Navidad no se compra con aguinaldo, se comparte 🐦🎄'],
    },
  },
  anio: {
    // [pregunta, cuál respuesta de cada uno]: 0 = propósito / pedido 2027 · 1 = dónde recibe el año · 2 = cómo pasó la Navidad
    ask: [['¿Qué le pedís al 2027? ✨', 0], ['¿Cuál es tu propósito para el 2027?', 0], ['¿Dónde vas a recibir el Año Nuevo? 🎆', 1], ['¿Cómo pasaste la Navidad? 🎄', 2]],
    ans: {
      bear: ['Propósito 2027: que el aguinaldo dure más de un día 🐻', 'Asado de fin de año con la familia… y con el taller, si se puede 🐻🔥', 'Comí tanto que me quedé dormido a las 00:05 🐻😴'],
      bird: ['Le pido salud y trabajo para todos, mitã. Lo demás se consigue 🐦✨', 'Mirando las estrellas, como todo sabio. «Ary pyahu, tesãi ha vy’a» 🐦🎆', 'En el nido, todos juntos. «Oñondivepa» 🐦🎄'],
      octo: ['¿Propósito 2027? ¡Ahorrar! …¡SEEEEEE! (no) 🐙', '¿Fiesta el 31? ¡SEEEEEE! 🐙🎆', '¿Si comí mucho? ¡SEEEEEE! 🐙🍗'],
      rabbit: ['Una bici eléctrica… con el próximo aguinaldo 🚲⚡', 'Pedaleando hasta la Costanera para ver los fuegos 🎆🐰', 'Tranquila, en familia, con mucha ensalada rusa 🥕🎄'],
      duck: ['Propósito 2027: no romper nada… en enero, por lo menos 🦆', 'En casa… lejos de las escaleras ¡CUAC! 🦆', 'Se me cayó el pan dulce. Igual estuvo lindo 🦆🍞'],
      pinscher: ['Le pido al 2027… ¡QUE NO HAYA COHETES! 😰🎆', 'Abajo de la cama, como todos los años 🐕', 'Bien… hasta que empezaron los cohetes 😰'],
      pig: ['Dieta. Arranco el 2 de enero… o el 3 🐷', 'Donde haya lechón 🐷🎆', 'Comí de todo. Dos veces 🐷'],
      mouse: ['Devolver lo que «tomé prestado»… capaz 🐭', 'En la cueva, contando repuestos 🐭✨', 'Con queso navideño y el cofre bien cerrado 🐭🧀'],
      parrot: ['¡Hablar menos! …¡no puedo! ¡no puedo! 🦜', '¡En la fiesta! ¡Feliz Año! ¡Ya estoy practicando! 🦜🎆', '¡Linda! ¡Linda! ¡Cantamos villancicos! 🦜🎶'],
      monkey: ['Menos selfies. …selfie del propósito 🤳', 'De DJ en la fiesta de fin de año 🐒🎧', '¡Bailando hasta las 3 de la mañana! 🐒🎶'],
    },
    reactSpent: ['¡Igual que yo! 😂', '¡Ese propósito no dura ni una semana! 😂', '¡Ya veremos, ya veremos! 😂'],
    reactWait: ['¡Qué bueno! 🎆'],
    reactOk: ['¡Que se cumpla! ✨', '¡Feliz Año Nuevo desde ya! 🎆', '¡Así se recibe el año! 🥂'],
    solo: {
      _all: ['¡Faltan {falta} para el Año Nuevo! 🎆', '¡Se viene el 2027! 🥂', 'Propósito 2027: que el aguinaldo dure más de un día 😂', '¿Fin de mes ya cobramos? ¡Ya falta poco! 💸', 'Último preventivo del año: ¡a dejar todo impecable para el 2027! 🔧✨'],
      octo: ['¿Año Nuevo en {falta}? ¡SEEEEEE! 🐙🎆'],
      parrot: ['¡Feliz Año! ¡Feliz Año! …todavía no, todavía no 🦜'],
    },
  },
  fin: {
    ask: ['¡Feliz Año Nuevo! ¿Cómo lo recibiste? 🎆', '¿Qué tal el 2027 hasta ahora? ✨', '¡Feliz año, compañero! 🥂'],
    ans: {
      _all: ['¡Feliz 2027! Lo recibí con toda la familia 🎆', '¡Feliz año! Ya estoy contando los días para el próximo aguinaldo 💸😂', '¡Igualmente! Que sea un año con salud y mucho trabajo 🙏'],
      octo: ['¿Feliz 2027? ¡SEEEEEE! 🐙🎆'],
      bird: ['«Ary pyahu, tesãi ha vy’a», mitãnguéra: salud y alegría para todos 🐦✨'],
    },
    reactSpent: ['¡Jajaja! 😂'],
    reactWait: ['¡Feliz año! 🎆'],
    reactOk: ['¡Feliz 2027, compañero! 🥂', '¡Que se cumpla todo! ✨'],
    solo: {
      _all: ['¡Feliz Año Nuevo, taller! 🎆', '¡Bienvenido 2027! 🥂', 'Primer preventivo del año: ¡arrancamos! 🔧', 'Cuenta regresiva para el aguinaldo 2027: arranca hoy 😂'],
      octo: ['¿Feliz 2027? ¡SEEEEEE! 🐙🎆'],
    },
  },
};

// textos del panel, del cartel colgante y del cartel de avisos según la fase
export const PHASE_UI = {
  pre: { title: 'PARA EL AGUINALDO FALTA', status: 'EN PROCESO', battery: 'Carga del aguinaldo' },
  vispera: { title: 'PARA EL AGUINALDO FALTA', status: '¡ÚLTIMAS HORAS!', battery: 'Carga del aguinaldo', sign: '🎉 ¡ESTA NOCHE SE COBRA! 🎉' },
  cobro: { title: '¡ES HOY! ¡ES HOY!', status: '¡A COBRAR! 🎉', battery: 'Aguinaldo cobrado', sign: '💸 ¿YA COBRASTE? 💸', casi: '🎉 ¡HOY SE COBRA EL AGUINALDO! · ¿YA COBRASTE? 💸', done: true },
  navidad: { title: 'PARA NAVIDAD FALTA', status: 'EN PROCESO', battery: 'Carga navideña', sign: '🎄 ¡SE VIENE LA NOCHEBUENA! 🎄' },
  anio: { title: 'PARA AÑO NUEVO FALTA', status: 'EN PROCESO', battery: 'Carga para el 2027', sign: '🎆 ¡SE VIENE EL 2027! 🎆' },
  fin: { title: '¡FELIZ AÑO NUEVO 2027!', status: '¡FELIZ 2027! 🎆', battery: 'Año 2027', sign: '🥂 ¡FELIZ 2027, TALLER! 🥂', casi: '🎆 ¡FELIZ AÑO NUEVO, EQUIPO DE MANTENIMIENTO! 🥂', done: true },
};

export const PHASE_TICKER = {
  vispera: [
    '🎉 ¡ESTA NOCHE SE COBRA! FALTAN {FALTA} PARA EL AGUINALDO',
    '🎈 EL TALLER YA ESTÁ DE FIESTA: GLOBOS, SERPENTINAS Y CORNETITAS',
    '⏰ A LAS 00:00 EN PUNTO: ¡LLUVIA DE CONFETI!',
    '📱 RECORDATORIO: CARGAR EL CELULAR PARA REVISAR EL HOME BANKING A LA MEDIANOCHE',
    '🎄 Y DESPUÉS DEL AGUINALDO… NAVIDAD EN {NAV} Y AÑO NUEVO EN {AN}',
  ],
  cobro: [
    '🎉 ¡ES HOY! ¡ES HOY! ¡HOY SE COBRA EL AGUINALDO! 🎉',
    '📱 ENCUESTA DEL TALLER: ¿YA COBRASTE? 9 DE CADA 10 RESPONDIERON «YA LO GASTÉ»',
    '🏧 AVISO: EL CAJERO DE LA ESQUINA TIENE FILA DE TRES CUADRAS',
    '📅 PRÓXIMO COBRO: FIN DE MES. EL RATÓN Y EL MONO YA ESTÁN ESPERANDO',
    '💸 SE RUEGA NO GASTAR TODO EL AGUINALDO EN UN SOLO DÍA (YA ES TARDE PARA ALGUNOS)',
    '🎄 NAVIDAD EN {NAV} · 🎆 AÑO NUEVO EN {AN}',
    '🥂 ¡GRACIAS, EQUIPO DE MANTENIMIENTO, POR TODO EL AÑO DE TRABAJO! 💪',
  ],
  navidad: [
    '🎄 FALTAN {FALTA} PARA NAVIDAD',
    '🎆 Y PARA AÑO NUEVO FALTAN {AN}',
    '💸 ESTADO DEL AGUINALDO: HENDAPAITÉ. PRÓXIMO COBRO: FIN DE MES',
    '🌼 FLOR DE COCO EN EL PESEBRE: EL TALLER YA HUELE A NAVIDAD',
    '🍗 MENÚ DEL 24: SOPA PARAGUAYA, CHIPA GUASU, ENSALADA RUSA Y CLERICÓ',
    '🎁 SE BUSCA: EL QUE SE GASTÓ EL AGUINALDO DEL AMIGO INVISIBLE',
    '⚠ SEGURIDAD: NADA DE COHETES CERCA DEL TALLER NI DE LOS CABLES',
  ],
  anio: [
    '🎆 FALTAN {FALTA} PARA EL AÑO NUEVO',
    '🎄 ¡FELIZ NAVIDAD, EQUIPO DE MANTENIMIENTO!',
    '✨ PROPÓSITO 2027 DEL TALLER: QUE EL AGUINALDO DURE MÁS DE UN DÍA',
    '📅 FIN DE MES SE COBRA: ¡AGUANTEN, QUE YA FALTA POCO!',
    '🔧 ÚLTIMO PREVENTIVO DEL AÑO: A DEJAR TODO IMPECABLE PARA EL 2027',
    '⚠ SEGURIDAD: NADA DE COHETES CERCA DEL TALLER NI DE LOS CABLES',
  ],
  fin: [
    '🎆 ¡FELIZ AÑO NUEVO 2027, EQUIPO DE MANTENIMIENTO! 🥂',
    '✨ QUE ESTE AÑO TRAIGA SALUD, TRABAJO Y MUCHOS PREVENTIVOS SIN SORPRESAS',
    '💸 CUENTA REGRESIVA AL AGUINALDO 2027: ¡ARRANCA HOY! 😂',
  ],
};

// cómo se festeja cada llegada a cero
export const CELEB = {
  agui: {
    title: '¡LLEGÓ EL AGUINALDO!', casi: '🎉 ¡ES HOY! ¡ES HOY! ¡A COBRAR! 💸', status: '¡A COBRAR! 🎉', bills: true, fireworks: 0.25,
    ticker: ['🎉 ¡LLEGÓ EL AGUINALDO! ¡ES HOY! ¡ES HOY! 🎉', '¡A COBRAR, GENTE! 💸', 'GRACIAS POR TODO EL AÑO DE TRABAJO 💪', '🥂 ¡BRINDIS CON SIDRA Y PAN DULCE PARA TODO EL TALLER! 🍞'],
    cheers: ['¡AGUINALDO! 🎉', '¡ES HOY! ¡ES HOY!', '¡A cobrar, gente! 💸', '¡Lo logramos! 🥳', '¡Tereré y aguinaldo! 🧉', '¡SEEEEEE! 🐙', '¡Hendapaitéma! 💸'],
  },
  navidad: {
    title: '¡FELIZ NAVIDAD!', casi: '🎄 ¡FELIZ NAVIDAD, TALLER! 🎅', status: '¡FELIZ NAVIDAD! 🎄', bills: false, fireworks: 0.6,
    ticker: ['🎄 ¡FELIZ NAVIDAD, EQUIPO DE MANTENIMIENTO! 🎅', '🥂 ¡SALUD! ¡CHIN CHIN!', '🌼 QUE ESTA NAVIDAD LLEGUE A TODOS LOS HOGARES', '🎆 Y AHORA… ¡A CONTAR PARA EL AÑO NUEVO!'],
    cheers: ['¡Feliz Navidad! 🎄', '¡Chin chin! 🥂', '¡Vy’apave! 🎉', '¡Feliz Navidad, taller! 🎅', '¡SEEEEEE! 🐙'],
  },
  anio: {
    title: '¡FELIZ AÑO NUEVO!', casi: '🎆 ¡FELIZ 2027, TALLER! 🥂', status: '¡FELIZ 2027! 🎆', bills: false, fireworks: 1,
    ticker: ['🎆 ¡FELIZ AÑO NUEVO 2027! 🥂', '¡GRACIAS POR TODO EL 2026, EQUIPO DE MANTENIMIENTO! 💪', '✨ ¡QUE EL 2027 VENGA CON SALUD Y TRABAJO! ✨'],
    cheers: ['¡Feliz Año Nuevo! 🎆', '¡Feliz 2027! 🥂', '¡Chin chin! 🥂', '¡Ary pyahu! 🎉', '¡SEEEEEE! 🐙'],
  },
};

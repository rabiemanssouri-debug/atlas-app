import type { ServiceContent } from '@/types/marketing'

export const SERVICES: ServiceContent[] = [
  {
    id: 'desbroce',
    icon: 'Shovel',
    slug: { es: 'desbroce-limpieza-fincas-girona', ca: 'desbrossament-neteja-finques-girona' },
    title: {
      es: 'Desbroce y limpieza de fincas en Girona',
      ca: 'Desbrossament i neteja de finques a Girona',
    },
    shortTitle: { es: 'Desbroce y limpieza de fincas', ca: 'Desbrossament i neteja de finques' },
    metaDescription: {
      es: 'Desbroce y limpieza de fincas y terrenos forestales en toda la provincia de Girona. Maquinaria especializada, gestión de residuos y cumplimiento normativo. Presupuesto gratis.',
      ca: 'Desbrossament i neteja de finques i terrenys forestals a tota la província de Girona. Maquinària especialitzada, gestió de residus i compliment normatiu. Pressupost gratuït.',
    },
    cardSummary: {
      es: 'Eliminamos maleza y matorral de tu finca con maquinaria especializada, dejándola limpia y segura.',
      ca: 'Eliminem malesa i matoll de la teva finca amb maquinària especialitzada, deixant-la neta i segura.',
    },
    aeoAnswer: {
      es: 'En RY Forest realizamos desbroce y limpieza de fincas y terrenos forestales en toda la provincia de Girona. Eliminamos maleza, matorral y restos vegetales con maquinaria especializada, dejando tu parcela segura y cumpliendo la normativa de prevención de incendios de la Generalitat de Catalunya.',
      ca: 'A RY Forest fem desbrossament i neteja de finques i terrenys forestals a tota la província de Girona. Eliminem malesa, matoll i restes vegetals amb maquinària especialitzada, deixant la teva parcel·la segura i complint la normativa de prevenció d\'incendis de la Generalitat de Catalunya.',
    },
    sections: {
      es: [
        {
          heading: 'Qué incluye nuestro servicio de desbroce',
          paragraphs: [
            'Nuestro servicio de desbroce en Girona cubre todo el proceso: desde la visita previa a la finca hasta la retirada final de residuos.',
          ],
          list: [
            'Evaluación de la finca y presupuesto sin compromiso',
            'Corte y eliminación de maleza, matorral y vegetación invasiva',
            'Desbroce mecanizado o manual según el terreno y el acceso',
            'Retirada, triturado o aprovechamiento de los restos vegetales',
            'Limpieza final y, si se solicita, informe fotográfico del trabajo',
          ],
        },
        {
          heading: 'Tipos de terrenos y situaciones que atendemos',
          list: [
            'Fincas rústicas y terrenos forestales de particulares',
            'Urbanizaciones y comunidades de vecinos con zonas comunes ajardinadas o forestales',
            'Márgenes de caminos, torrentes y accesos privados',
            'Solares urbanos y parcelas industriales pendientes de mantenimiento',
          ],
        },
        {
          heading: 'Maquinaria y métodos de trabajo',
          paragraphs: [
            'Adaptamos la maquinaria a cada terreno: desbrozadoras de cadena y de disco para trabajos de precisión, trituradoras forestales para grandes superficies y retroexcavadora con cabezal forestal para pendientes o vegetación densa.',
          ],
        },
        {
          heading: 'Ventajas de contratar un desbroce profesional',
          list: [
            'Cumplimiento garantizado de la normativa de prevención de incendios',
            'Ahorro de tiempo y de riesgos frente a hacerlo por cuenta propia',
            'Gestión responsable de los residuos vegetales generados',
            'Trabajo cubierto por seguro de responsabilidad civil',
          ],
        },
      ],
      ca: [
        {
          heading: 'Què inclou el nostre servei de desbrossament',
          paragraphs: [
            'El nostre servei de desbrossament a Girona cobreix tot el procés: des de la visita prèvia a la finca fins a la retirada final de residus.',
          ],
          list: [
            'Avaluació de la finca i pressupost sense compromís',
            'Tall i eliminació de malesa, matoll i vegetació invasora',
            'Desbrossament mecanitzat o manual segons el terreny i l\'accés',
            'Retirada, triturat o aprofitament de les restes vegetals',
            'Neteja final i, si es demana, informe fotogràfic de la feina',
          ],
        },
        {
          heading: 'Tipus de terrenys i situacions que atenem',
          list: [
            'Finques rústiques i terrenys forestals de particulars',
            'Urbanitzacions i comunitats de veïns amb zones comunes enjardinades o forestals',
            'Marges de camins, torrents i accessos privats',
            'Solars urbans i parcel·les industrials pendents de manteniment',
          ],
        },
        {
          heading: 'Maquinària i mètodes de treball',
          paragraphs: [
            'Adaptem la maquinària a cada terreny: desbrossadores de cadena i de disc per a treballs de precisió, trituradores forestals per a grans superfícies i retroexcavadora amb capçal forestal per a pendents o vegetació densa.',
          ],
        },
        {
          heading: 'Avantatges de contractar un desbrossament professional',
          list: [
            'Compliment garantit de la normativa de prevenció d\'incendis',
            'Estalvi de temps i de riscos davant de fer-ho pel teu compte',
            'Gestió responsable dels residus vegetals generats',
            'Feina coberta per assegurança de responsabilitat civil',
          ],
        },
      ],
    },
    normativa: {
      es: {
        heading: 'Normativa de prevención de incendios en Girona',
        paragraphs: [
          'La Generalitat de Catalunya exige mantener limpias de vegetación las franjas perimetrales de las edificaciones y los márgenes de determinados caminos en zonas de riesgo de incendio forestal. Un desbroce mal hecho, o no hacerlo, puede suponer sanciones y aumenta el riesgo real de incendio.',
          'En RY Forest conocemos la normativa aplicable en la provincia de Girona y adaptamos el desbroce a los requisitos de cada municipio y tipo de finca.',
        ],
      },
      ca: {
        heading: 'Normativa de prevenció d\'incendis a Girona',
        paragraphs: [
          'La Generalitat de Catalunya exigeix mantenir netes de vegetació les franges perimetrals de les edificacions i els marges de determinats camins en zones de risc d\'incendi forestal. Un desbrossament mal fet, o no fer-lo, pot comportar sancions i augmenta el risc real d\'incendi.',
          'A RY Forest coneixem la normativa aplicable a la província de Girona i adaptem el desbrossament als requisits de cada municipi i tipus de finca.',
        ],
      },
    },
    pricing: {
      es: {
        heading: 'Precio orientativo del desbroce en Girona',
        paragraphs: [
          'El precio de un desbroce depende de la superficie, la densidad de vegetación, la pendiente y el acceso para la maquinaria. Como referencia, los trabajos suelen presupuestarse por m² o por jornada de maquinaria.',
          'Te damos un presupuesto cerrado y por escrito tras visitar la finca, sin sorpresas ni costes ocultos.',
        ],
      },
      ca: {
        heading: 'Preu orientatiu del desbrossament a Girona',
        paragraphs: [
          'El preu d\'un desbrossament depèn de la superfície, la densitat de vegetació, el pendent i l\'accés per a la maquinària. Com a referència, les feines solen pressupostar-se per m² o per jornada de maquinària.',
          'Et donem un pressupost tancat i per escrit després de visitar la finca, sense sorpreses ni costos ocults.',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Necesito permiso para desbrozar mi finca en Girona?',
          a: 'En general no se necesita un permiso específico para desbrozar tu propia finca, pero sí debes respetar la normativa de prevención de incendios y, si hay arbolado protegido, las ordenanzas municipales. Te asesoramos antes de empezar el trabajo.',
        },
        {
          q: '¿Cuánto tarda un desbroce de una finca de 1.000 m²?',
          a: 'Una finca de unos 1.000 m² con vegetación media suele desbrozarse en una jornada de trabajo con maquinaria adecuada. En terrenos con pendiente, difícil acceso o vegetación muy densa el tiempo puede aumentar.',
        },
        {
          q: '¿Qué pasa con los residuos vegetales tras el desbroce?',
          a: 'Trituramos los restos vegetales in situ siempre que es posible, para aprovecharlos como biomasa o abono natural. Cuando no se puede triturar, gestionamos su retirada a un punto autorizado.',
        },
        {
          q: '¿Trabajáis en fincas con pendientes pronunciadas?',
          a: 'Sí, disponemos de desbrozadoras manuales y maquinaria adaptada para trabajar en pendientes y terrenos de difícil acceso, siempre priorizando la seguridad del equipo.',
        },
        {
          q: '¿Con qué frecuencia hay que desbrozar una finca?',
          a: 'Depende del tipo de vegetación y del uso de la finca, pero como referencia general se recomienda al menos un desbroce anual, y dos en zonas con crecimiento rápido de matorral o cerca de zonas boscosas.',
        },
      ],
      ca: [
        {
          q: 'Necessito permís per desbrossar la meva finca a Girona?',
          a: 'En general no cal un permís específic per desbrossar la teva pròpia finca, però sí que has de respectar la normativa de prevenció d\'incendis i, si hi ha arbrat protegit, les ordenances municipals. T\'assessorem abans de començar la feina.',
        },
        {
          q: 'Quant triga un desbrossament d\'una finca d\'1.000 m²?',
          a: 'Una finca d\'uns 1.000 m² amb vegetació mitjana sol desbrossar-se en una jornada de treball amb maquinària adequada. En terrenys amb pendent, accés difícil o vegetació molt densa el temps pot augmentar.',
        },
        {
          q: 'Què passa amb les restes vegetals després del desbrossament?',
          a: 'Triturem les restes vegetals in situ sempre que és possible, per aprofitar-les com a biomassa o adob natural. Quan no es pot triturar, gestionem la seva retirada a un punt autoritzat.',
        },
        {
          q: 'Treballeu en finques amb pendents pronunciats?',
          a: 'Sí, disposem de desbrossadores manuals i maquinària adaptada per treballar en pendents i terrenys de difícil accés, sempre prioritzant la seguretat de l\'equip.',
        },
        {
          q: 'Amb quina freqüència cal desbrossar una finca?',
          a: 'Depèn del tipus de vegetació i de l\'ús de la finca, però com a referència general es recomana com a mínim un desbrossament anual, i dos en zones amb creixement ràpid de matoll o a prop de zones boscoses.',
        },
      ],
    },
    related: ['franja-incendios', 'residuos', 'tala'],
  },

  {
    id: 'tala',
    icon: 'Axe',
    slug: { es: 'tala-controlada-arboles-girona', ca: 'tala-controlada-arbres-girona' },
    title: {
      es: 'Tala controlada de árboles en Girona',
      ca: 'Tala controlada d\'arbres a Girona',
    },
    shortTitle: { es: 'Tala controlada de árboles', ca: 'Tala controlada d\'arbres' },
    metaDescription: {
      es: 'Tala controlada y segura de árboles en Girona: apeo dirigido, desmontaje en altura y retirada de troncos. Equipo certificado y seguro de responsabilidad civil.',
      ca: 'Tala controlada i segura d\'arbres a Girona: apeament dirigit, desmuntatge en alçada i retirada de troncs. Equip certificat i assegurança de responsabilitat civil.',
    },
    cardSummary: {
      es: 'Talamos árboles de forma segura y controlada, incluso en espacios reducidos o junto a edificaciones.',
      ca: 'Talem arbres de manera segura i controlada, fins i tot en espais reduïts o al costat d\'edificacions.',
    },
    aeoAnswer: {
      es: 'En RY Forest realizamos la tala controlada de árboles en fincas, jardines y terrenos forestales de toda la provincia de Girona. Trabajamos con técnicas de apeo dirigido y desmontaje en altura para talar de forma segura junto a viviendas, líneas eléctricas o zonas de difícil acceso.',
      ca: 'A RY Forest fem la tala controlada d\'arbres en finques, jardins i terrenys forestals de tota la província de Girona. Treballem amb tècniques d\'apeament dirigit i desmuntatge en alçada per talar de manera segura al costat d\'habitatges, línies elèctriques o zones de difícil accés.',
    },
    sections: {
      es: [
        {
          heading: 'Cuándo es necesaria una tala controlada',
          list: [
            'Árboles secos, enfermos o con riesgo de caída',
            'Ejemplares que afectan a la estructura de una vivienda o instalación',
            'Arbolado que dificulta la franja de prevención de incendios',
            'Talas de aprovechamiento forestal o de aclareo de masas arboladas',
          ],
        },
        {
          heading: 'Cómo trabajamos: apeo dirigido y desmontaje en altura',
          paragraphs: [
            'Cuando el árbol tiene espacio libre alrededor, aplicamos apeo dirigido para controlar la dirección de caída. En espacios reducidos, junto a tejados, muros o tendidos eléctricos, desmontamos el árbol por secciones desde arriba, con técnicas de trabajo en altura y cuerdas certificadas.',
          ],
        },
        {
          heading: 'Retirada de troncos y gestión de la madera',
          paragraphs: [
            'Trituramos ramas y restos menores, y gestionamos el tronco según lo que necesites: retirada completa, corte en leña o aprovechamiento como biomasa.',
          ],
        },
        {
          heading: 'Seguridad en cada tala',
          list: [
            'Equipo de protección individual homologado',
            'Señalización y acordonamiento de la zona de trabajo',
            'Personal con formación específica en tala y trabajos en altura',
            'Trabajos cubiertos por seguro de responsabilidad civil',
          ],
        },
      ],
      ca: [
        {
          heading: 'Quan és necessària una tala controlada',
          list: [
            'Arbres secs, malalts o amb risc de caiguda',
            'Exemplars que afecten l\'estructura d\'un habitatge o instal·lació',
            'Arbrat que dificulta la franja de prevenció d\'incendis',
            'Tales d\'aprofitament forestal o d\'aclarida de masses arbrades',
          ],
        },
        {
          heading: 'Com treballem: apeament dirigit i desmuntatge en alçada',
          paragraphs: [
            'Quan l\'arbre té espai lliure al voltant, apliquem apeament dirigit per controlar la direcció de caiguda. En espais reduïts, al costat de teulades, murs o línies elèctriques, desmuntem l\'arbre per seccions des de dalt, amb tècniques de treball en alçada i cordes certificades.',
          ],
        },
        {
          heading: 'Retirada de troncs i gestió de la fusta',
          paragraphs: [
            'Triturem branques i restes menors, i gestionem el tronc segons el que necessitis: retirada completa, tall en llenya o aprofitament com a biomassa.',
          ],
        },
        {
          heading: 'Seguretat en cada tala',
          list: [
            'Equip de protecció individual homologat',
            'Senyalització i acordonament de la zona de treball',
            'Personal amb formació específica en tala i treballs en alçada',
            'Treballs coberts per assegurança de responsabilitat civil',
          ],
        },
      ],
    },
    normativa: {
      es: {
        heading: '¿Necesito permiso para talar un árbol en Girona?',
        paragraphs: [
          'Depende del municipio, del tipo de árbol y de si está en suelo urbano o forestal: algunas talas requieren comunicación previa o autorización del ayuntamiento o del Departament d\'Acció Climàtica de la Generalitat, especialmente si el ejemplar está catalogado o protegido.',
          'Te ayudamos a identificar qué trámite corresponde a tu caso antes de iniciar la tala.',
        ],
      },
      ca: {
        heading: 'Necessito permís per talar un arbre a Girona?',
        paragraphs: [
          'Depèn del municipi, del tipus d\'arbre i de si és en sòl urbà o forestal: algunes tales requereixen comunicació prèvia o autorització de l\'ajuntament o del Departament d\'Acció Climàtica de la Generalitat, especialment si l\'exemplar està catalogat o protegit.',
          'T\'ajudem a identificar quin tràmit correspon al teu cas abans d\'iniciar la tala.',
        ],
      },
    },
    pricing: {
      es: {
        heading: 'Precio orientativo de la tala de árboles',
        paragraphs: [
          'El precio varía según la altura y el diámetro del árbol, su ubicación (espacio abierto o junto a edificaciones), la dificultad de acceso y si se necesita desmontaje por secciones. Visitamos la finca y damos un presupuesto cerrado antes de trabajar.',
        ],
      },
      ca: {
        heading: 'Preu orientatiu de la tala d\'arbres',
        paragraphs: [
          'El preu varia segons l\'alçada i el diàmetre de l\'arbre, la seva ubicació (espai obert o al costat d\'edificacions), la dificultat d\'accés i si cal desmuntatge per seccions. Visitem la finca i donem un pressupost tancat abans de treballar.',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Es peligroso talar un árbol grande cerca de mi casa?',
          a: 'Sin la técnica adecuada, sí. Por eso usamos desmontaje por secciones y cuerdas de trabajo en altura, que permiten retirar el árbol pieza a pieza de forma controlada, sin poner en riesgo la vivienda ni las instalaciones cercanas.',
        },
        {
          q: '¿Qué documentación necesito para talar un árbol en mi propiedad?',
          a: 'En muchos casos basta con la titularidad de la finca, pero si el árbol está en suelo forestal, es de una especie protegida o afecta a zonas comunes, puede requerirse autorización municipal o de la Generalitat. Te lo confirmamos antes de presupuestar.',
        },
        {
          q: '¿Qué hacéis con el tronco y las ramas tras la tala?',
          a: 'Trituramos ramas y restos finos para su aprovechamiento como biomasa, y según lo que decidas, retiramos el tronco, lo cortamos en leña o lo dejamos apilado en la finca.',
        },
        {
          q: '¿Talan árboles junto a líneas eléctricas o tejados?',
          a: 'Sí, es una de nuestras especialidades. Usamos desmontaje dirigido en altura para trabajar con seguridad cerca de tendidos eléctricos, tejados, muros o piscinas.',
        },
      ],
      ca: [
        {
          q: 'És perillós talar un arbre gran a prop de casa meva?',
          a: 'Sense la tècnica adequada, sí. Per això fem servir desmuntatge per seccions i cordes de treball en alçada, que permeten retirar l\'arbre peça a peça de manera controlada, sense posar en risc l\'habitatge ni les instal·lacions properes.',
        },
        {
          q: 'Quina documentació necessito per talar un arbre a la meva propietat?',
          a: 'En molts casos n\'hi ha prou amb la titularitat de la finca, però si l\'arbre és en sòl forestal, és d\'una espècie protegida o afecta zones comunes, pot caldre autorització municipal o de la Generalitat. T\'ho confirmem abans de pressupostar.',
        },
        {
          q: 'Què feu amb el tronc i les branques després de la tala?',
          a: 'Triturem branques i restes fines per aprofitar-les com a biomassa, i segons el que decideixis, retirem el tronc, el tallem en llenya o el deixem apilat a la finca.',
        },
        {
          q: 'Taleu arbres al costat de línies elèctriques o teulades?',
          a: 'Sí, és una de les nostres especialitats. Fem servir desmuntatge dirigit en alçada per treballar amb seguretat a prop de línies elèctriques, teulades, murs o piscines.',
        },
      ],
    },
    related: ['poda', 'residuos', 'franja-incendios'],
  },

  {
    id: 'poda',
    icon: 'Scissors',
    slug: { es: 'poda-arboles-altura-girona', ca: 'esporga-arbres-alcada-girona' },
    title: {
      es: 'Poda de árboles en altura en Girona',
      ca: 'Esporga d\'arbres en alçada a Girona',
    },
    shortTitle: { es: 'Poda de árboles en altura', ca: 'Esporga d\'arbres en alçada' },
    metaDescription: {
      es: 'Poda de formación, seguridad y sanitaria de árboles en Girona, incluida poda en altura con técnicas de trepa. Cuidamos la salud y forma de tus árboles.',
      ca: 'Esporga de formació, seguretat i sanitària d\'arbres a Girona, inclosa esporga en alçada amb tècniques de grimpada. Cuidem la salut i la forma dels teus arbres.',
    },
    cardSummary: {
      es: 'Poda de formación, seguridad y sanitaria, también en altura, para árboles sanos y seguros.',
      ca: 'Esporga de formació, seguretat i sanitària, també en alçada, per a arbres sans i segurs.',
    },
    aeoAnswer: {
      es: 'En RY Forest podamos árboles en Girona con criterios de formación, seguridad y sanidad vegetal. Realizamos podas en altura con técnicas de trepa y cuerdas certificadas, cuidando la estructura y la salud del árbol a largo plazo, no solo su aspecto puntual.',
      ca: 'A RY Forest esporguem arbres a Girona amb criteris de formació, seguretat i sanitat vegetal. Fem esporgues en alçada amb tècniques de grimpada i cordes certificades, tenint cura de l\'estructura i la salut de l\'arbre a llarg termini, no només el seu aspecte puntual.',
    },
    sections: {
      es: [
        {
          heading: 'Tipos de poda que realizamos',
          subsections: [
            {
              heading: 'Poda de formación',
              paragraphs: ['Se aplica a árboles jóvenes para guiar su crecimiento y evitar problemas estructurales futuros.'],
            },
            {
              heading: 'Poda de seguridad',
              paragraphs: ['Elimina ramas secas, mal ancladas o en riesgo de caída sobre viviendas, viales o zonas de paso.'],
            },
            {
              heading: 'Poda sanitaria',
              paragraphs: ['Retira madera enferma o afectada por plagas para frenar su propagación y mejorar la salud del árbol.'],
            },
          ],
        },
        {
          heading: 'Poda en altura con técnicas de trepa',
          paragraphs: [
            'Para ejemplares grandes o de difícil acceso trabajamos con técnicas de trepa y cuerdas certificadas, sin necesidad de dañar el terreno con maquinaria pesada. Es la técnica más respetuosa con jardines, céspedes y zonas ajardinadas.',
          ],
        },
        {
          heading: 'Cuándo podar cada tipo de árbol',
          paragraphs: [
            'La época de poda influye en la salud del árbol: la mayoría de especies caducifolias se podan en reposo vegetativo (otoño-invierno), mientras que la poda sanitaria puede realizarse en cualquier momento si hay riesgo real.',
          ],
        },
      ],
      ca: [
        {
          heading: 'Tipus d\'esporga que fem',
          subsections: [
            {
              heading: 'Esporga de formació',
              paragraphs: ['S\'aplica a arbres joves per guiar el seu creixement i evitar problemes estructurals futurs.'],
            },
            {
              heading: 'Esporga de seguretat',
              paragraphs: ['Elimina branques seques, mal ancorades o amb risc de caiguda sobre habitatges, vials o zones de pas.'],
            },
            {
              heading: 'Esporga sanitària',
              paragraphs: ['Retira fusta malalta o afectada per plagues per frenar-ne la propagació i millorar la salut de l\'arbre.'],
            },
          ],
        },
        {
          heading: 'Esporga en alçada amb tècniques de grimpada',
          paragraphs: [
            'Per a exemplars grans o de difícil accés treballem amb tècniques de grimpada i cordes certificades, sense necessitat de malmetre el terreny amb maquinària pesada. És la tècnica més respectuosa amb jardins, gespes i zones enjardinades.',
          ],
        },
        {
          heading: 'Quan esporgar cada tipus d\'arbre',
          paragraphs: [
            'L\'època d\'esporga influeix en la salut de l\'arbre: la majoria d\'espècies caducifòlies s\'esporguen en repòs vegetatiu (tardor-hivern), mentre que l\'esporga sanitària es pot fer en qualsevol moment si hi ha risc real.',
          ],
        },
      ],
    },
    pricing: {
      es: {
        heading: 'Precio orientativo de la poda de árboles',
        paragraphs: [
          'El precio depende del número de árboles, su altura, especie y si requieren técnicas de trepa. Presupuestamos por árbol o por jornada cuando son varios ejemplares en la misma finca.',
        ],
      },
      ca: {
        heading: 'Preu orientatiu de l\'esporga d\'arbres',
        paragraphs: [
          'El preu depèn del nombre d\'arbres, la seva alçada, espècie i si requereixen tècniques de grimpada. Pressupostem per arbre o per jornada quan són diversos exemplars a la mateixa finca.',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Cuál es la mejor época para podar árboles en Girona?',
          a: 'En general, la mejor época es el reposo vegetativo, entre finales de otoño e invierno, aunque depende de la especie. La poda sanitaria de ramas peligrosas puede hacerse en cualquier momento del año.',
        },
        {
          q: '¿Qué diferencia hay entre poda de formación, seguridad y sanitaria?',
          a: 'La poda de formación guía el crecimiento de árboles jóvenes; la de seguridad elimina ramas con riesgo de caída; y la sanitaria retira madera enferma o con plagas para proteger la salud del árbol.',
        },
        {
          q: '¿Podáis árboles muy altos o de difícil acceso?',
          a: 'Sí, trabajamos con técnicas de trepa y cuerdas de trabajo en altura, certificadas, que nos permiten acceder a la copa de árboles grandes sin dañar el jardín ni necesitar maquinaria pesada.',
        },
        {
          q: '¿Con qué frecuencia hay que podar un árbol?',
          a: 'Depende de la especie y su ubicación, pero como orientación general, una poda de mantenimiento cada 2-3 años es habitual para la mayoría de árboles ornamentales y frutales.',
        },
      ],
      ca: [
        {
          q: 'Quina és la millor època per esporgar arbres a Girona?',
          a: 'En general, la millor època és el repòs vegetatiu, entre finals de tardor i hivern, tot i que depèn de l\'espècie. L\'esporga sanitària de branques perilloses es pot fer en qualsevol moment de l\'any.',
        },
        {
          q: 'Quina diferència hi ha entre esporga de formació, seguretat i sanitària?',
          a: 'L\'esporga de formació guia el creixement d\'arbres joves; la de seguretat elimina branques amb risc de caiguda; i la sanitària retira fusta malalta o amb plagues per protegir la salut de l\'arbre.',
        },
        {
          q: 'Esporgueu arbres molt alts o de difícil accés?',
          a: 'Sí, treballem amb tècniques de grimpada i cordes de treball en alçada, certificades, que ens permeten accedir a la capçada d\'arbres grans sense malmetre el jardí ni necessitar maquinària pesada.',
        },
        {
          q: 'Amb quina freqüència cal esporgar un arbre?',
          a: 'Depèn de l\'espècie i la seva ubicació, però com a orientació general, una esporga de manteniment cada 2-3 anys és habitual per a la majoria d\'arbres ornamentals i fruiters.',
        },
      ],
    },
    related: ['tala', 'jardines'],
  },

  {
    id: 'franja-incendios',
    icon: 'Flame',
    slug: { es: 'franja-prevencion-incendios-girona', ca: 'franja-prevencio-incendis-girona' },
    title: {
      es: 'Franja de prevención de incendios en Girona',
      ca: 'Franja de prevenció d\'incendis a Girona',
    },
    shortTitle: { es: 'Franja de prevención de incendios', ca: 'Franja de prevenció d\'incendis' },
    metaDescription: {
      es: 'Franja perimetral de prevención de incendios en Girona conforme a la normativa de la Generalitat de Catalunya. Medición, ejecución y certificado del trabajo.',
      ca: 'Franja perimetral de prevenció d\'incendis a Girona d\'acord amb la normativa de la Generalitat de Catalunya. Mesurament, execució i certificat de la feina.',
    },
    cardSummary: {
      es: 'Ejecutamos la franja perimetral obligatoria alrededor de viviendas y urbanizaciones, según normativa.',
      ca: 'Executem la franja perimetral obligatòria al voltant d\'habitatges i urbanitzacions, segons normativa.',
    },
    aeoAnswer: {
      es: 'En RY Forest ejecutamos la franja de prevención de incendios alrededor de viviendas, urbanizaciones y fincas en la provincia de Girona, cumpliendo la normativa de la Generalitat de Catalunya. Medimos la franja obligatoria, desbrozamos y aclaramos el arbolado, y podemos emitir un certificado del trabajo realizado.',
      ca: 'A RY Forest executem la franja de prevenció d\'incendis al voltant d\'habitatges, urbanitzacions i finques a la província de Girona, complint la normativa de la Generalitat de Catalunya. Mesurem la franja obligatòria, desbrossem i aclarim l\'arbrat, i podem emetre un certificat de la feina feta.',
    },
    sections: {
      es: [
        {
          heading: 'Qué es la franja de prevención de incendios',
          paragraphs: [
            'Es la banda de terreno alrededor de una edificación, urbanización o núcleo de población en la que se debe reducir la vegetación para dificultar la propagación de un incendio forestal. En Catalunya, su anchura habitual es de 25 metros, aunque puede variar según el planeamiento municipal.',
          ],
        },
        {
          heading: 'Cómo ejecutamos la franja perimetral',
          list: [
            'Medición exacta de la franja según la normativa aplicable a tu municipio',
            'Desbroce del sotobosque y la vegetación baja',
            'Aclareo y poda del arbolado para aumentar la distancia entre copas',
            'Retirada o triturado de los restos vegetales generados',
            'Certificado o informe del trabajo realizado, si lo necesitas para el ayuntamiento',
          ],
        },
        {
          heading: 'A quién afecta esta obligación',
          list: [
            'Propietarios de viviendas unifamiliares en zonas de urbanización con masa forestal cercana',
            'Comunidades de vecinos y urbanizaciones enteras',
            'Naves y polígonos industriales lindantes con terreno forestal',
            'Ayuntamientos, en las vías de acceso a núcleos de población',
          ],
        },
      ],
      ca: [
        {
          heading: 'Què és la franja de prevenció d\'incendis',
          paragraphs: [
            'És la banda de terreny al voltant d\'una edificació, urbanització o nucli de població en què s\'ha de reduir la vegetació per dificultar la propagació d\'un incendi forestal. A Catalunya, l\'amplada habitual és de 25 metres, tot i que pot variar segons el planejament municipal.',
          ],
        },
        {
          heading: 'Com executem la franja perimetral',
          list: [
            'Mesurament exacte de la franja segons la normativa aplicable al teu municipi',
            'Desbrossament del sotabosc i la vegetació baixa',
            'Aclarida i esporga de l\'arbrat per augmentar la distància entre capçades',
            'Retirada o triturat de les restes vegetals generades',
            'Certificat o informe de la feina feta, si el necessites per a l\'ajuntament',
          ],
        },
        {
          heading: 'A qui afecta aquesta obligació',
          list: [
            'Propietaris d\'habitatges unifamiliars en zones d\'urbanització amb massa forestal propera',
            'Comunitats de veïns i urbanitzacions senceres',
            'Naus i polígons industrials tocant a terreny forestal',
            'Ajuntaments, a les vies d\'accés a nuclis de població',
          ],
        },
      ],
    },
    normativa: {
      es: {
        heading: 'Normativa de la Generalitat de Catalunya',
        paragraphs: [
          'La Llei 5/2003 y sus desarrollos posteriores obligan a mantener una franja perimetral libre de vegetación de riesgo alrededor de urbanizaciones y edificaciones aisladas situadas en terreno forestal o a menos de 500 metros de él. El incumplimiento puede conllevar requerimientos y sanciones del ayuntamiento o de la Generalitat.',
          'RY Forest conoce los requisitos específicos de los municipios de la provincia de Girona y te ayuda a cumplir con la anchura, el tratamiento de la vegetación y la documentación exigida.',
        ],
      },
      ca: {
        heading: 'Normativa de la Generalitat de Catalunya',
        paragraphs: [
          'La Llei 5/2003 i els seus desenvolupaments posteriors obliguen a mantenir una franja perimetral lliure de vegetació de risc al voltant d\'urbanitzacions i edificacions aïllades situades en terreny forestal o a menys de 500 metres. L\'incompliment pot comportar requeriments i sancions de l\'ajuntament o de la Generalitat.',
          'RY Forest coneix els requisits específics dels municipis de la província de Girona i t\'ajuda a complir l\'amplada, el tractament de la vegetació i la documentació exigida.',
        ],
      },
    },
    pricing: {
      es: {
        heading: 'Precio orientativo de la franja de incendios',
        paragraphs: [
          'El coste depende de los metros lineales y la anchura de la franja, la densidad de vegetación y la pendiente del terreno. En comunidades de vecinos solemos ofrecer un presupuesto conjunto para toda la urbanización.',
        ],
      },
      ca: {
        heading: 'Preu orientatiu de la franja d\'incendis',
        paragraphs: [
          'El cost depèn dels metres lineals i l\'amplada de la franja, la densitat de vegetació i el pendent del terreny. En comunitats de veïns solem oferir un pressupost conjunt per a tota la urbanització.',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Cuántos metros debe tener la franja de prevención de incendios?',
          a: 'La anchura habitual en Catalunya es de 25 metros alrededor de la edificación o urbanización, aunque el planeamiento municipal puede fijar una distancia distinta. Comprobamos el requisito exacto de tu municipio antes de ejecutar el trabajo.',
        },
        {
          q: '¿Ofrecéis certificado de cumplimiento de la franja de incendios?',
          a: 'Sí, al finalizar el trabajo podemos entregarte un informe o certificado que acredite que la franja se ha ejecutado conforme a la normativa, útil para presentar ante el ayuntamiento si te lo requieren.',
        },
        {
          q: '¿Qué pasa si no hago la franja de prevención de incendios?',
          a: 'Puedes recibir un requerimiento del ayuntamiento o de la Generalitat con plazo de subsanación y, si no se ejecuta, sanciones económicas. Además, aumenta de forma real el riesgo de que un incendio forestal alcance la vivienda.',
        },
        {
          q: '¿Trabajáis franjas de prevención para comunidades enteras?',
          a: 'Sí, es habitual coordinar el trabajo con juntas de comunidades de propietarios o urbanizaciones completas, presupuestando el conjunto de parcelas de forma agrupada.',
        },
      ],
      ca: [
        {
          q: 'Quants metres ha de tenir la franja de prevenció d\'incendis?',
          a: 'L\'amplada habitual a Catalunya és de 25 metres al voltant de l\'edificació o urbanització, tot i que el planejament municipal pot fixar una distància diferent. Comprovem el requisit exacte del teu municipi abans d\'executar la feina.',
        },
        {
          q: 'Oferiu certificat de compliment de la franja d\'incendis?',
          a: 'Sí, en acabar la feina et podem lliurar un informe o certificat que acrediti que la franja s\'ha executat d\'acord amb la normativa, útil per presentar a l\'ajuntament si te\'l requereixen.',
        },
        {
          q: 'Què passa si no faig la franja de prevenció d\'incendis?',
          a: 'Pots rebre un requeriment de l\'ajuntament o de la Generalitat amb termini d\'esmena i, si no s\'executa, sancions econòmiques. A més, augmenta de manera real el risc que un incendi forestal arribi a l\'habitatge.',
        },
        {
          q: 'Treballeu franges de prevenció per a comunitats senceres?',
          a: 'Sí, és habitual coordinar la feina amb juntes de comunitats de propietaris o urbanitzacions completes, pressupostant el conjunt de parcel·les de manera agrupada.',
        },
      ],
    },
    related: ['desbroce', 'residuos', 'ayuntamientos'],
  },

  {
    id: 'jardines',
    icon: 'Sprout',
    slug: { es: 'mantenimiento-jardines-zonas-verdes-girona', ca: 'manteniment-jardins-zones-verdes-girona' },
    title: {
      es: 'Mantenimiento de jardines y zonas verdes en Girona',
      ca: 'Manteniment de jardins i zones verdes a Girona',
    },
    shortTitle: { es: 'Mantenimiento de jardines', ca: 'Manteniment de jardins' },
    metaDescription: {
      es: 'Mantenimiento de jardines y zonas verdes en Girona: siega de césped, poda de setos, riego y cuidado integral. Para particulares, comunidades y empresas.',
      ca: 'Manteniment de jardins i zones verdes a Girona: sega de gespa, esporga de tanques, reg i cura integral. Per a particulars, comunitats i empreses.',
    },
    cardSummary: {
      es: 'Cuidamos tu jardín o zona verde todo el año: césped, setos, plantas y sistemas de riego.',
      ca: 'Cuidem el teu jardí o zona verda tot l\'any: gespa, tanques, plantes i sistemes de reg.',
    },
    aeoAnswer: {
      es: 'En RY Forest ofrecemos mantenimiento integral de jardines y zonas verdes en Girona: siega de césped, poda de setos y arbustos, control de plagas, riego y cuidado estacional. Trabajamos con particulares, comunidades de vecinos, empresas y polígonos industriales de toda la provincia.',
      ca: 'A RY Forest oferim manteniment integral de jardins i zones verdes a Girona: sega de gespa, esporga de tanques i arbustos, control de plagues, reg i cura estacional. Treballem amb particulars, comunitats de veïns, empreses i polígons industrials de tota la província.',
    },
    sections: {
      es: [
        {
          heading: 'Qué incluye el mantenimiento de jardín',
          list: [
            'Siega y escarificado de césped',
            'Poda de setos, arbustos y plantas ornamentales',
            'Abonado y tratamiento fitosanitario básico',
            'Revisión y ajuste de sistemas de riego',
            'Limpieza de hojas y restos vegetales por temporada',
          ],
        },
        {
          heading: 'Mantenimiento puntual o contrato periódico',
          paragraphs: [
            'Ofrecemos tanto trabajos puntuales (una limpieza a fondo o una poda concreta) como contratos de mantenimiento periódico, con visitas mensuales o según la temporada, ideales para comunidades de vecinos y empresas.',
          ],
        },
        {
          heading: 'Zonas verdes de empresas y polígonos industriales',
          paragraphs: [
            'Mantenemos las zonas ajardinadas y los espacios verdes de naves, oficinas y polígonos industriales de la provincia de Girona, con presupuestos anuales adaptados al tamaño de la parcela.',
          ],
        },
      ],
      ca: [
        {
          heading: 'Què inclou el manteniment de jardí',
          list: [
            'Sega i escarificat de gespa',
            'Esporga de tanques, arbustos i plantes ornamentals',
            'Adobat i tractament fitosanitari bàsic',
            'Revisió i ajust de sistemes de reg',
            'Neteja de fulles i restes vegetals per temporada',
          ],
        },
        {
          heading: 'Manteniment puntual o contracte periòdic',
          paragraphs: [
            'Oferim tant treballs puntuals (una neteja a fons o una esporga concreta) com contractes de manteniment periòdic, amb visites mensuals o segons la temporada, ideals per a comunitats de veïns i empreses.',
          ],
        },
        {
          heading: 'Zones verdes d\'empreses i polígons industrials',
          paragraphs: [
            'Mantenim les zones enjardinades i els espais verds de naus, oficines i polígons industrials de la província de Girona, amb pressupostos anuals adaptats a la mida de la parcel·la.',
          ],
        },
      ],
    },
    pricing: {
      es: {
        heading: 'Precio orientativo del mantenimiento de jardines',
        paragraphs: [
          'El precio se calcula según la superficie, la frecuencia de las visitas y los servicios incluidos (siega, riego, poda de setos, etc.). Ofrecemos tarifas mensuales cerradas para contratos de mantenimiento continuado.',
        ],
      },
      ca: {
        heading: 'Preu orientatiu del manteniment de jardins',
        paragraphs: [
          'El preu es calcula segons la superfície, la freqüència de les visites i els serveis inclosos (sega, reg, esporga de tanques, etc.). Oferim tarifes mensuals tancades per a contractes de manteniment continuat.',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Hacéis mantenimiento puntual o solo contratos anuales?',
          a: 'Ambas opciones. Puedes solicitar un servicio puntual (una limpieza o poda concreta) o contratar un mantenimiento periódico con visitas programadas durante todo el año.',
        },
        {
          q: '¿Trabajáis con comunidades de vecinos?',
          a: 'Sí, gestionamos el mantenimiento de zonas comunes ajardinadas de urbanizaciones y comunidades de propietarios, coordinando el trabajo directamente con el administrador de fincas si lo prefieres.',
        },
        {
          q: '¿Revisáis los sistemas de riego automático?',
          a: 'Sí, incluimos la revisión, el ajuste y pequeñas reparaciones de sistemas de riego dentro del mantenimiento periódico, para asegurar un uso eficiente del agua.',
        },
      ],
      ca: [
        {
          q: 'Feu manteniment puntual o només contractes anuals?',
          a: 'Les dues opcions. Pots demanar un servei puntual (una neteja o esporga concreta) o contractar un manteniment periòdic amb visites programades durant tot l\'any.',
        },
        {
          q: 'Treballeu amb comunitats de veïns?',
          a: 'Sí, gestionem el manteniment de zones comunes enjardinades d\'urbanitzacions i comunitats de propietaris, coordinant la feina directament amb l\'administrador de finques si ho prefereixes.',
        },
        {
          q: 'Reviseu els sistemes de reg automàtic?',
          a: 'Sí, incloem la revisió, l\'ajust i petites reparacions de sistemes de reg dins el manteniment periòdic, per assegurar un ús eficient de l\'aigua.',
        },
      ],
    },
    related: ['poda', 'paisajismo', 'vallados'],
  },

  {
    id: 'vallados',
    icon: 'Fence',
    slug: { es: 'vallados-cerramientos-rurales-girona', ca: 'tanques-tancaments-rurals-girona' },
    title: {
      es: 'Vallados y cerramientos rurales en Girona',
      ca: 'Tanques i tancaments rurals a Girona',
    },
    shortTitle: { es: 'Vallados y cerramientos rurales', ca: 'Tanques i tancaments rurals' },
    metaDescription: {
      es: 'Instalación de vallados y cerramientos rurales y forestales en Girona: cinegéticos, ganaderos y perimetrales. Materiales resistentes y montaje profesional.',
      ca: 'Instal·lació de tanques i tancaments rurals i forestals a Girona: cinegètics, ramaders i perimetrals. Materials resistents i muntatge professional.',
    },
    cardSummary: {
      es: 'Instalamos vallados perimetrales, cinegéticos y ganaderos adaptados a cada finca y terreno.',
      ca: 'Instal·lem tanques perimetrals, cinegètiques i ramaderes adaptades a cada finca i terreny.',
    },
    aeoAnswer: {
      es: 'En RY Forest instalamos vallados y cerramientos rurales y forestales en fincas de la provincia de Girona: cerramientos cinegéticos, ganaderos y perimetrales de seguridad. Adaptamos el material y la altura de la valla al terreno, la normativa y el uso que se le vaya a dar.',
      ca: 'A RY Forest instal·lem tanques i tancaments rurals i forestals en finques de la província de Girona: tancaments cinegètics, ramaders i perimetrals de seguretat. Adaptem el material i l\'alçada de la tanca al terreny, la normativa i l\'ús que se li vulgui donar.',
    },
    sections: {
      es: [
        {
          heading: 'Tipos de vallado que instalamos',
          list: [
            'Vallado cinegético para control de fauna salvaje (jabalí, corzo)',
            'Cerramiento ganadero para fincas con animales',
            'Vallado perimetral de seguridad para fincas y urbanizaciones',
            'Puertas de acceso y cierres para caminos privados',
          ],
        },
        {
          heading: 'Cómo trabajamos la instalación',
          paragraphs: [
            'Estudiamos el desnivel y el tipo de terreno, clavamos los postes con la profundidad adecuada y tensamos la malla o el material elegido para asegurar la durabilidad del cerramiento frente al viento y la fauna.',
          ],
        },
      ],
      ca: [
        {
          heading: 'Tipus de tanca que instal·lem',
          list: [
            'Tanca cinegètica per al control de fauna salvatge (senglar, cabirol)',
            'Tancament ramader per a finques amb animals',
            'Tanca perimetral de seguretat per a finques i urbanitzacions',
            'Portes d\'accés i tancaments per a camins privats',
          ],
        },
        {
          heading: 'Com treballem la instal·lació',
          paragraphs: [
            'Estudiem el desnivell i el tipus de terreny, clavem els pals amb la profunditat adequada i tensem la malla o el material triat per assegurar la durabilitat del tancament davant el vent i la fauna.',
          ],
        },
      ],
    },
    pricing: {
      es: {
        heading: 'Precio orientativo del vallado rural',
        paragraphs: [
          'El precio se calcula por metro lineal, según el tipo de malla o material, la altura de la valla y la dificultad del terreno (desnivel, pedregosidad, accesos).',
        ],
      },
      ca: {
        heading: 'Preu orientatiu de la tanca rural',
        paragraphs: [
          'El preu es calcula per metre lineal, segons el tipus de malla o material, l\'alçada de la tanca i la dificultat del terreny (desnivell, pedregositat, accessos).',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Qué diferencia hay entre un vallado cinegético y uno ganadero?',
          a: 'El vallado cinegético está pensado para impedir el paso de fauna salvaje como jabalíes, con malla de mayor altura y resistencia. El ganadero se adapta al tipo de animal doméstico que se quiera contener, con alturas y materiales distintos.',
        },
        {
          q: '¿Necesito permiso para vallar mi finca en Girona?',
          a: 'Depende de la ubicación y del tipo de cerramiento: en suelo urbano suele requerir licencia municipal, mientras que en suelo rústico las condiciones varían según el ayuntamiento. Te asesoramos antes de instalar el vallado.',
        },
      ],
      ca: [
        {
          q: 'Quina diferència hi ha entre una tanca cinegètica i una de ramadera?',
          a: 'La tanca cinegètica està pensada per impedir el pas de fauna salvatge com senglars, amb malla de més alçada i resistència. La ramadera s\'adapta al tipus d\'animal domèstic que es vulgui contenir, amb alçades i materials diferents.',
        },
        {
          q: 'Necessito permís per tancar la meva finca a Girona?',
          a: 'Depèn de la ubicació i del tipus de tancament: en sòl urbà sol requerir llicència municipal, mentre que en sòl rústic les condicions varien segons l\'ajuntament. T\'assessorem abans d\'instal·lar la tanca.',
        },
      ],
    },
    related: ['jardines', 'desbroce'],
  },

  {
    id: 'residuos',
    icon: 'Recycle',
    slug: { es: 'gestion-residuos-vegetales-biomasa-girona', ca: 'gestio-residus-vegetals-biomassa-girona' },
    title: {
      es: 'Gestión de residuos vegetales y biomasa en Girona',
      ca: 'Gestió de residus vegetals i biomassa a Girona',
    },
    shortTitle: { es: 'Gestión de residuos vegetales', ca: 'Gestió de residus vegetals' },
    metaDescription: {
      es: 'Triturado, retirada y aprovechamiento de residuos vegetales y biomasa en Girona, alternativa segura y legal a la quema de restos.',
      ca: 'Triturat, retirada i aprofitament de residus vegetals i biomassa a Girona, alternativa segura i legal a la crema de restes.',
    },
    cardSummary: {
      es: 'Trituramos y retiramos los restos vegetales de tu finca, con opción de aprovechamiento como biomasa.',
      ca: 'Triturem i retirem les restes vegetals de la teva finca, amb opció d\'aprofitament com a biomassa.',
    },
    aeoAnswer: {
      es: 'En RY Forest gestionamos los residuos vegetales generados en desbroces, talas y podas en Girona: los trituramos in situ, los retiramos a punto autorizado o los aprovechamos como biomasa. Es una alternativa segura y legal a la quema de restos vegetales.',
      ca: 'A RY Forest gestionem els residus vegetals generats en desbrossaments, tales i esporgues a Girona: els triturem in situ, els retirem a punt autoritzat o els aprofitem com a biomassa. És una alternativa segura i legal a la crema de restes vegetals.',
    },
    sections: {
      es: [
        {
          heading: 'Qué hacemos con los restos vegetales',
          list: [
            'Triturado in situ para reducir el volumen y facilitar su descomposición o retirada',
            'Aprovechamiento como biomasa o astilla para calderas',
            'Retirada y transporte a gestor autorizado de residuos',
            'Uso como acolchado o abono natural en la propia finca, cuando es posible',
          ],
        },
        {
          heading: 'Por qué evitar la quema de restos vegetales',
          list: [
            'La quema agrícola y forestal está restringida o prohibida en buena parte del año por riesgo de incendio',
            'Genera contaminación y puede acarrear sanciones si no se cumplen los requisitos',
            'Triturar y aprovechar los restos es más seguro y sostenible',
          ],
        },
      ],
      ca: [
        {
          heading: 'Què fem amb les restes vegetals',
          list: [
            'Triturat in situ per reduir el volum i facilitar-ne la descomposició o retirada',
            'Aprofitament com a biomassa o estella per a calderes',
            'Retirada i transport a gestor autoritzat de residus',
            'Ús com a encoixinat o adob natural a la mateixa finca, quan és possible',
          ],
        },
        {
          heading: 'Per què evitar la crema de restes vegetals',
          list: [
            'La crema agrícola i forestal està restringida o prohibida bona part de l\'any per risc d\'incendi',
            'Genera contaminació i pot comportar sancions si no es compleixen els requisits',
            'Triturar i aprofitar les restes és més segur i sostenible',
          ],
        },
      ],
    },
    pricing: {
      es: {
        heading: 'Precio orientativo de la gestión de residuos',
        paragraphs: [
          'Normalmente se incluye dentro del presupuesto de desbroce, tala o poda, aunque también ofrecemos el servicio de triturado y retirada de forma independiente para grandes volúmenes de restos ya acumulados.',
        ],
      },
      ca: {
        heading: 'Preu orientatiu de la gestió de residus',
        paragraphs: [
          'Normalment s\'inclou dins el pressupost de desbrossament, tala o esporga, tot i que també oferim el servei de triturat i retirada de manera independent per a grans volums de restes ja acumulades.',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Puedo quemar los restos de poda en mi finca de Girona?',
          a: 'La quema de restos agrícolas y forestales está sujeta a restricciones estrictas, especialmente en época de riesgo de incendio, y en muchos casos requiere autorización previa. Triturar los restos evita este riesgo y es la opción que recomendamos.',
        },
        {
          q: '¿Qué se hace con la madera triturada?',
          a: 'Puede quedarse en la finca como acolchado o abono natural, o retirarse para su aprovechamiento como biomasa en calderas, según lo que prefieras.',
        },
      ],
      ca: [
        {
          q: 'Puc cremar les restes de poda a la meva finca de Girona?',
          a: 'La crema de restes agrícoles i forestals està subjecta a restriccions estrictes, especialment en època de risc d\'incendi, i en molts casos requereix autorització prèvia. Triturar les restes evita aquest risc i és l\'opció que recomanem.',
        },
        {
          q: 'Què es fa amb la fusta triturada?',
          a: 'Pot quedar-se a la finca com a encoixinat o adob natural, o retirar-se per al seu aprofitament com a biomassa en calderes, segons el que prefereixis.',
        },
      ],
    },
    related: ['desbroce', 'franja-incendios', 'tala'],
  },

  {
    id: 'paisajismo',
    icon: 'Leaf',
    slug: { es: 'paisajismo-replantacion-girona', ca: 'paisatgisme-replantacio-girona' },
    title: {
      es: 'Paisajismo y replantación en Girona',
      ca: 'Paisatgisme i replantació a Girona',
    },
    shortTitle: { es: 'Paisajismo y replantación', ca: 'Paisatgisme i replantació' },
    metaDescription: {
      es: 'Paisajismo básico y replantación de árboles y plantas autóctonas en Girona, tras un desbroce, tala o para recuperar zonas degradadas.',
      ca: 'Paisatgisme bàsic i replantació d\'arbres i plantes autòctones a Girona, després d\'un desbrossament, tala o per recuperar zones degradades.',
    },
    cardSummary: {
      es: 'Diseñamos y replantamos zonas verdes con especies adaptadas al clima y suelo de Girona.',
      ca: 'Dissenyem i replantem zones verdes amb espècies adaptades al clima i sòl de Girona.',
    },
    aeoAnswer: {
      es: 'En RY Forest ofrecemos paisajismo básico y replantación en Girona: diseñamos zonas verdes sencillas y replantamos árboles y plantas autóctonas tras una tala, un desbroce o para recuperar terrenos degradados, priorizando especies adaptadas al clima mediterráneo de la provincia.',
      ca: 'A RY Forest oferim paisatgisme bàsic i replantació a Girona: dissenyem zones verdes senzilles i replantem arbres i plantes autòctones després d\'una tala, un desbrossament o per recuperar terrenys degradats, prioritzant espècies adaptades al clima mediterrani de la província.',
    },
    sections: {
      es: [
        {
          heading: 'Servicios de paisajismo básico',
          list: [
            'Diseño sencillo de zonas verdes y jardines de nueva creación',
            'Selección de especies autóctonas y adaptadas al clima mediterráneo',
            'Preparación del terreno: nivelación, aporte de tierra vegetal',
            'Plantación e implantación de sistemas de riego básicos',
          ],
        },
        {
          heading: 'Replantación tras tala o desbroce',
          paragraphs: [
            'Cuando una tala o un desbroce dejan una zona desnuda, ofrecemos la replantación con especies forestales o arbustivas autóctonas, ayudando a recuperar el terreno y a fijar el suelo.',
          ],
        },
      ],
      ca: [
        {
          heading: 'Serveis de paisatgisme bàsic',
          list: [
            'Disseny senzill de zones verdes i jardins de nova creació',
            'Selecció d\'espècies autòctones i adaptades al clima mediterrani',
            'Preparació del terreny: anivellament, aportació de terra vegetal',
            'Plantació i implantació de sistemes de reg bàsics',
          ],
        },
        {
          heading: 'Replantació després de tala o desbrossament',
          paragraphs: [
            'Quan una tala o un desbrossament deixen una zona nua, oferim la replantació amb espècies forestals o arbustives autòctones, ajudant a recuperar el terreny i a fixar el sòl.',
          ],
        },
      ],
    },
    pricing: {
      es: {
        heading: 'Precio orientativo de paisajismo y replantación',
        paragraphs: [
          'Depende de la superficie, el número y tamaño de las plantas o árboles, y si se incluye sistema de riego. Presupuestamos cada proyecto de forma individual tras visitar la finca.',
        ],
      },
      ca: {
        heading: 'Preu orientatiu de paisatgisme i replantació',
        paragraphs: [
          'Depèn de la superfície, el nombre i la mida de les plantes o arbres, i si s\'inclou sistema de reg. Pressupostem cada projecte de manera individual després de visitar la finca.',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Qué especies recomendáis para replantar en Girona?',
          a: 'Priorizamos especies autóctonas y adaptadas al clima mediterráneo, como encinas, alcornoques, madroños o romero, que requieren menos riego y se integran mejor en el paisaje de la provincia.',
        },
        {
          q: '¿Hacéis diseño de jardines desde cero?',
          a: 'Sí, ofrecemos paisajismo básico para jardines de nueva creación: diseño sencillo, preparación del terreno, plantación y riego inicial.',
        },
      ],
      ca: [
        {
          q: 'Quines espècies recomaneu per replantar a Girona?',
          a: 'Prioritzem espècies autòctones i adaptades al clima mediterrani, com alzines, sureres, arboços o romaní, que requereixen menys reg i s\'integren millor en el paisatge de la província.',
        },
        {
          q: 'Feu disseny de jardins des de zero?',
          a: 'Sí, oferim paisatgisme bàsic per a jardins de nova creació: disseny senzill, preparació del terreny, plantació i reg inicial.',
        },
      ],
    },
    related: ['jardines', 'vallados'],
  },

  {
    id: 'ayuntamientos',
    icon: 'Building2',
    slug: {
      es: 'servicios-forestales-ayuntamientos-empresas-girona',
      ca: 'serveis-forestals-ajuntaments-empreses-girona',
    },
    title: {
      es: 'Servicios forestales para ayuntamientos y empresas en Girona',
      ca: 'Serveis forestals per a ajuntaments i empreses a Girona',
    },
    shortTitle: { es: 'Servicios para ayuntamientos y empresas', ca: 'Serveis per a ajuntaments i empreses' },
    metaDescription: {
      es: 'Servicios forestales para ayuntamientos, comunidades de montes y empresas en Girona: mantenimiento de vías, franjas y zonas verdes municipales.',
      ca: 'Serveis forestals per a ajuntaments, comunitats de muntanya i empreses a Girona: manteniment de vies, franges i zones verdes municipals.',
    },
    cardSummary: {
      es: 'Trabajamos con ayuntamientos, comunidades de montes y empresas en proyectos forestales de mayor escala.',
      ca: 'Treballem amb ajuntaments, comunitats de muntanya i empreses en projectes forestals de més escala.',
    },
    aeoAnswer: {
      es: 'En RY Forest prestamos servicios forestales a ayuntamientos, comunidades de montes y empresas de la provincia de Girona: mantenimiento de caminos y vías forestales, franjas de prevención de incendios municipales, gestión de zonas verdes públicas y trabajos forestales de mayor escala, con capacidad para licitaciones y contratos continuados.',
      ca: 'A RY Forest prestem serveis forestals a ajuntaments, comunitats de muntanya i empreses de la província de Girona: manteniment de camins i vies forestals, franges de prevenció d\'incendis municipals, gestió de zones verdes públiques i treballs forestals de més escala, amb capacitat per a licitacions i contractes continuats.',
    },
    sections: {
      es: [
        {
          heading: 'Servicios para administraciones públicas',
          list: [
            'Mantenimiento de caminos y pistas forestales municipales',
            'Ejecución de franjas de prevención de incendios en vías de acceso a núcleos de población',
            'Poda y tala de arbolado en vía pública y zonas verdes municipales',
            'Gestión forestal en montes de utilidad pública y comunidades de montes',
          ],
        },
        {
          heading: 'Servicios para empresas y polígonos industriales',
          list: [
            'Mantenimiento periódico de zonas verdes y perimetrales de naves industriales',
            'Desbroce y limpieza de solares y parcelas en propiedad de la empresa',
            'Cumplimiento de la normativa de prevención de incendios en instalaciones industriales',
          ],
        },
        {
          heading: 'Cómo trabajamos con administraciones y grandes clientes',
          paragraphs: [
            'Ofrecemos presupuestos detallados, capacidad para participar en procesos de contratación pública y disponibilidad para contratos de mantenimiento continuado a lo largo del año.',
          ],
        },
      ],
      ca: [
        {
          heading: 'Serveis per a administracions públiques',
          list: [
            'Manteniment de camins i pistes forestals municipals',
            'Execució de franges de prevenció d\'incendis a vies d\'accés a nuclis de població',
            'Esporga i tala d\'arbrat a la via pública i zones verdes municipals',
            'Gestió forestal en muntanyes d\'utilitat pública i comunitats de muntanya',
          ],
        },
        {
          heading: 'Serveis per a empreses i polígons industrials',
          list: [
            'Manteniment periòdic de zones verdes i perimetrals de naus industrials',
            'Desbrossament i neteja de solars i parcel·les propietat de l\'empresa',
            'Compliment de la normativa de prevenció d\'incendis en instal·lacions industrials',
          ],
        },
        {
          heading: 'Com treballem amb administracions i grans clients',
          paragraphs: [
            'Oferim pressupostos detallats, capacitat per participar en processos de contractació pública i disponibilitat per a contractes de manteniment continuat al llarg de l\'any.',
          ],
        },
      ],
    },
    pricing: {
      es: {
        heading: 'Presupuestos para administraciones y empresas',
        paragraphs: [
          'Elaboramos presupuestos detallados y ajustados a pliegos técnicos cuando se trata de contrataciones públicas, y ofrecemos tarifas anuales cerradas para contratos de mantenimiento continuado con empresas.',
        ],
      },
      ca: {
        heading: 'Pressupostos per a administracions i empreses',
        paragraphs: [
          'Elaborem pressupostos detallats i ajustats a plecs tècnics quan es tracta de contractacions públiques, i oferim tarifes anuals tancades per a contractes de manteniment continuat amb empreses.',
        ],
      },
    },
    faqs: {
      es: [
        {
          q: '¿Trabajáis con ayuntamientos de la provincia de Girona?',
          a: 'Sí, prestamos servicios de mantenimiento forestal, franjas de prevención de incendios y gestión de zonas verdes a ayuntamientos y entidades locales de toda la provincia, con capacidad para participar en licitaciones.',
        },
        {
          q: '¿Podéis encargaros del mantenimiento anual de un polígono industrial?',
          a: 'Sí, ofrecemos contratos de mantenimiento periódico para las zonas verdes, perimetrales y solares de polígonos industriales y parques empresariales.',
        },
      ],
      ca: [
        {
          q: 'Treballeu amb ajuntaments de la província de Girona?',
          a: 'Sí, prestem serveis de manteniment forestal, franges de prevenció d\'incendis i gestió de zones verdes a ajuntaments i entitats locals de tota la província, amb capacitat per participar en licitacions.',
        },
        {
          q: 'Us podeu encarregar del manteniment anual d\'un polígon industrial?',
          a: 'Sí, oferim contractes de manteniment periòdic per a les zones verdes, perimetrals i solars de polígons industrials i parcs empresarials.',
        },
      ],
    },
    related: ['franja-incendios', 'desbroce', 'residuos'],
  },
]

export function getServiceById(id: string) {
  return SERVICES.find((s) => s.id === id)
}

export function getServiceBySlug(lang: 'es' | 'ca', slug: string) {
  return SERVICES.find((s) => s.slug[lang] === slug)
}

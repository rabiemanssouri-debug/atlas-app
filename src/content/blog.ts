import type { BlogPost } from '@/types/marketing'

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'normativa-incendios',
    slug: {
      es: 'normativa-prevencion-incendios-cataluna-fincas-privadas',
      ca: 'normativa-prevencio-incendis-catalunya-finques-privades',
    },
    title: {
      es: 'Qué dice la normativa de prevención de incendios en Catalunya para fincas privadas',
      ca: 'Què diu la normativa de prevenció d\'incendis a Catalunya per a finques privades',
    },
    metaDescription: {
      es: 'Resumen claro de la normativa catalana de prevención de incendios forestales: franja perimetral, plazos y quién debe cumplirla en fincas privadas de Girona.',
      ca: 'Resum clar de la normativa catalana de prevenció d\'incendis forestals: franja perimetral, terminis i qui l\'ha de complir en finques privades de Girona.',
    },
    date: '2026-01-15',
    readingMinutes: 6,
    aeoAnswer: {
      es: 'La normativa catalana obliga a los propietarios de viviendas y urbanizaciones situadas en terreno forestal, o a menos de 500 metros de él, a mantener una franja perimetral de 25 metros libre de vegetación de riesgo. Su objetivo es dificultar que un incendio forestal alcance las edificaciones.',
      ca: 'La normativa catalana obliga els propietaris d\'habitatges i urbanitzacions situats en terreny forestal, o a menys de 500 metres, a mantenir una franja perimetral de 25 metres lliure de vegetació de risc. El seu objectiu és dificultar que un incendi forestal arribi a les edificacions.',
    },
    sections: {
      es: [
        {
          heading: '¿A quién obliga la normativa?',
          paragraphs: [
            'La obligación recae sobre las personas propietarias de viviendas aisladas, urbanizaciones, campings, instalaciones industriales y núcleos de población situados en terreno forestal o en su zona de influencia (a menos de 500 metros). En la provincia de Girona, con gran parte del territorio cubierto por masa forestal, esto afecta a un número muy elevado de fincas.',
          ],
        },
        {
          heading: 'Qué exige la franja perimetral de 25 metros',
          list: [
            'Eliminar la vegetación seca y el matorral bajo susceptible de arder con facilidad',
            'Aclarar el arbolado para aumentar la separación entre copas',
            'Podar las ramas bajas que puedan actuar como "escalera" del fuego hacia las copas',
            'Mantener limpios los accesos y caminos perimetrales',
          ],
        },
        {
          heading: 'Plazos y consecuencias de no cumplir',
          paragraphs: [
            'Los ayuntamientos suelen fijar un plazo anual (habitualmente antes del inicio de la época de mayor riesgo, en primavera) para ejecutar o revisar la franja. El incumplimiento puede acarrear requerimientos, ejecución subsidiaria a cargo del propietario y sanciones administrativas, además de aumentar el riesgo real para la vivienda.',
          ],
        },
        {
          heading: 'Cómo te ayuda RY Forest',
          paragraphs: [
            'En RY Forest medimos la franja exacta según la normativa de tu municipio, ejecutamos el desbroce y el aclareo del arbolado, y te entregamos un informe o certificado del trabajo realizado.',
          ],
        },
      ],
      ca: [
        {
          heading: 'A qui obliga la normativa?',
          paragraphs: [
            'L\'obligació recau sobre les persones propietàries d\'habitatges aïllats, urbanitzacions, càmpings, instal·lacions industrials i nuclis de població situats en terreny forestal o en la seva zona d\'influència (a menys de 500 metres). A la província de Girona, amb bona part del territori cobert per massa forestal, això afecta un nombre molt elevat de finques.',
          ],
        },
        {
          heading: 'Què exigeix la franja perimetral de 25 metres',
          list: [
            'Eliminar la vegetació seca i el matoll baix susceptible de cremar amb facilitat',
            'Aclarir l\'arbrat per augmentar la separació entre capçades',
            'Esporgar les branques baixes que puguin actuar com a "escala" del foc cap a les capçades',
            'Mantenir nets els accessos i camins perimetrals',
          ],
        },
        {
          heading: 'Terminis i conseqüències de no complir-la',
          paragraphs: [
            'Els ajuntaments solen fixar un termini anual (habitualment abans de l\'inici de l\'època de més risc, a la primavera) per executar o revisar la franja. L\'incompliment pot comportar requeriments, execució subsidiària a càrrec del propietari i sancions administratives, a més d\'augmentar el risc real per a l\'habitatge.',
          ],
        },
        {
          heading: 'Com t\'ajuda RY Forest',
          paragraphs: [
            'A RY Forest mesurem la franja exacta segons la normativa del teu municipi, executem el desbrossament i l\'aclarida de l\'arbrat, i et lliurem un informe o certificat de la feina feta.',
          ],
        },
      ],
    },
    faqs: {
      es: [
        {
          q: '¿La franja de 25 metros es igual en todos los municipios de Girona?',
          a: 'La anchura de referencia general es de 25 metros, pero cada municipio puede concretar detalles en su planeamiento. Conviene verificar la ordenanza local antes de ejecutar el trabajo.',
        },
        {
          q: '¿Quién revisa que se cumple la franja de prevención?',
          a: 'Generalmente los ayuntamientos, en colaboración con los cuerpos de bomberos y agentes rurales de la Generalitat, realizan inspecciones periódicas, sobre todo antes de la época de mayor riesgo de incendio.',
        },
      ],
      ca: [
        {
          q: 'La franja de 25 metres és igual a tots els municipis de Girona?',
          a: 'L\'amplada de referència general és de 25 metres, però cada municipi pot concretar detalls en el seu planejament. Convé verificar l\'ordenança local abans d\'executar la feina.',
        },
        {
          q: 'Qui revisa que es compleix la franja de prevenció?',
          a: 'Generalment els ajuntaments, en col·laboració amb els cossos de bombers i agents rurals de la Generalitat, fan inspeccions periòdiques, sobretot abans de l\'època de més risc d\'incendi.',
        },
      ],
    },
    relatedServiceIds: ['franja-incendios', 'desbroce'],
  },

  {
    id: 'cuando-desbrozar',
    slug: { es: 'cuando-como-desbroce-finca-girona', ca: 'quan-com-desbrossament-finca-girona' },
    title: {
      es: 'Cuándo y cómo hacer el desbroce de tu finca en Girona',
      ca: 'Quan i com fer el desbrossament de la teva finca a Girona',
    },
    metaDescription: {
      es: 'Guía práctica sobre la mejor época para desbrozar una finca en Girona, con qué frecuencia hacerlo y qué factores tener en cuenta antes de empezar.',
      ca: 'Guia pràctica sobre la millor època per desbrossar una finca a Girona, amb quina freqüència fer-ho i quins factors tenir en compte abans de començar.',
    },
    date: '2026-02-03',
    readingMinutes: 5,
    aeoAnswer: {
      es: 'La mejor época para desbrozar en Girona es a finales de invierno o inicio de primavera, antes de que la vegetación crezca con fuerza y antes del periodo de mayor riesgo de incendio forestal, que suele concentrarse entre junio y septiembre.',
      ca: 'La millor època per desbrossar a Girona és a finals d\'hivern o inici de primavera, abans que la vegetació creixi amb força i abans del període de més risc d\'incendi forestal, que sol concentrar-se entre juny i setembre.',
    },
    sections: {
      es: [
        {
          heading: 'La mejor época para desbrozar',
          paragraphs: [
            'Desbrozar a finales de invierno o inicio de primavera permite llegar a la época seca del verano con la finca ya limpia, cumpliendo con antelación la normativa de prevención de incendios. En terrenos con crecimiento rápido de matorral puede ser necesario un segundo desbroce a finales de verano.',
          ],
        },
        {
          heading: 'Factores que determinan la frecuencia',
          list: [
            'Tipo de vegetación (matorral de crecimiento rápido frente a herbáceas)',
            'Cercanía a masa forestal y nivel de riesgo de incendio',
            'Uso de la finca (vivienda habitual, segunda residencia, terreno agrícola)',
            'Pendiente y orientación del terreno',
          ],
        },
        {
          heading: 'Pasos antes de contratar el desbroce',
          list: [
            'Visita previa para valorar la superficie y el tipo de vegetación',
            'Comprobación de la normativa municipal aplicable',
            'Definición de qué hacer con los restos vegetales (triturado, retirada, biomasa)',
            'Presupuesto cerrado antes de iniciar el trabajo',
          ],
        },
      ],
      ca: [
        {
          heading: 'La millor època per desbrossar',
          paragraphs: [
            'Desbrossar a finals d\'hivern o inici de primavera permet arribar a l\'època seca de l\'estiu amb la finca ja neta, complint amb antelació la normativa de prevenció d\'incendis. En terrenys amb creixement ràpid de matoll pot caldre un segon desbrossament a finals d\'estiu.',
          ],
        },
        {
          heading: 'Factors que determinen la freqüència',
          list: [
            'Tipus de vegetació (matoll de creixement ràpid enfront d\'herbàcies)',
            'Proximitat a massa forestal i nivell de risc d\'incendi',
            'Ús de la finca (habitatge habitual, segona residència, terreny agrícola)',
            'Pendent i orientació del terreny',
          ],
        },
        {
          heading: 'Passos abans de contractar el desbrossament',
          list: [
            'Visita prèvia per valorar la superfície i el tipus de vegetació',
            'Comprovació de la normativa municipal aplicable',
            'Definició de què fer amb les restes vegetals (triturat, retirada, biomassa)',
            'Pressupost tancat abans d\'iniciar la feina',
          ],
        },
      ],
    },
    faqs: {
      es: [
        {
          q: '¿Es mejor desbrozar antes o después del verano?',
          a: 'Lo ideal es hacerlo antes del verano, para llegar a la época de mayor riesgo de incendio con la finca ya limpia. Si la vegetación crece rápido, conviene repetir el desbroce a finales de verano.',
        },
        {
          q: '¿Puedo desbrozar yo mismo mi finca?',
          a: 'Es posible en superficies pequeñas y con maquinaria adecuada, pero en fincas grandes, con pendiente o vegetación densa, un desbroce profesional es más seguro, rápido y garantiza el cumplimiento normativo.',
        },
      ],
      ca: [
        {
          q: 'És millor desbrossar abans o després de l\'estiu?',
          a: 'El més recomanable és fer-ho abans de l\'estiu, per arribar a l\'època de més risc d\'incendi amb la finca ja neta. Si la vegetació creix ràpid, convé repetir el desbrossament a finals d\'estiu.',
        },
        {
          q: 'Puc desbrossar jo mateix la meva finca?',
          a: 'És possible en superfícies petites i amb maquinària adequada, però en finques grans, amb pendent o vegetació densa, un desbrossament professional és més segur, ràpid i garanteix el compliment normatiu.',
        },
      ],
    },
    relatedServiceIds: ['desbroce', 'franja-incendios'],
  },

  {
    id: 'tipos-poda',
    slug: {
      es: 'diferencias-poda-formacion-seguridad-sanitaria',
      ca: 'diferencies-esporga-formacio-seguretat-sanitaria',
    },
    title: {
      es: 'Diferencias entre poda de formación, poda de seguridad y poda sanitaria',
      ca: 'Diferències entre esporga de formació, esporga de seguretat i esporga sanitària',
    },
    metaDescription: {
      es: 'Descubre en qué se diferencian la poda de formación, de seguridad y sanitaria, y cuándo necesita tu árbol cada tipo de poda.',
      ca: 'Descobreix en què es diferencien l\'esporga de formació, de seguretat i sanitària, i quan necessita el teu arbre cada tipus d\'esporga.',
    },
    date: '2026-02-20',
    readingMinutes: 4,
    aeoAnswer: {
      es: 'La poda de formación guía el crecimiento de árboles jóvenes, la poda de seguridad elimina ramas con riesgo de caída y la poda sanitaria retira madera enferma o afectada por plagas. Cada una responde a un objetivo distinto y se aplica en momentos diferentes de la vida del árbol.',
      ca: 'L\'esporga de formació guia el creixement d\'arbres joves, l\'esporga de seguretat elimina branques amb risc de caiguda i l\'esporga sanitària retira fusta malalta o afectada per plagues. Cadascuna respon a un objectiu diferent i s\'aplica en moments diferents de la vida de l\'arbre.',
    },
    sections: {
      es: [
        {
          heading: 'Poda de formación: dar estructura al árbol joven',
          paragraphs: [
            'Se realiza en los primeros años de vida del árbol para definir una estructura de ramas equilibrada, evitando problemas futuros como ramas mal insertadas o competencia entre guías principales.',
          ],
        },
        {
          heading: 'Poda de seguridad: reducir riesgos',
          paragraphs: [
            'Elimina ramas secas, fisuradas o con inserción débil que puedan caer sobre personas, vehículos o edificaciones. Es habitual en árboles urbanos, junto a viales y en zonas de paso frecuente.',
          ],
        },
        {
          heading: 'Poda sanitaria: proteger la salud del árbol',
          paragraphs: [
            'Retira madera enferma, con hongos o plagas, cortando en el punto adecuado para favorecer la cicatrización y evitar que el problema se extienda al resto del árbol.',
          ],
        },
        {
          heading: '¿Cómo saber qué poda necesita mi árbol?',
          paragraphs: [
            'Un técnico puede valorar el estado del árbol —edad, especie, ubicación y señales visibles de enfermedad o riesgo— y recomendar el tipo de poda adecuado, que en muchos casos combina más de un objetivo en una misma intervención.',
          ],
        },
      ],
      ca: [
        {
          heading: 'Esporga de formació: donar estructura a l\'arbre jove',
          paragraphs: [
            'Es fa els primers anys de vida de l\'arbre per definir una estructura de branques equilibrada, evitant problemes futurs com branques mal inserides o competència entre guies principals.',
          ],
        },
        {
          heading: 'Esporga de seguretat: reduir riscos',
          paragraphs: [
            'Elimina branques seques, fissurades o amb inserció feble que puguin caure sobre persones, vehicles o edificacions. És habitual en arbres urbans, al costat de vials i en zones de pas freqüent.',
          ],
        },
        {
          heading: 'Esporga sanitària: protegir la salut de l\'arbre',
          paragraphs: [
            'Retira fusta malalta, amb fongs o plagues, tallant en el punt adequat per afavorir la cicatrització i evitar que el problema s\'estengui a la resta de l\'arbre.',
          ],
        },
        {
          heading: 'Com sé quina esporga necessita el meu arbre?',
          paragraphs: [
            'Un tècnic pot valorar l\'estat de l\'arbre —edat, espècie, ubicació i senyals visibles de malaltia o risc— i recomanar el tipus d\'esporga adequat, que en molts casos combina més d\'un objectiu en una mateixa intervenció.',
          ],
        },
      ],
    },
    faqs: {
      es: [
        {
          q: '¿Se pueden combinar varios tipos de poda en una sola visita?',
          a: 'Sí, es habitual: por ejemplo, aprovechar una poda de formación para retirar también alguna rama enferma detectada durante el trabajo.',
        },
      ],
      ca: [
        {
          q: 'Es poden combinar diversos tipus d\'esporga en una sola visita?',
          a: 'Sí, és habitual: per exemple, aprofitar una esporga de formació per retirar també alguna branca malalta detectada durant la feina.',
        },
      ],
    },
    relatedServiceIds: ['poda', 'tala'],
  },

  {
    id: 'jardin-verano',
    slug: { es: 'preparar-jardin-verano-costa-brava', ca: 'preparar-jardi-estiu-costa-brava' },
    title: {
      es: 'Cómo preparar tu jardín para el verano en la Costa Brava',
      ca: 'Com preparar el teu jardí per a l\'estiu a la Costa Brava',
    },
    metaDescription: {
      es: 'Consejos prácticos para preparar el jardín antes del verano en la Costa Brava: riego, poda de setos, césped y prevención de incendios.',
      ca: 'Consells pràctics per preparar el jardí abans de l\'estiu a la Costa Brava: reg, esporga de tanques, gespa i prevenció d\'incendis.',
    },
    date: '2026-03-10',
    readingMinutes: 5,
    aeoAnswer: {
      es: 'Preparar el jardín para el verano en la Costa Brava implica revisar el riego antes de las altas temperaturas, podar setos y arbustos, airear el césped y asegurar la franja de prevención de incendios si la finca está cerca de zona forestal.',
      ca: 'Preparar el jardí per a l\'estiu a la Costa Brava implica revisar el reg abans de les altes temperatures, esporgar tanques i arbustos, airejar la gespa i assegurar la franja de prevenció d\'incendis si la finca és a prop de zona forestal.',
    },
    sections: {
      es: [
        {
          heading: 'Revisa y ajusta el riego',
          paragraphs: [
            'Antes de que lleguen las altas temperaturas conviene comprobar que aspersores y goteros funcionan correctamente y ajustar la programación para las horas de menor evaporación (madrugada o última hora del día).',
          ],
        },
        {
          heading: 'Poda setos y arbustos antes del calor fuerte',
          paragraphs: [
            'Una poda de mantenimiento a finales de primavera ayuda a que setos y arbustos entren en verano con una forma compacta y menos necesidad de agua.',
          ],
        },
        {
          heading: 'Cuida el césped',
          list: [
            'Sube ligeramente la altura de corte en verano para proteger la raíz del sol directo',
            'Airea el suelo si está compactado, para mejorar la absorción de agua',
            'Riega en profundidad y con menor frecuencia, mejor que riegos cortos y frecuentes',
          ],
        },
        {
          heading: 'No olvides la prevención de incendios',
          paragraphs: [
            'Si tu finca está en una urbanización de la Costa Brava cercana a zona forestal, revisa que la franja perimetral esté desbrozada antes de junio, cuando aumenta el riesgo de incendio en la zona.',
          ],
        },
      ],
      ca: [
        {
          heading: 'Revisa i ajusta el reg',
          paragraphs: [
            'Abans que arribin les altes temperatures convé comprovar que aspersors i degoters funcionen correctament i ajustar la programació per a les hores de menys evaporació (matinada o última hora del dia).',
          ],
        },
        {
          heading: 'Esporga tanques i arbustos abans de la calor forta',
          paragraphs: [
            'Una esporga de manteniment a finals de primavera ajuda que tanques i arbustos entrin a l\'estiu amb una forma compacta i menys necessitat d\'aigua.',
          ],
        },
        {
          heading: 'Cuida la gespa',
          list: [
            'Puja lleugerament l\'alçada de tall a l\'estiu per protegir l\'arrel del sol directe',
            'Aireja el sòl si està compactat, per millorar l\'absorció d\'aigua',
            'Rega en profunditat i amb menys freqüència, millor que regs curts i freqüents',
          ],
        },
        {
          heading: 'No oblidis la prevenció d\'incendis',
          paragraphs: [
            'Si la teva finca és en una urbanització de la Costa Brava a prop de zona forestal, revisa que la franja perimetral estigui desbrossada abans de juny, quan augmenta el risc d\'incendi a la zona.',
          ],
        },
      ],
    },
    faqs: {
      es: [
        {
          q: '¿Cuándo debo hacer la última poda antes del verano?',
          a: 'Lo recomendable es realizarla a finales de primavera, antes de que lleguen las temperaturas más altas, para que la planta no sufra estrés hídrico justo después del corte.',
        },
      ],
      ca: [
        {
          q: 'Quan he de fer l\'última esporga abans de l\'estiu?',
          a: 'El recomanable és fer-la a finals de primavera, abans que arribin les temperatures més altes, perquè la planta no pateixi estrès hídric just després del tall.',
        },
      ],
    },
    relatedServiceIds: ['jardines', 'franja-incendios'],
  },

  {
    id: 'tramites-tala',
    slug: { es: 'tramites-talar-arbol-propiedad-girona', ca: 'tramits-tallar-arbre-propietat-girona' },
    title: {
      es: 'Qué trámites necesito para talar un árbol en mi propiedad en Girona',
      ca: 'Quins tràmits necessito per tallar un arbre a la meva propietat a Girona',
    },
    metaDescription: {
      es: 'Explicamos cuándo hace falta autorización municipal o de la Generalitat para talar un árbol en una propiedad privada de la provincia de Girona.',
      ca: 'Expliquem quan cal autorització municipal o de la Generalitat per tallar un arbre en una propietat privada de la província de Girona.',
    },
    date: '2026-03-25',
    readingMinutes: 5,
    aeoAnswer: {
      es: 'Para talar un árbol en Girona puede necesitarse comunicación previa o autorización del ayuntamiento o de la Generalitat de Catalunya, sobre todo si el árbol está en suelo forestal, catalogado como protegido o si el terreno tiene alguna figura de protección ambiental.',
      ca: 'Per tallar un arbre a Girona pot caldre comunicació prèvia o autorització de l\'ajuntament o de la Generalitat de Catalunya, sobretot si l\'arbre és en sòl forestal, catalogat com a protegit o si el terreny té alguna figura de protecció ambiental.',
    },
    sections: {
      es: [
        {
          heading: 'Factores que determinan si necesitas permiso',
          list: [
            'Si el terreno está clasificado como suelo forestal o suelo urbano',
            'Si el árbol pertenece a una especie protegida o está catalogado individualmente',
            'Si la finca está dentro de un espacio natural protegido o una zona de especial protección',
            'El motivo de la tala (riesgo, aprovechamiento forestal, obra, etc.)',
          ],
        },
        {
          heading: 'A quién dirigirse',
          paragraphs: [
            'En suelo urbano, el trámite se gestiona generalmente en el ayuntamiento. En suelo forestal, puede requerirse autorización del Departament d\'Acció Climàtica, Alimentació i Agenda Rural de la Generalitat de Catalunya.',
          ],
        },
        {
          heading: 'Cómo te acompaña RY Forest en el proceso',
          paragraphs: [
            'Antes de talar, valoramos tu caso concreto y te indicamos qué trámite corresponde. Si es necesario presentar documentación técnica sobre el árbol o el terreno, te ayudamos a prepararla.',
          ],
        },
      ],
      ca: [
        {
          heading: 'Factors que determinen si cal permís',
          list: [
            'Si el terreny està classificat com a sòl forestal o sòl urbà',
            'Si l\'arbre pertany a una espècie protegida o està catalogat individualment',
            'Si la finca és dins d\'un espai natural protegit o una zona d\'especial protecció',
            'El motiu de la tala (risc, aprofitament forestal, obra, etc.)',
          ],
        },
        {
          heading: 'A qui adreçar-se',
          paragraphs: [
            'En sòl urbà, el tràmit es gestiona generalment a l\'ajuntament. En sòl forestal, pot caldre autorització del Departament d\'Acció Climàtica, Alimentació i Agenda Rural de la Generalitat de Catalunya.',
          ],
        },
        {
          heading: 'Com t\'acompanya RY Forest en el procés',
          paragraphs: [
            'Abans de talar, valorem el teu cas concret i t\'indiquem quin tràmit correspon. Si cal presentar documentació tècnica sobre l\'arbre o el terreny, t\'ajudem a preparar-la.',
          ],
        },
      ],
    },
    faqs: {
      es: [
        {
          q: '¿Todos los árboles necesitan permiso para talarse?',
          a: 'No. Muchos árboles en suelo urbano privado, sin protección específica, pueden talarse sin trámite previo, pero conviene comprobarlo caso por caso antes de actuar.',
        },
      ],
      ca: [
        {
          q: 'Tots els arbres necessiten permís per talar-se?',
          a: 'No. Molts arbres en sòl urbà privat, sense protecció específica, es poden talar sense tràmit previ, però convé comprovar-ho cas per cas abans d\'actuar.',
        },
      ],
    },
    relatedServiceIds: ['tala', 'ayuntamientos'],
  },

  {
    id: 'triturar-vs-quemar',
    slug: { es: 'ventajas-triturar-restos-vegetales-vs-quemar', ca: 'avantatges-triturar-restes-vegetals-cremar' },
    title: {
      es: 'Ventajas de triturar los restos vegetales en lugar de quemarlos',
      ca: 'Avantatges de triturar les restes vegetals en lloc de cremar-les',
    },
    metaDescription: {
      es: 'Por qué triturar los restos de poda y desbroce es más seguro, legal y sostenible que quemarlos en tu finca de Girona.',
      ca: 'Per què triturar les restes de poda i desbrossament és més segur, legal i sostenible que cremar-les a la teva finca de Girona.',
    },
    date: '2026-04-08',
    readingMinutes: 4,
    aeoAnswer: {
      es: 'Triturar los restos vegetales es más seguro que quemarlos: evita el riesgo de incendio forestal, no depende de permisos de quema restringidos por temporada y permite aprovechar el material como biomasa o abono natural para la propia finca.',
      ca: 'Triturar les restes vegetals és més segur que cremar-les: evita el risc d\'incendi forestal, no depèn de permisos de crema restringits per temporada i permet aprofitar el material com a biomassa o adob natural per a la mateixa finca.',
    },
    sections: {
      es: [
        {
          heading: 'La quema de restos vegetales está muy restringida',
          paragraphs: [
            'En Catalunya, la quema agrícola y forestal está prohibida o sujeta a autorización durante gran parte del año por el riesgo de incendio forestal, especialmente entre marzo y octubre. Incumplir estas restricciones puede acarrear sanciones importantes.',
          ],
        },
        {
          heading: 'Triturar aporta más ventajas',
          list: [
            'Elimina el riesgo de que un fuego controlado se propague de forma incontrolada',
            'No depende de ventanas de tiempo ni autorizaciones de quema',
            'El material triturado puede usarse como acolchado, abono natural o biomasa',
            'Reduce el volumen de los restos de forma inmediata, sin esperar a quemarlos',
          ],
        },
        {
          heading: 'Qué hacemos en RY Forest con los restos triturados',
          paragraphs: [
            'Según el volumen y el tipo de finca, dejamos el triturado como acolchado en la propia parcela, lo retiramos a un gestor autorizado o lo destinamos a aprovechamiento como biomasa.',
          ],
        },
      ],
      ca: [
        {
          heading: 'La crema de restes vegetals està molt restringida',
          paragraphs: [
            'A Catalunya, la crema agrícola i forestal està prohibida o subjecta a autorització durant bona part de l\'any pel risc d\'incendi forestal, especialment entre març i octubre. Incomplir aquestes restriccions pot comportar sancions importants.',
          ],
        },
        {
          heading: 'Triturar aporta més avantatges',
          list: [
            'Elimina el risc que un foc controlat es propagui de manera incontrolada',
            'No depèn de finestres de temps ni autoritzacions de crema',
            'El material triturat es pot fer servir com a encoixinat, adob natural o biomassa',
            'Redueix el volum de les restes de manera immediata, sense esperar a cremar-les',
          ],
        },
        {
          heading: 'Què fem a RY Forest amb les restes triturades',
          paragraphs: [
            'Segons el volum i el tipus de finca, deixem el triturat com a encoixinat a la mateixa parcel·la, el retirem a un gestor autoritzat o el destinem a aprofitament com a biomassa.',
          ],
        },
      ],
    },
    faqs: {
      es: [
        {
          q: '¿Puedo hacer una hoguera pequeña para quemar restos de poda?',
          a: 'No es recomendable sin comprobar antes la normativa vigente y obtener, si procede, la autorización correspondiente. En muchas épocas del año está directamente prohibido por el riesgo de incendio forestal.',
        },
      ],
      ca: [
        {
          q: 'Puc fer una foguera petita per cremar restes de poda?',
          a: 'No és recomanable sense comprovar abans la normativa vigent i obtenir, si escau, l\'autorització corresponent. En moltes èpoques de l\'any està directament prohibit pel risc d\'incendi forestal.',
        },
      ],
    },
    relatedServiceIds: ['residuos', 'franja-incendios'],
  },

  {
    id: 'elegir-empresa-forestal',
    slug: { es: 'como-elegir-empresa-forestal-girona-claves', ca: 'com-triar-empresa-forestal-girona-claus' },
    title: {
      es: 'Cómo elegir una empresa forestal en Girona: 7 claves',
      ca: 'Com triar una empresa forestal a Girona: 7 claus',
    },
    metaDescription: {
      es: '7 claves para elegir bien una empresa de servicios forestales en Girona: seguro, experiencia, maquinaria, normativa y presupuesto claro.',
      ca: '7 claus per triar bé una empresa de serveis forestals a Girona: assegurança, experiència, maquinària, normativa i pressupost clar.',
    },
    date: '2026-04-22',
    readingMinutes: 6,
    aeoAnswer: {
      es: 'Para elegir bien una empresa forestal en Girona conviene comprobar que tiene seguro de responsabilidad civil, experiencia demostrable, maquinaria adecuada al tipo de trabajo, conocimiento de la normativa local de prevención de incendios y ofrece un presupuesto claro y por escrito.',
      ca: 'Per triar bé una empresa forestal a Girona convé comprovar que té assegurança de responsabilitat civil, experiència demostrable, maquinària adequada al tipus de feina, coneixement de la normativa local de prevenció d\'incendis i ofereix un pressupost clar i per escrit.',
    },
    sections: {
      es: [
        {
          heading: '1. Seguro de responsabilidad civil',
          paragraphs: ['Trabajos como la tala o la poda en altura implican riesgos reales. Comprueba que la empresa dispone de un seguro que cubra posibles daños a personas o propiedades.'],
        },
        {
          heading: '2. Experiencia y especialización',
          paragraphs: ['Una empresa con experiencia demostrable en el tipo de trabajo que necesitas (desbroce, tala, poda en altura...) reduce el riesgo de errores y sobrecostes.'],
        },
        {
          heading: '3. Maquinaria adecuada',
          paragraphs: ['La maquinaria debe adaptarse al terreno y al trabajo: no es lo mismo desbrozar una parcela llana que trabajar en una pendiente pronunciada o cerca de una vivienda.'],
        },
        {
          heading: '4. Conocimiento de la normativa local',
          paragraphs: ['La normativa de prevención de incendios y los trámites para talar árboles varían según el municipio. Una empresa que conozca bien la provincia de Girona te evitará problemas administrativos.'],
        },
        {
          heading: '5. Presupuesto claro y por escrito',
          paragraphs: ['Desconfía de presupuestos verbales o poco detallados. Un presupuesto serio especifica el alcance del trabajo, los plazos y el precio cerrado.'],
        },
        {
          heading: '6. Gestión responsable de residuos',
          paragraphs: ['Pregunta qué se hace con los restos vegetales: triturado, aprovechamiento como biomasa o retirada a gestor autorizado.'],
        },
        {
          heading: '7. Facilidad de contacto y cercanía',
          paragraphs: ['Una empresa local, con varios canales de contacto (teléfono, WhatsApp, email) y capacidad de respuesta rápida, facilita todo el proceso, especialmente en situaciones urgentes.'],
        },
      ],
      ca: [
        {
          heading: '1. Assegurança de responsabilitat civil',
          paragraphs: ['Feines com la tala o l\'esporga en alçada impliquen riscos reals. Comprova que l\'empresa disposa d\'una assegurança que cobreixi possibles danys a persones o propietats.'],
        },
        {
          heading: '2. Experiència i especialització',
          paragraphs: ['Una empresa amb experiència demostrable en el tipus de feina que necessites (desbrossament, tala, esporga en alçada...) redueix el risc d\'errors i sobrecostos.'],
        },
        {
          heading: '3. Maquinària adequada',
          paragraphs: ['La maquinària s\'ha d\'adaptar al terreny i a la feina: no és el mateix desbrossar una parcel·la plana que treballar en un pendent pronunciat o a prop d\'un habitatge.'],
        },
        {
          heading: '4. Coneixement de la normativa local',
          paragraphs: ['La normativa de prevenció d\'incendis i els tràmits per talar arbres varien segons el municipi. Una empresa que conegui bé la província de Girona t\'evitarà problemes administratius.'],
        },
        {
          heading: '5. Pressupost clar i per escrit',
          paragraphs: ['Desconfia de pressupostos verbals o poc detallats. Un pressupost seriós especifica l\'abast de la feina, els terminis i el preu tancat.'],
        },
        {
          heading: '6. Gestió responsable de residus',
          paragraphs: ['Pregunta què es fa amb les restes vegetals: triturat, aprofitament com a biomassa o retirada a gestor autoritzat.'],
        },
        {
          heading: '7. Facilitat de contacte i proximitat',
          paragraphs: ['Una empresa local, amb diversos canals de contacte (telèfon, WhatsApp, email) i capacitat de resposta ràpida, facilita tot el procés, especialment en situacions urgents.'],
        },
      ],
    },
    faqs: {
      es: [
        {
          q: '¿Por qué es importante que la empresa forestal sea local?',
          a: 'Porque conoce mejor la normativa municipal, el tipo de terreno y clima de la zona, y puede responder con mayor rapidez ante urgencias o imprevistos.',
        },
      ],
      ca: [
        {
          q: 'Per què és important que l\'empresa forestal sigui local?',
          a: 'Perquè coneix millor la normativa municipal, el tipus de terreny i clima de la zona, i pot respondre amb més rapidesa davant urgències o imprevistos.',
        },
      ],
    },
    relatedServiceIds: ['desbroce', 'tala', 'poda'],
  },
]

export function getPostBySlug(lang: 'es' | 'ca', slug: string) {
  return BLOG_POSTS.find((p) => p.slug[lang] === slug)
}

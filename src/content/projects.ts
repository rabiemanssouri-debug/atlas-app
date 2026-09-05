import type { ProjectCase } from '@/types/marketing'

// Casos ilustrativos del tipo de trabajo que realiza RY Forest.
// TODO (RY Forest): sustituir por proyectos reales, con fotos antes/después
// y, si es posible, testimonio del cliente, en cuanto estén disponibles.
export const PROJECTS: ProjectCase[] = [
  {
    id: 'desbroce-casa-selva',
    serviceId: 'desbroce',
    location: { es: 'La Selva', ca: 'La Selva' },
    title: {
      es: 'Desbroce integral de finca forestal en La Selva',
      ca: 'Desbrossament integral de finca forestal a La Selva',
    },
    challenge: {
      es: 'Finca de varios miles de metros cuadrados con matorral denso y acceso limitado para maquinaria pesada, junto a una vivienda unifamiliar en zona de riesgo de incendio.',
      ca: 'Finca de diversos milers de metres quadrats amb matoll dens i accés limitat per a maquinària pesada, al costat d\'un habitatge unifamiliar en zona de risc d\'incendi.',
    },
    solution: {
      es: 'Combinación de desbrozadoras manuales en las zonas de acceso complicado y trituradora forestal en las áreas abiertas, con triturado in situ de todos los restos vegetales.',
      ca: 'Combinació de desbrossadores manuals a les zones d\'accés complicat i trituradora forestal a les àrees obertes, amb triturat in situ de totes les restes vegetals.',
    },
    result: {
      es: 'Finca desbrozada y franja perimetral ejecutada conforme a normativa, con toda la vegetación de riesgo eliminada antes del inicio de la época estival.',
      ca: 'Finca desbrossada i franja perimetral executada d\'acord amb la normativa, amb tota la vegetació de risc eliminada abans de l\'inici de l\'època estival.',
    },
  },
  {
    id: 'franja-urbanizacion-costa-brava',
    serviceId: 'franja-incendios',
    location: { es: 'Costa Brava', ca: 'Costa Brava' },
    title: {
      es: 'Franja de prevención de incendios para una urbanización en la Costa Brava',
      ca: 'Franja de prevenció d\'incendis per a una urbanització a la Costa Brava',
    },
    challenge: {
      es: 'Urbanización con más de 30 parcelas colindantes a masa forestal, sin franja perimetral homogénea y con requerimiento del ayuntamiento pendiente de resolver.',
      ca: 'Urbanització amb més de 30 parcel·les tocant a massa forestal, sense franja perimetral homogènia i amb requeriment de l\'ajuntament pendent de resoldre.',
    },
    solution: {
      es: 'Coordinación con la junta de la comunidad de propietarios, medición individualizada de la franja en cada parcela y ejecución conjunta del desbroce y aclareo del arbolado.',
      ca: 'Coordinació amb la junta de la comunitat de propietaris, mesurament individualitzat de la franja a cada parcel·la i execució conjunta del desbrossament i aclarida de l\'arbrat.',
    },
    result: {
      es: 'Franja perimetral ejecutada en toda la urbanización conforme a la normativa de la Generalitat, con informe entregado para presentar al ayuntamiento.',
      ca: 'Franja perimetral executada a tota la urbanització d\'acord amb la normativa de la Generalitat, amb informe lliurat per presentar a l\'ajuntament.',
    },
  },
  {
    id: 'poda-altura-girona-capital',
    serviceId: 'poda',
    location: { es: 'Girona capital', ca: 'Girona ciutat' },
    title: {
      es: 'Poda en altura de arbolado junto a vivienda en Girona',
      ca: 'Esporga en alçada d\'arbrat al costat d\'habitatge a Girona',
    },
    challenge: {
      es: 'Varios ejemplares de gran altura junto a una vivienda y una línea eléctrica, con ramas secas y riesgo de caída detectado en una revisión previa.',
      ca: 'Diversos exemplars de gran alçada al costat d\'un habitatge i una línia elèctrica, amb branques seques i risc de caiguda detectat en una revisió prèvia.',
    },
    solution: {
      es: 'Poda de seguridad y sanitaria mediante técnicas de trepa y cuerdas certificadas, sin necesidad de grúa ni de dañar el jardín circundante.',
      ca: 'Esporga de seguretat i sanitària mitjançant tècniques de grimpada i cordes certificades, sense necessitat de grua ni de malmetre el jardí del voltant.',
    },
    result: {
      es: 'Eliminación de las ramas de riesgo, mejora de la estructura de los árboles y jardín intacto tras el trabajo.',
      ca: 'Eliminació de les branques de risc, millora de l\'estructura dels arbres i jardí intacte després de la feina.',
    },
  },
  {
    id: 'mantenimiento-poligono-vilablareix',
    serviceId: 'ayuntamientos',
    location: { es: 'Vilablareix', ca: 'Vilablareix' },
    title: {
      es: 'Mantenimiento anual de zonas verdes de un polígono industrial',
      ca: 'Manteniment anual de zones verdes d\'un polígon industrial',
    },
    challenge: {
      es: 'Empresa con varias parcelas ajardinadas y perimetrales en un polígono industrial, sin un plan de mantenimiento definido y con incidencias recurrentes de vegetación descontrolada.',
      ca: 'Empresa amb diverses parcel·les enjardinades i perimetrals en un polígon industrial, sense un pla de manteniment definit i amb incidències recurrents de vegetació descontrolada.',
    },
    solution: {
      es: 'Contrato de mantenimiento periódico con visitas programadas: siega, poda de setos, control de la franja perimetral y gestión de residuos vegetales.',
      ca: 'Contracte de manteniment periòdic amb visites programades: sega, esporga de tanques, control de la franja perimetral i gestió de residus vegetals.',
    },
    result: {
      es: 'Zonas verdes cuidadas todo el año, con un único proveedor de confianza y un coste anual previsible para la empresa.',
      ca: 'Zones verdes cuidades tot l\'any, amb un únic proveïdor de confiança i un cost anual previsible per a l\'empresa.',
    },
  },
  {
    id: 'vallado-finca-garrotxa',
    serviceId: 'vallados',
    location: { es: 'La Garrotxa', ca: 'La Garrotxa' },
    title: {
      es: 'Vallado cinegético en finca rústica de la Garrotxa',
      ca: 'Tanca cinegètica en finca rústica de la Garrotxa',
    },
    challenge: {
      es: 'Finca agrícola con daños recurrentes por entrada de jabalí, terreno irregular y necesidad de un cerramiento resistente a largo plazo.',
      ca: 'Finca agrícola amb danys recurrents per entrada de senglar, terreny irregular i necessitat d\'un tancament resistent a llarg termini.',
    },
    solution: {
      es: 'Instalación de vallado cinegético de malla anudada, adaptando la tensión y la profundidad de los postes al desnivel del terreno.',
      ca: 'Instal·lació de tanca cinegètica de malla nuada, adaptant la tensió i la profunditat dels pals al desnivell del terreny.',
    },
    result: {
      es: 'Cerramiento perimetral completo que ha eliminado los daños por fauna salvaje en la finca.',
      ca: 'Tancament perimetral complet que ha eliminat els danys per fauna salvatge a la finca.',
    },
  },
  {
    id: 'residuos-finca-pla-estany',
    serviceId: 'residuos',
    location: { es: 'Pla de l\'Estany', ca: 'Pla de l\'Estany' },
    title: {
      es: 'Triturado y aprovechamiento de restos tras una tala en el Pla de l\'Estany',
      ca: 'Triturat i aprofitament de restes després d\'una tala al Pla de l\'Estany',
    },
    challenge: {
      es: 'Gran volumen de ramas y troncos acumulados tras una tala de varios ejemplares, sin espacio para almacenarlos ni intención de quemarlos.',
      ca: 'Gran volum de branques i troncs acumulats després d\'una tala de diversos exemplars, sense espai per emmagatzemar-los ni intenció de cremar-los.',
    },
    solution: {
      es: 'Triturado completo in situ con maquinaria forestal y retirada del material sobrante a gestor autorizado para su aprovechamiento como biomasa.',
      ca: 'Triturat complet in situ amb maquinària forestal i retirada del material sobrant a gestor autoritzat per al seu aprofitament com a biomassa.',
    },
    result: {
      es: 'Finca despejada en un solo día de trabajo, sin necesidad de quema y con los restos aprovechados de forma sostenible.',
      ca: 'Finca desallotjada en un sol dia de feina, sense necessitat de crema i amb les restes aprofitades de manera sostenible.',
    },
  },
]

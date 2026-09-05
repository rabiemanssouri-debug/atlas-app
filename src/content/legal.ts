import type { ContentSection, Localized } from '@/types/marketing'
import { CONTACT, BRAND } from '@/content/site'

// TODO (RY Forest): sustituir [Razón social / NIF de RY Forest — a completar
// por la empresa] por la denominación social y el NIF/CIF reales antes de
// publicar la web, y revisar estos textos con un asesor legal.

export const AVISO_LEGAL: Localized<ContentSection[]> = {
  es: [
    {
      heading: '1. Datos identificativos',
      paragraphs: [
        `En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico, se informa de los siguientes datos: el titular de este sitio web es ${BRAND.name}, con domicilio en ${CONTACT.addressLine}, ${CONTACT.city} (${CONTACT.province}), y correo electrónico de contacto ${CONTACT.email}.`,
        `Razón social y NIF/CIF: ${BRAND.legalNamePlaceholder}.`,
      ],
    },
    {
      heading: '2. Objeto',
      paragraphs: [
        `El presente aviso legal regula el uso del sitio web ryforest.es (en adelante, "el sitio web"), del que ${BRAND.name} es titular. La navegación por el sitio web atribuye la condición de usuario e implica la aceptación plena de las disposiciones incluidas en este aviso legal.`,
      ],
    },
    {
      heading: '3. Condiciones de uso',
      paragraphs: [
        'El usuario se compromete a hacer un uso adecuado y lícito del sitio web, de conformidad con la legislación aplicable, la buena fe y el orden público, absteniéndose de utilizarlo de forma que pueda impedir o dañar el normal funcionamiento del mismo.',
      ],
    },
    {
      heading: '4. Propiedad intelectual e industrial',
      paragraphs: [
        `Los contenidos del sitio web (textos, imágenes, marcas, logotipos) son propiedad de ${BRAND.name} o de terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial. Queda prohibida su reproducción, distribución o comunicación pública sin autorización previa.`,
      ],
    },
    {
      heading: '5. Legislación aplicable',
      paragraphs: [
        'Las presentes condiciones se rigen por la legislación española. Para la resolución de cualquier controversia, las partes se someten a los juzgados y tribunales del domicilio del usuario, salvo que la normativa aplicable disponga otra cosa.',
      ],
    },
  ],
  ca: [
    {
      heading: '1. Dades identificatives',
      paragraphs: [
        `En compliment del deure d'informació recollit a l'article 10 de la Llei 34/2002, d'11 de juliol, de Serveis de la Societat de la Informació i de Comerç Electrònic, s'informa de les dades següents: el titular d'aquest lloc web és ${BRAND.name}, amb domicili a ${CONTACT.addressLine}, ${CONTACT.city} (${CONTACT.province}), i correu electrònic de contacte ${CONTACT.email}.`,
        `Raó social i NIF/CIF: ${BRAND.legalNamePlaceholder}.`,
      ],
    },
    {
      heading: '2. Objecte',
      paragraphs: [
        `Aquest avís legal regula l'ús del lloc web ryforest.es (d'ara endavant, "el lloc web"), del qual ${BRAND.name} n'és titular. La navegació pel lloc web atorga la condició d'usuari i implica l'acceptació plena de les disposicions incloses en aquest avís legal.`,
      ],
    },
    {
      heading: '3. Condicions d\'ús',
      paragraphs: [
        'L\'usuari es compromet a fer un ús adequat i lícit del lloc web, de conformitat amb la legislació aplicable, la bona fe i l\'ordre públic, abstenint-se d\'utilitzar-lo de manera que pugui impedir o perjudicar el seu funcionament normal.',
      ],
    },
    {
      heading: '4. Propietat intel·lectual i industrial',
      paragraphs: [
        `Els continguts del lloc web (textos, imatges, marques, logotips) són propietat de ${BRAND.name} o de tercers que n'han autoritzat l'ús, i estan protegits per la normativa de propietat intel·lectual i industrial. Queda prohibida la seva reproducció, distribució o comunicació pública sense autorització prèvia.`,
      ],
    },
    {
      heading: '5. Legislació aplicable',
      paragraphs: [
        'Aquestes condicions es regeixen per la legislació espanyola. Per a la resolució de qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals del domicili de l\'usuari, llevat que la normativa aplicable disposi una altra cosa.',
      ],
    },
  ],
}

export const PRIVACIDAD: Localized<ContentSection[]> = {
  es: [
    {
      heading: '1. Responsable del tratamiento',
      paragraphs: [
        `${BRAND.name} (${BRAND.legalNamePlaceholder}), con domicilio en ${CONTACT.addressLine}, ${CONTACT.city} (${CONTACT.province}), es el responsable del tratamiento de los datos personales que nos facilitas a través de este sitio web. Puedes contactar con nosotros en ${CONTACT.email} o en los teléfonos ${CONTACT.phone1} / ${CONTACT.phone2}.`,
      ],
    },
    {
      heading: '2. Finalidad del tratamiento',
      list: [
        'Gestionar las solicitudes de presupuesto e información recibidas a través del formulario de contacto',
        'Responder a consultas realizadas por teléfono, WhatsApp o email',
        'Elaborar estadísticas de uso del sitio web con fines de mejora',
      ],
    },
    {
      heading: '3. Legitimación',
      paragraphs: [
        'La base legal para el tratamiento de tus datos es el consentimiento que prestas al marcar la casilla correspondiente en nuestros formularios, así como el interés legítimo en atender tu solicitud de contacto o presupuesto.',
      ],
    },
    {
      heading: '4. Conservación de los datos',
      paragraphs: [
        'Los datos se conservarán mientras se mantenga la relación con el usuario o durante los plazos legalmente exigibles, y se suprimirán cuando dejen de ser necesarios para la finalidad para la que fueron recabados.',
      ],
    },
    {
      heading: '5. Destinatarios',
      paragraphs: [
        'No se cederán datos a terceros salvo obligación legal. Podremos utilizar proveedores de servicios (por ejemplo, de envío de correo electrónico) que actúan como encargados del tratamiento conforme a la normativa vigente.',
      ],
    },
    {
      heading: '6. Derechos de las personas interesadas',
      paragraphs: [
        `Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad enviando un email a ${CONTACT.email}, indicando el derecho que deseas ejercer y adjuntando copia de un documento identificativo.`,
      ],
    },
  ],
  ca: [
    {
      heading: '1. Responsable del tractament',
      paragraphs: [
        `${BRAND.name} (${BRAND.legalNamePlaceholder}), amb domicili a ${CONTACT.addressLine}, ${CONTACT.city} (${CONTACT.province}), és el responsable del tractament de les dades personals que ens facilites a través d'aquest lloc web. Pots contactar amb nosaltres a ${CONTACT.email} o als telèfons ${CONTACT.phone1} / ${CONTACT.phone2}.`,
      ],
    },
    {
      heading: '2. Finalitat del tractament',
      list: [
        'Gestionar les sol·licituds de pressupost i informació rebudes a través del formulari de contacte',
        'Respondre a consultes fetes per telèfon, WhatsApp o email',
        'Elaborar estadístiques d\'ús del lloc web amb finalitats de millora',
      ],
    },
    {
      heading: '3. Legitimació',
      paragraphs: [
        'La base legal per al tractament de les teves dades és el consentiment que dones en marcar la casella corresponent als nostres formularis, així com l\'interès legítim a atendre la teva sol·licitud de contacte o pressupost.',
      ],
    },
    {
      heading: '4. Conservació de les dades',
      paragraphs: [
        'Les dades es conservaran mentre es mantingui la relació amb l\'usuari o durant els terminis legalment exigibles, i se suprimiran quan deixin de ser necessàries per a la finalitat per a la qual van ser recollides.',
      ],
    },
    {
      heading: '5. Destinataris',
      paragraphs: [
        'No se cediran dades a tercers llevat d\'obligació legal. Podrem utilitzar proveïdors de serveis (per exemple, d\'enviament de correu electrònic) que actuen com a encarregats del tractament d\'acord amb la normativa vigent.',
      ],
    },
    {
      heading: '6. Drets de les persones interessades',
      paragraphs: [
        `Pots exercir els teus drets d'accés, rectificació, supressió, oposició, limitació del tractament i portabilitat enviant un correu a ${CONTACT.email}, indicant el dret que vols exercir i adjuntant còpia d'un document identificatiu.`,
      ],
    },
  ],
}

export const COOKIES: Localized<ContentSection[]> = {
  es: [
    {
      heading: '1. ¿Qué son las cookies?',
      paragraphs: [
        'Las cookies son pequeños archivos que se almacenan en tu navegador cuando visitas un sitio web, y que permiten recordar información sobre tu visita, como el idioma preferido o tu decisión de aceptar o rechazar cookies.',
      ],
    },
    {
      heading: '2. Tipos de cookies utilizadas',
      list: [
        'Cookies técnicas: necesarias para el funcionamiento básico del sitio web',
        'Cookies de preferencias: recuerdan tu elección de idioma y tu decisión sobre el banner de cookies',
        'Cookies analíticas (si se activan): nos ayudan a entender cómo se usa el sitio web para mejorarlo',
      ],
    },
    {
      heading: '3. Gestión de cookies',
      paragraphs: [
        'Puedes aceptar o rechazar el uso de cookies no esenciales a través del banner que aparece en tu primera visita. También puedes configurar tu navegador para bloquear o eliminar las cookies almacenadas.',
      ],
    },
  ],
  ca: [
    {
      heading: '1. Què són les cookies?',
      paragraphs: [
        'Les cookies són petits arxius que s\'emmagatzemen al teu navegador quan visites un lloc web, i que permeten recordar informació sobre la teva visita, com l\'idioma preferit o la teva decisió d\'acceptar o rebutjar cookies.',
      ],
    },
    {
      heading: '2. Tipus de cookies utilitzades',
      list: [
        'Cookies tècniques: necessàries per al funcionament bàsic del lloc web',
        'Cookies de preferències: recorden la teva elecció d\'idioma i la teva decisió sobre el bàner de cookies',
        'Cookies analítiques (si s\'activen): ens ajuden a entendre com es fa servir el lloc web per millorar-lo',
      ],
    },
    {
      heading: '3. Gestió de cookies',
      paragraphs: [
        'Pots acceptar o rebutjar l\'ús de cookies no essencials a través del bàner que apareix en la teva primera visita. També pots configurar el teu navegador per bloquejar o eliminar les cookies emmagatzemades.',
      ],
    },
  ],
}

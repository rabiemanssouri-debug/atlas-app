// Datos centrales de negocio de RY Forest. Todo el contenido del sitio
// público (metadatos, footer, schema.org, formularios) lee de aquí para
// mantener el NAP (Nombre-Dirección-Teléfono) consistente en toda la web.
//
// ⚠️ PENDIENTE ANTES DE PUBLICAR: `legalName` y `nif` son placeholders.
// Complétalos con la razón social y el NIF/CIF reales antes de publicar
// el Aviso Legal — es un requisito legal (LSSI-CE), no solo de contenido.

export const SITE = {
  brand: "RY Forest",
  tagline: "Servicios forestales y jardinería",
  legalName: "[RAZÓN SOCIAL PENDIENTE DE CONFIRMAR]",
  nif: "[NIF/CIF PENDIENTE DE CONFIRMAR]",
  registroMercantil: "[DATOS REGISTRALES PENDIENTES, SI APLICA]",
  domain: "https://www.ryforest.com",
  phonesDisplay: ["631 619 151", "666 806 018"],
  phones: ["+34631619151", "+34666806018"],
  whatsappNumber: "34631619151",
  whatsappDisplay: "631 619 151",
  email: "contac.forest@gmail.com",
  addressLine: "Polígono Industrial, Vilablareix",
  addressFull: "Polígono Industrial de Vilablareix, Vilablareix, Girona",
  locality: "Vilablareix",
  region: "Girona",
  postalCode: "17181",
  country: "ES",
  yearsExperience: 8,
  founded: new Date().getFullYear() - 8,
  claim: "Toda la provincia de Girona · Seguro de responsabilidad civil · profesionalidad y compromiso",
} as const

export function whatsappHref(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hola RY Forest, quería pedir información sobre un servicio para mi finca en Girona."

export const COMARCAS = [
  "Gironès",
  "Pla de l'Estany",
  "La Selva",
  "La Garrotxa",
  "Ripollès",
  "Costa Brava",
  "Baix Empordà",
  "Alt Empordà",
] as const

export const MUNICIPIOS_DESTACADOS = [
  "Girona",
  "Vilablareix",
  "Fornells de la Selva",
  "Cassà de la Selva",
  "Llagostera",
  "Santa Cristina d'Aro",
  "Salt",
  "Sant Gregori",
  "Celrà",
  "Palamós",
  "Banyoles",
  "Olot",
] as const

export type ServicioSlug =
  | "desbroce-limpieza-fincas-girona"
  | "tala-controlada-arboles-girona"
  | "poda-arboles-altura-girona"
  | "franja-prevencion-incendios-girona"
  | "mantenimiento-jardines-zonas-verdes-girona"
  | "vallados-cerramientos-rurales-girona"
  | "gestion-residuos-vegetales-biomasa-girona"
  | "paisajismo-replantacion-girona"

export interface ServicioResumen {
  slug: ServicioSlug
  icon: "TreePine" | "Axe" | "Scissors" | "Flame" | "Sprout" | "Fence" | "Recycle" | "Leaf"
  titulo: string
  tituloCorto: string
  resumen: string
}

export const SERVICIOS: ServicioResumen[] = [
  {
    slug: "desbroce-limpieza-fincas-girona",
    icon: "TreePine",
    titulo: "Desbroce y limpieza de fincas",
    tituloCorto: "Desbroce y limpieza",
    resumen:
      "Eliminamos maleza, matorral y restos vegetales de fincas y terrenos forestales con maquinaria especializada.",
  },
  {
    slug: "tala-controlada-arboles-girona",
    icon: "Axe",
    titulo: "Tala controlada de árboles",
    tituloCorto: "Tala controlada",
    resumen:
      "Talamos árboles de forma segura y planificada, incluidos ejemplares de gran porte y en zonas de difícil acceso.",
  },
  {
    slug: "poda-arboles-altura-girona",
    icon: "Scissors",
    titulo: "Poda de árboles en altura",
    tituloCorto: "Poda en altura",
    resumen:
      "Poda de formación, sanitaria y de seguridad con técnicas de trepa y plataforma elevadora.",
  },
  {
    slug: "franja-prevencion-incendios-girona",
    icon: "Flame",
    titulo: "Franja de prevención de incendios",
    tituloCorto: "Franja de incendios",
    resumen:
      "Ejecutamos la franja perimetral de 25 m exigida por la Generalitat para fincas en zonas de riesgo de incendio.",
  },
  {
    slug: "mantenimiento-jardines-zonas-verdes-girona",
    icon: "Sprout",
    titulo: "Mantenimiento de jardines y zonas verdes",
    tituloCorto: "Mantenimiento de jardines",
    resumen:
      "Cuidado periódico de jardines privados, comunidades y zonas verdes de empresas y polígonos.",
  },
  {
    slug: "vallados-cerramientos-rurales-girona",
    icon: "Fence",
    titulo: "Vallados y cerramientos rurales",
    tituloCorto: "Vallados rurales",
    resumen:
      "Instalación de vallados ganaderos, cinegéticos y perimetrales adaptados al terreno.",
  },
  {
    slug: "gestion-residuos-vegetales-biomasa-girona",
    icon: "Recycle",
    titulo: "Gestión de residuos vegetales y biomasa",
    tituloCorto: "Residuos vegetales",
    resumen:
      "Trituramos y retiramos los restos vegetales de cada trabajo, con opción de aprovechamiento como biomasa.",
  },
  {
    slug: "paisajismo-replantacion-girona",
    icon: "Leaf",
    titulo: "Paisajismo y replantación",
    tituloCorto: "Paisajismo",
    resumen:
      "Diseño y replantación de zonas verdes tras una intervención forestal, con especies adaptadas al clima local.",
  },
]

export function getServicio(slug: string) {
  return SERVICIOS.find((s) => s.slug === slug)
}

export interface BlogPost {
  slug: string
  titulo: string
  resumen: string
  fecha: string
  categoria: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "normativa-prevencion-incendios-cataluna-fincas-privadas",
    titulo: "Qué dice la normativa de prevención de incendios en Cataluña para fincas privadas",
    resumen:
      "La Llei 5/2003 obliga a mantener una franja de 25 metros libre de vegetación de riesgo alrededor de urbanizaciones y edificaciones aisladas en terreno forestal. Te explicamos quién debe cumplirla y cómo hacerlo.",
    fecha: "2026-02-10",
    categoria: "Normativa",
  },
  {
    slug: "cuando-como-hacer-desbroce-finca-girona",
    titulo: "Cuándo y cómo hacer el desbroce de tu finca en Girona",
    resumen:
      "El desbroce antes del verano reduce el riesgo de incendio y mantiene tu finca en condiciones. Repasamos los mejores meses, técnicas y errores habituales en el clima de Girona.",
    fecha: "2026-03-04",
    categoria: "Consejos",
  },
  {
    slug: "como-elegir-empresa-forestal-girona-7-claves",
    titulo: "Cómo elegir una empresa forestal en Girona: 7 claves",
    resumen:
      "No todas las empresas forestales ofrecen las mismas garantías. Estas son las 7 cosas que debes comprobar antes de contratar un desbroce, tala o poda en Girona.",
    fecha: "2026-04-18",
    categoria: "Guías",
  },
]

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

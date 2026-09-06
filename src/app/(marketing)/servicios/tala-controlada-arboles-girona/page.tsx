import type { Metadata } from "next"
import { getServicio } from "@/lib/site/data"
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate"

const servicio = getServicio("tala-controlada-arboles-girona")!

export const metadata: Metadata = {
  title: "Tala controlada de árboles en Girona",
  description:
    "Tala controlada y segura de árboles en Girona, incluidos ejemplares de gran porte y en zonas de difícil acceso. Personal formado, seguro de responsabilidad civil y gestión de residuos.",
  alternates: { canonical: `https://www.ryforest.com/servicios/${servicio.slug}` },
}

export default function Page() {
  return (
    <ServicePageTemplate
      servicio={servicio}
      respuestaDirecta="En RY Forest realizamos tala controlada de árboles en toda la provincia de Girona: desde ejemplares aislados en jardines hasta grandes masas forestales. Talamos de forma segura y planificada, con personal formado y seguro de responsabilidad civil, gestionando después la madera y los restos vegetales."
      incluye={[
        "Evaluación del árbol (estado, inclinación, entorno y riesgos)",
        "Planificación de la dirección de caída y zona de seguridad",
        "Tala mediante técnicas de corte direccional o desmontaje por partes en zonas con poco espacio",
        "Uso de plataforma elevadora o técnicas de trepa cuando el acceso lo requiere",
        "Retirada del tronco, ramas y triturado de restos",
        "Asesoramiento sobre la normativa aplicable a la tala en tu municipio",
      ]}
      tiposTerreno={[
        {
          titulo: "Árboles de gran porte",
          descripcion:
            "Ejemplares altos o de gran envergadura que requieren desmontaje por secciones para evitar daños.",
        },
        {
          titulo: "Zonas de difícil acceso",
          descripcion:
            "Árboles junto a viviendas, tendidos eléctricos o vallados donde no se puede talar por abatimiento directo.",
        },
        {
          titulo: "Árboles enfermos o en riesgo de caída",
          descripcion:
            "Ejemplares debilitados por plagas, pudrición o daños estructurales que suponen un riesgo.",
        },
        {
          titulo: "Talas de aclareo forestal",
          descripcion:
            "Reducción de la densidad de una masa forestal para mejorar su estado sanitario y reducir el riesgo de incendio.",
        },
      ]}
      normativa={{
        titulo: "Normativa y prevención de incendios",
        contenido: (
          <>
            <p>
              La tala de árboles en Cataluña puede requerir autorización previa según el tipo de
              terreno: en suelo forestal, dentro de espacios naturales protegidos o cuando afecta
              a especies protegidas suele ser necesario un permiso o comunicación previa a la
              Generalitat o al ayuntamiento correspondiente.
            </p>
            <p>
              Te ayudamos a identificar si tu caso requiere trámite previo y, si es así, a preparar
              la documentación técnica (memoria, fotografías, ubicación) necesaria para la
              solicitud.
            </p>
            <p className="text-sm text-zinc-500">
              La normativa varía según el municipio y el tipo de suelo: recomendamos siempre
              confirmar el trámite exacto con el ayuntamiento antes de talar.
            </p>
          </>
        ),
      }}
      precios={{
        titulo: "Precios orientativos",
        contenido: (
          <>
            <p>El precio de una tala depende de la altura y diámetro del árbol, su ubicación y el nivel de dificultad de acceso:</p>
            <ul>
              <li>Árbol de tamaño medio en espacio abierto: desde 150-300 €.</li>
              <li>Árbol de gran porte o con desmontaje por partes: desde 300-800 € o más.</li>
              <li>Talas de aclareo o varios ejemplares: presupuesto tras visita técnica.</li>
            </ul>
            <p>Siempre confirmamos el precio final tras valorar el árbol in situ o con fotos y medidas.</p>
          </>
        ),
      }}
      faqs={[
        {
          pregunta: "¿Necesito permiso para talar un árbol en mi propiedad en Girona?",
          respuesta:
            "Depende del tipo de terreno y la especie. En suelo forestal o espacios protegidos suele requerirse autorización previa; en un jardín particular en suelo urbano habitualmente no. Lo comprobamos contigo antes de empezar.",
        },
        {
          pregunta: "¿Cuánto tarda la tala de un árbol?",
          respuesta:
            "Un árbol de tamaño medio en espacio abierto puede talarse en pocas horas. Ejemplares grandes, con desmontaje por partes o en zonas de difícil acceso pueden requerir una jornada completa.",
        },
        {
          pregunta: "¿Qué hacéis con la madera y las ramas?",
          respuesta:
            "Trituramos las ramas y restos menores; el tronco y la madera aprovechable se retira o, si el cliente lo prefiere, se corta y apila en la propia finca.",
        },
        {
          pregunta: "¿Trabajáis con plataforma elevadora?",
          respuesta:
            "Sí, disponemos de acceso a plataforma elevadora y técnicas de trepa para árboles altos o en zonas donde la maquinaria pesada no puede entrar.",
        },
        {
          pregunta: "¿Qué pasa si el árbol está muy cerca de mi casa o del vecino?",
          respuesta:
            "Planificamos la tala por secciones (desmontaje controlado) para evitar cualquier daño a construcciones, tendidos o fincas colindantes.",
        },
      ]}
    />
  )
}

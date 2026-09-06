import type { Metadata } from "next"
import { getServicio } from "@/lib/site/data"
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate"

const servicio = getServicio("gestion-residuos-vegetales-biomasa-girona")!

export const metadata: Metadata = {
  title: "Gestión de residuos vegetales y biomasa en Girona",
  description:
    "Trituramos y gestionamos los restos vegetales de desbroces, talas y podas en Girona, con opción de aprovechamiento como biomasa. Evita quemas y cumple la normativa ambiental.",
  alternates: { canonical: `https://www.ryforest.com/servicios/${servicio.slug}` },
}

export default function Page() {
  return (
    <ServicePageTemplate
      servicio={servicio}
      respuestaDirecta="En RY Forest gestionamos los residuos vegetales generados en cada trabajo forestal: desbroces, talas y podas en toda la provincia de Girona. Trituramos los restos in situ siempre que es posible, con opción de aprovechamiento como biomasa, evitando la quema y cumpliendo la normativa ambiental vigente."
      incluye={[
        "Triturado in situ de ramas, matorral y restos de poda o desbroce",
        "Retirada de los restos que no se trituran en la propia finca",
        "Separación de madera aprovechable como leña o biomasa",
        "Transporte a punto de gestión autorizado cuando es necesario",
        "Asesoramiento sobre alternativas a la quema de restos vegetales",
      ]}
      tiposTerreno={[
        {
          titulo: "Restos de desbroce",
          descripcion: "Matorral y vegetación herbácea triturada tras un desbroce de finca.",
        },
        {
          titulo: "Restos de tala y poda",
          descripcion: "Ramas y madera de menor diámetro no aprovechable como madera de obra.",
        },
        {
          titulo: "Grandes volúmenes",
          descripcion: "Trabajos de gran superficie que generan un volumen elevado de biomasa forestal.",
        },
      ]}
      precios={{
        titulo: "Precios orientativos",
        contenido: (
          <>
            <p>
              En la mayoría de trabajos, el triturado y gestión de restos va incluido en el
              presupuesto de desbroce, tala o poda. Cuando se solicita como servicio
              independiente (por ejemplo, restos ya acumulados en la finca), el precio depende
              del volumen y del tipo de material.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          pregunta: "¿Por qué triturar los restos en lugar de quemarlos?",
          respuesta:
            "Triturar evita el riesgo de incendio asociado a las quemas agrícolas/forestales (a menudo restringidas o prohibidas en según qué épocas), reduce emisiones y aporta materia orgánica al suelo cuando se deja como mantillo.",
        },
        {
          pregunta: "¿Puedo quemar los restos de mi finca en Girona?",
          respuesta:
            "La quema de restos vegetales está sujeta a restricciones estacionales y requiere autorización en muchos municipios de Cataluña, especialmente en época de riesgo alto de incendio. Triturar evita este trámite y el riesgo asociado.",
        },
        {
          pregunta: "¿Qué se hace con la madera de mayor diámetro?",
          respuesta:
            "Cuando es aprovechable, la separamos como leña o madera; el resto de biomasa se tritura o se retira a un punto de gestión autorizado.",
        },
      ]}
    />
  )
}

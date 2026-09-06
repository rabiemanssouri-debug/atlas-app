import type { Metadata } from "next"
import { getServicio } from "@/lib/site/data"
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate"

const servicio = getServicio("paisajismo-replantacion-girona")!

export const metadata: Metadata = {
  title: "Paisajismo y replantación en Girona",
  description:
    "Diseño de zonas verdes y replantación con especies adaptadas al clima de Girona, tras una intervención forestal o como proyecto nuevo. Presupuesto sin compromiso.",
  alternates: { canonical: `https://www.ryforest.com/servicios/${servicio.slug}` },
}

export default function Page() {
  return (
    <ServicePageTemplate
      servicio={servicio}
      respuestaDirecta="En RY Forest diseñamos y ejecutamos proyectos de paisajismo y replantación en Girona, tanto de zonas nuevas como de recuperación tras una intervención forestal. Elegimos especies adaptadas al clima mediterráneo y a la escasez de agua característica de la zona, para un resultado duradero y de bajo mantenimiento."
      incluye={[
        "Diseño de la zona verde adaptado al espacio y al uso previsto",
        "Selección de especies adaptadas al clima y suelo de Girona",
        "Preparación del terreno tras desbroce o tala",
        "Plantación de árboles, arbustos y cubresuelos",
        "Instalación de sistemas de riego eficientes",
        "Plan de mantenimiento inicial para asegurar el arraigo",
      ]}
      tiposTerreno={[
        {
          titulo: "Recuperación tras tala o desbroce",
          descripcion: "Replantación de zonas intervenidas para restaurar el valor paisajístico y ecológico.",
        },
        {
          titulo: "Jardines de bajo mantenimiento",
          descripcion: "Diseños con especies autóctonas o adaptadas que requieren poco riego y cuidado.",
        },
        {
          titulo: "Zonas comunitarias y empresariales",
          descripcion: "Proyectos paisajísticos para comunidades de vecinos, empresas y polígonos.",
        },
      ]}
      precios={{
        titulo: "Precios orientativos",
        contenido: (
          <>
            <p>
              El precio de un proyecto de paisajismo depende del diseño, la superficie y las
              especies elegidas. Trabajamos siempre con presupuesto cerrado tras una visita
              técnica y una propuesta de diseño previa.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          pregunta: "¿Qué especies recomendáis para el clima de Girona?",
          respuesta:
            "Priorizamos especies mediterráneas y autóctonas adaptadas a la sequía estival, como olivos, lavandas, romero, encinas o algarrobos, combinadas según el diseño y el uso del espacio.",
        },
        {
          pregunta: "¿Puedo replantar justo después de un desbroce o tala?",
          respuesta:
            "Sí, de hecho es el mejor momento: preparamos el terreno tras la intervención forestal y planificamos la replantación para aprovechar la temporada adecuada de plantación.",
        },
        {
          pregunta: "¿Incluye el mantenimiento posterior?",
          respuesta:
            "Incluimos un plan de mantenimiento inicial para asegurar el arraigo de las plantas; el mantenimiento continuo se puede contratar como servicio independiente.",
        },
      ]}
    />
  )
}

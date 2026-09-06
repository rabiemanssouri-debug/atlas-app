import type { Metadata } from "next"
import { getServicio } from "@/lib/site/data"
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate"

const servicio = getServicio("poda-arboles-altura-girona")!

export const metadata: Metadata = {
  title: "Poda de árboles en altura en Girona",
  description:
    "Poda de formación, sanitaria y de seguridad en árboles de gran altura en Girona. Técnicas de trepa y plataforma elevadora, con personal formado y seguro de responsabilidad civil.",
  alternates: { canonical: `https://www.ryforest.com/servicios/${servicio.slug}` },
}

export default function Page() {
  return (
    <ServicePageTemplate
      servicio={servicio}
      respuestaDirecta="En RY Forest realizamos poda de árboles en altura en toda la provincia de Girona. Con técnicas de trepa y plataforma elevadora, hacemos poda de formación, sanitaria y de seguridad para mantener tus árboles sanos, reducir riesgos de caída de ramas y cumplir con las distancias de seguridad respecto a viviendas y tendidos."
      incluye={[
        "Diagnóstico del estado del árbol y objetivo de la poda",
        "Poda de formación en árboles jóvenes para dirigir su crecimiento",
        "Poda sanitaria: eliminación de ramas secas, enfermas o dañadas",
        "Poda de seguridad para reducir riesgo de caída de ramas sobre viviendas, viales o tendidos",
        "Acceso mediante trepa con cuerdas o plataforma elevadora según el caso",
        "Retirada y triturado de los restos de poda",
      ]}
      tiposTerreno={[
        {
          titulo: "Jardines particulares",
          descripcion: "Árboles ornamentales o frutales que requieren poda periódica de mantenimiento.",
        },
        {
          titulo: "Árboles junto a viviendas o tendidos",
          descripcion: "Ejemplares que necesitan poda de seguridad para evitar contacto con cables o tejados.",
        },
        {
          titulo: "Arbolado en comunidades y urbanizaciones",
          descripcion: "Poda programada de varios ejemplares dentro de un plan de mantenimiento anual.",
        },
        {
          titulo: "Árboles de gran altura",
          descripcion: "Ejemplares que solo pueden trabajarse con técnicas de trepa o plataforma elevadora.",
        },
      ]}
      normativa={{
        titulo: "Normativa y prevención de incendios",
        contenido: (
          <>
            <p>
              La poda de la parte baja de la copa de los árboles (hasta 2-3 metros del suelo)
              es uno de los requisitos técnicos habituales de la franja perimetral de prevención
              de incendios en Cataluña, ya que reduce la continuidad vertical del combustible
              vegetal.
            </p>
            <p>
              Si tu árbol se encuentra dentro de la franja de 25 metros exigida a fincas junto a
              masa forestal, integramos esta poda dentro del plan de desbroce y prevención de
              incendios de la parcela.
            </p>
          </>
        ),
      }}
      precios={{
        titulo: "Precios orientativos",
        contenido: (
          <>
            <p>El precio de la poda depende de la altura del árbol, el número de ejemplares y el tipo de acceso:</p>
            <ul>
              <li>Poda de mantenimiento en árbol de jardín: desde 60-150 € por ejemplar.</li>
              <li>Poda en altura con trepa o plataforma elevadora: desde 150-400 € por ejemplar.</li>
              <li>Planes de poda para varios árboles o comunidades: presupuesto cerrado tras visita.</li>
            </ul>
          </>
        ),
      }}
      faqs={[
        {
          pregunta: "¿Cuándo es mejor podar un árbol?",
          respuesta:
            "Depende de la especie: la mayoría de árboles ornamentales se podan en parada vegetativa (finales de invierno), mientras que la poda sanitaria o de seguridad puede hacerse en cualquier época del año si hay riesgo.",
        },
        {
          pregunta: "¿La poda daña al árbol?",
          respuesta:
            "Una poda bien planificada y ejecutada con herramientas adecuadas no daña al árbol; al contrario, mejora su estructura y salud a largo plazo. Evitamos podas agresivas o descabezados innecesarios.",
        },
        {
          pregunta: "¿Trabajáis con plataforma elevadora o solo con trepa?",
          respuesta:
            "Usamos ambas técnicas según el acceso al árbol y las condiciones del terreno, eligiendo siempre la opción más segura y eficiente para cada caso.",
        },
        {
          pregunta: "¿Qué pasa con las ramas y restos de la poda?",
          respuesta:
            "Trituramos los restos siempre que es posible; si el cliente lo prefiere, también podemos dejar la leña cortada y apilada en la propia finca.",
        },
      ]}
    />
  )
}

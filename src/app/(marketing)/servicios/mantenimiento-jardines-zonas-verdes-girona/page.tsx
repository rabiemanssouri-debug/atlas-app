import type { Metadata } from "next"
import { getServicio } from "@/lib/site/data"
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate"

const servicio = getServicio("mantenimiento-jardines-zonas-verdes-girona")!

export const metadata: Metadata = {
  title: "Mantenimiento de jardines y zonas verdes en Girona",
  description:
    "Mantenimiento periódico de jardines privados, comunidades de vecinos, empresas y polígonos en Girona: siega, poda, riego y control de plagas. Presupuesto sin compromiso.",
  alternates: { canonical: `https://www.ryforest.com/servicios/${servicio.slug}` },
}

export default function Page() {
  return (
    <ServicePageTemplate
      servicio={servicio}
      respuestaDirecta="En RY Forest nos encargamos del mantenimiento periódico de jardines y zonas verdes en toda la provincia de Girona: particulares, comunidades de vecinos, empresas y polígonos industriales. Siega de césped, poda de setos, control de plagas y limpieza general para que tu zona verde esté siempre cuidada."
      incluye={[
        "Siega y escarificado de césped",
        "Poda y recorte de setos y arbustos",
        "Limpieza de hojas, restos vegetales y malas hierbas",
        "Revisión y ajuste de sistemas de riego",
        "Tratamientos fitosanitarios básicos",
        "Planes de mantenimiento mensual, quincenal o estacional",
      ]}
      tiposTerreno={[
        {
          titulo: "Jardines particulares",
          descripcion: "Mantenimiento puntual o programado de jardines de viviendas y segundas residencias.",
        },
        {
          titulo: "Comunidades de vecinos",
          descripcion: "Zonas verdes comunitarias, con plan de mantenimiento coordinado con el administrador de fincas.",
        },
        {
          titulo: "Empresas y polígonos industriales",
          descripcion: "Zonas ajardinadas de acceso y perímetro de naves y oficinas.",
        },
        {
          titulo: "Ayuntamientos y entidades locales",
          descripcion: "Mantenimiento de parques, rotondas y zonas verdes municipales.",
        },
      ]}
      precios={{
        titulo: "Precios orientativos",
        contenido: (
          <>
            <p>El mantenimiento de jardines se suele contratar por visita o mediante un plan periódico:</p>
            <ul>
              <li>Visita de mantenimiento en jardín pequeño-medio: desde 40-90 €.</li>
              <li>Plan mensual o quincenal: precio cerrado según superficie y servicios incluidos.</li>
              <li>Comunidades y empresas: presupuesto anual tras visita técnica.</li>
            </ul>
          </>
        ),
      }}
      faqs={[
        {
          pregunta: "¿Con qué frecuencia se recomienda el mantenimiento de un jardín?",
          respuesta:
            "En primavera y verano lo habitual es una visita cada 2-3 semanas para la siega y el riego; en otoño-invierno el mantenimiento suele espaciarse a mensual.",
        },
        {
          pregunta: "¿Podéis encargaros del mantenimiento de una comunidad de vecinos?",
          respuesta:
            "Sí, trabajamos con comunidades y administradores de fincas de toda la provincia de Girona, con planes de mantenimiento anual y facturación centralizada.",
        },
        {
          pregunta: "¿Incluye el riego automático?",
          respuesta:
            "Podemos revisar y ajustar sistemas de riego automático existentes; la instalación de nuevos sistemas se valora aparte según el proyecto.",
        },
        {
          pregunta: "¿Trabajáis también con empresas y polígonos industriales?",
          respuesta:
            "Sí, mantenemos las zonas ajardinadas de empresas, naves y polígonos, con contratos de mantenimiento adaptados a cada instalación.",
        },
      ]}
    />
  )
}

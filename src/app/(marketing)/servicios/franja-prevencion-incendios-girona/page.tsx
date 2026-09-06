import type { Metadata } from "next"
import { getServicio } from "@/lib/site/data"
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate"

const servicio = getServicio("franja-prevencion-incendios-girona")!

export const metadata: Metadata = {
  title: "Franja de prevención de incendios en Girona",
  description:
    "Ejecutamos la franja perimetral de 25 metros exigida por la Generalitat de Catalunya en fincas y urbanizaciones de Girona junto a masa forestal. Cumple la normativa con RY Forest.",
  alternates: { canonical: `https://www.ryforest.com/servicios/${servicio.slug}` },
}

export default function Page() {
  return (
    <ServicePageTemplate
      servicio={servicio}
      respuestaDirecta="En RY Forest ejecutamos la franja de prevención de incendios (franja perimetral de 25 metros) exigida por la Llei 5/2003 en fincas y urbanizaciones de Girona situadas junto a terreno forestal. Desbrozamos, podamos y aclaramos la vegetación siguiendo los criterios técnicos oficiales, dejando tu propiedad en regla durante todo el año."
      incluye={[
        "Diagnóstico de si tu parcela está afectada por la obligación legal",
        "Desbroce de la vegetación de riesgo en la franja de 25 metros",
        "Poda de la parte baja de los árboles para reducir la continuidad vertical del combustible",
        "Aclareo de la masa forestal para aumentar la distancia entre copas",
        "Retirada y triturado de los restos generados",
        "Informe/factura detallada como justificante del trabajo realizado",
      ]}
      tiposTerreno={[
        {
          titulo: "Urbanizaciones en zona forestal",
          descripcion:
            "Conjuntos de viviendas situados a menos de 500 m de terreno forestal, obligados a mantener la franja de forma colectiva o individual.",
        },
        {
          titulo: "Viviendas aisladas y masías",
          descripcion: "Edificaciones aisladas rodeadas de bosque o matorral que deben mantener su propia franja perimetral.",
        },
        {
          titulo: "Instalaciones y polígonos",
          descripcion: "Naves, campings o instalaciones industriales colindantes con masa forestal.",
        },
        {
          titulo: "Fincas de gran superficie",
          descripcion: "Parcelas rústicas grandes con perímetros extensos que requieren planificación por tramos.",
        },
      ]}
      normativa={{
        titulo: "Qué exige la normativa catalana",
        contenido: (
          <>
            <p>
              La <strong>Llei 5/2003</strong>, de medidas de prevención de incendios forestales en
              las urbanizaciones, edificaciones y actividades situadas en terrenos forestales,
              obliga a mantener durante todo el año una franja perimetral de{" "}
              <strong>25 metros</strong> libre de vegetación que suponga riesgo de propagación de
              incendio, medida desde el límite de la edificación o urbanización.
            </p>
            <p>Los criterios técnicos habituales incluyen:</p>
            <ul>
              <li>Eliminar el matorral y la vegetación herbácea seca de la franja.</li>
              <li>Aclarar el arbolado para separar las copas entre sí.</li>
              <li>Podar la parte baja de los troncos hasta 2-3 metros de altura.</li>
              <li>Retirar la vegetación seca acumulada en el suelo.</li>
            </ul>
            <p className="text-sm text-zinc-500">
              El incumplimiento puede conllevar sanciones y, en caso de incendio, afectar a la
              cobertura de seguros. Recomendamos confirmar los criterios exactos con la Generalitat
              o el ayuntamiento; nosotros ejecutamos el trabajo conforme a esos criterios.
            </p>
          </>
        ),
      }}
      precios={{
        titulo: "Precios orientativos",
        contenido: (
          <>
            <p>El coste depende de la longitud del perímetro, la densidad de vegetación y la pendiente:</p>
            <ul>
              <li>Franja en terreno accesible y poco denso: desde 1-2 €/metro lineal.</li>
              <li>Franja con arbolado denso o pendiente: desde 2-4 €/metro lineal.</li>
              <li>Urbanizaciones con franja colectiva: presupuesto por tramos tras visita técnica.</li>
            </ul>
          </>
        ),
      }}
      faqs={[
        {
          pregunta: "¿Quién puede hacer la franja de prevención de incendios en una finca en Girona?",
          respuesta:
            "Cualquier empresa forestal con la maquinaria y el conocimiento técnico adecuado puede ejecutarla. En RY Forest llevamos años realizando franjas perimetrales en toda la provincia siguiendo los criterios de la Llei 5/2003.",
        },
        {
          pregunta: "¿Cómo sé si mi finca está obligada a hacer la franja?",
          respuesta:
            "Si tu vivienda o urbanización está a menos de 500 metros de terreno forestal, es muy probable que estés afectado. Podemos valorarlo en una visita o con fotos/ubicación de tu parcela.",
        },
        {
          pregunta: "¿Con qué frecuencia hay que repetir la franja?",
          respuesta:
            "La franja debe mantenerse libre de vegetación de riesgo durante todo el año, por lo que suele requerir un mantenimiento anual, normalmente antes del verano.",
        },
        {
          pregunta: "¿Qué pasa si no la hago?",
          respuesta:
            "El incumplimiento puede acarrear sanciones administrativas y, en caso de incendio forestal, dificultar la actuación de los bomberos y afectar a la responsabilidad del propietario.",
        },
        {
          pregunta: "¿Podéis coordinar la franja con varios vecinos de una urbanización?",
          respuesta:
            "Sí, trabajamos habitualmente con comunidades de propietarios y administradores de fincas para coordinar la franja perimetral conjunta de toda una urbanización.",
        },
      ]}
    />
  )
}

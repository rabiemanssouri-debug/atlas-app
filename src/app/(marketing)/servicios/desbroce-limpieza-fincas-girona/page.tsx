import type { Metadata } from "next"
import { getServicio } from "@/lib/site/data"
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate"

const servicio = getServicio("desbroce-limpieza-fincas-girona")!

export const metadata: Metadata = {
  title: "Desbroce y limpieza de fincas en Girona",
  description:
    "Desbroce y limpieza de fincas y terrenos forestales en toda la provincia de Girona. Maquinaria especializada, cumplimiento de la normativa de incendios y presupuesto gratuito.",
  alternates: { canonical: `https://www.ryforest.com/servicios/${servicio.slug}` },
}

export default function Page() {
  return (
    <ServicePageTemplate
      servicio={servicio}
      respuestaDirecta="En RY Forest realizamos desbroce y limpieza de fincas y terrenos forestales en toda la provincia de Girona. Con más de 8 años de experiencia, eliminamos maleza, matorral y restos vegetales con maquinaria especializada, dejando tu parcela segura y cumpliendo la normativa de prevención de incendios de la Generalitat de Catalunya."
      incluye={[
        "Visita previa y evaluación del terreno y su pendiente",
        "Desbroce con desbrozadora de cadenas, motoguadaña o tractor con brazo, según el terreno",
        "Retirada de matorral, zarzas, cañas y vegetación de riesgo",
        "Triturado in situ de los restos vegetales cuando es posible",
        "Retirada y gestión de los residuos que no se trituran",
        "Asesoramiento sobre la normativa de prevención de incendios aplicable a tu parcela",
      ]}
      tiposTerreno={[
        {
          titulo: "Fincas rústicas y parcelas forestales",
          descripcion:
            "Terrenos con vegetación acumulada durante años, a menudo con acceso complicado y pendiente.",
        },
        {
          titulo: "Urbanizaciones y segundas residencias",
          descripcion:
            "Parcelas junto a masa forestal donde la franja perimetral es obligatoria durante todo el año.",
        },
        {
          titulo: "Márgenes de caminos y cortafuegos",
          descripcion: "Franjas lineales para mantener accesos transitables y cortafuegos operativos.",
        },
        {
          titulo: "Pendientes pronunciadas",
          descripcion:
            "Zonas en las que la maquinaria convencional no puede trabajar y se requiere desbroce manual o con equipos ligeros.",
        },
      ]}
      normativa={{
        titulo: "Normativa y prevención de incendios",
        contenido: (
          <>
            <p>
              En Cataluña, la <strong>Llei 5/2003</strong> de medidas de prevención de incendios
              forestales obliga a los propietarios de urbanizaciones, edificaciones y
              instalaciones situadas a menos de 500 metros de terreno forestal a mantener una{" "}
              <strong>franja perimetral de 25 metros</strong> libre de vegetación de riesgo,
              durante todo el año.
            </p>
            <p>
              El desbroce ordinario de una finca no siempre coincide exactamente con los
              requisitos técnicos de esta franja (estratos de vegetación, distancia entre copas,
              poda de la parte baja de los árboles, etc.). Por eso, cuando detectamos que una
              parcela está afectada por esta obligación, te lo indicamos y adaptamos el trabajo
              para que cumpla la normativa vigente.
            </p>
            <p className="text-sm text-zinc-500">
              Cada ayuntamiento puede tener ordenanzas complementarias. Te recomendamos confirmar
              los requisitos concretos de tu municipio; nosotros te ayudamos a interpretarlos y
              a ejecutarlos.
            </p>
          </>
        ),
      }}
      precios={{
        titulo: "Precios orientativos",
        contenido: (
          <>
            <p>
              El precio del desbroce depende de la superficie, la densidad de vegetación, la
              pendiente y el acceso al terreno. Como referencia orientativa:
            </p>
            <ul>
              <li>Desbroce ligero en terreno llano y accesible: desde 0,15-0,30 €/m².</li>
              <li>Desbroce denso, con pendiente o acceso complicado: desde 0,30-0,60 €/m².</li>
              <li>Fincas grandes (&gt;5.000 m²): presupuesto cerrado tras visita técnica.</li>
            </ul>
            <p>
              Estas cifras son orientativas: siempre confirmamos el precio final con una visita o
              fotos del terreno antes de empezar.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          pregunta: "¿Necesito permiso para desbrozar mi finca en Girona?",
          respuesta:
            "Para el desbroce habitual de tu propia parcela normalmente no se necesita permiso, salvo que la finca esté en un espacio protegido o el ayuntamiento tenga una ordenanza específica. Si tienes dudas, lo comprobamos contigo antes de empezar.",
        },
        {
          pregunta: "¿Cuánto tarda el desbroce de una finca?",
          respuesta:
            "Depende de la superficie y densidad: una parcela de 1.000-2.000 m² suele realizarse en una jornada. Fincas más grandes o con mucha pendiente pueden requerir varios días.",
        },
        {
          pregunta: "¿Qué pasa con los residuos vegetales?",
          respuesta:
            "Siempre que es posible, trituramos los restos in situ para que actúen como abono natural. Si el volumen es muy grande, los retiramos y gestionamos su tratamiento como residuo vegetal.",
        },
        {
          pregunta: "¿Trabajáis en fincas con mucha pendiente?",
          respuesta:
            "Sí, disponemos de equipos y técnicas adaptadas para terrenos con pendiente pronunciada, incluyendo desbroce manual cuando la maquinaria no puede acceder con seguridad.",
        },
        {
          pregunta: "¿Podéis certificar que mi finca cumple la franja de prevención de incendios?",
          respuesta:
            "Podemos ejecutar el trabajo conforme a los criterios de la franja perimetral de 25 metros y facilitarte un informe/factura detallada del trabajo realizado como justificante ante el ayuntamiento.",
        },
      ]}
    />
  )
}

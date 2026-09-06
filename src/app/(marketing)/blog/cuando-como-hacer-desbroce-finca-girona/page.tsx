import type { Metadata } from "next"
import { getBlogPost, SITE } from "@/lib/site/data"
import { BlogPostTemplate } from "@/components/site/BlogPostTemplate"

const post = getBlogPost("cuando-como-hacer-desbroce-finca-girona")!

export const metadata: Metadata = {
  title: post.titulo,
  description: post.resumen,
  alternates: { canonical: `${SITE.domain}/blog/${post.slug}` },
}

export default function Page() {
  return (
    <BlogPostTemplate
      post={post}
      respuestaDirecta="El mejor momento para desbrozar una finca en Girona es entre finales de primavera y principios de verano, antes de que la vegetación seca alcance su punto de máximo riesgo de incendio. La técnica adecuada depende de la pendiente, la densidad de vegetación y el acceso al terreno."
      faqs={[
        {
          pregunta: "¿Cada cuánto hay que desbrozar una finca?",
          respuesta:
            "En general, una vez al año es suficiente para fincas de uso ocasional. Parcelas junto a masa forestal, afectadas por la franja de prevención de incendios, requieren mantenimiento anual obligatorio.",
        },
        {
          pregunta: "¿Es mejor desbrozar en verano o en primavera?",
          respuesta:
            "Lo ideal es hacerlo antes del verano, entre abril y junio, para llegar a la temporada de mayor riesgo de incendio con la finca ya limpia.",
        },
        {
          pregunta: "¿Puedo desbrozar yo mismo mi finca?",
          respuesta:
            "En parcelas pequeñas y de fácil acceso es posible con una desbrozadora manual. En fincas grandes, con pendiente o vegetación densa, es más seguro y eficiente contratar maquinaria y personal especializado.",
        },
      ]}
    >
      <h2>Cuándo desbrozar tu finca en Girona</h2>
      <p>
        El clima mediterráneo de la provincia de Girona hace que la vegetación crezca con fuerza
        en primavera y se seque durante el verano, aumentando el riesgo de incendio. Por eso, el
        momento más recomendable para desbrozar es <strong>entre abril y junio</strong>, antes de
        que empiece la temporada de mayor riesgo.
      </p>
      <p>
        Si tu finca está afectada por la franja de prevención de incendios, recuerda que la
        normativa exige mantenerla libre de vegetación de riesgo durante todo el año, no solo en
        verano.
      </p>

      <h2>Técnicas de desbroce según el terreno</h2>
      <table>
        <thead>
          <tr>
            <th>Tipo de terreno</th>
            <th>Técnica recomendada</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Terreno llano, vegetación ligera</td>
            <td>Desbrozadora de tractor o motoguadaña</td>
          </tr>
          <tr>
            <td>Vegetación densa (matorral, zarzas)</td>
            <td>Desbrozadora de cadenas o cabezal forestal</td>
          </tr>
          <tr>
            <td>Pendiente pronunciada</td>
            <td>Desbroce manual o equipos ligeros adaptados</td>
          </tr>
          <tr>
            <td>Fincas de gran superficie</td>
            <td>Combinación de maquinaria pesada y desbroce manual en puntos críticos</td>
          </tr>
        </tbody>
      </table>

      <h2>Errores habituales al desbrozar</h2>
      <ul>
        <li>Dejar la vegetación cortada amontonada en la propia finca, aumentando el combustible seco.</li>
        <li>No revisar si la parcela está afectada por la franja de prevención de incendios.</li>
        <li>Desbrozar demasiado tarde, ya con la vegetación completamente seca y el riesgo alto.</li>
        <li>Usar maquinaria inadecuada para la pendiente, con riesgo para el operario.</li>
      </ul>

      <h2>Qué hacer con los restos</h2>
      <p>
        La mejor opción es triturar los restos in situ: actúan como abono natural y evitas el
        riesgo asociado a la quema de restos vegetales, restringida en muchos municipios de
        Cataluña durante la época de mayor riesgo de incendio.
      </p>
    </BlogPostTemplate>
  )
}

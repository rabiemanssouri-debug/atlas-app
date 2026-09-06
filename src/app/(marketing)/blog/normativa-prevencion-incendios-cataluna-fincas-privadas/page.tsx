import type { Metadata } from "next"
import { getBlogPost, SITE } from "@/lib/site/data"
import { BlogPostTemplate } from "@/components/site/BlogPostTemplate"

const post = getBlogPost("normativa-prevencion-incendios-cataluna-fincas-privadas")!

export const metadata: Metadata = {
  title: post.titulo,
  description: post.resumen,
  alternates: { canonical: `${SITE.domain}/blog/${post.slug}` },
}

export default function Page() {
  return (
    <BlogPostTemplate
      post={post}
      respuestaDirecta="La Llei 5/2003 obliga a los propietarios de urbanizaciones, viviendas e instalaciones situadas a menos de 500 metros de terreno forestal en Cataluña a mantener una franja perimetral de 25 metros libre de vegetación de riesgo, durante todo el año, para reducir el riesgo de incendio forestal."
      faqs={[
        {
          pregunta: "¿A quién afecta la Llei 5/2003?",
          respuesta:
            "Afecta a propietarios de urbanizaciones, edificaciones aisladas, instalaciones y actividades situadas en terreno forestal o a menos de 500 metros de él, en todo el territorio catalán.",
        },
        {
          pregunta: "¿Qué pasa si no cumplo con la franja perimetral?",
          respuesta:
            "El incumplimiento puede conllevar sanciones administrativas y, en caso de incendio, dificultar la actuación de los servicios de emergencia y afectar a la responsabilidad del propietario.",
        },
        {
          pregunta: "¿Quién revisa que se cumple la normativa?",
          respuesta:
            "El control corresponde a la Generalitat de Catalunya (a través de los Agents Rurals) y a los ayuntamientos, que pueden requerir el cumplimiento de la franja en cualquier momento.",
        },
        {
          pregunta: "¿Puedo hacer la franja yo mismo?",
          respuesta:
            "Sí, si dispones de la maquinaria y conocimiento adecuados. En fincas grandes, con arbolado denso o pendiente, contratar a una empresa forestal es la opción más segura y eficiente.",
        },
      ]}
    >
      <h2>Qué es la franja de prevención de incendios</h2>
      <p>
        La <strong>Llei 5/2003</strong>, de medidas de prevención de incendios forestales en las
        urbanizaciones, edificaciones y actividades situadas en terrenos forestales, es la norma
        catalana que regula esta obligación. Su objetivo es reducir la propagación del fuego entre
        el bosque y las zonas habitadas, actuando sobre la vegetación más cercana a las
        edificaciones.
      </p>
      <p>
        En la práctica, esto significa mantener libre de vegetación de riesgo una{" "}
        <strong>franja perimetral de 25 metros</strong> alrededor de la urbanización o edificación,
        durante todo el año, no solo en verano.
      </p>

      <h2>¿A quién afecta?</h2>
      <ul>
        <li>Urbanizaciones y conjuntos de viviendas situados en terreno forestal o a menos de 500 m de él.</li>
        <li>Viviendas aisladas, masías y segundas residencias en zonas forestales.</li>
        <li>Instalaciones, campings y actividades económicas colindantes con masa forestal.</li>
        <li>Polígonos industriales y naves situadas cerca de bosque.</li>
      </ul>

      <h2>Qué incluye el mantenimiento de la franja</h2>
      <p>Los criterios técnicos habituales para cumplir con la franja perimetral incluyen:</p>
      <ul>
        <li>Eliminar el matorral y la vegetación herbácea seca.</li>
        <li>Aclarar el arbolado para separar las copas de los árboles entre sí.</li>
        <li>Podar la parte baja de los troncos, hasta 2-3 metros de altura.</li>
        <li>Retirar la vegetación seca acumulada en el suelo.</li>
      </ul>

      <h2>Cuándo hacerlo</h2>
      <p>
        Aunque la obligación es de mantenimiento durante todo el año, el momento habitual para
        ejecutar el trabajo es antes del inicio de la temporada de riesgo alto de incendio, que en
        Cataluña suele concentrarse entre finales de primavera y el verano. Muchos propietarios lo
        combinan con el desbroce general de la finca.
      </p>

      <h2>Consecuencias de no cumplir la normativa</h2>
      <p>
        No mantener la franja puede conllevar sanciones administrativas por parte del
        ayuntamiento o la Generalitat, y en caso de incendio forestal, puede complicar la
        actuación de los bomberos y afectar a la responsabilidad civil del propietario frente a
        posibles daños.
      </p>

      <p className="text-sm text-zinc-500">
        Este artículo tiene carácter informativo general. Los requisitos concretos pueden variar
        según el municipio y las características de cada parcela: te recomendamos confirmarlos
        con tu ayuntamiento o con la Generalitat de Catalunya.
      </p>
    </BlogPostTemplate>
  )
}

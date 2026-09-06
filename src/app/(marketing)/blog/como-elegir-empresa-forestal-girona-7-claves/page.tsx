import type { Metadata } from "next"
import { getBlogPost, SITE } from "@/lib/site/data"
import { BlogPostTemplate } from "@/components/site/BlogPostTemplate"

const post = getBlogPost("como-elegir-empresa-forestal-girona-7-claves")!

export const metadata: Metadata = {
  title: post.titulo,
  description: post.resumen,
  alternates: { canonical: `${SITE.domain}/blog/${post.slug}` },
}

export default function Page() {
  return (
    <BlogPostTemplate
      post={post}
      respuestaDirecta="Antes de contratar una empresa forestal en Girona conviene comprobar que tiene seguro de responsabilidad civil, experiencia demostrable, presupuesto por escrito, conocimiento de la normativa de incendios y maquinaria adecuada para tu tipo de terreno."
      faqs={[
        {
          pregunta: "¿Es obligatorio que la empresa tenga seguro?",
          respuesta:
            "No es un requisito legal para el cliente, pero sí muy recomendable: sin seguro de responsabilidad civil, cualquier daño durante el trabajo (a tu propiedad, a un vecino o al propio operario) podría recaer sobre ti como propietario.",
        },
        {
          pregunta: "¿Debo pedir presupuesto por escrito?",
          respuesta:
            "Sí, siempre. Un presupuesto detallado por escrito evita malentendidos sobre el alcance del trabajo, el precio final y qué está incluido (por ejemplo, la gestión de residuos).",
        },
        {
          pregunta: "¿Cómo sé si una empresa conoce la normativa de incendios?",
          respuesta:
            "Pregúntale directamente si trabaja con los criterios de la franja perimetral de 25 metros de la Llei 5/2003. Una empresa con experiencia real en Girona debería conocerla sin problema.",
        },
      ]}
    >
      <p>
        No todas las empresas forestales ofrecen las mismas garantías. Estas son las claves que
        recomendamos revisar antes de contratar un desbroce, tala, poda o mantenimiento de jardín
        en la provincia de Girona.
      </p>

      <h2>1. Seguro de responsabilidad civil</h2>
      <p>
        Los trabajos forestales implican maquinaria pesada, herramientas de corte y, en muchos
        casos, trabajos en altura. Comprueba que la empresa dispone de seguro de responsabilidad
        civil que cubra posibles daños durante la ejecución del trabajo.
      </p>

      <h2>2. Experiencia demostrable en la zona</h2>
      <p>
        Girona tiene una orografía y un clima particulares: pendientes pronunciadas, fincas de
        difícil acceso y un riesgo de incendio estacional marcado. Una empresa con experiencia
        real en la provincia conocerá mejor cómo abordar cada tipo de terreno.
      </p>

      <h2>3. Presupuesto por escrito y detallado</h2>
      <p>
        Desconfía de presupuestos verbales o excesivamente genéricos. Un presupuesto serio debe
        detallar la superficie o alcance del trabajo, qué incluye (maquinaria, gestión de
        residuos, desplazamiento) y el precio final.
      </p>

      <h2>4. Conocimiento de la normativa de prevención de incendios</h2>
      <p>
        Si tu finca está cerca de terreno forestal, es probable que esté afectada por la franja
        perimetral de 25 metros de la Llei 5/2003. La empresa debería poder identificarlo y
        ejecutar el trabajo conforme a esos criterios.
      </p>

      <h2>5. Maquinaria adecuada al terreno</h2>
      <p>
        No todas las fincas se trabajan igual: pendientes pronunciadas, terrenos rocosos o
        vegetación muy densa requieren maquinaria y técnicas específicas. Pregunta qué equipos
        usarán en tu caso concreto.
      </p>

      <h2>6. Gestión de los residuos vegetales</h2>
      <p>
        Confirma qué se hace con los restos: si se trituran in situ, se retiran o quedan
        apilados en la finca. Es un punto que a menudo genera sorpresas si no se aclara antes.
      </p>

      <h2>7. Referencias y opiniones reales</h2>
      <p>
        Busca opiniones de otros clientes de la zona (Google, recomendaciones de vecinos o
        administradores de fincas). La experiencia de otros propietarios en Girona es uno de los
        mejores indicadores de la calidad del servicio.
      </p>
    </BlogPostTemplate>
  )
}

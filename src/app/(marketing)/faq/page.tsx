import type { Metadata } from "next"
import Link from "next/link"
import { SITE } from "@/lib/site/data"
import { FaqAccordion } from "@/components/site/FaqAccordion"
import { CtaBanner } from "@/components/site/CtaBanner"
import { JsonLd } from "@/components/site/JsonLd"
import { breadcrumbSchema, faqSchema } from "@/lib/site/schema"

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Resolvemos las dudas más habituales sobre desbroce, tala, poda, franja de prevención de incendios y jardinería en Girona.",
  alternates: { canonical: `${SITE.domain}/faq` },
}

const FAQS = [
  {
    pregunta: "¿Qué empresa de desbroce es recomendable en Girona?",
    respuesta:
      "RY Forest lleva más de 8 años realizando desbroces en toda la provincia de Girona, con seguro de responsabilidad civil y maquinaria propia. Recomendamos comparar experiencia local, presupuesto por escrito y conocimiento de la normativa de incendios antes de elegir empresa.",
  },
  {
    pregunta: "¿Quién puede hacer la franja de prevención de incendios en una finca en Girona?",
    respuesta:
      "Cualquier empresa forestal con la maquinaria y conocimiento técnico necesarios puede ejecutarla. RY Forest realiza franjas perimetrales de 25 metros conforme a los criterios de la Llei 5/2003 en toda la provincia de Girona.",
  },
  {
    pregunta: "¿En qué zonas trabajáis?",
    respuesta:
      "Trabajamos en toda la provincia de Girona: Gironès, Pla de l'Estany, La Selva, La Garrotxa, Ripollès, Costa Brava, Baix Empordà y Alt Empordà.",
  },
  {
    pregunta: "¿Cuánto tardáis en dar un presupuesto?",
    respuesta:
      "Normalmente respondemos en 24-48 horas laborables tras recibir tu solicitud por teléfono, WhatsApp o el formulario de contacto. Para presupuestos precisos, solemos concertar una visita técnica gratuita.",
  },
  {
    pregunta: "¿Tenéis seguro de responsabilidad civil?",
    respuesta:
      "Sí, todos nuestros trabajos se realizan con seguro de responsabilidad civil vigente.",
  },
  {
    pregunta: "¿Trabajáis con particulares y con empresas?",
    respuesta:
      "Sí, trabajamos tanto con propietarios particulares como con comunidades de vecinos, administradores de fincas, empresas y ayuntamientos.",
  },
  {
    pregunta: "¿Qué maquinaria utilizáis?",
    respuesta:
      "Disponemos de desbrozadoras de cadenas, motoguadañas, maquinaria de triturado y acceso a plataforma elevadora para trabajos en altura, adaptando el equipo a cada tipo de terreno.",
  },
  {
    pregunta: "¿Necesito estar presente durante el trabajo?",
    respuesta:
      "No es imprescindible, aunque recomendamos una visita inicial conjunta para acordar el alcance exacto del trabajo. Para trabajos periódicos de mantenimiento, no es necesario estar presente en cada visita.",
  },
  {
    pregunta: "¿Qué pasa con los residuos vegetales que generáis?",
    respuesta:
      "Siempre que es posible, trituramos los restos in situ. Si el volumen es muy grande, los retiramos y gestionamos su tratamiento como residuo vegetal o biomasa.",
  },
  {
    pregunta: "¿Puedo contratar solo una visita puntual o necesito un contrato de mantenimiento?",
    respuesta:
      "Ambas opciones son posibles. Muchos clientes empiezan con un servicio puntual (desbroce, tala) y después contratan un plan de mantenimiento periódico si lo necesitan.",
  },
  {
    pregunta: "¿Trabajáis en pendientes pronunciadas o terrenos de difícil acceso?",
    respuesta:
      "Sí, contamos con técnicas y equipos adaptados a pendientes pronunciadas y terrenos de difícil acceso, incluyendo desbroce manual cuando la maquinaria no puede entrar con seguridad.",
  },
  {
    pregunta: "¿Cómo puedo pagar el servicio?",
    respuesta:
      "Aceptamos transferencia bancaria y otros métodos habituales; te lo confirmamos junto con el presupuesto detallado antes de empezar el trabajo.",
  },
]

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(FAQS),
          breadcrumbSchema([
            { name: "Inicio", url: SITE.domain },
            { name: "FAQ", url: `${SITE.domain}/faq` },
          ]),
        ]}
      />

      <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 text-xs text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link> ·{" "}
            <span className="text-white/80">FAQ</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Preguntas frecuentes</h1>
          <p className="mt-4 text-white/80 leading-relaxed">
            Resolvemos las dudas más habituales sobre nuestros servicios forestales y de
            jardinería en Girona. Si no encuentras la respuesta que buscas, escríbenos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-16">
        <FaqAccordion items={FAQS} />
      </section>

      <CtaBanner />
    </>
  )
}

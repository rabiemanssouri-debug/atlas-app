import type { Metadata } from "next"
import { getServicio } from "@/lib/site/data"
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate"

const servicio = getServicio("vallados-cerramientos-rurales-girona")!

export const metadata: Metadata = {
  title: "Vallados y cerramientos rurales en Girona",
  description:
    "Instalación de vallados ganaderos, cinegéticos y perimetrales en fincas rústicas de Girona. Cerramientos adaptados al terreno, resistentes y con presupuesto claro.",
  alternates: { canonical: `https://www.ryforest.com/servicios/${servicio.slug}` },
}

export default function Page() {
  return (
    <ServicePageTemplate
      servicio={servicio}
      respuestaDirecta="En RY Forest instalamos vallados y cerramientos rurales en fincas de toda la provincia de Girona: vallados ganaderos, cinegéticos y perimetrales adaptados al terreno y al uso de la parcela. Trabajamos con postes de madera o metálicos y malla adaptada a cada necesidad."
      incluye={[
        "Estudio previo del terreno y del tipo de cerramiento necesario",
        "Instalación de postes de madera tratada o metálicos",
        "Colocación de malla ganadera, cinegética o electrificada según el caso",
        "Cerramientos perimetrales de fincas y parcelas",
        "Puertas y accesos adaptados a vehículos o maquinaria",
        "Mantenimiento y reparación de vallados existentes",
      ]}
      tiposTerreno={[
        {
          titulo: "Fincas ganaderas",
          descripcion: "Vallado resistente para contener ganado ovino, caprino, equino o vacuno.",
        },
        {
          titulo: "Cotos y fincas cinegéticas",
          descripcion: "Cerramientos altos para control de fauna cinegética en fincas de caza.",
        },
        {
          titulo: "Delimitación perimetral de parcelas",
          descripcion: "Vallado de todo el perímetro de una finca rústica para delimitar la propiedad.",
        },
        {
          titulo: "Terrenos irregulares o con pendiente",
          descripcion: "Instalación adaptada a desniveles y afloramientos rocosos habituales en la zona.",
        },
      ]}
      precios={{
        titulo: "Precios orientativos",
        contenido: (
          <>
            <p>El precio del vallado depende del tipo de malla, el material de los postes y la longitud:</p>
            <ul>
              <li>Vallado ganadero sencillo: desde 6-12 €/metro lineal.</li>
              <li>Vallado cinegético o reforzado: desde 10-18 €/metro lineal.</li>
              <li>Cerramientos perimetrales largos: presupuesto cerrado tras visita técnica.</li>
            </ul>
          </>
        ),
      }}
      faqs={[
        {
          pregunta: "¿Necesito permiso para instalar un vallado en mi finca?",
          respuesta:
            "En suelo rústico, algunos ayuntamientos exigen licencia o comunicación previa según la altura y el tipo de cerramiento. Te ayudamos a comprobarlo antes de instalar el vallado.",
        },
        {
          pregunta: "¿Qué tipo de vallado es mejor para ganado?",
          respuesta:
            "Depende del tipo de animal: para ganado ovino y caprino se suele usar malla ganadera anudada; para equino y vacuno, malla más reforzada o vallado electrificado.",
        },
        {
          pregunta: "¿Podéis reparar un vallado ya instalado?",
          respuesta:
            "Sí, hacemos reparación y mantenimiento de vallados existentes, sustituyendo postes o tramos de malla dañados.",
        },
        {
          pregunta: "¿Cuánto tarda la instalación de un vallado?",
          respuesta:
            "Depende de la longitud y el terreno: un vallado de unos cientos de metros en terreno accesible suele instalarse en 1-3 jornadas.",
        },
      ]}
    />
  )
}

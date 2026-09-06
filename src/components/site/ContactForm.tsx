"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { Loader2, CheckCircle2 } from "lucide-react"
import { contactoSchema, type ContactoFormData } from "@/lib/validations/contacto"
import { SERVICIOS } from "@/lib/site/data"

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactoFormData>({
    resolver: zodResolver(contactoSchema),
  })

  async function onSubmit(data: ContactoFormData) {
    setServerError(null)
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error ?? "No se pudo enviar el mensaje")
      }
      setSent(true)
      reset()
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "No se pudo enviar el mensaje")
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-green-600" />
        <h3 className="text-lg font-semibold text-zinc-900">¡Mensaje enviado!</h3>
        <p className="text-sm text-zinc-600">
          Gracias por contactar con RY Forest. Te responderemos en menos de 24-48h laborables.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 text-sm font-semibold text-[var(--color-ry-green)] underline underline-offset-2"
        >
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      {/* Honeypot: invisible para personas, los bots suelen rellenarlo */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre y apellidos" error={errors.nombre?.message}>
          <input
            {...register("nombre")}
            className="ry-input"
            placeholder="Nombre completo"
            autoComplete="name"
          />
        </Field>
        <Field label="Teléfono" error={errors.telefono?.message}>
          <input
            {...register("telefono")}
            className="ry-input"
            placeholder="600 000 000"
            autoComplete="tel"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email (opcional)" error={errors.email?.message}>
          <input
            {...register("email")}
            type="email"
            className="ry-input"
            placeholder="tucorreo@ejemplo.com"
            autoComplete="email"
          />
        </Field>
        <Field label="Municipio de la finca (opcional)">
          <input {...register("municipio")} className="ry-input" placeholder="Ej. Cassà de la Selva" />
        </Field>
      </div>

      <Field label="Servicio que necesitas (opcional)">
        <select {...register("servicio")} className="ry-input">
          <option value="">Selecciona un servicio</option>
          {SERVICIOS.map((s) => (
            <option key={s.slug} value={s.titulo}>
              {s.titulo}
            </option>
          ))}
          <option value="Otro">Otro / no lo sé todavía</option>
        </select>
      </Field>

      <Field label="Cuéntanos qué necesitas" error={errors.mensaje?.message}>
        <textarea
          {...register("mensaje")}
          rows={4}
          className="ry-input resize-none"
          placeholder="Ej. Tengo una finca de 3.000 m² en Llagostera con mucha maleza y quiero pedir presupuesto de desbroce."
        />
      </Field>

      <label className="flex items-start gap-2 text-xs text-zinc-600">
        <input type="checkbox" {...register("privacidad")} className="mt-0.5 h-4 w-4" />
        <span>
          Al enviar este formulario aceptas nuestra{" "}
          <Link href="/politica-de-privacidad" className="underline underline-offset-2">
            política de privacidad
          </Link>
          . Tus datos se usarán únicamente para responder a tu solicitud.
        </span>
      </label>
      {errors.privacidad?.message && (
        <p className="-mt-2 text-xs text-red-600">{errors.privacidad.message}</p>
      )}

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 flex items-center justify-center gap-2 rounded-md bg-[var(--color-ry-green)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Enviar solicitud
      </button>

      <style jsx global>{`
        .ry-input {
          width: 100%;
          border: 1px solid #d4d4d8;
          border-radius: 0.5rem;
          padding: 0.6rem 0.75rem;
          font-size: 0.875rem;
          background: white;
        }
        .ry-input:focus {
          outline: 2px solid var(--color-ry-green);
          outline-offset: 1px;
        }
      `}</style>
    </form>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-zinc-700">{label}</span>
      {children}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  )
}

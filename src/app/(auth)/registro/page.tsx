'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function RegistroPage() {
  const [form, setForm] = useState({ nombre: '', empresa: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (form.password.length < 6) { setError('La contraseña debe tener al menos 6 caracteres'); return }

    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { nombre: form.nombre, empresa_nombre: form.empresa },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    window.location.href = '/dashboard'
  }

  const inputClass = "w-full px-3.5 py-2.5 border border-white/10 rounded-xl text-sm bg-white/5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
  const labelClass = "block text-xs font-medium text-zinc-400 mb-1.5"

  return (
    <div className="min-h-screen flex">
      {/* Panel izquierdo — marca */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0f172a] flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="text-xl font-semibold text-white">Atlas</span>
        </div>

        <div className="relative space-y-8">
          <div>
            <h2 className="text-4xl font-bold text-white leading-tight">
              Presupuestos y facturas<br />
              <span className="text-blue-400">sin complicaciones.</span>
            </h2>
            <p className="mt-4 text-slate-400 text-lg leading-relaxed">
              Crea presupuestos profesionales, convierte a factura con un clic y cobra antes.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: '✦', text: 'Presupuestos con PDF profesional en segundos' },
              { icon: '✦', text: 'Convierte presupuesto a factura con un clic' },
              { icon: '✦', text: 'Control total de cobros y pagos pendientes' },
            ].map(f => (
              <div key={f.text} className="flex items-start gap-3">
                <span className="text-blue-400 text-xs mt-1">{f.icon}</span>
                <span className="text-slate-300 text-sm">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative border border-slate-700 rounded-2xl p-5 bg-slate-800/50 backdrop-blur-sm">
          <p className="text-slate-300 text-sm leading-relaxed italic">
            "Antes tardaba horas haciendo facturas en Excel. Ahora lo hago en 5 minutos y queda profesional."
          </p>
          <div className="mt-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">CG</div>
            <div>
              <p className="text-white text-xs font-medium">Carlos García</p>
              <p className="text-slate-500 text-xs">Piscinas García S.L.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className="flex-1 flex items-center justify-center p-8 bg-[#0a0a0a]">
        <div className="w-full max-w-sm">
          {/* Logo mobile */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-lg font-semibold text-white">Atlas</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white">Crea tu cuenta</h1>
            <p className="text-sm text-zinc-500 mt-1">Gratis, sin tarjeta de crédito</p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Tu nombre</label>
                <input type="text" name="nombre" value={form.nombre} onChange={handleChange} placeholder="Carlos" required className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Empresa</label>
                <input type="text" name="empresa" value={form.empresa} onChange={handleChange} placeholder="García S.L." required className={inputClass} />
              </div>
            </div>

            <div>
              <label className={labelClass}>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="carlos@empresa.com" required className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Contraseña</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Mínimo 6 caracteres" required className={inputClass} />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-500 disabled:opacity-60 transition-all mt-1"
            >
              {loading ? 'Creando cuenta...' : 'Crear cuenta gratis'}
            </button>
          </form>

          <p className="text-center text-xs text-zinc-600 mt-5">
            Al registrarte aceptas los{' '}
            <Link href="/terminos" className="text-zinc-400 hover:text-white transition-colors">términos de uso</Link>
            {' '}y la{' '}
            <Link href="/privacidad" className="text-zinc-400 hover:text-white transition-colors">política de privacidad</Link>
          </p>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-sm text-zinc-500">
              ¿Ya tienes cuenta?{' '}
              <Link href="/login" className="text-white font-semibold hover:text-blue-400 transition-colors">
                Inicia sesión
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

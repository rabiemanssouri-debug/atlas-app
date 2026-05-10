import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  const user = session?.user
  if (!user) return NextResponse.json({ error: 'No autenticado' }, { status: 401 })

  const { data: existing } = await supabase.from('usuarios').select('id').eq('id', user.id).single()
  if (existing) return NextResponse.json({ ok: true })

  const body = await req.json().catch(() => ({}))
  const empresaNombre = user.user_metadata?.empresa_nombre || body.empresa || user.email!.split('@')[0]
  const nombre = user.user_metadata?.nombre || body.nombre || user.email!.split('@')[0]

  const { error } = await supabase.rpc('setup_new_user', {
    p_user_id: user.id,
    p_email: user.email!,
    empresa_nombre: empresaNombre,
    usuario_nombre: nombre,
  })

  if (error) {
    return NextResponse.json({ error: 'Error creando empresa: ' + error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}

import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type { EmailOtpType } from '@supabase/supabase-js'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType | null
  const next = searchParams.get('next') ?? '/dashboard'

  const supabase = await createClient()
  let sessionOk = false

  // Flujo PKCE (OAuth, magic link moderno)
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) sessionOk = true
  }

  // Flujo token hash (confirmación de email clásica)
  if (!sessionOk && token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash, type })
    if (!error) sessionOk = true
  }

  if (!sessionOk) {
    return NextResponse.redirect(`${origin}/login?error=auth`)
  }

  // Asegurar que empresa/usuario existen (por si el trigger falló)
  await fetch(`${origin}/api/auth/setup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: request.headers.get('cookie') ?? '' },
    body: JSON.stringify({}),
  }).catch(() => null)

  return NextResponse.redirect(`${origin}${next}`)
}

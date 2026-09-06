import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// Solo el panel de gestión interno (Atlas) requiere sesión. La web pública
// de RY Forest (home, /servicios, /blog, /contacto, etc.) queda siempre
// accesible sin login.
const PROTECTED_PREFIXES = [
  '/dashboard',
  '/clientes',
  '/facturas',
  '/presupuestos',
  '/proyectos',
  '/configuracion',
]
const AUTH_PAGES = ['/login', '/registro']

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtected = PROTECTED_PREFIXES.some(
    (r) => pathname === r || pathname.startsWith(`${r}/`)
  )
  const isAuthPage = AUTH_PAGES.includes(pathname)

  // La web pública (marketing, blog, legales, API de contacto...) no
  // necesita saber si hay sesión: evitamos crear el cliente de Supabase para
  // que esas páginas sigan funcionando aunque Supabase esté mal configurado
  // o caído, y para no pagar el coste de esa llamada en tráfico público.
  if (!isProtected && !isAuthPage) {
    return NextResponse.next()
  }

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // getSession lee la cookie localmente sin llamada de red
  const { data: { session } } = await supabase.auth.getSession()

  if (!session && isProtected) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  if (session && isAuthPage) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}

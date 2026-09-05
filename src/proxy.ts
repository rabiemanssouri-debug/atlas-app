import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  // Reenviamos la ruta actual como cabecera para que el layout raíz pueda
  // fijar el atributo lang="ca"/"es" del <html> en las páginas catalanas.
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', request.nextUrl.pathname)

  let supabaseResponse = NextResponse.next({ request: { headers: requestHeaders } })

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
          supabaseResponse = NextResponse.next({ request: { headers: requestHeaders } })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // getSession lee la cookie localmente sin llamada de red
  const { data: { session } } = await supabase.auth.getSession()

  const { pathname } = request.nextUrl

  // Solo las rutas del panel de gestión (CRM) requieren sesión. Todo lo demás
  // —incluida la web pública de RY Forest en /, /servicios, /ca, etc.— es
  // público por defecto, así no hace falta enumerar cada página de marketing.
  const protectedPrefixes = ['/dashboard', '/clientes', '/presupuestos', '/facturas', '/proyectos', '/configuracion']
  const isProtected = protectedPrefixes.some(p => pathname === p || pathname.startsWith(`${p}/`))

  if (!session && isProtected) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  if (session && (pathname === '/login' || pathname === '/registro')) {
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

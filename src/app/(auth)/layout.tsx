import type { Metadata } from 'next'

// El panel de acceso es una herramienta interna, no debe indexarse.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children
}

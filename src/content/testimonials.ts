import type { Testimonial } from '@/types/marketing'

// IMPORTANTE: estas son reseñas de EJEMPLO para mostrar el diseño de la sección.
// TODO (RY Forest): sustituir por reseñas reales de clientes (Google Business Profile
// u otras) antes de publicar la web. No mostrar como reseñas verificadas hasta entonces.
export const TESTIMONIALS_ARE_PLACEHOLDER = true

export const TESTIMONIALS: Testimonial[] = [
  {
    initials: 'J. M.',
    location: { es: 'Cassà de la Selva', ca: 'Cassà de la Selva' },
    serviceId: 'desbroce',
    quote: {
      es: 'Ejemplo de reseña — sustituir por opinión real de un cliente sobre el desbroce de su finca.',
      ca: 'Exemple de ressenya — substituir per opinió real d\'un client sobre el desbrossament de la seva finca.',
    },
  },
  {
    initials: 'A. R.',
    location: { es: 'Sant Feliu de Guíxols', ca: 'Sant Feliu de Guíxols' },
    serviceId: 'franja-incendios',
    quote: {
      es: 'Ejemplo de reseña — sustituir por opinión real sobre la franja de prevención de incendios ejecutada.',
      ca: 'Exemple de ressenya — substituir per opinió real sobre la franja de prevenció d\'incendis executada.',
    },
  },
  {
    initials: 'C. P.',
    location: { es: 'Girona capital', ca: 'Girona ciutat' },
    serviceId: 'poda',
    quote: {
      es: 'Ejemplo de reseña — sustituir por opinión real sobre la poda en altura realizada.',
      ca: 'Exemple de ressenya — substituir per opinió real sobre l\'esporga en alçada realitzada.',
    },
  },
]

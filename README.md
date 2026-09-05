This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Estructura de la app

Este proyecto sirve dos cosas desde el mismo Next.js:

- **Web pública de RY Forest** (empresa de servicios forestales y jardinería en Girona): páginas de marketing en `src/app/(marketing-es)` (español, sin prefijo: `/`, `/servicios`, `/blog`...) y `src/app/(marketing-ca)/ca` (catalán: `/ca`, `/ca/serveis`, `/ca/blog`...). El contenido (servicios, blog, FAQ, proyectos) vive en `src/content/`.
- **Panel de gestión (Atlas CRM)**: presupuestos, facturas, clientes y proyectos internos, bajo `src/app/(dashboard)` y protegido por sesión (`/login`, `/dashboard`, `/clientes`, `/presupuestos`, `/facturas`, `/configuracion`).

`src/proxy.ts` (middleware) solo exige sesión para las rutas del panel de gestión; toda página fuera de esos prefijos es pública.

Antes de publicar la web, revisar los `TODO` marcados en `src/content/` (razón social/NIF en `legal.ts`, reseñas de ejemplo en `testimonials.ts`, proyectos ilustrativos en `projects.ts`) y configurar `RESEND_API_KEY` para que el formulario de `/contacto` envíe los leads por email.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

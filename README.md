# GreenTrack – Landing Page

Landing page de GreenTrack: sostenibilidad para PYMES. Proyecto Next.js listo para desplegar en Vercel.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Desplegar en Vercel

1. Sube el proyecto a un repositorio en GitHub (o GitLab/Bitbucket).
2. Entra en [vercel.com](https://vercel.com) e inicia sesión.
3. **Add New** → **Project** y conecta tu repositorio.
4. Vercel detectará Next.js; deja **Build Command** (`npm run build`) y **Output Directory** por defecto.
5. Pulsa **Deploy**.

O desde la terminal (con [Vercel CLI](https://vercel.com/cli)):

```bash
npm i -g vercel
vercel
```

Sigue los pasos y tu landing quedará publicada con una URL tipo `tu-proyecto.vercel.app`.

## Estructura

- `app/page.tsx` – Página principal (landing)
- `app/layout.tsx` – Layout y metadata
- `app/globals.css` – Estilos globales con Tailwind

## Scripts

- `npm run dev` – Servidor de desarrollo
- `npm run build` – Build de producción
- `npm run start` – Servidor de producción (tras `build`)
- `npm run lint` – Linter

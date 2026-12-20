# Himanshu portfolio (3D creator style)

Vite + React + TypeScript + Tailwind + Framer Motion + Lucide.

    npm install
    npm run dev      # http://localhost:5173
    npm run build

Edit text, services, projects and the WhatsApp number in `src/data.ts`.
Put images in `public/img/`. Portrait: replace `public/img/me.webp` (now `public/img/me.webp`, shown as a rounded card; a transparent cutout also works if you remove the rounding in `src/sections/Hero.tsx`).

Blog posts live in `src/posts.ts` (copy a post to the top of the list); their images go in `public/blog/`. The build writes one HTML page per post, plus `sitemap.xml` and `robots.txt`.

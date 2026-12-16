# ASAR. — The AI Universe

A cinematic, responsive personal portfolio built with **Next.js App Router**, React, TypeScript and custom CSS. The selected AI-universe portal artwork is used as the hero visual.

## Pages
- `/` Home — hero, about (with photo), what I do, featured projects, short tech stack, journey (education), contact teaser
- `/tech-stack` — full tech stack in detail with an interactive 3D sphere
- `/projects` — all projects with filters, live demos, code links and a list of data notebooks
- `/blog` — posts about the projects, one page each; add new posts in `lib/blog.ts`
- `/contact` — all contact details (phone/WhatsApp, LinkedIn, GitHub, location, education)
- `/lets-talk` — freelance page with a message builder that opens WhatsApp

Shared data (phone, links, tech categories) lives in `lib/site.ts`. Projects live in `lib/projects.ts`: add an entry there (image in `public/images/projects/`, 16:10) and it appears on the site; set `featured: true` to show it on the home page. 3D scenes use three.js (`components/HeroCanvas.tsx`, `PageCanvas.tsx`, `TechSphere.tsx`).

## Not included yet
- Backend / database, email address

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the framework preset as Next.js.
4. Build command: `npm run build` (default is fine).
5. Deploy. No environment variables are required for this static portfolio version.

## Before publishing
- Review the bio and technology list for accuracy.
- Add a professional email address if you want an email contact link.
- Add a CV only when the final PDF is ready.

## Visual asset
`public/images/ai-universe-portal.webp` is the user-selected hero reference image.

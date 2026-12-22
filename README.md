# ASAR. — The AI Universe

A responsive personal portfolio built with **Next.js App Router**, React, TypeScript, three.js and custom CSS.

## Pages
- `/` Home — a mountain panorama with an interactive night sky, CV download, selected projects, biography, education and recent posts.
- `/tech-stack` — full tech stack in detail with an interactive 3D sphere
- `/projects` — searchable projects, category filters, technical details, related posts and data notebooks. Use `/projects?demo=1` to show only projects with public demos.
- `/blog` — posts about the projects, one page each; add new posts in `lib/blog.ts`
- `/contact` — phone, WhatsApp, LinkedIn, GitHub, location and CV
- `/lets-talk` — project enquiry form with message preview, copy and WhatsApp options

## Updating content
- Edit contact details and skills in `lib/site.ts`. Replace `public/muhammad-usman-cv.pdf` when experience or contact details change.
- Add projects to `lib/projects.ts` and put 16:10 images in `public/images/projects/`. Set `featured: true` to include a project on the home page. Set `article` to the slug of a related post and `demo` to a working public URL. Counts update automatically.
- The home scene lives in `components/home/`. Its canvas draws a field of stars with perspective and pauses off screen. It starts still for visitors who prefer reduced motion. Inner pages use three.js in `components/PageCanvas.tsx` and `components/TechSphere.tsx`. The content remains usable without WebGL.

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
- Confirm the CV and project links are up to date.

## Visual assets
The home page uses AI-generated illustrations inspired by the mountains of Kashmir. The three `horizon*.webp` files in `public/images/` cover desktop, phone and ultrawide displays. The original portal artwork illustrates the portfolio entry in the project library.

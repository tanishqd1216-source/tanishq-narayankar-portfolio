# Tanishq Narayankar

Personal portfolio for hiring conversations. Tanishq is a B.Tech Mechanical Engineering student at IIT Bombay (Class of 2027), open to Product & Growth roles.

The site covers two internships — Product & Growth at Vetic (AI voice agents, CX dashboards, real-time calling pipelines) and Founder's Office at GradPipe (user research, growth, RAG pipelines) — plus two projects: a Voice Agent Dashboard & Persistence Layer and the Pending Justices judicial-backlog case study (top 10 of 400+ teams at ConsultX, IIT Bombay).

The page is meant to be sent with a résumé. A recruiter can scan the opening and the two roles. An engineer can read the project write-ups.

## Run it locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

## Portrait

The hero uses `public/tanishq-portrait.jpg` (4:5) on desktop and `public/tanishq-avatar.jpg` (square face crop) on phones. To replace them, save new photos at those paths. `portraitSrc` and `portraitFaceSrc` in `src/lib/content.ts` point at them.

## Edit the copy

All names, dates, role descriptions, and project text live in `src/lib/content.ts`. The résumé PDF is at `public/Tanishq_1Pg_Product.pdf`.

Deep links:

- `/#work` for experience
- `/#projects` for projects
- `/work/vetic`, `/work/gradpipe`
- `/projects/voice-agent-dashboard`, `/projects/pending-justices`
- `/#contact`

## Production

```bash
npm run build
npm start
```

The live site is [tanishqnarayankarfolio.vercel.app](https://tanishqnarayankarfolio.vercel.app), deployed on Vercel from `main`. Its address is the fallback for `metadataBase` in `src/app/layout.tsx`, which builds full URLs for link previews. If you move to a custom domain, set `NEXT_PUBLIC_SITE_URL` in Vercel or change that fallback. The site does not require API keys.

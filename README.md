# portfolio-website

Portfolio of Ho Zong Chun, frontend developer: case studies, experience and a printable resume.

Live at **https://helloozc.github.io/portfolio-website/**

## Stack

React 19 · TypeScript · React Router · Tailwind CSS v4 · Vite · Vitest

## Run it

```bash
npm install
npm run dev        # http://localhost:5173/portfolio-website/
npm test           # data checks and page renders
npm run lint
npm run build      # dist/, plus dist/404.html so deep links work on GitHub Pages
```

## Where things are

| Path | What |
|---|---|
| `src/data/profile.ts` | Contact details, experience, skills, education: the site and the resume both read it |
| `src/data/projects.ts` | Case studies and their screenshots |
| `src/pages/` | Home, case study, resume and 404 pages |
| `src/components/` | Nav, footer, device frames, reveal-on-scroll and the coded messaging illustration |
| `public/work/` | Screenshots as WebP (desktop 1600×1000, phone 780×1688) |
| `scripts/resume-pdf.mjs` | Prints `/resume` to `public/ho-zong-chun-resume.pdf` with headless Chrome |

## Updating the resume PDF

After editing `src/data/profile.ts`, regenerate the PDF and commit it:

```bash
npm run build && npm run preview     # keep running
npm run resume:pdf                   # in another terminal
```

## Deploy

Every push to `main` runs lint, tests and the build in GitHub Actions, then publishes `dist/` to GitHub Pages
(`.github/workflows/deploy.yml`).

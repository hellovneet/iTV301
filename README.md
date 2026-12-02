# ITV301 — Data Management & Visualization

A beginner-first, bilingual course platform based on the official five-unit ITV301 syllabus and supplied question bank. Lessons and course progress run locally in the browser. SQL practice uses SQL.js (SQLite compiled to WebAssembly); its compressed engine asset is included. R content is a guided exercise/simulation; this project does not execute R code.

## Run locally

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local` if configuring Firebase. Firebase is optional; without credentials, progress and course edits are saved in this browser only.
3. Run `npm install`, then `npm run dev`. Open http://localhost:3000.
4. Run `npm run build` to create a production build; `npm start` serves it.

## Included

- Five official units, bilingual beginner explanations, lesson pages and guided checkpoints.
- Question bank text transcribed from the supplied ITV301 QB PDF, organized by its printed unit/page, plus an interactive starter quiz.
- SQL.js editor preloaded with sample institute data.
- Visualization examples and an R guided lab explicitly marked as simulated.
- Local progress dashboard and admin/course-management foundation.

## Firebase foundation

The `.env.example` reserves Firebase client settings. Authentication, cloud database synchronization, roles and durable multi-user course publishing require a Firebase project and are not enabled by this local-first foundation. Never put service account secrets in `NEXT_PUBLIC_*` variables.

## Deploy to Vercel / GitHub

1. Create a GitHub repository and push this project.
2. Import the repository in Vercel (or run `npx vercel`). Framework detection should select Next.js.
3. Set any Firebase client variables in Vercel Project Settings → Environment Variables, then redeploy.
4. Build command: `npm run build`; output is managed by Next.js.

## Source alignment

Unit headings follow the syllabus verbatim. Question-bank content is carried over from the provided PDF extraction; original question phrasing and any source typos are retained.

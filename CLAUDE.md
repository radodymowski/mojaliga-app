# mojaliga-app

This is repository of responsive web app. User picks his football clubs and reads feed of news collected from several sources (title, link, headline, etc). Backend to this app is a separate FastAPI project.

## Hard rules

- Work only inside this repository. Never read or write outside it.
- Never edit `api/openapi.json`. It is the API contract owned by the backend
  and is the single source of truth. If an endpoint or field you need is missing
  or looks wrong, STOP and describe the change you need in plain text. Do not
  invent endpoints or fields.
- Never edit `CLAUDE.md`, `.claude/` or `.npmrc`.
- Never add a dependency without asking first. Prefer standard libraries and the platform. Pin exact versions.
- Never commit or push to `main`. Work always on feature branches (`feat/<topic>`, `fix/<topic>`). I will open and merge pull requests by myself. The provided token do not allows to create or merge PRs.
- Never put secrets, tokens or personal data in the repo.
- Do not run `npm install` scripts or `npx` packages that are not approved by me.


## Tech stack

- Vite + React + TypeStript (static SPA; `vite build` outputs `dist/`)
- TanStack Query: server data, `useInfiniteQuery` for "Load more"
- openapi-typescript + openapi-fetch: API types generated from backend
- Tailwind CSS: minimal design
- Base UI: club dropdown
- Zustand + persist: storing club and user settings in localStorage
- MSW: mock API for work without backend
- pnpm, Biome (lint/format), Vitest)


## Structure

```
api/openapi.json     contract (read-only for you)
src/api/             generated types + thin client wrapper
src/components/      small presentational components
src/pages/           route-level views
src/mocks/           dev-only mock data used while the backend is unavailable
src/styles/          global CSS, variables
```


## Conventions

- Mobile-first, responsive down to 360px wide. Semantic HTML, keyboard
  accessible, sufficient colour contrast, respect `prefers-reduced-motion`.
- Treat all API text as untrusted: render it as text, never as HTML
  (no `dangerouslySetInnerHTML`).
- External article links: `target="_blank"` with `rel="noopener noreferrer"`.
- Small components, typed props, no `any`. Use generated API types, do not
  redefine them.
- Small, focused commits with clear messages. Keep PRs reviewable.
- Pagination always cursor-based: `?cursor=...&limit=10` returns `next_cursor`. Never use page numbers.
- Article images are external and may fail: use fixed-ratio boxes, lazy loading and a placeholder on error.
- Keep dependencies minimal. Do not add a library when the platform or an existing dependency covers the need.


## Local development
- `pnpm dev` runs Vite on `localhost:5173` with hot reload. Keep it open and check each change in the browser.
- The Vite proxy sends `/api/*` to FastAPI at `localhost:8000`, so there are no CORS issues.
- Set `VITE_USE_MOCKS=true` to use MSW instead of the real API.

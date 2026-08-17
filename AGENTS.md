# Damian Phimister Portfolio — Agent Context

## What this is

This is Damian Phimister's personal portfolio, presenting software projects, skills, experience and volunteer work. It also contains a private-by-convention `/plan` page for tracking a Summer 2026 research and personal-development plan in the browser.

## Stack

- Frontend-only React 18.3 SPA, mounted from `src/index.jsx` and bundled with Vite 5.4 (`package.json` requires Node.js `>=20.19`).
- Routing uses `react-router-dom` 7.18 with `BrowserRouter` in `src/App.jsx`.
- Styling and light/dark theme propagation use `styled-components` 6.1; shared global rules live in `src/styles/GlobalStyles.js`, while components define their styles beside their JSX.
- The fixed animated background is a Three.js particle scene implemented with Three.js 0.167 and `@react-three/fiber` 8.17 in `src/components/GalaxyAnimation.jsx`.
- Vercel hosts the built `dist/` directory and injects Analytics and Speed Insights from `src/App.jsx`. `vercel.json` supplies SPA fallback rewrites and proxies `/opportunity-hub` to a separate deployment.
- There is no backend, database, test framework, linter or formatter configured in this repository.

## Architecture

- `index.html` loads `src/index.jsx`; that entry wraps `App` in `React.StrictMode` and `HelmetProvider`.
- `src/App.jsx` supplies the theme, global styles, galaxy background, router, navbar and fixed footer. `/` lazy-loads `src/components/Home.jsx`; `/projects` and `/skills` lazy-load their corresponding components; `/volunteer` and `/plan` are eagerly imported.
- `src/components/Home.jsx` composes the projects, volunteer and skills components into full-height sections. `src/components/Navbar.jsx` scrolls to those section IDs on `/`, or navigates back to `/#<section>` from another route.
- Portfolio content is kept as module-level arrays in `src/components/Projects.jsx`, `src/components/Skills.jsx` and `src/components/VolunteerProjects.jsx`; there is no remote content API.
- The `/plan` feature is split across `src/components/plan/Plan.jsx` (dashboard/tabs), `PlanLog.jsx`, `PlanOriginal.jsx`, `PlanAddendum.jsx` and `usePlanState.js`. `usePlanState` loads, deep-merges and persists all state under the `localStorage` key `damian_summer_plan_2026`; its import/export controls move that state as JSON files.
- `src/components/writing/` contains a data-driven essay index and detail view. Essay records belong in `src/components/writing/essays.js`, but these components currently have no routes in `src/App.jsx`.

## Conventions

- Use ES modules and JSX. Component files and exported component names use PascalCase; the reusable plan hook uses the `usePlanState` camelCase hook convention.
- Keep page/feature-specific styled components at the top of the owning `.jsx` file. Theme-aware rules read values from `props.theme`; theme definitions and the `ThemeContext` toggle live in `src/components/ThemeProvider.jsx`.
- Keep static portfolio collections beside the component that renders them. Preserve the existing item shapes when adding projects, skills or volunteer entries.
- Add essays by appending to the exported `essays` array in `src/components/writing/essays.js`. Treat a published `slug` as permanent; `content` is an array of plain paragraph strings or arrays containing strings and `{ text, href }` link segments.
- Add persisted plan fields to `defaultState` in `src/components/plan/usePlanState.js`. Existing saved objects are merged with those defaults on load, so new nested default keys remain backward-compatible.
- Use internal React Router navigation for SPA pages. External links consistently open a new tab with `target="_blank"` and `rel="noopener noreferrer"`.
- Public static files belong in `public/`; root deployment behavior belongs in `vercel.json`. Vite emits production assets to `dist/`.

## Security / sensitive areas

- Treat `src/components/plan/` as personal data. The `/plan` route has no authentication: `public/robots.txt` asks crawlers not to index it, but that is not access control. Do not add secrets or information that must remain confidential there.
- Plan data stays in the visitor's browser and in user-triggered JSON exports. Changing `damian_summer_plan_2026`, the state shape, merge behavior or import logic can strand or corrupt existing local data; preserve compatibility and test import/export changes manually.
- Do not commit credentials. `.gitignore` excludes the standard `.env.*.local` files, but client-side Vite values are shipped to browsers and must not contain secrets.
- `vercel.json` controls all production rewrites. Keep the `/opportunity-hub` proxy rules above the catch-all `/(.*)` SPA rewrite.
- `index.html`, `src/components/Footer.jsx`, project/volunteer data and `public/sitemap.xml` contain public identity, contact and canonical-site information; verify intentional changes to these values.

## How to validate changes

- Use Node.js 20.19 or newer, then install exactly from the lockfile: `npm ci`.
- Run the local app with `npm run dev`. Vite is configured in `vite.config.js` to open `http://localhost:3000`.
- Produce the deployment build with `npm run build`; success creates `dist/`. Inspect that build locally with `npm run preview` (Vite's preview server uses its default preview port because none is configured).
- There are no automated tests or lint checks in `package.json`; do not claim `npm test` or a lint command passed. For UI changes, manually exercise the affected route, both theme modes, narrow and desktop layouts, navbar hash scrolling and external links. For `/plan` changes, also reload to verify persistence and round-trip an exported JSON backup through Import.
- A change is done when `npm run build` succeeds and the affected flows pass the relevant browser checks above. In a checkout without installed dependencies, commands will fail with binaries such as `vite: not found`; run `npm ci` first.

## Known gotchas

- `README.md` is stale Create React App boilerplate. The actual project uses Vite, outputs to `dist/`, and has no `npm test` or `npm run eject` script; use `package.json` and `vite.config.js` as the source of truth.
- The writing implementation in `src/components/writing/` is currently unreachable because `src/App.jsx` does not register `/writing` or `/writing/:slug` routes, and the navbar has no Writing link.
- `/projects`, `/skills` and `/volunteer` render standalone routes, but the navbar's corresponding links intentionally return to and scroll within the composed home page rather than navigating to those standalone paths.
- The footer is `position: fixed` in `src/components/Footer.jsx`; page content needs enough bottom spacing to avoid being covered.
- The theme starts in dark mode on every mount and is not persisted. Several styles request optional theme fields such as `navbarBg`, `buttonBg`, `linkColor` and `textSecondary`, while the current theme objects define only `background`, `color` and `boxShadowColor`; CSS fallback/inheritance currently supplies much of the visible behavior.
- `public/manifest.json` and `README.md` still contain Create React App names, and `index.html` references `/preview.jpg`, which is not present in `public/`. Do not assume these files accurately describe the current app.
- Dates in plan state are generated with `new Date().toISOString()`, so the daily log/check-in date follows UTC rather than the browser's local calendar near midnight.

## Lessons learned (append here over time)

- Verify commands against `package.json`; repository documentation may still describe the pre-Vite setup.

<h1 align="center">ORBITO - Landing Page</h1>

<p align="center">Public marketing & landing site for the ORBITO University ERP platform.<br/>Standalone Vite + React + TypeScript app - shares no code with the frontend app.</p>

<p align="center">
  <b>Serves</b> <code>/</code> &nbsp;•&nbsp; <b>Dev port</b> <code>5174</code>
</p>

---

## Quick Start

```bash
npm i
npm run dev      # http://localhost:5174
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Dev server on `:5174` |
| `npm run build` | Type-check + production build → `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run oxlint |

## Notes

- All "Sign In" / role buttons navigate to the **frontend app** (`/login`, `/login/:role`)
- Target frontend URL is set via `VITE_FRONTEND_URL` (see `.env.development` / `.env.production`)

## Structure

```
src/
├── pages/public/LandingPage.tsx   ← the whole page
├── components/landing/            ← hero 3D, mockup, explorer, workflow anim
├── data/campusDirectory.ts        ← campus explorer data
├── lib/navigation.ts              ← jump-to-frontend helper
└── types/index.ts
```

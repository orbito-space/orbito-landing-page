<h1 align="center">ORBITO INTELLIGENCE - Landing Page</h1>

<p align="center">Public marketing & landing site for the ORBITO INTELLIGENCE platform.<br/>Standalone Vite + React + TypeScript app - shares no code with the frontend app.</p>

<p align="center">
  <b>Serves</b> <code>/</code> &nbsp;•&nbsp; <b>Dev port</b> <code>5173</code>
</p>

---

## Quick Start

```bash
npm i
npm run dev      # http://localhost:5173 (auto-falls to :5174 if taken)
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Dev server on `:5173` (next free port if busy) |
| `npm run build` | Type-check + production build → `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run oxlint |

## Notes

- All "Sign In" / role buttons navigate to the **frontend app** (`/login`, `/login/:role`)
- Dev defaults to `http://localhost:5173`, prod uses same-origin paths — override via `VITE_FRONTEND_URL` if ever needed

## Structure

```
src/
├── pages/public/LandingPage.tsx   ← the whole page
├── components/landing/            ← hero 3D, mockup, explorer, workflow anim
├── data/campusDirectory.ts        ← campus explorer data
├── lib/navigation.ts              ← jump-to-frontend helper
└── types/index.ts
```

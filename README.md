# Bitscale — Frontend Assignment

Pixel-perfect implementation of the [Bitscale FE Assignment](https://www.figma.com/design/367XVj9MbZiT8PT93Bsudb/FE-Assigment--Copy-?node-id=0-1) dashboard, built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Architecture

```
app/                    # Next.js App Router entry
components/
  layout/               # Shared shell — Sidebar, Header
  ui/                   # Reusable primitives — Logo, Avatar, Toast
features/dashboard/     # Feature module (assignment scope)
  components/
    action-panel/       # Welcome actions + Find People modal
    grids/              # My Grids table
    widgets/            # Video + onboarding cards
  data/                 # Mock data + preview enrichment results
  hooks/                # useEnrichmentSimulation
  types.ts
lib/                    # Utils, icons, avatar helpers
```

**Design principle:** shared UI lives in `components/`, feature-specific logic in `features/dashboard/`.

## Figma fidelity

Matches the assignment design for:

- Sidebar wordmark, workspace selector, active nav state, Playbooks badge
- Header credits pill (`450000/5500000`), Booster Plan badge, user avatar
- Welcome panel with Find Companies / Find People / New Grid
- Video card (blue tint, pagination dots) + onboarding checklist (4 items, 2×2)
- Grids table with workbook hierarchy, search, My Grids / Starred tabs
- Find People modal — filter accordion, orange credits promo, results table

## Creative touches (standout UX)

These go beyond static Figma translation and mirror Bitscale's AI-native product patterns.

### 1. BitAgent enrichment simulation

Click **Find People → Preview Result** to trigger a simulated agent pipeline:

1. **Fetching signals** → **Scraping intent** → **Enriching profiles**
2. Skeleton rows while the pipeline runs
3. Five leads stream into the results table one-by-one (subtle opacity fade)

Implementation: `features/dashboard/hooks/use-enrichment-simulation.ts`

### 2. Subtle motion (Framer Motion + CSS)

Kept intentionally restrained — no bounce, scale, or staggered page entrances.

- Modal: quick fade + 8px lift (200ms ease)
- Enrichment rows: opacity fade as they stream in
- Onboarding progress bar: smooth width transition
- Save-search toast: fade + slide up
- Everything else: CSS `transition-colors` / `transition-opacity` only

### 3. Optimistic UI

- **Star grids** — instant toggle via React 19 `useOptimistic` + `useTransition`
- **Onboarding tasks** — click any checklist item; progress % updates immediately
- **Save Search** — toast appears instantly (no fake network delay)

### 4. Interactive grids

- Live search across grid names
- **Starred** tab filters to starred rows only
- Child rows (LinkedIn, Sales nav) hide when workbook is collapsed

## Tech decisions

| Choice | Why |
|--------|-----|
| App Router + `"use client"` islands | Server shell, client only where state/animation needed |
| CSS variables in `globals.css` | Design tokens aligned to Figma palette |
| `lucide-react` | Consistent stroke icons matching design |
| Framer Motion | Layout-safe animations (opacity/transform, not height jank) |
| Strict TypeScript | No `any`; interfaces for all domain types |

## Deploy

Recommended: [Vercel](https://vercel.com) — connect your GitHub repo and deploy.

```bash
npm run build && npm start
```

## Assignment submission checklist

- [ ] Deploy to Vercel / Netlify / Firebase
- [ ] Push to a public GitHub repo
- [ ] Email Yash at yash@bitscale.ai with:
  - Deployed URL
  - GitHub repo link
  - 2–3 sentences on your creative additions (BitAgent sim, optimistic UI, motion)

## Commit roadmap (suggested)

If you want a clean git history before submitting:

1. `chore: initialize Next.js app with TypeScript and Tailwind`
2. `chore: configure design tokens and cursor rules`
3. `feat(layout): scaffold responsive dashboard shell`
4. `feat(ui): implement sidebar, header, and static components`
5. `feat(dashboard): add grids, widgets, and Find People modal`
6. `style: pixel-perfect Figma alignment pass`
7. `feat(ux): add BitAgent enrichment simulation`
8. `feat(ux): add Framer Motion micro-interactions`
9. `feat(state): optimistic UI for stars, tasks, and save search`
10. `docs: README with architecture and creative touches`

---

Built with an AI-assisted dev loop (Cursor + TypeScript strict mode). All interactions are client-side mocks — no API keys required.

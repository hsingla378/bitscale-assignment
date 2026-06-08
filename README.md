# Bitscale — Frontend Assignment

Implementation of the [Bitscale FE Assignment](https://www.figma.com/design/fSEdXdfmuufDStswBHN5KR/FE-Assigment?node-id=0-1&t=9FqX5ryIcjjGV1QW-1) dashboard, built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

**Live demo:** [https://bitscale-himanshu.vercel.app/](https://bitscale-himanshu.vercel.app/)

**GitHub:** [github.com/hsingla378/bitscale-assignment](https://github.com/hsingla378/bitscale-assignment)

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

## Try the standout interaction

1. Click **Find People** in the welcome panel
2. Optionally type a filter (e.g. Job Title: `Manager`) — active filter chips appear above results
3. Click **Preview Result** (or press `⌘+Enter` / `Ctrl+Enter`)
4. Watch **BitAgent** run its pipeline and stream 5 leads into the table
5. Click **Import to Grid** when enrichment completes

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
- Header credits pill (`450000/5500000`), Booster Plan badge, Tim avatar
- Welcome panel with Find Companies / Find People / New Grid
- Video card (blue tint, pagination dots) + onboarding checklist (4 items, 2×2)
- Grids table with workbook hierarchy, search, My Grids / Starred tabs
- Find People modal — filter accordion, orange credits promo, results table, empty state

## Creative touches (standout UX)

These go beyond static Figma translation and mirror Bitscale's AI-native product patterns.

### 1. BitAgent enrichment simulation

Click **Find People → Preview Result** to trigger a simulated agent pipeline:

1. **Fetching signals** → **Scraping intent** → **Enriching profiles**
2. Skeleton rows while the pipeline runs
3. Five leads stream into the results table one-by-one (subtle opacity fade)

Implementation: `features/dashboard/hooks/use-enrichment-simulation.ts`

### 2. Active filter chips

When any filter has a value, chips appear above the results panel. Each chip is dismissible — mirrors how GTM search UIs surface applied criteria.

### 3. Import to Grid CTA

After enrichment completes, an **Import to Grid** button appears with a subtle pulse. Clicking it shows a confirmation toast — closes the loop on the preview → import workflow.

### 4. Keyboard shortcuts

- `Esc` — close modal
- `⌘+Enter` / `Ctrl+Enter` — trigger Preview Result

### 5. Subtle motion (Framer Motion + CSS)

Kept intentionally restrained — no bounce, scale, or staggered page entrances.

- Modal: quick fade + 8px lift (200ms ease)
- Enrichment rows: opacity fade as they stream in
- Onboarding progress bar: smooth width transition
- Toasts: fade + slide up
- Everything else: CSS `transition-colors` / `transition-opacity` only

### 6. Optimistic UI

- **Star grids** — instant toggle via React 19 `useOptimistic` + `useTransition`
- **Onboarding tasks** — click any checklist item; progress % updates immediately
- **Save Search** — toast appears instantly (no fake network delay)

### 7. Interactive grids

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

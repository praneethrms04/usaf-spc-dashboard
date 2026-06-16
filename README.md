# USAF‑SPC — Digital Student Processing Dashboard

A single‑page dashboard for managing the active‑student pipeline (search, filter,
sort, paginate, select, and export ~7,000 student records). Built as an interview
assignment with **HTML, CSS, and React only** — no UI/component frameworks, no
Tailwind. Icons are hand‑rolled inline SVG.

> The goal is to demonstrate core React + TypeScript + CSS skills and clean,
> production‑style structure — not to lean on libraries.

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Routing | `react-router-dom` (the only runtime dependency besides React) |
| Styling | Plain CSS, co‑located per component, CSS custom properties for theming |
| Icons | Hand‑rolled inline SVG (`src/components/icons.tsx`) |
| State | React hooks only (no Redux/Zustand) |

No external UI kit, icon library, or CSS framework is used — by design.

---

## Getting started

```bash
# install
npm install

# start the dev server (Vite, HMR)
npm run dev          # → http://localhost:5173

# type-check + production build
npm run build        # runs `tsc -b` then `vite build`

# preview the production build
npm run preview

# lint
npm run lint
```

---

## Features

- **Search** — debounced (250 ms) free‑text search across student fields; the
  input is `type="search"`.
- **Filters** — a slide‑in filter panel built as a native `<dialog>` (real modal:
  focus trap, Esc‑to‑close, `::backdrop`). The filter button shows a **clear (✕)
  badge** when filters are active.
- **Sorting** — click any column header to sort asc/desc (dates sort correctly).
- **Pagination** — 25 rows per page with a range indicator.
- **Row selection** — per‑row + “select all on page” (with indeterminate state).
- **CSV export** — exports the current results (or only selected rows) via the
  Blob + `download` API.
- **Generate Short Sheet** — placeholder action for selected students.
- **Routing** — `react-router-dom` with route‑level **code splitting**
  (`React.lazy` + `Suspense`); the sidebar nav drives the routes.
- **Performance** — debounced search, `useMemo` for derived data, paginated
  rendering, `React.memo` on hot leaf components, lazy‑loaded routes.

---

## Project structure

Feature‑sliced layout. Folders are **kebab‑case**, component files are
**PascalCase**, and every directory exposes a single `index.ts` **barrel** so
consumers import from one clean path (e.g. `@/components/ui`). The `@/*` alias
maps to `src/*`.

```
src/
├─ main.tsx               # entry — renders <App/>
├─ App.tsx                # root — renders <AppRouter/> (home for future providers)
├─ index.css              # global tokens (CSS variables) + reset
├─ vite-env.d.ts          # ambient types
│
├─ router/
│  ├─ index.tsx           # route table + RouterProvider (pages are lazy-loaded)
│  └─ navigation.tsx      # nav items: label · path · icon (shared by sidebar + router)
│
├─ pages/                 # route-level screens (thin views)
│  ├─ students-page/      # StudentsPage.tsx (+ .css) — composes the students feature
│  └─ placeholder-page/   # stand-in for not-yet-built routes
│
├─ components/
│  ├─ icons.tsx           # shared inline SVG icons
│  ├─ ui/                 # reusable primitives: Button · IconButton · Select
│  └─ layout/             # app chrome: AppLayout (shell) · Sidebar · TopBar
│
├─ features/
│  └─ students/           # self-contained feature slice
│     ├─ index.ts         # public API (what the page imports)
│     ├─ types.ts         # domain types (Student, FilterState, SortState, …)
│     ├─ components/      # StudentsTable · FiltersDrawer · StatCard · FlagRow · StatusPill
│     ├─ data/            # mock data: students.ts (7k generated rows) · stats.ts
│     └─ lib/queries.ts   # pure filter/sort logic (no React)
│
├─ hooks/                 # generic, reusable hooks
│  ├─ useDebouncedValue.ts
│  ├─ usePagination.ts
│  └─ useRowSelection.ts
│
└─ lib/                   # framework-agnostic utilities
   ├─ cx.ts               # className joiner
   └─ csv.ts              # downloadCsv(filename, headers, rows)
```

Visual diagrams live in [`docs/`](docs/) (open at <https://excalidraw.com> →
*Menu → Open*, or drag the file onto the canvas):

- [`docs/architecture.excalidraw`](docs/architecture.excalidraw) — how the pieces connect / render flow
- [`docs/project-structure.excalidraw`](docs/project-structure.excalidraw) — the full folder/file tree

---

## Architecture & conventions

**Pages compose features.** A `pages/*` screen is a thin view; the reusable
building blocks (components, hooks, data, types) live in `features/*` and are
imported through the feature’s barrel. When something is shared by 2+ features it
moves up to the app level (`src/hooks`, `src/lib`, `src/components`).

**Logic vs. presentation.** Pure, framework‑free data logic (filtering, sorting)
lives in `features/students/lib/queries.ts` and is unit‑testable on its own. The
page wires state and renders; the heavy logic is named functions, not inline
walls of `if`s.

**Reusable UI primitives.** `Button`, `IconButton`, and `Select` are typed thin
wrappers over native elements (they extend the element’s HTML attributes and
spread `...rest`), so `onClick`, `disabled`, `aria-*`, etc. just work.

**Types are tiered** — component prop types stay inline in the component;
shared domain types live in the feature’s `types.ts`; truly cross‑feature types
would go in a top‑level `src/types`. No global “junk drawer” of types.

**Code style** — all function definitions are arrow‑function consts
(`const Foo = () => …`); components default‑export at the bottom. Imports use the
`@/` alias and per‑directory barrels.

**HTML5 / accessibility** — semantic elements (`<header>`, `<nav>`, `<main>`,
`<aside>`, `<section>`), a native `<dialog>` for the filter modal, `<input
type="search">`, and ARIA attributes (`aria-label`, `aria-current`, indeterminate
checkbox).

---

## Notes & constraints

- **No external UI/icon/CSS libraries** (assignment rule) — everything is hand‑built.
- The student dataset is **generated deterministically** at load (a seeded PRNG),
  so sorting/filtering behave consistently across reloads.
- The filter drawer’s open/close **slide animation** uses modern CSS
  (`@starting-style` + `allow-discrete`); in older browsers it opens/closes
  instantly but still works.
- This is a front‑end demo: actions like *Generate Short Sheet* are stubbed, and
  there is no backend (data is mocked in `features/students/data`).

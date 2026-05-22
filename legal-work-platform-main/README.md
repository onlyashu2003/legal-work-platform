# Legal Work Platform — Hero Section

Implementation of the [Round-1 assignment](https://github.com/jenishdesai971/Round-1): a single-page hero that mirrors the provided reference design, with a split layout, floating feature pills, and a separate portal notification card.

## Run locally

```bash
npm install
npm run dev -- --port 3005
```

Open [http://localhost:3005](http://localhost:3005). Use the button in the top-right corner to switch between light and dark themes.

## Assignment coverage

| Requirement       | How it's handled                                                                 |
| -------------------| ----------------------------------------------------------------------------------|
| Split layout      | Copy on the left, floating visualization on the right (`HeroSection`)            |
| Floating pills    | Reusable `FloatingCard` — color, rotation, icon, and label via props             |
| John Doe card     | Separate `PortalCard` component (different layout, not forced into the pill API) |
| Background shapes | Horizontal pill bars in `BackgroundBlobs`, tuned per theme                       |
| Responsive        | Full visualization from `md` up; simplified pill labels on smaller screens       |
| Dark mode         | Theme toggle with `localStorage` persistence                                     |
| Animations        | Framer Motion for entrance, hover, and subtle float on cards                     |

## Approach

The reference screenshot drives most layout decisions. Pill positions, rotations, and colors live in `src/lib/constants.ts` so the visualization reads as data rather than hard-coded JSX scattered across components.

`FloatingCard` covers Billing, Matters, Tasks, and Documents. The portal notification is intentionally its own component — it shares the same floating container pattern but has a different structure (avatar, message body, matter metadata, accent bar).

Theme colors are centralized in `src/lib/theme-colors.ts`. Light mode uses a `#F5F7FA` page background with low-opacity `#E0E7FF` bars; dark mode switches to `#05070A` with `#111827` bars and soft glows behind the blue and orange pills.

## Project layout

```
src/
├── app/                         # App Router entry (layout, page, globals)
├── components/
│   ├── hero/
│   │   ├── FloatingCard.tsx     # Reusable pill
│   │   ├── PortalCard.tsx       # Portal notification variant
│   │   ├── FloatingVisualization.tsx
│   │   ├── HeroSection.tsx
│   │   ├── BackgroundBlobs.tsx
│   │   └── ThemeToggle.tsx
│   └── providers/ThemeProvider.tsx
├── lib/                         # Types, constants, theme tokens
└── __tests__/                   # Component unit tests
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS 4, Framer Motion, Lucide React.

## Scripts

```bash
npm run dev -- --port 3005   # development
npm run build                # production build
npm run start -- --port 3005 # serve build
npm test                     # unit tests (Vitest)
npm run test:e2e             # build + Playwright e2e
npm run lint
```

## Reference

Design: [Round-1 README / reference image](https://github.com/jenishdesai971/Round-1)

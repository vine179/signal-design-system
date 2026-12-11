# Signal — Every agent. One control plane.

A multi-page product site built from the Signal reference design: off-white
ruled sheet, hero, pipeline diagram with a live dot field, logo strip, dark
"problem" section, isometric cube scene, a five-layer isometric runtime stack,
counters, testimonials, FAQ, closing CTA and footer.

## Routes

| Path            | Page                                                     |
| --------------- | -------------------------------------------------------- |
| `/`             | Landing sheet                                            |
| `/product`      | Product — clarity across the fleet                       |
| `/how-it-works` | The lifecycle — four moves, one trace                    |
| `/runtime`      | The stack — five isometric layers, interactive           |
| `/pricing`      | Plans, comparison table and billing FAQ                  |
| `/docs`         | Quickstart, API reference and SDK status                 |
| `/design-system`| Tokens, assets, components and usage documentation       |

Routing is a small path router in `src/lib/router.tsx` (history API, no
dependency). Unknown paths render the 404 sheet.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in a `@theme` block in `src/index.css`)
- Self-hosted Inter Tight + JetBrains Mono variable fonts
- Canvas dot swarm (DPR-aware, seeded, pointer-reactive, respects
  `prefers-reduced-motion`)

## Run

```bash
npm install
npm run dev
```

The dev server runs at <http://127.0.0.1:3000/>.

## Build

```bash
npm run build   # type-check + production bundle in dist/
npm run preview # serve the production build
```

## Layout system

Every section is a `.row` grid of `[rail] [content] [rail]`; the empty rails
draw the vertical hairlines that frame the sheet. `.sheet` is the paper
surface filling the viewport. Rail width is `13.2%`, `56px` under 900px and
`26px` under 560px.

## Design system docs

`/design-system` is the living reference for the sheet: colour tokens, type
scale, the 13.2% rail grid, motion, the icon and illustration libraries, every
component with a live example, and the accessibility and extension rules. It is
linked from the footer legal row, not the top navigation.

- The page is presented without the global top navigation; navigation is
  handled by the in-page index and the footer.
- All components are named exports; no provider or theme wrapper.
- Small orange text uses `.text-orange-text` (#b83a00); bright orange is for
  marks, dots and display type.
- `.copy` is ink-soft on paper. On dark surfaces add `.copy-dark` so the copy
  resolves to #b8b2a8 instead of inheriting the light-theme colour.

## Notes

- The pipeline diagram uses absolute coordinates at `md` and up, and falls back
  to a vertical event list on small screens.
- Section reveals are driven by `useReveal` in `src/lib/hooks.ts`; everything is
  visible immediately when reduced motion is requested.
- Copy-to-clipboard buttons on the install command announce state via
  `aria-live`.

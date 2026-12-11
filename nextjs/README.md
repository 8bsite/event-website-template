# ONDO: event website template for Next.js

A festival website for two days of Korean culture in Rotterdam, with lineup, day schedule, dance battle, venue zones, beauty lab, food, partners, photo wall, passes and FAQ, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot, at desktop and phone widths, and step by step through the menu and the scroll behaviour.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3) or deploy the project to Vercel. To add server features (a form handler, API routes), remove `output: 'export'` and deploy to a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Navigation`, `Opening`, `Lineup`, `Battle`, `Zones`, `Looks`, `Food`, `Partners`, `Fanwall`, `Tickets`, `Faq`, `Contact`, `Footer`, `A` |
| `components/ui/` | The interactive parts: `NavBar` (top bar that hides on scroll, phone menu), `OpeningSection` (marks the opening when its first screen is off screen) |
| `styles/` | Colours, fonts, sizes and each section's layout and scroll animation: start with the tokens to restyle |
| `lib/motion/` | The motion kit and the per-section scene measurements |

Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its menu link in `components/ui/NavBar.tsx`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-primary`, `font-asta-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (dates, venue, acts, prices), the contact details, the ticket buttons and the Open Graph image (`data-8b-placeholder` marks them). See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Design: [8B](https://8b.com/).

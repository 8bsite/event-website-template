# AGENTS.md: event website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). Event website for a music or culture festival, with lineup, schedule, venue zones and tickets. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of the same page is the reference for how it must look and behave.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-fixed` and `data-8b-off`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - the navigation (`components/ui/NavBar.tsx`): `#navigation`, `.menu`, `.nav__menu`, `.menu__close`, the classes `is-hidden` (bar hidden on scroll down) and the `hidden` attribute of `.menu`
  - the opening (`components/ui/OpeningSection.tsx`): `.op-one` and the class `is-offscreen` on `#opening`
  - `lib/motion/scenes.js`: `.op-word` (opening), `.lk-track` (looks)
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Heat of Seoul` is 13, `Nova Nine` is 9, `Seora Kim` is 9, `Halo Kids` is 9, `Moon June` is 9, `Parallel` is 8, `ONDO 온도` is 7.
- The rings, the venue plan, the passes and the audience panes are HTML and CSS, not images: restyle them through the tokens in `styles/`. Each audience pane's height comes from `--share` on its column.
- Korean text (온도 and the dish names) is marked `lang="ko"`; the font covers Latin and Hangul.
- Colours and fonts are variables in the tokens file: `--color-1` #6e0a1e (deep crimson page and slides), `--color-2` #c8102e (red slides and photo tint), `--color-3` #fcfafb (white text, buttons, light slides), `--color-4` #1c0509 (near-black slides), `--color-5` #ff5c7a (pink hot edge, hover sweeps), `--color-6` #d9331f (orange-red in gradients); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, social) and the Open Graph tags in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Choose day / Choose weekend / Choose pit buttons on the three passes (`components/sections/Tickets.tsx`): now `#contact`; owner's target: your ticket shop URL for each pass.
- Tickets (`Navigation`, `NavBar`) and Get tickets (`Opening`): now `#tickets`; owner's target: your ticket shop URL, or keep them on the passes section.
- Enter your crew for 2027 (`Battle.tsx`): now a mailto: link; owner's target: your sign-up form URL or a real e-mail address.
- Request the partner deck (`Partners.tsx`): now a mailto: link; owner's target: your partner deck PDF or a real e-mail address.
- The name ONDO (any letter case); the favicon `app/icon.svg` (letter and colours).
- Photos (29, Unsplash: opening 1, lineup 5, battle 2, zones 4, looks 3, food 2, partners 4, fanwall 8): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Dates 12-13 June 2027, Saturday 12 June and Sunday 13 June (title, meta description, phone menu, opening, lineup).
- Venue and address: Pier Arena, Maashaven, Riverside Quay 2, Rotterdam; trams 20 and 23, "four minutes on foot", bike parking at the north gate; "Step-free from the tram stop" (opening, zones, contact, FAQ, footer).
- The day schedule: nine times 12:00-22:30 in CEST, "same schedule both days" (opening).
- Acts and set times: Nova Nine, Seora Kim, Halo Kids, Moon June, Parallel with their days, stages and times; "five headline acts", "fourteen crews, DJs and rookies", "announced in May", "set times go live two weeks before" (lineup).
- Battle: Saturday 14:30, "Last year's final, rematched", eight crews, three rounds (Footwork, Choreo, Freestyle), the crowd votes with lightsticks, crews Red Line (Rotterdam) and Night Shift (Seoul), entries for 2027 (battle).
- Zones: hours 12:00-23:00, 14:30-18:30, 12:30-20:00, 12:00-23:30; a standing floor for 6,000 and a raised deck; workshops and random play dance at six; twelve chairs and Korean skincare brands in the beauty lab; twenty stalls and a tea bar (zones, food).
- Beauty lab sessions: times 12:30 · 16:00, 13:30 · 17:00, 14:30 · 18:30, "twenty minutes each", products "to try and take home" (looks).
- Food prices €4-€9 for six dishes; "cards and phones only", "costs less than a lightstick"; a top-up point for prepaid cards (food, FAQ).
- Audience and reach: "Eighteen thousand visitors over two days", shares 40% / 30% / 20% / 10% with age ranges, "more than a hundred others" in the creators avatar list (hidden text) and its label "Creators who covered ONDO last year" (partners).
- Photo wall: lights up at 21:00, photos "land on this page by midnight", hashtag #ondoheat, and the caption "Photos from last year's wall, shared with permission"; the photos are stock photos, so change or remove this line (fanwall).
- Passes: €69, €119, €189, "400 only", early entry 11:30, Saturday soundcheck 16:00, wristbands posted three weeks before, "Prices include all fees", under-12s free with a paying adult, groups of eight or more (tickets, FAQ).
- Rules and policies: under-16s need an adult on the standing floor, lightsticks, A3 banners and one small bag allowed, no poles, chairs or cameras with detachable lenses; quiet room, companions go free; an app with live schedule and push notes; refunds up to 30 days before minus a €5 fee and an official resale exchange (FAQ).
- Contacts and service: hello@, battle@ and partners@ondo.example (replaced), phone +31 10 000 0000 (replaced), ticket desk "daily 10:00-18:00", "answers within a day" (FAQ, battle, partners, contact).
- Company and year: "© 2027 ONDO Festival B.V. · Rotterdam" (`Footer.tsx`).

## Known limits
- The photo wall is static: nothing collects tagged photos; connect a feed or reword the paragraph.
- In the looks track, while it slides, one look's text sits beside the next look's photo for a moment.
- Without JavaScript the phone menu button cannot open the overlay, and the top links are hidden at 860 px and below; on phones the first screen links Get tickets and See the lineup and the footer links Tickets, Partners and Contact, but Battle, Zones and FAQ have no other link.
- Some counts are fixed by CSS `:nth-of-type` rules and keyframes: the opening has exactly nine schedule rings, whose windows and timing are laid out for nine; the battle has three rounds, the looks track three looks, the contact block four rings, and the three passes each move by their own class (`tk-pass--day`, `tk-pass--weekend`, `tk-pass--pit`). Change the text inside them freely; to add or remove one, rewrite the matching rules in that section's scene styles in `styles/`.
- The zones plan zooms to four fixed targets written in the `zones-div-zn-map-translate` keyframes, matched to each zone window's `--x` and `--y`. Moving a window, or adding or removing a zone, needs those keyframes and the four spot opacity keyframes rewritten.
- The opening title splits as three words (`op-word--a`, `op-word--b`, `op-word--c`), each with its own keyframes: keep three word spans when you change the title.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout: the second screen with its nine round windows, the battle line in the middle, the whole zones plan, the looks as a vertical list and the passes laid out flat; only the opening load-in, the photo drift and the title's colour flow still play. With reduced motion on, nothing moves.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and ONDO left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `surface` #6e0a1e, `secondary` #c8102e, `neutral` or `on-surface` #fcfafb, `night` #1c0509, `tertiary` #ff5c7a, `ember` #d9331f. Fonts: `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-iconbtn`;
  - text links: `.m-link`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.

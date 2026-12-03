# Alpha Klima: design system and build spec (v2, 2 Dec 2026)

Same rules as the Direkt Marketing site (direktmarketingco/direktwebsite, docs/DESIGN.md),
applied to an air-conditioning shop. Read fully before changing the site.

## 1. Brief

- **Who:** Alpha Klima, an air-conditioner shop and installer on Bulevardi i Ri, Rruga Karl Gega,
  Tirana. Point of sale for Mitsubishi Electric; also Hisense and Bruno. 4.9 from 52 Google reviews.
- **For whom:** people furnishing a new apartment or house in Tirana, and managers of offices,
  shops and hotels. They compare price and speed on the phone and want to know who installs.
- **Primary job:** a phone call or WhatsApp message within one visit.
- **What only Alpha Klima can say:** "Mitsubishi Electric units you can see switched on in our
  showroom, installed in your home within 24 hours, with a 5-year warranty."

## 2. Concept: the unit on the wall

An indoor unit is a long, quiet, white shape on a wall. The site borrows that: a white page,
long horizontal media frames (21:9, the proportion of a wall unit) and calm space. The one bold
thing is the hero: the headline, then a wide unit-shaped video frame across the page.
Everything else is quiet. Do not add a second showpiece.

## 3. Hard rules

1. **Honesty:** only facts from the owner's Google listing, shop window, posts and reviews
   (see `src/content/site.ts`). No invented prices, specs, counts or customers. Mockups that show
   example content carry a visible "Shembull / Example" label.
2. **No coloured section backgrounds.** The page is white from top to bottom. Sections are
   separated by space and hairlines, never by a filled band. Colour lives in photos, video and
   the gold primary button.
3. **No glow, no gradient text, no glassmorphism, no purple, no emoji, no icon-in-a-square cards.**
   No uppercase eyebrow labels. Numbers only where the content is a real sequence (process).
4. **Stock video:** real footage, no people, no competitor brand visible (crop it out), muted,
   `playsinline`, with a visible pause control and a poster. Each file under 3 MB.
5. **All copy from the dictionaries** (`src/i18n/dictionaries/sq.ts` and `en.ts`). Albanian first,
   formal "ju".
6. **Tokens only** in components (section 4). No raw hex.
7. **Accessibility:** landmarks, headings in order, visible focus, AA contrast, keyboard,
   `prefers-reduced-motion` (videos show the poster), alt text on every photo.

## 4. Colour

| Token | Value | Role |
|---|---|---|
| `bg` | `#FFFFFF` | Page. Always. |
| `surface-2` | `#F3F3F1` | Input fills and media placeholders only. Never a section background. |
| `line` | `#E4E4E0` | Hairlines between sections and rows, card borders. |
| `ink` | `#0E0F11` | Text, the logo, the secondary (black) button. From the black sign box. |
| `muted` | `#5F636B` | Secondary text. 6.1:1 on white. |
| `accent` (gold) | `#C9A063` | The gold "A" of the logo. Primary button (call), stars. Ink text on it (8.9:1). |
| `accent-ink` | `#7E5F2C` | Gold for small text on white (5.6:1). |

**Gold budget:** at most about 10% of a screen: the call button, the stars, the logo's A.

## 5. Typography

One family: **Archivo** variable (width 62 to 125, weight 100 to 900), self-hosted. The expanded
cut (width 112 to 125, weight 750 to 820) echoes the wide capitals of the logo. Body at width 100.
Same scale utilities as Direkt (`type-display`, `type-h1`, `type-h2`, `type-h3`, `type-lead`,
`type-small`). Sentence case everywhere.

## 6. Space, shape, depth

- `page-x` container (max 1280px), 12-column grid, text left-aligned.
- `section-y` (80 / 128px) and `section-y-sm` (56 / 88px). Hairline `border-t` between sections.
- Radius: 10px inputs and small media, 18px media and cards, pill buttons.
- Flat. Borders instead of shadows. One shadow (`shadow-float`) for the mobile contact bar and
  open menus.

## 7. Section structure (every section)

1. Headline that answers the visitor's question (`type-h2`)
2. One supporting sentence (`type-lead`, muted)
3. The content
4. One action

Title in columns 1 to 4 (sticky on desktop where the content is long), content in columns 6 to 12.

## 8. Imagery

- **Owner photos** (`public/photos`): shop front, window, showroom, installs. First choice.
- **Stock video** (`public/videos`, Pexels licence): dining room with ceiling cassette (hero),
  office with cassettes (business systems), outdoor unit fan (gas and repair), living rooms
  (multi-split), louvres opening (cleaning, Panasonic logo cropped out). Sources in
  `src/content/media.ts`.
- **Mockups** (`public/mockups`): Alpha Klima branded warranty card, business card and phone with
  a quote request, rendered from code with `scripts/mockups/build.py`.

## 9. v2 changes (client review, 2 Dec 2026)

- **Every navigation link is its own page:** Services (+ one page per service), Products,
  Showroom, Reviews, Contact. No header link points to an anchor.
- **Every home section answers one customer question** and has a different layout for it:
  1. Hero: what and how fast (short headline on the video, call and WhatsApp)
  2. Brand strip: which brands (endless marquee of brand names and models; official logo
     files replace the names when the owner supplies them, `src/content/brands.ts`)
  3. Needs: where do I start (three entry cards on real photos, each opening a page)
  4. Why us: three reasons, each with real proof (a photo or a Google review)
  5. Product: the Mitsubishi LN finish picker
  6. Process: what happens after I call (four steps in a row, phone mockup)
  7. Reviews: one featured review, three smaller ones, link to the Reviews page
  8. Showroom: six photos in a 3-column grid, then the shop-front photo with directions
  9. FAQ (short), then the quote form
- **Photo grids:** every photo in a grid has the same ratio (4:3), 3 columns on laptop,
  2 on tablet, 1 on phone. No mixed-size rails.
- **Repetition budget:** "24h", "5 vjet" and the rating appear once each on the home page
  above the footer form, in the section that proves them.
- **Marquee:** the only looping motion on the site. Pauses on hover and focus; static for
  reduced motion.
- **Logos:** never redraw a manufacturer's logo. Use official files from the brand only.

## v3 (2 Dec 2026): more sections, type system tightened

- Type follows the VectorLab typography rule: three weights only (400 body, 500 labels and buttons, 600 headings), heading line-height 1.1–1.2, tracking no tighter than -0.02em. Scale, not weight, makes hierarchy.
- New sections, each answering one customer question:
  - Facts (home): four oversized numbers, the single moment of exaggerated scale on the page.
  - Spaces (home, products): "is this for my kind of place?" Homes, offices, hotels.
  - Care (home, services, cleaning page): when to clean, what neglect looks like, warning signs.
  - Guide (products): the four questions asked in the shop.
  - Install (services, buying-and-installation page): what a good installation includes. TODO(client): confirm the six checks match how the team works.
  - Instagram (home, showroom): three square real photos and one link out.
- Stock photos live in public/photos/stock (Pexels, no competitor logos, no unsafe-work scenes) and are always marked "illustrative" in visible text. The footer says which photos are the shop's own.
- Service galleries hold 3 or 6 photos so the 3-column grid never leaves a gap.

## v4 (2 Dec 2026): unique section forms, anti-AI audit fixes

Each new section uses a form no other section uses, so the page stops reading as "centered title + equal cards" repeated:
- Sizer (home, products): an instrument. Slider and sun choice, a large BTU readout, and the WhatsApp message it writes.
- Compare (products): a real table, stacked into pairs on phones.
- Noise (products): a decibel ruler. LN figures from Mitsubishi Electric's MSZ-LN25/35 specs (19 dB(A) quietest, 42 highest, outdoor 46 cooling); everyday sounds marked approximate. Phones get a sorted list with bars.
- Year (services, cleaning page): a 12-month calendar strip for cooling, heating and cleaning windows.
- Install was a grid of identical check-icon cards; it is now a numbered sequence, because installation is a sequence.

Audit fixes: focus ring now accent-ink (gold was ~2.2:1 on white), white on photos and video; form fields keep the ring; the select has its own label; pointer cursor on buttons, selects and option labels; desktop nav links 44px tall; video button 44px; hover-zoom durations moved onto the 300ms token.

## v5 (2 Dec 2026): hero redesign

The hero no longer puts a headline and two buttons over a darkened video (the most common template). The promise is set on white, the clip sits in its own frame below, and a nameplate modelled on the rating plate every unit carries overlaps the frame's lower edge. It holds the four facts people ask first: installation in 24 hours, 5-year warranty, 4.9 on Google from 52 reviews (linked), showroom on Karl Gega. Four small screw heads at its corners are the one tactile detail. The four-numbers band was removed from the home page because the plate now carries those facts, which also shortens the page.

## v6 (3 Dec 2026): structure, motion, interaction, UI/UX Pro Max rules

Structure: a technical-drawing frame. From 768px two hairlines run down the page at the content edges (16px outside the content column), every section opens on a full-width rule, and an 11px ink cross marks each join. It comes from installation drawings and holds every section on the same two edges.

Motion (300ms, ease-out, transform and opacity only, all off under reduced motion, content visible without JS):
- Hero: one load sequence. The video frame settles (scale .985 to 1), then the nameplate rises 24px into place.
- Section headings fade up 12px as they enter; their grids stagger in 50ms apart.
- Lines that mean something draw from the left: the process line, the year bars, the noise bars.
- Swapped content crossfades in 200ms (unit-type tabs, photo viewer).
- Header gains a soft shadow once content scrolls under it; nav links draw an underline on hover and for the current page.

Interaction:
- Unit types: a WAI-ARIA tab selector (arrow keys, Home, End) with a technical sketch per type showing where the unit goes and how the air moves.
- Gallery: every photo opens full size in a native modal dialog with previous/next, arrow keys, Escape, and focus returned to the photo.
- Brand strip: a pause button (WCAG 2.2.2).

UI/UX Pro Max rules fixed: nav-state-active (aria-current + underline), auto-rotation-controls (strip pause), breadcrumb-web (service pages), required-indicators and error-placement (asterisks, error under each field linked with aria-describedby), contrast-data (heating bar 3.4:1), dialog-focus (mobile menu moves focus in and back), touch-target-size (menu button, text links, footer links, phone links at 44px on touch), logo link now named "Alpha Klima, Home".

## v7 (3 Dec 2026): page openings

Every inner page opens with PageHero, one family with the home hero: a framed band of video or photo (82svh, 560 to 780px), the headline set low on a dark gradient (white text, contrast held by the gradient), a breadcrumb above it, and the nameplate overlapping the band's lower edge with the four facts that page answers first. Nameplate values that link (phone, WhatsApp, Maps, Google reviews) are whole-cell links.

| Page | Media | Headline (sq) |
| --- | --- | --- |
| Services | office cassette video | Nga kutia te dhoma e freskët, i njëjti ekip. |
| Products | stock bedroom with a black unit | Tre marka, çdo madhësi dhome, të ndezura në mur. |
| Showroom | own photo, shop at dusk | Ejani t'i dëgjoni. Ose më saktë, mos i dëgjoni. |
| Reviews | living-room video | 52 klientë. Mesatarja 4.9. |
| Contact | stock outdoor unit on a white wall | Telefononi sot. Montojmë brenda 24 orësh. |
| Service pages | the service's own clip, or its photo | the service's SEO title, plus call and WhatsApp |

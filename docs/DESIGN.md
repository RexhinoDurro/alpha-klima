# Alpha Klima: design system and build spec (v1)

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

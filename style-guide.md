# Portfolio style guide

The rules for how this site looks. Most values come from the current `styles.css`. Where this guide changes something, it's marked **Change**.

---

## 1. Colour palette

One blue accent on warm neutrals. Don't add colours that aren't listed here.

| Token | Hex | Use it for | Don't use it for |
|---|---|---|---|
| `--bg` | `#FBFAF7` | Page background (warm off-white) | Cards |
| `--surface` | `#FFFFFF` | Cards (timeline, project, education) and the photo border | Whole-page backgrounds |
| `--surface-alt` | `#F2F4F8` | Background band on alternating sections (Experience, Education) | Text or borders |
| `--ink` | `#1B2236` | Headings and main body text | Large filled areas |
| `--muted` | `#5A6478` | Secondary text: bullet points, meta lines, school name, footer | Headings or buttons |
| `--line` | `#DDE2EC` | Borders, dividers, the timeline rail | Text (too faint to read) |
| `--accent` | `#3554D1` | Primary buttons, links, section labels, timeline dots, key numbers | Body paragraphs or backgrounds bigger than a button |
| `--accent-dark` | `#2742AD` | Hover and pressed state of the primary button, link hover | Default (resting) states |
| `--accent-soft` | `#E7ECFB` | Tints: date pills, result chips, secondary button hover, hero glow | Text, or a focus ring on a light background |
| `--error` | `#B42318` | Form error messages and the border of an invalid field, only | Decoration, buttons, or anything that isn't an error |

**Contrast** (WCAG AA needs 4.5:1 for body text):
- `--ink` on `--bg`: about 15:1
- `--muted` on `--bg`: about 5.9:1
- `--accent` on `--surface`: about 6.3:1
- `--accent` on `--accent-soft`: about 5.3:1
- White on `--accent`: about 6.3:1
- `--error` on `--surface`: about 6.5:1

All of these pass.

---

## 2. Typography

### Typefaces

| Role | Typeface | CSS stack |
|---|---|---|
| Headings (name, h3 card titles) | **Plus Jakarta Sans**, weights 700 and 800 | `"Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif` |
| Body and everything else | **Segoe UI** (system font) | `"Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif` |

**Change:** the site currently uses one typeface for everything. Plus Jakarta Sans would load from Google Fonts. When the page is opened offline by double-clicking `index.html`, headings fall back to Segoe UI, so the page still works, just with one typeface.

### Type scale

| Style | Size (desktop → phone) | Weight | Line height | Used for |
|---|---|---|---|---|
| Display | `clamp(2.4rem, 6vw, 3.6rem)`, 38–58px → 34px | 800, letter-spacing −0.02em | 1.2 | Your name (h1), once per page |
| Lead | `clamp(1.15rem, 2.2vw, 1.35rem)`, 18–22px | 400 (tagline 500) | 1.65 | Tagline, About and Contact intro paragraphs |
| Title | `1.375rem`, 22px → 20px | 800 | 1.2 | Card headings (h3) |
| Body | `1.0625rem`, 17px → 16px | 400 | 1.7 | Paragraphs and bullet points |
| Button | `1rem`, 16px | 600 | 1 | Button labels |
| Small | `0.875rem`, 14px | 600–700 | 1.5 | Date pills, project meta, footer |
| Label | `0.875rem`, 14px, UPPERCASE, letter-spacing 0.14em | 700 | 1.2 | Section labels (h2), always in `--accent` |

Keep paragraphs to **62 characters wide** at most (`max-width: 62ch`).

**Change:** the current CSS uses 0.85rem, 0.9rem and 0.95rem for small text. This guide replaces all three with 0.875rem.

---

## 3. Spacing scale

Spacing is built on a 4px base. Use only these steps.

| Token | Value | Typical use |
|---|---|---|
| `--space-1` | 4px | Gap between a heading and its sub-line |
| `--space-2` | 8px | Space between bullet points, small gaps |
| `--space-3` | 12px | Tagline below the name, gaps between chips |
| `--space-4` | 16px | Gaps between buttons, divider padding |
| `--space-5` | 24px | Card padding (phone), gaps between cards, section label to content, page side gutter |
| `--space-6` | 32px | Card padding (desktop), space between timeline items |
| `--space-7` | 48px | Gap between photo and text in the hero |
| `--space-8` | 64px | Section padding on phones |
| `--space-9` | 96px | Section and hero padding on desktop |

- **Content width:** 880px maximum, with a 24px gutter on each side.
- **Corners:** 14px on cards, 10px on chips, fully round (999px) on buttons and pills.

**Change:** the current CSS also uses 14, 20, 26, 28 and 88px. These snap to the nearest step above. For example, section padding goes from 88px to 96px.

---

## 4. Buttons and links

### Buttons

Every button is pill-shaped, at least 48px tall (a comfortable tap size), with 12px × 24px padding and 16px text in weight 600. On phones, buttons stack and fill the full width.

| State | Primary (`.btn-primary`) | Secondary (`.btn-secondary`) |
|---|---|---|
| Default | `--accent` fill, white text, 2px `--accent` border | Transparent fill, `--accent` text, 2px `--accent` border |
| Hover | `--accent-dark` fill and border, lifts 1px | `--accent-soft` fill, lifts 1px |
| Focus (keyboard) | 3px `--accent` outline, 3px offset | Same |
| Active (pressed) | `--accent-dark` fill, no lift | `--accent-soft` fill, no lift |
| Disabled | Not used. If needed: `--line` fill, `--muted` text, no hover | Same |

Each group of buttons gets **one** primary button (Get in touch). Every other button in the group is secondary.

### Links (inline text links)

| State | Style |
|---|---|
| Default | `--accent` text, underlined |
| Hover | `--accent-dark` text, underline stays |
| Focus (keyboard) | 3px `--accent` outline, 2px offset, 4px corner radius |
| Visited | Same as default. A purple visited colour would break the palette. |
| Active (pressed) | `--accent-dark` text |

Links that open another site (like LinkedIn) open in a new tab with `rel="noopener noreferrer"`.

**Change:** the focus ring is currently `--accent-soft`, which is almost invisible on the light background, so keyboard users can't see where they are. This guide makes it `--accent`. Inline links also have no hover or focus styles yet.

### Form fields

Labels sit above fields in Body size, weight 600, `--ink`. Hints and errors sit below in Small size. Fields use Body size, at least 48px tall, with 12px × 16px padding and 10px corners.

| State | Style |
|---|---|
| Default | `--surface` fill, 1px `--line` border, `--ink` text |
| Hover | Border `--muted` |
| Focus | Border `--accent`, plus a 3px `--accent-soft` ring around the field (the field's blue border is the visible cue) |
| Invalid | 2px `--error` border, error message below in `--error`, starting with "Error:" so colour isn't the only signal |
| Disabled (while sending) | `--surface-alt` fill, `--muted` text |

A status message under the submit button confirms success in `--ink` or explains a failure in `--error`.

---

## 5. Three things this site must never do

1. **Never hide content on load.** No fade-ins, slide-ins, scroll-triggered reveals or loading spinners. Everything is visible the moment the page opens. Hover lifts are the only motion allowed, and they switch off for visitors who have reduced motion turned on.
2. **Never need a framework, build step or internet connection to work.** It stays plain HTML and CSS. Double-clicking `index.html` must show the complete page, and an external font is only a nice-to-have with a local fallback.
3. **Never fail accessibility basics.** Text never drops below 4.5:1 contrast, focus rings are never removed or made invisible, colour is never the only way information is shown, and every image has meaningful alt text.

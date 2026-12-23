# Hush · sign-up page assets

Assets for the sign-up screen: desktop (1440 wide) and mobile (390 wide), each in light and dark.
All text in the graphics is outlined to shapes from Geist, so the SVGs look the same without the font installed.

## What's here

| Folder           | Files                                                                | Use                                                                                                                                                                      |
| ---------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `illustrations/` | `signup-panel-desktop` (700 × 900)                                   | The red right-hand panel on desktop: logo, headline, sample note card and tagline. SVG, plus PNG at 1× and 2×.                                                           |
|                  | `signup-header-mobile` (390 × 250)                                   | The red band at the top of the mobile screen. The form sheet overlaps its bottom 20px. SVG, plus PNG at 1×, 2× and 3×.                                                   |
| `pattern/`       | `red-grid-tile` (24 × 24)                                            | One tile of the red grid. Repeat it for any size.                                                                                                                        |
|                  | `red-grid-panel-blank` (700 × 900)                                   | The grid panel with nothing on it, for building the panel in code.                                                                                                       |
| `logo/`          | `hush-logo`, `hush-logo-white`, `hush-logo-on-red` (+ `-small` cuts) | Dark logo for the form side, white for dark mode, and the white-with-black-cut version used on the red panel. Use the `-small` files below about 28px tall.              |
| `icons/`         | `user`, `shield-check`, `file-text`, `history`, `x`                  | The "What Hush uses" list icons and the mobile close button. From Lucide (ISC licence). Stroke follows `currentColor`. In React, use `lucide-react` with the same names. |
|                  | `tokens.json`                                                        | Colours, radii and the panel's grid and shadow values.                                                                                                                   |

## Building the panel in code (recommended)

The panel is easy to build in CSS, so text stays sharp and translatable. Use the illustrations as a reference or for previews and social posts.

```css
.signup-panel {
  background-color: #d70015;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.12) 1px, transparent 1px);
  background-size: 24px 24px;
  color: #ffffff;
}
.signup-panel .note-card {
  border-radius: 12px;
  box-shadow: 12px 12px 0 #7a000c;
}
.signup-panel .tagline {
  color: #ffe4e6;
}

/* Mobile: the form sheet sits over the red band */
.signup-sheet {
  margin-top: -20px;
  border-radius: 20px 20px 0 0;
  position: relative;
}
```

## Key values

- Brand red `#D70015`, strike bar `#09090B`, card shadow `#7A000C`, tagline `#FFE4E6`
- Light form: background `#FFFFFF`, text `#09090B`, muted `#71717A`, border `#E4E4E7`
- Dark form: background `#09090B`, text `#FAFAFA`, muted `#A1A1AA`, border `#27272A`
- The red panel is the same in light and dark mode.
- Headline: Geist 600, 48px desktop / 36px mobile, line height 1.05, letter spacing −0.045em
- Google button: 40px tall on desktop, 44px on mobile

## The Google logo

Not included on purpose. Use Google's official "Sign in with Google" button and logo from Google's own branding guidelines (developers.google.com/identity/branding-guidelines), which set the rules for its colours, size and wording.

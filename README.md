# Prudent Edo Women Development Initiative (PEWDI) — Website

A professional, responsive website for **Prudent Edo Women Development Initiative**, a non-profit,
non-governmental organisation dedicated to restoring hope and dignity to vulnerable women, children,
widows and communities across Nigeria. Motto: _"Joy of Many Generations."_

Built with **React + TypeScript + Vite + Tailwind CSS v4**. All content, the logo, team photos and
gallery images are taken from the organisation's official Organisational Profile.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build locally
```

## Pages

| Route           | Page          | Contents                                                        |
| --------------- | ------------- | -------------------------------------------------------------- |
| `/`             | Home          | Hero, who we serve, about preview, focus stats, programmes, motto, gallery |
| `/about`        | About         | About, Vision, Mission, Motto, 9 Core Values, RC 9373266       |
| `/programs`     | What We Do    | 9 programmes + our approach                                     |
| `/leadership`   | Leadership    | Board of Trustees & Working Committee                           |
| `/gallery`      | Gallery       | Photo galleries with lightbox                                   |
| `/get-involved` | Get Involved  | Volunteer, Partner, Advocate + interest form                   |
| `/contact`      | Contact       | Address, phones, email, map, contact form                      |

## Editing content

Almost all text and data live in a single file: **`src/data/organization.ts`** — organisation
details, vision/mission, core values, programmes, team members, gallery groupings, navigation and
ways to get involved. Update that file to change copy across the whole site.

- **Images:** `src/assets/` (`logo.png`, `team/`, `gallery/`).
- **Brand tokens / colours / fonts:** `src/index.css` (`@theme` block). The design uses flat,
  solid colours only — no gradients.
- **Stats on the homepage** are editable placeholders (see the comment above `stats` in
  `organization.ts`) — replace them with verified programme figures before publishing.

## Design notes

- **Palette:** deep forest green, gold and red (from the organisation's profile), on white/off-white.
- **Fonts:** Poppins (headings & body) and Playfair Display (motto/display), via Google Fonts.
- **Accessibility:** semantic landmarks, alt text on all images, keyboard-navigable, focus states,
  responsive with a mobile menu.
- Contact and "Register your interest" forms open the visitor's email app (`mailto:`); no backend
  is required.

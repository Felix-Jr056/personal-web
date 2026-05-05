# 🌐 Live → <https://personal-web-eight-ecru.vercel.app>

# Yunxiao Du · Felix — Portfolio

An interactive portfolio website built in Next.js for the **2026 Integrative Industrial Design Portfolio**.

Hero with three floating project blocks (Celer · Observia · Mirage), a full case-study dialog for every project, scroll-driven parallax, and a responsive layout from 390 px phones to 1920 px wide displays.

---

## Stack

| | |
|---|---|
| Framework | **Next.js 16** (App Router · React 19 · Turbopack) |
| Language | **TypeScript** (strict) |
| Styling | **Tailwind CSS v4** + custom CSS variables |
| Fonts | **Kalnia** (display) · **League Spartan** (titles) · **DM Sans** (body fallback for Matahari Sans) |
| Deployment | **Vercel** |
| Node | **24 LTS** |

---

## Reproduce locally

You'll need **Node 24 LTS** and **npm** (or pnpm / yarn).

```bash
# 1. Clone
git clone <this-repo-url> personal-web
cd personal-web

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
# → open http://localhost:3000

# 4. Production build (verify it compiles cleanly)
npm run build
npm run start
```

That's it. There are no environment variables, no database, and no API keys — the site is fully static.

### Other scripts

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript only (no emit)
npm run check       # lint + typecheck + build, all in one
```

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx         # Root layout · loads Kalnia, League Spartan, DM Sans
│   ├── page.tsx           # Single page — renders <PortfolioRoot />
│   └── globals.css        # Design tokens, responsive grids, font variables
├── components/
│   ├── PortfolioRoot.tsx  # Client wrapper · holds dialog state, scroll-to-top
│   ├── Preloader.tsx      # Animated gradient intro
│   ├── HeroIntro.tsx      # Hero with name + 3 floating project blocks + ball video
│   ├── MainProjects.tsx   # Featured projects (01–03) horizontal cards
│   ├── SubProjects.tsx    # Selected studies & sketches (04–09) grid
│   ├── ContactFooter.tsx  # "Let's build something good" CTA + contact grid
│   ├── ProjectDetail.tsx  # Slide-in case-study panel (click any card)
│   └── icons.tsx          # Speaker / muted SVG icons
├── data/
│   └── projects.ts        # Single source of truth for all 9 projects
└── types/
    └── insulae.ts         # Shared TypeScript interfaces
public/
├── images/projects/       # Real project photography (celer · observia · mirage)
├── videos/canvas.mp4      # 3D wireframe ball animation in the hero
└── fonts/                 # Self-hosted webfonts (drop Matahari Sans .woff2 here)
```

---

## Deploy to Vercel

Zero-config — Vercel auto-detects Next.js.

```bash
# First deploy (preview URL)
npx vercel

# Promote to production
npx vercel --prod
```

Or push to GitHub and connect the repo at [vercel.com/new](https://vercel.com/new).

---

## Credits

- Photography & project work — **Yunxiao Du (Felix)**
- 3D ball animation — `public/videos/canvas.mp4` (blended with `mix-blend-mode: multiply` so only the line-art shows)
- Built with [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), and [Vercel](https://vercel.com)

---

## License

© 2026 Yunxiao Du. All work shown is the property of the author.

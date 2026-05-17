# Houssem Bouarada — Portfolio

A personal portfolio for **Houssem Bouarada**, an offensive-security engineer / pentester.
Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS** and animated with **Framer Motion**.

## Stack

- [Next.js 14](https://nextjs.org/) — App Router, Server Components by default
- [TypeScript](https://www.typescriptlang.org/) — typed everywhere
- [Tailwind CSS](https://tailwindcss.com/) — utility-first styling
- [Framer Motion](https://www.framer.com/motion/) — subtle entrance + filter animations
- [lucide-react](https://lucide.dev/) — icon set
- [next/font](https://nextjs.org/docs/app/api-reference/components/font) — `Inter`, `Sora`, `JetBrains Mono`

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server (hot reload)    |
| `npm run build` | Build for production                 |
| `npm run start` | Start the production server          |
| `npm run lint`  | Run Next.js / ESLint checks          |

## Folder structure

```
.
├── public/
│   └── images/              # static images (portrait, certs, disclosures)
├── src/
│   ├── app/
│   │   ├── layout.tsx       # root layout, fonts, SEO metadata
│   │   ├── page.tsx         # home page — composes all sections
│   │   ├── globals.css      # base styles, theme tokens, helpers
│   │   └── icon.tsx         # generated favicon
│   ├── components/
│   │   ├── BackgroundGrid.tsx
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx     # filterable project grid
│   │   ├── Disclosures.tsx
│   │   ├── Skills.tsx
│   │   ├── Certificates.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── SectionHeader.tsx
│   │   └── FadeIn.tsx
│   ├── data/                # all content lives here — edit these to update the site
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── disclosures.ts
│   │   ├── certifications.ts
│   │   └── navigation.ts
│   └── lib/
│       └── utils.ts
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

## Editing content

All copy and lists live under `src/data/*`. Update those files (no JSX edits required) to change:

- **`profile.ts`** — name, role, tagline, email, social, headline stats
- **`experience.ts`** — internships & roles
- **`projects.ts`** — projects shown in the filterable grid (with category, stack, highlights)
- **`disclosures.ts`** — bug-bounty disclosures with severity badges
- **`certifications.ts`** — certs displayed with their image
- **`skills.ts`** — skill groups with icons
- **`navigation.ts`** — navbar anchors

To add a new image, drop it in `public/images/` and reference it as `/images/your-file.jpg`.

## Theming

Theme tokens are defined in:

- `src/app/globals.css` — CSS variables (background, borders, accents)
- `tailwind.config.ts` — extended palette (`accent.cyan`, `accent.violet`, `accent.emerald`), fonts, keyframes

The site uses a dark navy base (`#070b14`) with cyan + violet accents and an emerald success accent. Avoid generic "hacker green" — the design intentionally stays closer to a modern engineering portfolio.

## SEO

Metadata is configured in `src/app/layout.tsx` via the `metadata` export (title template, description, OpenGraph, Twitter card, robots, theme color). Update `siteUrl` in that file once the production domain is known.

## Deploy

The project is a standard Next.js app — deploy to Vercel, Netlify, Cloudflare Pages or any Node-compatible host.

```bash
npm run build && npm run start
```

---

Made by Houssem Bouarada · [GitHub](https://github.com/BouaradaHoussem) · [LinkedIn](https://linkedin.com/in/houssem-bouarada-685a5728a)

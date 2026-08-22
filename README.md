# Eden's Digital Garden

A personal site + digital garden. Built with [Astro](https://astro.build), [Tailwind](https://tailwindcss.com), and deployed to GitHub Pages.

**Live at:** https://edensdigitalgarden.github.io (once deployed)

---

## Quick start

Requires **Node.js 20+** and **npm**.

```bash
npm install    # install dependencies
npm run dev    # start local dev server at http://localhost:4321
npm run build  # build for production into ./dist
npm run preview # preview the production build locally
```

---

## First-time deploy to GitHub Pages

1. **Create a GitHub repository.**
   Two options:
   - **User site** (recommended): name it exactly `edensdigitalgarden.github.io`. The site will live at `https://edensdigitalgarden.github.io`.
   - **Project site**: any repo name, e.g. `portfolio`. The site will live at `https://edensdigitalgarden.github.io/portfolio/`. If you go this route, edit `astro.config.mjs` and set `base: '/portfolio/'`.

2. **Push this code to the repo:**

   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git branch -M main
   git remote add origin https://github.com/edensdigitalgarden/edensdigitalgarden.github.io.git
   git push -u origin main
   ```

3. **Enable GitHub Pages via Actions:**
   - Go to your repo → **Settings** → **Pages**
   - Under **Build and deployment**, set **Source** to **GitHub Actions**
   - That's it. The workflow in `.github/workflows/deploy.yml` will build and deploy on every push to `main`.

4. **Wait ~2 minutes** for the first Actions run to finish, then visit the URL.

---

## Adding content

All content lives in `src/content/`. Each type is validated by a schema in `src/content/config.ts`.

### A new garden note

Create a markdown file in `src/content/garden/`, e.g. `src/content/garden/my-new-note.md`:

```markdown
---
title: The title of my note
summary: One or two sentences that show up in listings.
stage: seedling      # seedling | growing | evergreen
planted: 2026-08-25
tended: 2026-08-26   # optional — most recent update
tags: ['supply chain', 'npm']
---

Write the note here in Markdown.
```

Publish by pushing to `main`. Set `draft: true` to keep it out of the build.

### A new essay

Same shape, in `src/content/essays/`:

```markdown
---
title: My essay title
summary: One or two sentences summary — this shows on the listing.
published: 2026-08-25
tags: ['career']
---

Essay body in Markdown.
```

### A new project

In `src/content/projects/`:

```markdown
---
title: Project name
summary: One-sentence summary
kind: Side project      # or "MSc thesis", "Lab writeup", etc.
year: '2026'
status: wip             # shipped | wip | archived
featured: true          # true means it shows on the homepage
order: 1                # controls sort order in the projects grid
links:
  - label: GitHub repo
    href: https://github.com/edensdigitalgarden/whatever
---

Full project writeup in Markdown.
```

### Update "currently growing" and social links

- `src/data/currently.ts` — the "currently growing" list in the homepage hero
- `src/data/socials.ts` — all social platform URLs + contact email
- `src/data/videos.ts` — YouTube videos (fill in real `youtubeId` values from the YouTube URL)

---

## Adding your photo

1. Save a square photo (400×400 or larger) as `public/eden.jpg`.
2. In `src/pages/index.astro`, find the hero section and:
   - Remove or comment out the `<PlantIcon>` inside the placeholder circle
   - Uncomment the `<img>` line

---

## Custom domain (optional, later)

When you buy a domain (say `edensdigitalgarden.com`):

1. In your repo → **Settings** → **Pages**, add the custom domain
2. Follow GitHub's DNS instructions with your domain registrar
3. Update `astro.config.mjs`:
   ```js
   site: 'https://edensdigitalgarden.com',
   base: '/',
   ```
4. Create `public/CNAME` containing just the domain: `edensdigitalgarden.com`

---

## Design tokens

The palette and typography live in two places:

- `src/styles/global.css` — CSS variables for the light/dark themes (colors)
- `tailwind.config.mjs` — font families and utility mappings

Change once, applies everywhere. Both modes share the same accent hue with different lightness for contrast.

---

## Project structure

```
src/
├── components/       # UI building blocks (Header, Footer, cards, icons)
├── content/          # Markdown content: garden/, essays/, projects/
├── data/             # Non-content data: socials, videos, "currently"
├── layouts/          # BaseLayout with meta, fonts, theme script
├── pages/            # Routes — index, about, garden/, essays/, projects/, videos
└── styles/           # global.css with the palette
```

---

## Notes

- The "currently growing" block is deliberate — it's the first proof that the site is alive. Update it every couple of weeks.
- Note stages (seedling / growing / evergreen) give you permission to publish unfinished thoughts. Use them.
- Video thumbnails are pulled from YouTube automatically once you set a real `youtubeId`.

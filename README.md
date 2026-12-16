# alokksingh.com

Personal site of Alok Kumar Singh. Built with Next.js 16, React 19, Tailwind CSS 3 and TypeScript.

## Run it

```bash
npm install
npm run dev        # http://localhost:3005
npm run build      # production build
npm run typecheck  # TypeScript check
```

Docker: `docker compose up --build` serves the production build on port 3000.

## Edit content

All text lives in `data/` and `lib/site.ts`, so most updates need no React changes.

| File | What it controls |
|---|---|
| `data/profile.json` | Name, title, availability line, bio, hero stats, leadership principles, certifications, education, resume and calendar links |
| `data/projects.json` | The "Selected initiatives" cards |
| `data/experience.json` | Career timeline |
| `data/stack.json` | Competency tags in the About section |
| `lib/site.ts` | Site URL, email, phone, LinkedIn |
| `public/images/` | Portrait (`alok-portrait.jpg`) and social preview image (`alok.jpg`) |

## Folder structure

```
app/                 Next.js app router: layout, page, icon, sitemap, robots, global CSS
components/
  layout/            Header and Footer
  sections/          One file per page section (Hero, Leadership, Work, About, Experience, Contact)
  ui/                Small shared pieces (section heading, theme toggle, copy button, icons, scroll reveal)
data/                Site content as JSON
lib/                 Shared constants
public/images/       Images
```

## Security

- Security headers (CSP, HSTS, frame blocking, nosniff, referrer and permissions policies) are set in `next.config.mjs`.
- No server endpoints: the site is fully static, so there is nothing to abuse.
- Docker runs as a non-root user with a read-only filesystem and no extra capabilities.
- Run `npm audit` after updating dependencies.

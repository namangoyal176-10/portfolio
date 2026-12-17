# Naman Goyal · Developer Portfolio

A Next.js App Router portfolio with five project case studies, a GitHub activity dashboard, a recruiter view, and a printable resume.

## Run locally

Use Node.js 22 or later in the 22.x release line.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use Cmd/Ctrl+K to find projects, navigate, or switch themes. The developer terminal runs a fixed list of local commands.

## Content and integrations

- `lib/portfolio.ts` controls personal details, availability, education, profiles, skills, resume, and verified achievements. To publish a resume PDF, put it in `public` and set `resume.pdf` to its site-relative path.
- `lib/projects.ts` contains case studies and their source and demo links. Project imagery in `public/projects` is sourced from the actual applications.
- `lib/github-snapshot.json` is a dated public-data fallback. The GitHub dashboard refreshes REST results hourly. `GITHUB_TOKEN` is optional and server-side. It also enables a current GraphQL calendar.
- Contact uses public profiles. Configure additional verified links in `lib/portfolio.ts` as they become available.
- `GOOGLE_SITE_VERIFICATION` inserts the Search Console ownership meta tag. The sitemap is served at `/sitemap.xml`.
- Update the checked-in PNG in `public/portfolio-qr.png` if the canonical domain changes.

Use `.env.example` for the list of environment variables. Store local values in `.env.local` and hosting values in Vercel’s environment configuration.

## Quality checks

```sh
npm run lint
npm run build
npm run typecheck
npx playwright install chromium
npm test
```

Playwright covers desktop, iPhone, Android, and tablet viewport emulation, project filtering, the command palette, terminal, theme, recruiter navigation, accessibility, and SEO assets. Set `PLAYWRIGHT_BASE_URL` to run the same checks against a hosted build.

## Deploy to Vercel

Connect this GitHub repository to the portfolio project and select Next.js with Node.js 22.x. Deploy a preview and run the checks against it before promotion. Configure the existing apex domain on the Vercel project and add `www` as a redirect to the apex. Use the DNS records displayed for each domain by the actual Vercel project. After propagation, verify the redirect and HTTPS certificate for both hosts.

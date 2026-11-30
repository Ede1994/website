# eric-einspaenner.dev

Personal website of Eric Einspänner (Next.js, React, TypeScript). Replaces the two former repos
`Ede1994/portfolio` and `Ede1994/Ede1994.github.io`.

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Edit content
- `data/site.ts` – name, tagline, links, skills, visited countries
- `data/projects.ts` – featured projects and other repos
- `data/tech-stack.ts` – tech stack pyramid (Simple Icons slugs)
- `data/legal.ts` – **fill in your postal address before going live** (imprint + privacy)
- `app/globals.css` – design

## Deploy: Vercel + Cloudflare
1. Push this folder to a new GitHub repo, e.g. `Ede1994/website`.
2. vercel.com → Add New Project → import the repo (framework is detected automatically).
3. Vercel → Project → Settings → Domains → add `eric-einspaenner.dev` (primary) and `www.eric-einspaenner.dev`.
4. Cloudflare → DNS: add the records Vercel shows (usually `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`), proxy status **DNS only** (grey cloud).
5. Additional domains: Cloudflare → Redirect Rules → 301 to `https://eric-einspaenner.dev`.
6. Add the site in Google Search Console and submit `/sitemap.xml`.
7. Archive the old repos and link to the new site in their README.

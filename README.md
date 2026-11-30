# eric-einspaenner.dev

Personal website of Eric Einspänner (Next.js, React, TypeScript). Replaces the two former repos
`Ede1994/portfolio` and `Ede1994/Ede1994.github.io`.

## Develop
Use Node.js 24 or newer (the content tests use Node's native TypeScript support).
```bash
npm ci
npm run dev      # http://localhost:3000
npm run check    # lint, types, content validation, build, production route checks
```

The GitHub Actions workflow runs the same checks for pushes and pull requests. Route checks start a temporary production server on port 3179 (`TEST_PORT` can override it).

## Edit content
- `data/site.ts` – name, tagline, links, skills, visited countries and US states
- `data/projects.ts` – featured projects and other repos
- `data/activities.ts` – hackathons/challenges, contribution, results, sources, media
- `data/research.ts` – selected publications, talks, workshops and moderated sessions
- `data/community.ts` – professional and community roles
- `data/tech-stack.ts` – tech stack pyramid (Simple Icons slugs)
- `data/legal.ts` – legal contact address (shared by legal notice and privacy)
- `app/globals.css` – design

## Deploy: Vercel + Cloudflare
1. Use the existing `Ede1994/website` repository linked to Vercel.
2. Vercel builds the configured production branch when changes are pushed; use a pull request/preview deployment to review a change first.
3. Keep the current primary domain, `www.eric-einspaenner.dev`, consistent with `SITE_URL`. The apex domain already redirects to it.
4. Cloudflare → DNS: use the exact records shown by the Vercel project. This site's privacy text assumes Cloudflare provides DNS services; update it if proxying or analytics is enabled.
5. Additional domains: redirect to `https://www.eric-einspaenner.dev`.
6. Add the site in Google Search Console and submit `/sitemap.xml`.
7. Links to the old GitHub Pages websites have been removed at Eric's request. He plans to retire those websites separately.

## Content provenance and remaining material

English is the site's only language. Source links accompany research and event entries. Eric confirmed equal participation with Mohammad Rezapourian in FOMO26, Healthcare Hackathon Bayern participation in Würzburg/Erlangen/Munich, and his Hackathon Hub and DGMP roles. Speaker/workshop entries were checked against his signed-in LinkedIn activity; DGMP moderation, FOMO results, and the IDHS committee role are also documented by the organisers.

The event overview separates Challenges (including summer school challenge projects) and Hackathons. Each section groups entries by descending year; unknown years are shown last under "Year to be confirmed". Optional `orderInYear` values order events within a year without inventing precise dates (larger values are more recent). The confirmed 2026 hackathon chronology is Würzburg, Erlangen, Munich, then MedTech & More in December; it is displayed newest first. The homepage uses the same grouping for its selected events.

Travel data includes Thailand and the US states Massachusetts (Boston), Illinois (Chicago), and New York, as supplied by Eric. Selecting the United States on the world map or in the text list opens the state map. World geometry comes from `world-atlas`; the state map uses the already projected `us-atlas/states-albers-10m.json` ([source and licence](https://github.com/topojson/us-atlas)). Both maps are generated at build time. The country label occupies a fixed-height row to prevent layout movement on hover or focus.

The signed-in LinkedIn posts view was reviewed through its visible end (126 posts/reposts, approximately five years of history, on 30 November 2026). Reposts and recommendations are not evidence of authorship. FruitPunch AI in Practice and AI for Coral Reefs are separate events; Eric confirmed that both took place in 2022. Unconfirmed model-version details have been removed from the Coral Reefs entry. Older course certificates and unrelated reposts were not added as featured work.

The Munich Healthcare Bayern edition is dated 2026 based on Eric's description of the recent event. His supplied LinkedIn post (`https://lnkd.in/p/dVUFKcA8`, resolved to the direct post linked in the entry) confirms Team Move2Med's win in the "Greatest Impact on the Healthcare System" category and the gematik patient transport project. Both the Munich team award and FOMO26 second place are highlighted in the homepage introduction. Eric also confirmed Würzburg as late March / early April 2026 and Erlangen as 2026, shortly before Munich; exact dates remain unspecified. The Erlangen project name and outcome remain unconfirmed and are omitted. RSNA's topic is an editorial summary rather than a claimed verbatim talk title. The Sleep Medicine paper uses its 2026 issue date (online publication: November 2025). Only selected publications are listed; Google Scholar remains the complete profile link.

Add local event photos/videos under `public/activities/<slug>/`, then populate the activity's `media` array. Images need alt text, dimensions, a caption and any applicable credit; videos need an English captions file and can have a poster. Empty galleries are not rendered. No PDF CV feature is provided.

Eric supplied five initial photos on 30 November 2026, followed by photos of the FOMO26 certificate presentation and the Würzburg hackathon. The content records in `data/activities.ts` and `data/research.ts` form the site's media catalogue; no separate database is required. Photos appear on their event detail pages and the research page. They are exported as WebP with a maximum edge of 2400 pixels without upscaling, preserving the complete frame and removing EXIF metadata. Photographer credits have not been supplied.

| Photo | Content entry | Local asset |
| --- | --- | --- |
| Munich team workshop | Healthcare Hackathon Bayern · Munich | `public/activities/healthcare-hackathon-munich/team-workshop.webp` |
| Erlangen team | Healthcare Hackathon Bayern · Erlangen | `public/activities/healthcare-hackathon-erlangen/team.webp` |
| DGNR talk in Mainz | NEURORAD 2026 | `public/research/neurorad-2026/patient-education-talk.webp` |
| Second-place certificate presentation (first gallery image) | FOMO26 | `public/activities/fomo26/second-place-certificate.webp` |
| MICCAI venue (additional image) | FOMO26 | `public/activities/fomo26/miccai-2026.webp` |
| Würzburg team workshop | Healthcare Hackathon Bayern · Würzburg | `public/activities/healthcare-hackathon-wuerzburg/team-workshop.webp` |
| GAN angiography talk in Munich | ECMP 2024 | `public/research/ecmp-2024/gan-angiography-talk.webp` |

The NEURORAD talk title is translated from the photographed German title slide. Its year, location and subject were confirmed by Eric. Research contributions accept the same optional `media` array as activities; their assets live under `public/research/<entry-id>/`.

TypeScript 7 remains the `tsc` compiler through the `@typescript/native` alias. The `typescript` alias provides Microsoft's TypeScript 6 compatibility API for ESLint and other tools that still need it.

Four former GitHub targets returned public 404s at review. Their cards now use internal project/event pages; this does not change repository visibility. Existing public resources remain linked.

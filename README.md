# Dammoju Harshini — The Series (Portfolio)

A cinematic, streaming-inspired portfolio: every section is an episode and every project is an "Original".
Built with React, TypeScript, Tailwind CSS 4, Vite, framer-motion and Lenis.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev        # open the URL Vite prints (usually http://localhost:5173)
npm run build      # production build into dist/
npm run preview
```

## Updating the content

**All content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).** Search the file for `TODO`.
A value of `null` means "not provided yet": the website shows a dashed, clearly marked placeholder
for it, and the placeholder disappears as soon as you replace `null` with real text.

| To change… | Edit |
| --- | --- |
| Name, intro, email, LinkedIn, GitHub, **photo** | `profile` (set `portrait.src` after copying your photo to `public/assets/`) |
| College / degree / year | `education` |
| Projects (description, problem, users, solution, features, tech, status, GitHub, demo) | `projects` |
| Certifications (title, status, date, credential link, certificate image) | `certifications` |
| Skills | `skillCategories` |

Only add information you can verify.

# Harish Karthikeyan — Portfolio

A React and TypeScript portfolio for developer tools, applied AI, and research. It includes four featured project stories, experience and education, a portrait, technical skills, achievements, and seven certificates.

## Run locally

```sh
npm ci
npm run dev
```

## Validate and build

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

Vite serves development at `/`. Production uses `/MY-Portfolio/` by default and `/` when `VERCEL` is set. The existing Pages workflow runs `npm run build:gh-pages`.

## Update the portfolio

- Edit the profile, links, project evidence, education, internships, skills, achievements, and credentials in `src/data/portfolio.ts`.
- Update page content and layout in `src/App.tsx`, `src/App.css`, and `src/index.css`.
- Both résumé links use `public/Harish-Karthikeyan-Resume.pdf`. Keep source drafts outside the public directory when preparing a release. Vite copies the entire directory into local builds.
- The About section loads `src/assets/portrait.webp` with the supplied `public/Sunlit Portrait at the Mural Window.png` as a fallback.
- `src/components/ProjectArtwork.tsx` renders previews for Odysseus AFK, Recoup, Heimdall, and MY CONNECT from `src/assets/projects/`.
- Certificate originals live in `public/Certificates/`. Use `public/Certificates/previews/{credential.id}.png` for each preview.
- The link preview in `public/portfolio-preview.jpg` is a 1200 × 630 capture of the hero. Update its absolute URL in `index.html` if the main domain changes.

## Navigation and motion

A link such as `#project/heimdall` or `#certification/nvidia` opens a full-screen detail view. Escape and Back return to the original card. Opening a detail link directly and closing it leads to Work or Recognition. The shared component is `src/components/DetailDialog.tsx`.

Navigation uses native scrolling. The grid in `src/components/InteractiveGrid.tsx` responds to a mouse and stops drawing when it settles or leaves the viewport. The site respects the system preference for reduced motion.

## Hero artwork

The built-in ImageGen tool created the original knot illustration in `src/assets/knot.webp`.

<details>
<summary>Generation prompt</summary>

Create a square hero artwork for a software engineer’s black portfolio. On pure black, center a single floating asymmetric trefoil knot of finely ribbed charcoal titanium and bright polished silver, with a vivid orange filament following the twisting edges. Sculptural, tactile, high-contrast studio macro render with elegant negative spaces, a dramatic diagonal silhouette, continuous precision-engineered parallel grooves, crisp reflections, and soft warm rim light. Keep the entire sculpture in frame with a little black space around it. No lettering, logos, UI, floor or additional objects.

</details>

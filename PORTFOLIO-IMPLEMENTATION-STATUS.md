# Portfolio implementation status

Last updated: 23 December 2026

This document records the portfolio changes completed in this working copy, the checks performed, and work that still needs attention. It describes the local repository state. No commit, push, or deployment was made.

## Completed

### Portfolio structure and writing

- Reworked the homepage around a clear engineering focus on developer tools and applied AI.
- Added the full name to the hero, a short description of the work, GitHub and LinkedIn links, a project link, and a résumé download.
- Added “Class of 2028” to the hero.
- Rewrote project summaries and case studies for a quick first read, with separate problem, approach, and evidence sections.
- Arranged the portfolio into Selected work, Experience, About, Expertise, and Recognition.
- Kept NammaWay AI as a clearly marked product concept.
- Kept the kinetic typography reel as a separate work sample.
- Kept the existing six achievement entries unchanged as requested.
- Added project-specific accessible names to repeated case-study, source, and demo links.

### Projects

The Selected work section now contains the four requested repositories and the NammaWay AI concept.

| Project | Portfolio treatment | Evidence included |
| --- | --- | --- |
| Odysseus AFK | Local gateway and phone-based approval dashboard | September test results, with 860 backend tests, 31 web tests, and 11 end-to-end smoke checks reported in the linked repository document |
| Recoup | Invoice prioritization and promise-to-pay handling | AUC of 0.709 for the calibrated logistic regression model versus 0.667 for a rules baseline on 600 synthetic invoices; the site labels its demo data as simulated |
| Heimdall | Kubernetes preview environments for pull requests | Acceptance test describing two simultaneous pull requests and independent cleanup |
| MY CONNECT | Laravel and Next.js branch CRM | Branch access tests, including separate branch handling for matching phone numbers |
| NammaWay AI | Product concept | The card and case study describe proposed behavior and next tests as a concept |

VideoSceneRAG was removed from the project lineup. The old video of it was not reused. The separate typography reel remains available and now loads its video only after Play is selected.

### Visual design, interactions, and accessibility

- Rebuilt the visual system with a responsive dark layout, orange accents, local display fonts, and project-specific artwork.
- Added a newly generated hero illustration, responsive portrait presentation, and optimized project preview images.
- Added smooth anchor navigation, a scroll-position indicator, active section links, and a keyboard-operable mobile menu.
- Added restrained project, button, link, skill disclosure, and detail-view transitions.
- Added project and certificate detail views with shareable hash URLs, Escape-to-close, browser history, focus return, and direct-link handling.
- Added reduced-motion support, including a live response when the operating system preference changes.
- Made the decorative interactive grid stop drawing when it settles or leaves the visible area.
- Made the reel wait for an explicit Play action and pause when it leaves view, the tab is hidden, or a menu or detail view covers it.
- Added email copy feedback with a message when clipboard access is blocked.
- Added an Open Graph and Twitter social preview image and updated the favicon.

### Portrait, résumé, and repository cleanup

- The About section uses the supplied Sunlit Portrait image, with an optimized WebP version and the supplied PNG as fallback.
- Added a downloadable file at `public/Harish-Karthikeyan-Resume.pdf`.
- Corrected the résumé email to `harishkarthikeyan724@gmail.com`, made the full email visible and clickable, and corrected the graduation end date to July 2028.
- Fixed several words that ran together in the résumé PDF export. The corrected file remains one page.
- Kept the provided original résumé file on disk and added it to `.gitignore`, so the uncorrected source draft is not added to the repository.
- Removed the obsolete Finn and Robot_files assets and Spline scene files from the working tree.
- Removed the unused Spline and Three dependencies from the package manifest and lockfile.
- Replaced outdated project and animation instructions in `README.md`.

## Verification performed

- `npm run typecheck` passed.
- `npm run lint` passed.
- `npm run build` passed, including for the existing GitHub Pages base path.
- `git diff --check` passed.
- Checked responsive layouts at 29 viewport widths from 320 px to 2400 px.
- Checked direct project and certificate links, browser Back and Forward, Escape, next-project navigation, focus restoration, and page scroll restoration.
- Checked the mobile menu and section links with regular and reduced-motion settings.
- Checked all seven certificate views and their linked certificate documents at desktop and 320 px widths.
- Ran axe accessibility scans on the homepage, project details, certificate details, and mobile menu. They reported no violations for the tested WCAG 2.2 AA tags.
- Verified the résumé download bytes match the corrected PDF and checked the rendered one-page PDF.
- Verified the portrait loads at 1536 × 1024, the email link and clipboard action, and the reel’s click-to-play and pause behavior.
- Confirmed the reel sends no media request before Play is selected.
- Checked public project, demo, evidence, and curriculum links. Most returned HTTP 200 during the check. GitHub temporarily returned HTTP 429 for the MY CONNECT branch-test link, so that single link should be rechecked later.
- Rechecked loading after the hero fonts were delayed. Preloading the main fonts reduced the measured desktop layout shift substantially in that test. This local measurement is not a guarantee for every network or device.

## Still to complete

### 1. Review and update achievements

This was explicitly deferred to a later pass. Before changing the achievement entries:

- Confirm the official name, organizer, year, and result for each competition.
- Resolve the existing discrepancy where the résumé says “WebFix” and the portfolio says “SiteFix.”
- Verify the descriptions and team or individual participation details.
- Add official links, certificates, or other proof where available.
- Replace vague entries such as “Additional Hackathons” with named events and outcomes where records exist.

### 2. Confirm factual details and source wording

- Confirm the internship descriptions and dates match the user’s records. The website currently lists Aptitude Guru as May–June 2026 and NIT Tiruchirappalli as December 2025–January 2026.
- Confirm project dates and reported test results before publishing. The test counts on Odysseus are explicitly described as a September run.
- Confirm the résumé’s original graduation start date. This update corrected the expected end date to July 2028 while leaving the start date from the supplied résumé intact.
- Recheck the MY CONNECT branch-access test link after GitHub’s temporary rate limit clears.
- Consider replacing the remaining “Class of 2028” shorthand with an expected graduation label if it reads more clearly to the intended audience.

### 3. Final release steps

- Inspect the final changes and confirm the résumé and generated image assets should be included.
- Commit and push the approved changes when desired.
- Deploy through the project’s existing workflow when ready. No remote site was changed as part of this work.
- After deployment, check the live homepage, direct project and certificate URLs, résumé download, and social preview on the chosen domain.
- The Open Graph image currently points to `https://harish-one-beta.vercel.app/portfolio-preview.jpg`. Change that metadata if the portfolio’s canonical host is different.

## Notes

- The local source résumé is ignored by Git. The corrected public résumé is a separate tracked deliverable candidate.
- Existing achievements have not been rewritten.
- A Pages workflow file exists in the repository, but this work did not run the deployment action or publish a website.
- The build printed a Browserslist database age notice. It did not fail.
- Project pages, tests, demos, and certificate curricula are external dependencies. Their availability can change after this check.

## Main files

- Page content and navigation: `src/App.tsx`
- Layout and motion styling: `src/App.css`, `src/index.css`
- Portfolio content and factual project data: `src/data/portfolio.ts`
- Project and certificate details: `src/components/DetailDialog.tsx`
- Project preview artwork: `src/components/ProjectArtwork.tsx`
- Motion reel: `src/components/MotionReel.tsx`
- HTML metadata and social preview: `index.html`, `public/portfolio-preview.jpg`
- Corrected résumé: `public/Harish-Karthikeyan-Resume.pdf`

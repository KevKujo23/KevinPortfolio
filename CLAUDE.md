# KevinPortfolio

Personal portfolio for Kevin Lawrenze Lapuz, served by GitHub Pages at
https://kevkujo23.github.io/KevinPortfolio/ (project site, root of `main`).

## Stack

- Static site, no build step: `index.html`, `assets/css/styles.css`, `assets/js/main.js`.
- Tailwind v3 is precompiled to `assets/css/tailwind.css` (no Play CDN). After adding or changing utility classes in
  `index.html` or `assets/js/*.js`, rebuild and commit it:
  `npx tailwindcss@3 -c tailwind.config.js -o assets/css/tailwind.css --minify`
- GSAP + ScrollTrigger from cdnjs. Fonts: Geist and Geist Mono from Google Fonts. GA4 tag `G-PL6JSTNHT9` is in `<head>`.
- Projects with `featured: true` in content.js render full-width with the screenshot beside the text. Projects with no
  `image` render as text-only cards. Never use a screenshot of a different site as a placeholder.

## Where things live

- All copy and data: `assets/js/content.js` (`window.PORTFOLIO_CONTENT`). Edit content here, not in `index.html`.
- `main.js` renders projects, experience, skills and stats from that object. The "Clients" stat and hero badge
  count distinct `experience[].company` values, excluding "Freelance Web Developer".
- A few strings are still hardcoded in `index.html`: the meta description, the hero availability pill,
  the About icon cards.
- Everything committed is publicly served, including `assets/docs/*.pdf`. Don't commit drafts, prompts or notes.

## Content rules

- Audience is both internship recruiters and freelance clients. Keep framing neutral; don't lead with student status.
- Core Marine, Crewtrips and Ecovia are CM Integrations work. List one client (CM Integrations), not four.
- Never list the Next.js billboard-to-landing lead funnel; it did not ship.
- The PGKC / Philippine Gammaknife capstone is defended (confirmed 2026-12-06). Don't claim the clinic runs it in production.
- Showcase Listings Media ended July 2026.
- No em dashes. Never mention Lovable or Bolt. Avoid: passionate, highly motivated, leverage, comprehensive,
  innovative, dynamic, eager to learn.
- The Resume link points at `Lapuz_Kevin_Resume_2026.pdf`, the internship resume (same file as Drive's
  `Lapuz_Kevin_Resume_2026_1.pdf`). Ask Kevin before changing it.

## Preview

`python3 -m http.server 8000` from the repo root, then open http://localhost:8000.
Scroll reveals use GSAP `once` triggers, so full-page screenshots show blank sections unless taken with
reduced motion.

## Workflow

Branch and open a PR; don't push to `main` (Pages deploys from it).

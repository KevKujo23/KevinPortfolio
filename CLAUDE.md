# KevinPortfolio

Personal portfolio for Kevin Lawrenze Lapuz, served by GitHub Pages at
https://kevkujo23.github.io/KevinPortfolio/ (project site, root of `main`).

## Stack

- Static site, no build step: `index.html`, `assets/css/styles.css`, `assets/js/main.js`.
- Tailwind is loaded from the Play CDN (`cdn.tailwindcss.com`) and GSAP + ScrollTrigger from cdnjs.
- Fonts: Inter and Inter Tight from Google Fonts. GA4 tag `G-PL6JSTNHT9` is in `<head>`.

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
- The PGKC / Philippine Gammaknife capstone is in progress, not defended.
- Showcase Listings Media ended July 2026.
- No em dashes. Never mention Lovable or Bolt. Avoid: passionate, highly motivated, leverage, comprehensive,
  innovative, dynamic, eager to learn.
- Ask Kevin before changing which resume PDF the Resume link points at.

## Preview

`python3 -m http.server 8000` from the repo root, then open http://localhost:8000.
Scroll reveals use GSAP `once` triggers, so full-page screenshots show blank sections unless taken with
reduced motion.

## Workflow

Branch and open a PR; don't push to `main` (Pages deploys from it).

# Bank of the West (BMO) — ABX case study

A standalone build of the **Bank of the West (BMO)** case study from
[tomvanvustrategicgrowthlab.com/work/bank-of-the-west](https://tomvanvustrategicgrowthlab.com/work/bank-of-the-west):
*Penetrating buying groups, not just accounts.*

Built with the same stack as the portfolio site: React 19, TypeScript, Tailwind CSS v4,
a shadcn/ui `Button`, and lucide-react icons, bundled with Vite.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Publishing (GitHub Pages)

Every push to `main` builds the site and deploys it to GitHub Pages via
`.github/workflows/deploy-pages.yml` (it can also be run by hand from the Actions tab).

One-time setup in GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The site is then served at `https://tomvanvu.github.io/Bank-of-the-West/`.

Note: Pages on a private repository requires a paid GitHub plan, and the published site is public.

## Structure

```
public/favicon.svg                         TV. favicon
src/assets/bank-of-the-west.jpg            Case cover image
src/styles.css                             Theme tokens (@theme inline) + site / ABX diagram styles
src/data/bank-of-the-west.ts               Case content, buying-role lenses, ABX stages, outcomes
src/data/site.ts                           Nav, links, résumé, LinkedIn
src/components/ui/button.tsx               shadcn/ui Button (default / outline / ghost)
src/components/icons/linkedin.tsx          LinkedIn glyph
src/components/site-header.tsx             Sticky header, nav, CTAs, mobile menu
src/components/site-footer.tsx             Footer
src/components/case-study/case-metrics.tsx Outcome metrics row
src/components/case-study/abx-diagram.tsx  Interactive ABX diagram (Decision maker / Influencer / Champion lens)
src/components/case-study/buying-committee.tsx          Buying committee section + Expand viewer (zoom, Esc to close)
src/components/case-study/buying-committee-graphic.tsx  The Buying Committee infographic as a vector SVG (1536×1024 canvas)
src/data/buying-committee.ts               Infographic copy: role lenses, triggers, committee sizes, journey
src/components/case-study/more-selected-work.tsx
.github/workflows/deploy-pages.yml         Build + deploy to GitHub Pages on push to main
src/pages/bank-of-the-west.tsx             Page composition
```

Edit copy and numbers in `src/data/bank-of-the-west.ts`; the components render from that data.
Navigation and "More selected work" links point back to the live portfolio site.

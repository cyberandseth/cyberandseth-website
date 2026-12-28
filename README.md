# Cyber & Seth — January 2027 launch

Next.js 15 App Router, TypeScript, Tailwind and Vercel. Fonts are bundled locally through Fontsource to avoid runtime font requests and build-time Google Fonts dependency. The editorial site uses the supplied original logo (cropped visually to hide its old subtitle), navy, ivory and gold.

## Run
```sh
npm ci
npm run dev
npm run build
```

## January scope
Home (hero, disciplines, featured and latest insights), Insights with topic filtering and article detail pages, Projects with a labeled fictional sample, About Seth, Contact. The Lab and Academy are deferred; no links to unavailable pages. Career pages, sales components and old subscription route are retired on this branch. URLs redirect temporarily to Insights; previous files remain recoverable in Git history. Nothing is merged automatically.

## Publishing workflow
Three starter articles in `data/articles.ts` are editorial drafts for Seth to verify and personalize. They are visible for preview but article detail pages explicitly use noindex and are omitted from the sitemap. Before production launch: review facts, amend copy in Seth's voice, approve attribution and dates, set each approved article’s `publishedAt` to its actual ISO publication date (this switches the byline, enables indexing, creates Article structured data and adds it to the sitemap). Add a verified LinkedIn URL when provided; credentials and employer details are intentionally not assumed. The sample project is explicitly fictional and must not be presented as client work.

## Verification before merging
Check Vercel preview at mobile and desktop widths; verify mailto and existing social links; approve article copy and portrait; review redirects; validate production canonical URLs after deployment. Connect Search Console and submit sitemap after launch. No external services or configuration changes are required for this branch.

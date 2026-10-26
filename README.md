# Redbank Digital website

The website for [Redbank Digital](https://redbankdigital.com), my web design, AI call answering and business automation business in Western Pennsylvania.

**Live site:** https://redbankdigital.com

<p>
  <img src="docs/home-desktop.png" alt="Redbank Digital home page on desktop" width="62%">
  <img src="docs/home-mobile.png" alt="Redbank Digital home page on a phone" width="18%">
</p>
<p>
  <img src="docs/services-desktop.png" alt="Services and pricing page on desktop" width="62%">
</p>

## What I shipped

- **A live production site** at [redbankdigital.com](https://redbankdigital.com) with 8 pages: Home, Services, AI Assessment, Work, the AquaX case study, About, Contact and a 404 page, plus a form confirmation page. Hand-built with no framework. Every page shares one CSS file and one JS file.
- **A lead capture flow.** The contact form runs on Netlify Forms with a honeypot spam field. Its "What do you need?" dropdown reads a `?need=` URL parameter and preselects the matching option. The "Book Your Assessment" buttons use it to send visitors in with "AI assessment" already picked.
- **A client case study.** I rebuilt the [AquaX Solutions](https://aquax-solutions.com) website as a custom multi-page site and moved it from GoDaddy hosting to Netlify. The [case study page](https://redbankdigital.com/work/aquax-solutions/) covers the work.
- **SEO.** Every page has its own title and meta description. Open Graph and Twitter card tags use a 1200×630 share image. JSON-LD structured data covers `ProfessionalService` (with `Person`) on the home page and `BreadcrumbList` on inner pages. The site also has `sitemap.xml` and `robots.txt`.
- **Performance and accessibility.** WebP images with set dimensions, lazy loading below the fold, a skip-to-content link, visible focus styles and reduced-motion support. Lighthouse, mobile:

  | Page | Performance | Accessibility | Best Practices | SEO |
  | --- | --- | --- | --- | --- |
  | Home | 99 | 100 | 100 | 100 |
  | Services | 99 | 100 | 100 | 100 |
  | AI Assessment | 99 | 100 | 100 | 100 |

  Tested October 26, 2026 on the live site with Lighthouse 12.2.1, using its default mobile settings. Each score is the median of 3 runs.
- **Security and caching headers** set in `netlify.toml`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, a `strict-origin-when-cross-origin` referrer policy, and 30-day caching for the case study images.
- **A brand system:** a logo set (horizontal, stacked and mark, in light and dark versions), favicons, app icons and a web manifest.
- **Continuous deployment** from GitHub to Netlify. Every push to `main` goes live automatically.
- **A mobile-first responsive layout**, checked at 375px and 1440px with no horizontal scrolling on any page.

## How I work

I write the spec and the copy, and I make the product and design decisions. I use [Claude Code](https://claude.com/claude-code) as an AI pair programmer to build, test and ship.

## Stack

- Static HTML, CSS and JavaScript. No framework, no build step.
- Hosted on Netlify, with Netlify Forms for the contact form.

## Folder structure

```
.
├── netlify.toml          Netlify publish folder and response headers
├── README.md
├── docs/                 Screenshots for this README
└── site-v2/              Everything Netlify publishes
    ├── index.html        Home
    ├── 404.html
    ├── about/
    ├── ai-assessment/
    ├── contact/
    ├── services/
    ├── thanks/
    ├── work/
    │   └── aquax-solutions/
    ├── assets/
    │   ├── css/site.css
    │   ├── js/site.js
    │   └── img/          Brand, about and case study images
    ├── robots.txt
    ├── sitemap.xml
    └── site.webmanifest
```

## Run it locally

From the repo root:

```bash
python3 -m http.server 4174 --directory site-v2
```

Then open http://localhost:4174. The contact form only submits on Netlify.

## Author

Lincoln Greseth · [LinkedIn](https://www.linkedin.com/in/lincoln-greseth-415ab21b6/)

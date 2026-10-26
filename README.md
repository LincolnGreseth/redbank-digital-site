# Redbank Digital website

The website for [Redbank Digital](https://redbankdigital.com), my web design, AI call answering and business automation business in Western Pennsylvania.

**Live site:** https://redbankdigital.com

## Stack

- Hand-built static HTML, CSS and JavaScript. No framework, no build step.
- Hosted on Netlify. The contact form uses Netlify Forms.
- Deployed automatically from this repo: every push to `main` goes live.

## What's in it

**Pages**

| Path | Page |
| --- | --- |
| `/` | Home |
| `/services/` | Services and pricing |
| `/ai-assessment/` | AI business assessment |
| `/work/` | Recent work |
| `/work/aquax-solutions/` | AquaX Solutions case study |
| `/about/` | About |
| `/contact/` | Contact form |
| `/thanks/` | Form confirmation |
| `/404.html` | Not found page |

**SEO**

- A unique title and meta description on every page, and a canonical URL on every indexable page.
- Open Graph and Twitter card tags with a shared preview image.
- JSON-LD structured data: `ProfessionalService` and `Person` on the home page, `BreadcrumbList` on inner pages.
- `sitemap.xml` and `robots.txt`.

**Security**

- Response headers set in `netlify.toml`: `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy`.
- A honeypot field on the contact form to filter spam.

**Accessibility**

- Semantic HTML landmarks and heading order.
- A skip-to-content link and visible `:focus-visible` styles.
- Animation turned off for visitors who set `prefers-reduced-motion`.

**Performance**

- No framework and no JavaScript bundles. One small CSS file and one small JS file.
- WebP images with explicit width and height to prevent layout shift.
- Below-the-fold images lazy-load.
- Long cache headers for images in `netlify.toml`.

## How it was built

I designed and built this site with [Claude Code](https://claude.com/claude-code) as an AI pair programmer. I set the direction, wrote and approved the copy, and reviewed every change. Claude Code wrote and edited much of the code with me.

## Folder structure

```
.
├── netlify.toml          Netlify publish folder and response headers
├── README.md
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

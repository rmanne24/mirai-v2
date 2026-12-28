# Mirai Life Sciences Private Limited — Corporate Website

A seven-page corporate website for **Mirai Life Sciences Private Limited**, built with Vite, React 19, TypeScript, React Router, and Lucide icons.

## Pages

- Home (`/`)
- About Us (`/about`)
- Manufacturing (`/manufacturing`)
- Products (`/products`)
- Services (`/services`)
- Quality (`/quality`)
- Contact (`/contact`)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (the development server is currently set up on `http://127.0.0.1:5173/`).

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`. `public/_redirects` provides the SPA fallback for static hosts such as Netlify.

## Brand and content notes

- **Logo:** Place the official Mirai Life Sciences logo file at `public/images/mirai-logo.png`. Until that file exists, the header and footer use a typographic MIRAI / LIFE SCIENCES fallback wordmark. The logo file was not included in the supplied PDF or workspace.
- **Photography:** All photographs in `public/images/` are representative stock images, not photographs of a Mirai facility. A note in the footer says so. The footer note can be removed once actual facility photography is supplied.
- **Manufactured products:** The in-house API intermediate catalogue on the Manufacturing and Products pages uses a placeholder record until verified product data (name, chemical name, CAS number, molecular formula, specifications, documentation) is supplied. No products, CAS numbers, or specifications have been invented.
- **Two divisions:** “Manufactured by Mirai” (in-house API intermediates at the company's own facility) and “Sourced Pharmaceutical Products” are kept visually and editorially separate throughout the site.
- **Compliance wording:** The site does not claim specific certifications, approvals, customers, capacity, or statistics. It uses the phrase “GMP facility infrastructure” as permitted.

## Contact form

The contact form has no backend. On valid submission it prepares an email enquiry to `srinivas.k@mirailifesciences.com` using the visitor's email app (`mailto:`), and offers a WhatsApp alternative. Product/service enquiry links across the site open the contact form with the matching product preselected (for example `/contact?product=APIs#enquiry`). To use a form-handling service later, replace the submit handler in `src/pages/Contact.tsx`.

## Project structure

```
src/
  components/   Header, Footer, Logo, PageHero, CTASection, ProductCatalogue, Reveal, ButtonLink
  data/         content.ts — company facts, navigation, categories, services, quality points, CTAs
  pages/        Home, About, Manufacturing, Products, Services, Quality, Contact, NotFound
  styles/       base.css, home.css, pages.css, responsive.css
public/
  images/       locally optimised photographs and logo slot
```

Editing company details, contact information, navigation labels, dropdown options, categories, services, and enquiry link helpers is done in `src/data/content.ts`.

# Bogdan Dorofeev — Resume Site

Personal portfolio and resume of Bogdan Dorofeev, Frontend Developer (Angular, TypeScript).

Static single-page site: no build step, no dependencies. Published with GitHub Pages at
https://dorofeevb1.github.io/.

## Features

- Sections: skills, experience, achievements, projects
- English / Russian language toggle (`data-i18n` keys in `index.html`)
- Dark / light theme toggle
- Responsive layout, preloaded Montserrat fonts, animated canvas background
- SEO: meta description, canonical URL, Open Graph and Twitter Card tags,
  schema.org `Person` JSON-LD, `robots.txt`, `sitemap.xml`
- Downloadable resume: `files/resume.pdf`, `files/resume.docx`

## Structure

```
index.html            # single page: markup, inline theme and i18n scripts
styles/base.css       # base styles
styles/home-critical.css  # critical (above-the-fold) styles
styles/home.css       # remaining layout styles
icons/                # SVG icons and favicon
img/                  # profile photo and project images
fonts/                # Montserrat woff2 (Medium, SemiBold, Bold)
files/                # resume.pdf, resume.docx
robots.txt
sitemap.xml
```

## Run locally

No build required — open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8080
# or
npx serve .
```

Then open http://localhost:8080.

## Deployment

Push to `main`: GitHub Pages publishes the repository root automatically.

## License

Personal project — content (resume, text, photos) is not licensed for reuse.

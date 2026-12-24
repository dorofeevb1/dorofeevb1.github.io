# Changelog

All notable changes to the resume site are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.1.0] — 2026-12-24

### Added

- UTF-8 charset declaration, canonical URL, favicon (`icons/favicon.svg`)
- Open Graph and Twitter Card meta tags, schema.org `Person` JSON-LD
- Skip-to-content link and `main` landmark id for keyboard navigation
- Web app manifest (`manifest.webmanifest`) and `theme-color`
- Print stylesheet (`styles/print.css`)
- Custom `404.html` page for GitHub Pages
- Static checks script (`scripts/check.mjs`) and CI workflow (`.github/workflows/ci.yml`)
- MIT license for source code; README expanded with structure, local run and deployment

### Changed

- Profile image renamed to ASCII-safe `img/profile.png` and given alt text
- External links opened in a new tab now carry `rel="noopener noreferrer"`
- Project images lazy-load with `decoding="async"`

## [1.0.0] — 2026-09-19

### Added

- Initial single-page resume site (EN/RU, dark/light theme)
- `robots.txt`, `sitemap.xml`, Google Search Console verification

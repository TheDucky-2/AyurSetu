# AyurSetu

A mobile-first Ayurveda discovery marketplace homepage built with Next.js App Router, React, TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `src/app` — App Router entry points, metadata and global styles
- `src/components` — reusable brand, layout, search, home and centre components
- `src/data` — illustrative homepage content
- `src/types` — shared TypeScript models

## Important demo-data note

Centre names, imagery and indicative prices are demonstration content only. No real partner relationships, verification status, reviews or ratings are asserted. The sample centre records explicitly use `sample: true` and `verified: false`.

## Next production steps

1. Replace illustrative centre data with an approved-centre API.
2. Implement location permissions and geocoding with user consent.
3. Add real enquiry submission and status tracking.
4. Add authentication and partner application workflows.
5. Configure production image hosting and an image CDN.
6. Add moderation, privacy, accessibility and end-to-end tests.

## Notes

Remote images are loaded from Unsplash image URLs in this prototype. For production, use an approved image source and configure the Next.js image pipeline or your CDN.

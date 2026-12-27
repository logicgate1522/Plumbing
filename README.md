# Reusable plumbing website

Informational, lead-generation site that is adapted per client through configuration and content.
Frontend only for now. The plan is in [PROJECT_PHASES.md](PROJECT_PHASES.md).

## Commands

    npm run dev     # local development
    npm run build   # production build (also validates config and content)
    npm run lint

## Where to edit

| What | Where |
|------|-------|
| Brand, contact, region, theme, feature flags | `src/config/site.js` |
| Services, locations, articles, projects, testimonials, FAQs, credentials | `src/content/` |
| Data rules | `src/lib/schemas.js` |

Pages read data through `src/lib/site.js` and `src/lib/content.js`, never from the raw files.

## Demo and production modes

The site is in demo mode by default: toolbar and sample labels on, search indexing off.
Set `NEXT_PUBLIC_SITE_MODE=production` for a client site, and replace all sample data first.

## Images

Photos live in `public/images` and are referenced from `src/content/` and the page files.
They were supplied by the project owner. Confirm their source and usage rights before publishing
a client site, and replace them with the client's own photos where possible. In demo mode they are
representative images, not real staff or completed work.

## Search and sharing

- Set `seo.siteUrl` in `src/config/site.js` to the client's domain. Canonical addresses, the sitemap and structured data use it.
- Keep `contact.openingHoursSchema` in step with `contact.hours`.
- Sharing images are 1200x630 JPEGs in `public/images/social/`, named after the source photo. Add one for each new photo.
- `src/proxy.js` returns a real 404 for unknown service, location and article addresses.

## Testing

```bash
npx playwright install firefox webkit   # once per machine
npm test
```

Builds the demo, serves it on port 3123 and runs the tests in `tests/`. Chrome and Edge must be installed. Stop anything else using that port first. User journeys run in Chrome, Edge, Firefox, WebKit and two emulated phones; link, label and layout checks run in Chrome. The tests expect demo mode and the demo content.

Before showing the demo, also try it on a real iPhone, a real Android phone and Safari on a Mac if you have one.

Image sources and licences are recorded in `docs/IMAGE_REGISTER.md`.

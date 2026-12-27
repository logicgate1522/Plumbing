# Plumbing Website: Phase-wise Project Plan

Source: `Plumbing_Website_Development_Plan.docx` (Logic Gate Software Solutions)

Items marked **(You added)** are not in the source document. They are suggestions and can be dropped.

---

## 1. Project summary

A reusable, informational, lead-generation website for plumbing businesses. Logic Gate demonstrates it to prospects, then adapts it per client through **configuration and content only**, without duplicating frontend code.

- **Audience:** residential, commercial and emergency plumbing customers
- **Goal:** call, contact or quote request
- **Out of scope:** ecommerce, customer portal, online payment
- **Demo scope:** 43 pages (15 fixed + 12 service + 10 location + 6 article). Counts are illustrative and must be able to grow or shrink.

### Rules that apply to every phase

1. Never present invented credentials, reviews, ratings, prices or projects as real. Label all demo evidence.
2. Never hard-code brand, contact, service, location or proof data in components.
3. Claim 24/7 availability, response times, guarantees, licensing or emergency pricing only when the client confirms them.
4. Every page is responsive (desktop, tablet, mobile) and keyboard accessible.
5. **(You added)** Metadata, headings, structured data and alt text are built into each template as it is created, not left until the SEO phase.

---

## 2. Decisions

### Confirmed
- **Language:** JavaScript (the document's mention of TypeScript was a mistake)
- **Scope:** frontend only. The backend will be planned and built later.
- **Forms:** submissions are not sent or stored anywhere for now; a premium SweetAlert confirms the submit

### Defaults I will use unless you change them
- **(You added)** Content: local config and data files, no CMS
- **(You added)** Demo region: UK English, switchable per client
- **(You added)** Brand: a fictional company name and logo, checked so it does not match a real plumbing business
- **(You added)** Images: licensed stock, recorded in a register
- **(You added)** Hosting: chosen before the demo goes online
- Optional light/dark theme: deferred

---

## Phase 0: Foundation and setup

**Goal:** a clean base that every later phase builds on.

- [x] Clean out the Create Next App starter (default page, SVGs, Geist font, README)
- [x] Stack: Next.js 16, React 19, Tailwind CSS 4, JavaScript (all installed)
- [x] **(You added)** Read the bundled Next.js docs before coding, as `AGENTS.md` requires. This version differs from older Next.js, and `cacheComponents` is enabled.
- [x] Folder structure: routes, components, content, config, lib
- [x] **(You added)** Define and validate schemas for company, service, location, article, project, testimonial, FAQ and credential records, checked at build time with Zod, so a missing client field fails the build instead of showing a blank page
- [x] Central client config: brand, contact and region, services and locations, proof and content, SEO and integrations, feature flags
- [x] Feature flags: demo toolbar, emergency banner, WhatsApp, reviews, gallery, optional dark theme
- [x] **(You added)** Demo mode vs production mode as one explicit setting that controls the toolbar, demo labels and indexing

**Done when:** the project builds and lints cleanly and sample config loads with validation.

---

## Phase 1: Design system, demo toolbar and site shell

### Design system
- [x] CSS custom properties for theme tokens
- [x] Default: `#1765BD` blue, white surfaces, dark navy text, Manrope
- [x] Typography through `next/font`
- [x] Buttons, cards, form fields, section layouts, consistent spacing
- [x] Hover and focus states, restrained animation, reduced-motion support
- [x] **(You added)** Premium visual polish: scroll reveals, smooth menu and card transitions, consistent icon set, large imagery and layered hero

### Demo customisation toolbar (slim bar at the very top, sitewide effect)
- [x] Theme colour: blue, navy, teal, orange, red, green, charcoal, plus optional custom colour
- [x] Updates buttons, links, accents, icons and hover states while keeping contrast
- [x] Fonts: Manrope, Poppins, Inter, DM Sans, Montserrat, Roboto (headings and body)
- [x] Reset to blue and Manrope
- [x] Preferences stored locally, kept across navigation and refresh
- [x] Hidden in production mode; chosen settings become the client theme
- [x] Compact on mobile without blocking navigation
- [x] **(You added)** Apply the saved theme before first paint, to avoid a flash of the default colour and font
- [x] **(You added)** For custom colours, pick the text colour automatically and adjust or warn when contrast fails
- [x] **(You added)** Load only the active font on published client sites

### Global shell
- [x] Business information strip
- [x] Sticky navbar: Home, About, Services, Service Areas, Projects, Contact, **Get a Quote** button
- [x] Grouped Services mega menu (accessible)
- [x] Mobile drawer and bottom bar with Call and Quote
- [x] WhatsApp only when enabled
- [x] Footer: all remaining pages, policies, contact details, hours, service categories, social links
- [x] Breadcrumbs
- [x] **(You added)** Custom 404 and error states (the loading state was removed in Phase 5: it delayed page content)
- [x] **(You added)** Skip-to-content link

**Done when:** theme and font changes apply everywhere and persist, and the shell works on all screen sizes by mouse, keyboard and touch.

---

## Phase 2: Homepage, service catalogue and service template

### Shared components
Hero, service card, trust strip, emergency CTA, process steps, project card, testimonial card, coverage links, FAQ accordion, CTA block.

### Home (`/`)
Primary CTA: Request a Quote. Secondary: Call Now.

1. Demo toolbar, business strip, navbar and mega menu
2. Hero: headline, plumbing image, benefit statement, two CTAs
3. Trust indicators (verified, or labelled as sample)
4. Popular services grid
5. Emergency CTA (when offered)
6. About preview
7. Residential and commercial cards
8. Why choose us
9. How it works: contact, assessment, quotation, completion
10. Recent projects (verified or labelled demo)
11. Testimonials (real or labelled demo)
12. Coverage area cards and directory link
13. FAQs
14. Final CTA and footer

### All Services (`/services`)
- [x] Intro, categorised cards (title, benefit, image, link), residential/commercial split, emergency CTA, FAQs, quote CTA

### Service template (`/services/[service]`)
Sections: hero, overview and problems, scope and exclusions, process, why choose us, evidence, related services, FAQs and locations, final CTA.

### 12 service records
| | | |
|---|---|---|
| General Plumbing | Leak Detection & Repair | Drain Unblocking & Cleaning |
| Pipe Repair & Replacement | Toilet Repair & Installation | Tap & Faucet Repair |
| Water Heater Installation & Repair | Bathroom Plumbing | Kitchen Plumbing |
| Sewer Line Services | Water Pressure Solutions | Preventive Plumbing Maintenance |

Each needs unique copy, photography, FAQs and metadata.

**Done when:** all 14 pages work, and adding or removing a service record updates routes, menus and cards with no code change.

---

## Phase 3: Segment, credibility, coverage and resource pages

### Segment pages
- [x] **Emergency** (`/emergency-plumbing`), CTA *Call Now*: click-to-call, actual availability, common situations (burst pipes, major leaks, overflowing toilets, blocked drains, water loss), response process, coverage, FAQs
- [x] **Residential** (`/residential-plumbing`), CTA *Request a Quote*: offering, homeowner benefits, how appointments work, projects, reviews, FAQs
- [x] **Commercial** (`/commercial-plumbing`), CTA *Business Enquiry*: industries (offices, restaurants, hospitality, retail, property management), maintenance and servicing, qualifications, project examples, business enquiry form or CTA

### Credibility pages
- [x] **About** (`/about`): history, mission, values, team, credentials, equipment and standards, feedback, contact CTA
- [x] **Projects** (`/projects`), CTA *Request a Similar Service*: filterable gallery (residential, commercial, service), before/after, problem and result, labelled demo imagery
- [x] **Reviews** (`/reviews`), CTA *Request a Service*: verified rating and count only when supplied, testimonials, service-specific and optional video reviews, Google integration if permitted, leave-a-review link (video reviews and Google integration not built; they need real client material)
- [x] Certification strip, before/after gallery and company profile component, all driven by client data (before/after works when a project has a `beforeImage`; no demo photos for it yet)
- [ ] Optional individual project template (not part of the 43 pages)

### Coverage pages
- [x] **Service Areas** (`/service-areas`): intro, directory, search, contact CTA (optional map not added)
- [x] **Location template** (`/service-areas/[location]`), 10 demo records: local hero, coverage, residential and commercial options, emergency info, nearby areas, quote CTA
- [x] Each location needs genuinely different local content; no city-name swapping and no invented office address

### Resource pages
- [x] **Blog** (`/blog`): featured article, category filters (Plumbing problems, Maintenance, Home improvement), cards, pagination, CTA
- [x] **Article template** (`/blog/[article]`), 6 demo articles: title, image, author, date, table of contents, body, related services and articles, FAQs, CTA
- [x] **FAQs** (`/faq`): general, appointments, emergency, pricing, quotes, payments, coverage, guarantees, residential and commercial

### Empty and hidden content **(You added)**
- [x] When reviews, projects, locations or articles are absent or switched off, hide the related sections and menu links
- [x] With `cacheComponents` on, a dynamic route that returns no records at build time fails the build. Handle clients who have zero locations or zero articles.

**Done when:** all pages from this phase are populated, linked and working.

---

## Phase 4: Forms and legal pages (frontend only)

### Request a Quote (`/get-a-quote`)
| Field | Rule |
|-------|------|
| Full name | Required |
| Phone, email | Both shown; at least one required |
| Property type, service | Selectable |
| Location / postal code | Required |
| Preferred date | Optional; a preference, not a booking |
| Problem description | Required |
| Photo upload | Optional; approved types and size limits, with preview. Files stay in the browser. |
| Privacy acknowledgement | Per client jurisdiction |

- [x] Validation in the browser with clear field errors
- [x] Premium SweetAlert (SweetAlert2) on successful submit, styled to the active theme colour and font; in production mode it asks the visitor to call, until delivery is connected
- [x] Form resets after success
- [x] Alert wording must not imply a confirmed booking
- [x] **(You added)** One shared submit function for all forms, so a backend can be connected later without redesigning them

### Contact (`/contact`)
- [x] Address (where applicable), phone, email, hours, emergency contact
- [x] Contact form with the same validation and SweetAlert
- [x] Social links, WhatsApp, click-to-call, and an optional Google Map once `contact.mapEmbedUrl` is set

### Legal (`/privacy-policy`, `/terms`)
- [x] Editable client-specific templates; client or legal review before production

**Done when:** all forms validate, show the success alert and reset.

---

## Phase 5: SEO, performance and accessibility

- [x] Unique title, description and H1 per page
- [x] **(You added)** Leave hidden or empty pages out of the sitemap
- [x] Canonical URLs, sitemap, robots rules, internal links
- [x] Structured data: LocalBusiness/Plumber, Service, Article, BreadcrumbList
- [x] Social sharing images
- [x] `noindex` on demo instances
- [x] **(You added)** Return a real 404 status for unknown service, location and article addresses
- [x] Statically generated content
- [x] Optimised images and fonts, load testing
- [x] Alt text, keyboard access, visible focus, labelled fields, contrast on **every** colour preset
- [ ] **(You added)** Targets: WCAG 2.2 AA; Lighthouse 90+ on mobile; LCP under 2.5 s, CLS under 0.1, INP under 200 ms. Met except LCP in Lighthouse's simulated mobile test (2.5 to 3.4 s across runs; about 2 s with applied network throttling). INP needs real visitors to measure. Re-check on the hosted demo.
- [x] **(You added)** Omit sample ratings, reviews and credentials from structured data. Google also does not show review stars for a business's reviews of itself on its own LocalBusiness markup.

**Done when:** the targets are met and structured data validates.

Accessibility was checked with axe-core (automated rules only); a manual screen-reader pass is still worthwhile. Structured data parses correctly but has not been run through Google's validator, which needs a public URL or pasted markup.

---

## Phase 6: Demo content and quality assurance

- [x] Populate 12 services, 10 locations, 6 articles, FAQs, projects, testimonials
- [x] Label all samples
- [x] **(You added)** Use non-working demo contacts: reserved phone ranges (UK `020 7946 0xxx`, US `555-01xx`) and `example.com` email (demo uses the reserved Manchester `0161 496 0xxx` and mobile `07700 900xxx` ranges)
- [ ] **(You added)** Image licence register (`docs/IMAGE_REGISTER.md` lists all 22 images; the licence of each still needs confirming by the owner)
- [x] All routes, menus, breadcrumbs and footer links resolve
- [x] No clipping or horizontal overflow at any size
- [x] Toolbar colour and font combinations checked; persistence and reset work
- [ ] **(You added)** Browser testing: Chrome, Safari, Firefox, Edge, iOS and Android (passed in Chrome, Edge, Firefox, WebKit and emulated Pixel 7 and iPhone 14; real Safari, iPhone and Android devices still to do)
- [x] **(You added)** Automated tests for form validation, key user journeys and broken links (`npm test`)

**Done when:** the acceptance criteria in section 3 pass.

---

## Phase 7: Demo deployment and per-client rollout

### Sales demo
- [ ] Hosted demo URL with toolbar on and indexing off
- [ ] **(You added)** Short presenter guide for showing it to prospects

### Per client
- [ ] **(You added)** Client intake form covering every configurable field, asset and approval
- [ ] Apply brand, contact, region, services, locations and content
- [ ] Client approves credentials, review counts, emergency availability, service areas and contacts
- [ ] Turn off demo mode; remove all demo defaults and samples
- [ ] **(You added)** Production build fails if demo content or placeholder contacts remain
- [ ] Domain, TLS, environment settings, error pages
- [ ] Version control, backups, monitoring
- [ ] **(You added)** Connect form delivery in `src/lib/submit-form.js` before a client site goes live. Until then, live forms tell visitors to call instead.
- [ ] Analytics for calls and key CTAs, with consent controls where required
- [ ] **(You added)** Redirects from the client's old URLs
- [ ] **(You added)** Search Console and Google Business Profile setup
- [ ] **(You added)** Handover guide for updating content
- [ ] **(You added)** A way to ship template fixes to sites already deployed (one shared codebase with per-client config is easier to maintain than copies)

---

## 3. Final acceptance criteria

| Workstream | Criteria |
|------------|----------|
| Site structure | All routes work; navigation, mega menu, breadcrumbs and footer links resolve |
| Demo toolbar | Sitewide colour and font, persistence, reset, disabled in production |
| Responsive UI | Works on desktop, tablet and mobile with no overflow |
| Lead generation | Call and WhatsApp links work; quote and contact forms validate and show the success alert (delivery comes with the backend) |
| Content and trust | Demo evidence labelled; client data approved before launch |
| SEO | Unique metadata, canonicals, sitemap, robots, structured data; demo not indexed |
| Performance and accessibility | Optimised assets, keyboard access, focus, labels, contrast |
| Analytics and privacy | Configured at client launch; consent where required |
| Deployment | Domain, TLS, environment, error pages, backups, monitoring |

---

## 4. Route checklist (43 demo pages)

| Route | Qty | Phase |
|-------|-----|-------|
| `/` | 1 | 2 |
| `/services` | 1 | 2 |
| `/services/[service]` | 12 | 2 |
| `/about` | 1 | 3 |
| `/emergency-plumbing` | 1 | 3 |
| `/residential-plumbing` | 1 | 3 |
| `/commercial-plumbing` | 1 | 3 |
| `/service-areas` | 1 | 3 |
| `/service-areas/[location]` | 10 | 3 |
| `/projects` | 1 | 3 |
| `/reviews` | 1 | 3 |
| `/blog` | 1 | 3 |
| `/blog/[article]` | 6 | 3 |
| `/faq` | 1 | 3 |
| `/get-a-quote` | 1 | 4 |
| `/contact` | 1 | 4 |
| `/privacy-policy` | 1 | 4 |
| `/terms` | 1 | 4 |
| **Total** | **43** | |

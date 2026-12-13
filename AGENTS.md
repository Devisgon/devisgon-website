# AGENTS.md

## Purpose
This file is the working map for the codebase. It explains how requests flow through the app, where content comes from, and what must be updated when code changes..

## Update Contract (Mandatory)
When any feature code, route, API behavior, CMS schema, or data shape changes, update this file in the same change.

Required actions after each meaningful code change:
1. Update the relevant sections in this file.
2. Add one line to the Change Log at the end.
3. Run `npm run lint`.
4. If routing or build config changed, also run `npm run build`.

## Stack
- Framework: Next.js App Router (`next@15.4`) with React 19.
- Styling: Tailwind + custom CSS variables in `src/app/(app)/globals.css`.
- CMS: Payload 3 with PostgreSQL and S3 storage plugin.
- Data model: Hybrid static JSON content + CMS-managed blog/careers/media.
- Email: Resend in server routes.
- i18n: `lang` cookie is the source of truth; server pages resolve language via `src/lib/language.ts`.

## High-Level Architecture
- Public site lives in route group `src/app/(app)`.
- Public route transitions use `src/app/(app)/loading.tsx`, which renders a centered rolling spinner while App Router pages and sublinks are loading.
- CMS/admin and generated Payload API routes live in `src/app/(payload)`.
- Most marketing and service content is loaded from JSON in `src/data/*`.
- The `/our-process` marketing page is English JSON-driven from `src/data/english_data/our_process.json`, with page-specific metadata mapped directly from the JSON `seo` object.
- Industries content is JSON-driven with language files in each `src/data/*_data/industries/<category>/<slug>.json` folder, including agriculture, food, healthcare, professional, real estate, and trades categories.
- Every `/industries/[slug]` detail page preserves the locale-specific conversation heading and subtitle above the shared five-step homepage questionnaire. Industry submissions retain `sourceType: industry` and the canonical industry route in `sourcePage` for analytics and lead attribution. The shared form stylesheet owns its own readable light/dark text and surface tokens so it renders correctly outside the homepage layout.
- Technologies content is JSON-driven with language files in category-scoped folders under `src/data/*_data/technologies/<category>/<slug>.json` (with category `index.json` for main category pages).
- Partner landing-page content is served from canonical `/partners/<slug>` routes, uses JSON data from `src/data/*_data/others/<slug>.json`, and falls back to English via `src/data/loaders/others.ts`.
- The four design, QA, mobile backend and computer vision service guides use standalone article routes, precompressed WebPs and contact-form links.
- The English HVAC software guide lives at `/blog/ai-software-for-hvac-businesses`, with static WebP assets and a dated entry merged into the normal blog listing.
- The English wireframing agency guide follows the same static article and listing pattern at `/blog/best-wireframing-prototyping-companies`.
- The low-code JavaScript guide links to the Jotform partner page and the contact form at `/contact#contact-form`.
- The buyer discovery, DemandSphere and analytics automation articles follow the static guide pattern with local WebP assets and direct contact-form links.
- The hotel, grain storage, psychology practice and agency proposal automation guides use the static article pattern and precompressed banners.
- Other blog list and blog detail pages are CMS-driven from Payload `blogs` collection using a single-source blog model (one post per slug), with server-side auto-translation of title/category/rich-text into the selected language from the `lang` cookie.
- Newsletter subscribers are stored in Payload `newsletter-subscribers` (PostgreSQL/Supabase table) with email-only subscriber records and used for update broadcasts.
- Contact and apply forms require name, email, and phone, post to internal API routes, then send email via Resend; inquiry forms also pass country and source context when available.
- Footer newsletter form is email-only, posts to internal `/api/newsletter_subscribe`, stores subscribers, and sends confirmation emails.
- Navbar, footer, contact-page, and get-started-page UI copy are language-aware through `src/lib/localized-content.ts` and per-language JSON data files in `src/data/*_data`.
- `src/components/navbar.js` uses five desktop destinations (Services, Our Work, How We Work, Resources, Company) plus a discovery-call CTA. `src/lib/navigation-model.ts` derives catalog groups from the existing localized navbar JSON without dropping destinations. Services contains Services/Industries/Technologies catalogs, category buttons and search; Resources/Company retain the remaining links. Company groups leaf DoctorHoster/Jotform destinations under a nonclickable localized Partners heading on desktop and mobile; partner children are deduplicated before the parent label. Dropdown buttons open on one click or ArrowDown and close on Escape (restoring focus), outside click, blur or link navigation. Mobile uses a native modal dialog with expandable catalogs, focus trapping, Escape and scroll-lock cleanup; it closes at the desktop breakpoint. Styles live in `navbar.module.css`.
- `src/components/navbar.js` dynamically imports the flag-heavy language switcher with `ssr: false`; keep language-switcher changes isolated in `src/components/language_switch_component.tsx` so country flag SVGs do not join every public page's initial client bundle.
- Theme mode is stored in `localStorage.theme` while an open-tab marker in `sessionStorage.theme-session` clears that local value on fresh sessions; `src/app/(app)/layout.tsx` initializes the class before hydration and `src/components/navbar.js` toggles it, so refresh preserves the theme while reopened tabs default to light.
- Footer is a client component with modern dark purple/magenta styles in `footer.module.css`, translated CTA/copy, branding/contact, Company and Resources/Partners links, one localized newsletter form, and native expandable Services/Industries/Technologies directories preserving all catalog destinations. Cookie-language synchronization avoids server/client initial-language mismatches. Team links now resolve to `/team`; newsletter has an accessible label and explicit Clarity masking.
- Public route transitions show immediate feedback through `src/components/navigation_progress.tsx` for internal link clicks plus the route-level fallback spinner in `src/app/(app)/loading.tsx` for slower App Router segment loads.
- Article body links and the service introduction, industry friction section and CMS article renderer connect related guides and catalog pages. Maintain the editorial relationships in `src/data/article-topics.ts` when publishing a guide.
- Page-level standalone internal-link sections have been removed; public pages should rely on the navbar/footer plus contextual CTAs, cards, legal anchors, and form links, and any placeholder or dead `href` values found during page work should be replaced with a real related destination.
- Shared language resolver is cached with React `cache()` in `src/lib/language.ts` and reused across pages.
- Shared marketing, blog, navbar, footer, contact preview, and service-detail imagery should use `next/image` instead of raw `<img>` tags so lint stays clean and image sizing remains explicit.
- Centralized SEO metadata and JSON-LD structured data are defined in `src/lib/seo.ts` and injected in `src/app/(app)/layout.tsx`; `src/lib/seo.ts` also maps JSON `seo` / `seo_metadata` objects into Next Metadata API output for JSON-driven pages. The public root layout exports site-wide Metadata API defaults including metadata base, canonical root URL, robots, icons, Open Graph, Twitter card data, Organization/WebSite/navigation JSON-LD, and the generated `/opengraph-image` preview.
- Public page metadata must emit titles, descriptions, Open Graph/Twitter data, and canonical URLs through Next Metadata API exports (`metadata` or `generateMetadata`); route-supplied canonical paths in `src/lib/seo.ts` take precedence over JSON-provided canonical URLs so tags stay in `<head>` and match canonical public routes.
- SEO titles should be concise, descriptive and unique per canonical page; homepage and AI-agent, agentic-AI, automation, voice-agent, receptionist, AI-app, SaaS, custom web-app and MVP metadata should use distinct buyer-intent wording, supported by truthful page copy and no keyword stuffing. the shared homepage title and description in `src/lib/seo.ts` should explicitly name AI agent development, business automation, and the US startup audience without keyword stuffing. `src/lib/seo.ts` normalizes whitespace and preserves whole editorial titles instead of clipping at 55 characters. Canonical English JSON `seo` / `seo_metadata` descriptions remain unique across indexable pages.
- The homepage injects page-specific WebPage/Service JSON-LD from `src/app/(app)/page.tsx`, and service detail pages inject BreadcrumbList/Service/FAQ JSON-LD from `src/app/(app)/services/[slug]/page.tsx` using helpers in `src/lib/seo.ts`.

## Route Flow
### Public Pages
- `/team` renders alternating CEO/CTO leadership profiles with portraits in `public/home_page/ceo_section/ceo.png` and `cto.webp`, plus icon links for each supplied website, email, LinkedIn, Facebook and Instagram profile. Profile links open in a new tab; X links are omitted until URLs are supplied. Leadership profile data lives in `src/data/company.json`. The page also includes eight staff portraits, culture album routes and Join the Team linking to the existing Careers application at `/get-started`. Its content uses the existing server-side translation helper for the selected language. Team member names remain editable until confirmed names are supplied.
- `/team/culture/[slug]` uses the same album data and `culture_gallery.tsx`: all-photo grid, native modal viewer, arrow navigation, Escape, focus restoration and scroll locking. Empty albums show an honest empty state and stay noindex/out of the sitemap until photos are added. Images are local public paths with descriptive alt text; no fabricated event photographs.
- The three new service JSON pages are voice-agent-development-services, invoice-automation-services and ai-receptionist-services. `demand-services.ts` feeds the existing shared route with unique metadata, buyer guide/acceptance criteria and FAQ; missing language variants use the existing server-side text translation helper. Links appear in all localized navbar datasets, the homepage, services index, enquiry choices and footer; navbar styling is unchanged.
- `/` -> `src/app/(app)/page.tsx` -> `Header` + server-rendered `home_page/main_page` + streamed home blogs preview (`Suspense`) + `Footer`.
- Home blogs preview route segment (`src/components/home_page/blogs.tsx`) resolves `lang` from cookie and injects localized `home_page.blog_section` heading/subheading before rendering shared blog list.
- The shared conversion homepage (`src/components/home_page/conversion_home.tsx`) renders the selected-work grid, capabilities, delivery process, CTA, FAQ and leadership anchors. Its static interface strings are maintained in `src/data/conversion-home-ui.ts`; the multi-step enquiry copy and choice labels are in `src/data/project-enquiry-ui.ts`.
- Homepage uses one server-rendered `home_page/conversion_home.tsx` layout for all seven supported languages. The route passes the selected `home_page.json` data into the shared page; the localized hero, service catalog, process headings/steps, and CEO identity are sourced from that dataset. The conversion layout/styles support mobile, dark mode and reduced motion. The homepage `.page` reserves 81px for the fixed desktop navbar and 77px at/below 1099px (navbar height plus border), so the hero's existing internal spacing is visible below the header; keep this offset synchronized with `navbar.module.css`. The hero Discuss a Project CTA uses the small client component `home_page/project_enquiry_cta.tsx`: it scrolls to and focuses the enquiry, then runs a brief horizontal shake on the form wrapper for attention. Repeated clicks restart the animation; reduced-motion users receive scroll/focus without shaking. The anchor still works before hydration. The superseded homepage-only hero, services, values, process, CEO, team, testimonial, award and deferred-section components were removed after confirming no other consumers. `/our-work` renders category-filtered project cards from `src/data/featured-work.ts`; each project retains its primary `category` field for the homepage conversion section and `categoryIds` for portfolio filters. Cards link to localized project detail routes with explicit scope, technology, live-link and media slots. MeMyselfI.ai uses theme-specific full wordmarks and compact symbols plus the optimized hero image from `public/our-work/memyselfi-ai/` on the homepage, work cards and project detail hero; light and dark variants follow the `.dark` theme class. MeMyselfI.ai uses the project hero image (`hero.webp`) as its `/our-work` card cover; the personal dashboard remains in its screenshot album. Project details remain owner-supplied and make no inferred performance or client-total claims.
- `home_page/project_enquiry.tsx` posts to the existing protected contact endpoint, with service, project type, project size, description, USD budget, timeline, country, complete name, email and phone required across Service/Scope/Budget & timing/Contact/Review steps. UI strings and country labels are localized for all seven supported languages; submitted country values remain stable English region names. Shared step validation in `src/lib/project-enquiry.ts` is repeated server-side for homepage briefs; `projectSize` is bounded and included in the email alongside distinct project type/service. Back/Edit and errors preserve answers in memory; reload clears unfinished answers. It preserves values after failure, resets only after API acceptance and tracks accepted leads separately from booking-link clicks. Non-homepage API validation accepts absent/blank phone but rejects invalid supplied values; contact page also makes phone optional, while existing direct forms can still require it. Contact's `#book-a-call` anchor is the unconfigured scheduler fallback; `src/lib/discovery-call.ts` accepts only HTTPS Calendly configuration. No CMS migration.
- `src/app/(app)/layout.tsx` resolves the selected language for the document `lang` attribute and sets RTL direction for Arabic and Urdu; the homepage and page content continue to read language from the shared cookie/query resolver.
- `/services` -> `src/app/(app)/services/page.tsx` reads `lang` cookie, loads `services_page.json` from language map, renders service sections, and ends with a simple CTA band (`src/components/services_page/cta_section.tsx`) using `contact_form` copy plus Book a Consultation/Contact Us links instead of a form.
- Services, Industries, and Technologies main and detail hero sections render two fixed CTAs: `Book a Discovery Call` using `NEXT_PUBLIC_CALENDLY_15_MIN_MEETING` with `/contact` fallback, followed by `Contact Us` linking to `/contact`.
- Service detail public URLs are flat lowercase/hyphenated SEO paths (`/services/<slug>`) resolved by `src/app/(app)/services/[slug]/page.tsx`; category-prefixed service URLs and old short service slugs resolve through aliases and redirect to the canonical JSON `slug`.
- Services navigation now includes expanded service detail links for AI/ML, automation, cloud/DevOps, data solutions, digital design, testing, and web/SaaS additions, with localized labels mirrored in every `src/data/*_data/navbar.json` file; AI Software Development, Agentic AI, AI Agent, AI Chatbot, AI Integration, and Computer Vision now use long SEO slugs from their JSON `slug` fields.
- `/industries` -> `src/app/(app)/industries/page.tsx` reads `lang` cookie, loads `industries_page.json` hero/category content, maps the JSON `seo` object into page metadata, then renders centered grouped category subsections from `industry_categories_section` when present, falling back to localized Industries navbar dropdown columns, with detail data resolved through `src/data/loaders/industries.ts` `INDUSTRY_GROUPS`; each sub-industry card links to flat `/industries/<slug>` routes and the page ends with the shared services CTA band.
- `/technologies` -> `src/app/(app)/technologies/page.tsx` reads `lang` cookie, loads `technologies_page.json` hero/category content, maps the JSON `seo` object into page metadata, then renders centered grouped category subsections from `technology_categories_section` when present, falling back to language-specific navbar data (`src/data/*_data/navbar.json`) Technologies dropdown columns; each sub-technology card links to flat `/technologies/<slug>` routes using technology slug aliases, is enriched from detail JSON for icons, and the page ends with the shared services CTA band.
- `/our-process` -> `src/app/(app)/our-process/page.tsx` loads `src/data/english_data/our_process.json`, localizes its data and metadata for the selected language through the server-side text translation helper, renders `src/components/proceess/our_process_page.tsx`, and injects localized FAQ JSON-LD from the JSON FAQ section.
- New `/our-work`, `/resources`, planning guide, `/team` and team culture copy is localized with the existing translation helper; the automation ROI calculator has explicit interface copy in all seven supported languages.
- `/partners/doctorhoster` -> `src/app/(app)/partners/doctorhoster/page.tsx` is force-dynamic, reads `lang` cookie/query, loads Doctor Hosting section-array JSON through `src/data/loaders/others.ts`, and renders `src/components/others/doctorhosting/doctor_hosting_page.tsx` with rotating hero (`src/components/others/hosting_hero_slider.tsx`), meeting + pricing hero CTAs, an inline domain search form that checks common extensions through the internal API and shows an availability/pricing list on the same page, compact equal-height pricing cards, services, CTA, and FAQ sections.
- `/partners/jotform` -> `src/app/(app)/partners/jotform/page.tsx` reads `lang` cookie/query, loads Jotform object JSON through `src/data/loaders/others.ts`, and renders `src/components/others/jotform/jotform_page.tsx` with a Jotform-inspired Devisgon-themed hero, meeting + Jotform login hero CTAs, stats, icon-based feature cards, product-suite cards, pricing cards with expandable AI Agent Limits near the middle of the page, template categories, workflow steps, security cards, FAQ, and external Jotform login CTAs.
- Legacy `/others/dctr_hosting`, `/others/jotform`, `/partners/dctr_hosting`, and `/partners/dctr-hosting` redirects are handled in `next.config.ts`; duplicate App Router redirect folders are intentionally removed.
- `/blogs` -> `src/app/(app)/blogs/page.jsx` and `components/blogs_page/blogs.tsx` query all published Payload `blogs` and auto-translate blog title/category to the selected language before rendering; blog hero copy and list UI labels resolve by selected language.
- `/blogs/[slug]` -> `src/app/(app)/blogs/[slug]/page.tsx` queries Payload by slug (published only), emits blog-title metadata with canonical `/blogs/<slug>`, auto-translates title + lexical rich text + recent-post titles to selected language, and renders translated lexical rich text.
- `/contact` -> `src/app/(app)/contact/page.tsx` resolves `lang` from cookie, injects localized `contact_page.json` content into `src/components/contact_page/contact_page_client.tsx`, and client form posts to `/api/contact_mail`; the service dropdown is generated from the localized Services navbar links, includes every service, and the country dropdown uses `src/lib/inquiry-options.ts`.
- `/get-started` -> `src/app/(app)/get-started/page.tsx` server wrapper (`dynamic = "force-dynamic"`) exports canonical Metadata API output, renders `src/components/get_started/get_started_client.tsx`; client form posts to `/api/apply_mail`, pulls careers and form global settings from Payload REST endpoints, localizes UI copy from `get_started_page.json` by cookie language, and only shows `Job`/`Internship` application types that currently have active programs.
- `/privacy-policies` and `/terms-condition` -> server components reading language-specific JSON by cookie; legacy `/privacy_policies` and `/terms_condition` redirects are handled in `next.config.ts`.
- Unmatched public routes render `src/app/(app)/not-found.tsx`, a branded Devisgon 404 page with the shared navbar/footer, professional recovery copy, and quick links to homepage, services, technologies, industries, and contact.

### Service Detail Pages
All service detail pages share one rendering pattern:
- Canonical route:
  - `/services/[slug]` (served by `src/app/(app)/services/[slug]/page.tsx`).
- Legacy compatibility routes:
  - category-prefixed routes such as `/services/automations/[slug]`, `/services/design/[slug]`, `/services/web-and-saas-development/[slug]`, `/services/data-solutions/[slug]`, `/services/testing/[slug]`, `/services/ai-and-ml/[slug]`, and `/services/cloud/[slug]` redirect to `/services/[slug]` through `next.config.ts`.
- Route behavior:
  - is a server component,
  - maps JSON `seo_metadata` into Metadata API output when present, falling back to `src/lib/seo.ts` defaults,
  - reads `lang` from URL query param (`?lang=`) with cookie fallback (`lang`) then `en`,
  - normalizes incoming service slugs to lowercase hyphenated values and redirects uppercase/space/underscore variants to the canonical path,
  - pulls content by scanning the service loader maps in `src/app/(app)/services/[slug]/page.tsx` and matching the requested slug against each imported JSON file's `slug` field, with English fallback when localized content is missing,
  - renders shared section components (`hero`, `introduction`, `key_benefits`, `what_we_do`, `technologies`, `process`, `case_study`, `faq`, `contact`).
  - the shared `hero` section uses a client video island (`src/components/sub_services_pages/hero_video.tsx`) so hero videos loop while in view and pause when scrolled out of view.
  - the shared `technologies` section renders cards as a continuously moving marquee, pauses on hover, and resolves card links from the top-level Technologies navbar dropdown with safe fallback to `/technologies`.
  - service detail pages end with the shared services CTA band (`src/components/services_page/cta_section.tsx`) using Book a Consultation and Contact Us links instead of rendering a direct inquiry form.

### Industry Detail Pages
- Canonical route:
  - `/industries/[slug]` (served by `src/app/(app)/industries/[slug]/page.tsx`).
- Legacy compatibility route:
  - `/industries/[category]/[slug]` -> redirect to `/industries/[slug]` through `next.config.ts` and `src/app/(app)/industries/[...segments]/page.tsx`.
- Route behavior:
  - server component with metadata from `src/lib/seo.ts`,
  - maps detail JSON `seo` / `seo_metadata` into Metadata API output when present, falling back to `src/lib/seo.ts` defaults,
  - reads `lang` from URL query param (`?lang=`) with cookie fallback (`lang`) then `en`,
  - resolves category from slug through `src/data/loaders/industries.ts`, then loads category + slug data with English fallback if localized file is missing,
  - renders reusable sections from `src/components/industries/*` (`hero`, `friction`, `architecture`, `key_benefits`, optional `carousel`, `case_studies`, `explore`, `conversation`),
  - hero now receives carousel cards and rotates card title/description smoothly via `src/components/industries/hero_rotating_copy.tsx`,
  - conversation forms submit directly to `/api/contact_mail` with `industryName`, `serviceName`, source page, country, and message fields for Resend inquiry emails.

### Technology Detail Pages
- Canonical route:
  - `/technologies/[slug]` (served by `src/app/(app)/technologies/[slug]/page.tsx`).
- Route behavior:
  - server component with metadata from `src/lib/seo.ts`,
  - maps JSON `seo_metadata` into Metadata API output when present, falling back to `src/lib/seo.ts` defaults,
  - reads `lang` from URL query param (`?lang=`) with cookie fallback (`lang`) then `en`,
  - normalizes merged legacy technology slugs (`c`, `cpp`, `javascript`, `typescript`, `nextjs`, `nodejs`) to canonical combined slugs before loading data,
  - loads slug data from `src/data/loaders/technologies.ts` with English fallback if localized file is missing,
  - renders dedicated technology sections from `src/components/technologies/*` (`hero` with left-content/right-image layout, `why_use`, `architecture`, `competitive_edge`, `quote`, `conversation`),
  - technology section styling uses global theme variables (`bg-bg-primary`, `bg-bg-secondary`, `text-t-primary`, `text-t-secondary`, `bg-btn-primary`) with alternating section backgrounds for light/dark parity.

## Data Flow
### Static JSON Content
- Base folders by language in `src/data/*_data`.
- Home/services/privacy/terms pages use language-specific JSON maps in route files; homepage service carousel cards are mirrored across every `src/data/*_data/home_page.json` file with shared asset paths, and `services_page.contact_form` provides the services-page bottom CTA heading/description.
- Our Process page content and SEO use `src/data/english_data/our_process.json`; sections are rendered by type (`hero_section`, `intro_trust_section`, `timeline_section`, `value_cards_section`, `services_grid_section`, `call_to_action_section`, `faq_section`) through `src/components/proceess/our_process_page.tsx`.
- Service detail pages scan loader files in `src/data/loaders/*.ts` that map `{lang -> {loaderKey -> json}}`; the page matches public URLs directly to each JSON file's `slug` field, while loader keys remain only a direct compatibility fallback for imported records; AI/ML content is sourced from `services/ai_and_ml` and Web/SaaS content is sourced from `services/web_and_saas_development`; optional JSON `seo_metadata` (`title`, `description`, `keywords`) is mapped into page metadata with English/fallback defaults when absent.
- Service detail loader maps include the expanded English and localized service JSON files for AI/ML, automation, cloud/DevOps, data, design, testing, and web/SaaS pages; public service slugs should live in JSON `slug` fields, and removed English service files should be removed from localized folders too so loader imports and sitemap crawling stay aligned.
- Service detail `hero_section.hero_image` values point to MP4 files in `public/videos`; newly added service videos should use the canonical data filenames rather than upload-time typos or spaces.
- Industry main page uses `src/data/*_data/industries_page.json`.
- Industry main page hero and optional category/sub-industry copy use `src/data/*_data/industries_page.json`; category sections fall back to localized navbar Industries dropdown columns, and sub-industry card links are normalized to flat `/industries/<slug>` URLs.
- Industry main page metadata is sourced from `industries_page.json` `seo` (`meta_title`, `meta_description`, canonical URL, robots, and keyword arrays) through `src/lib/seo.ts`, with hardcoded metadata retained only as fallback.
- Industry detail pages use flat public routes plus `src/data/*_data/industries/<category>/<slug>.json` and `src/data/loaders/industries.ts` filesystem loaders; JSON files may keep short filenames, but public `slug` fields and navbar/listing hrefs use SEO-style long slugs where replacements are available.
- Agriculture industry detail pages currently include SEO public slugs for agricultural equipment, agricultural shelters, fertilizer suppliers, grain storage, pesticide companies, and seed companies across all language folders, with matching Agriculture navbar links in `src/data/navbar.json` and localized `src/data/*_data/navbar.json` files.
- Food industry detail pages currently include SEO public slugs for bakery, juice bar, catering, and hotels across all language folders, with matching Food navbar links in `src/data/navbar.json` and localized `src/data/*_data/navbar.json` files.
- Healthcare industry detail pages currently include SEO public slugs for beauty therapist, chiropractor, dentist, massage therapist, myotherapist, optometry, osteopath, physiotherapist, podiatrist, and psychologist across all language folders, with old short slugs resolving through `src/data/loaders/industries.ts`.
- Professional industry detail pages include SEO public slugs for barber, consulting, education, fuel station, gym, hairdresser, HVAC, legal services, and travel services; Real Estate includes SEO public slugs for accountant, architecture/design, commercial, insurance, property management, and residential; Trades includes SEO public slugs for carpentry, cleaning, electrician, mechanic, and painter, while `clothing`, `plumbing`, and `roofing` remain on their existing short slugs until replacements are provided.
- Industry detail `hero_section.background_image` fields now point to slug/category-specific assets under `public/industries/*.webp`; new uploaded industry raster images should be converted to WEBP and the original PNG/JPG files removed after references are updated.
- Technologies main page uses `src/data/*_data/technologies_page.json`.
- Technologies main page hero and optional category/sub-technology copy use `src/data/*_data/technologies_page.json`; category sections fall back to language-specific `src/data/*_data/navbar.json` Technologies dropdown columns, and sub-technology card links are normalized to flat `/technologies/<slug>` URLs.
- Technologies main page metadata is sourced from `technologies_page.json` `seo` (`meta_title`, `meta_description`, canonical URL, robots, and keyword arrays) through `src/lib/seo.ts`, with hardcoded metadata retained only as fallback.
- Technology detail pages use `src/data/*_data/technologies/<category>/<slug>.json` and `src/data/loaders/technologies.ts` filesystem loaders; newly added English-only technology detail files fall back to English until localized copies are generated.
- Technology JSON reads and sitemap crawling strip an optional UTF-8 BOM before parsing so localized/generated files remain loadable.
- Partners landing pages use explicit `/partners/<slug>` routes plus `src/data/*_data/others/<slug>.json` and `src/data/loaders/others.ts`; `/partners/doctorhoster` uses Doctor Hosting section-array JSON, JSON-defined remote hero backgrounds, and local fallback/service images under `public/doctr_hosting`, while `/partners/jotform` uses object-shaped Jotform JSON with translatable `page_copy`, stats, product-suite, template-category, workflow, security, pricing, optional per-plan `agent` AI-agent limits, and FAQ arrays plus external Jotform CDN hero artwork allowed by `next.config.ts` and a company referral login URL.
- Navbar labels/dropdowns are sourced from `src/data/navbar.json` (English) and `src/data/*_data/navbar.json` (localized variants), resolved by `src/lib/localized-content.ts`; the About dropdown links to the CEO section (`/#about`), Team section (`/#team`), and Careers/application flow (`/get-started`).
- Footer copy is sourced from `src/data/*_data/footer.json`, while expandable Services/Industries/Technologies/Partners category labels and sublinks are sourced from the localized navbar data.
- Footer column titles and link labels are language-specific in `src/data/*_data/footer.json`; newsletter placeholder/button/validation/success copy is localized in component state maps.
- Contact-page UI copy is sourced from `src/data/*_data/contact_page.json`.
- Get-started page UI copy is sourced from `src/data/*_data/get_started_page.json`.
- Country dropdown options are generated in `src/lib/inquiry-options.ts` from a local ISO code list and `Intl.DisplayNames`; do not reintroduce `country-flag-icons` there because the form select only needs country labels.
- Data-driven React icons are resolved through the allowlisted `src/components/icons.js` registry. Add concrete named imports for new JSON icon names instead of namespace-importing whole `react-icons` families.
- Technologies data is organized by main category folders:
  - `technologies/automation/*.json` automation tool files (`google_app_script.json`, `hubspot.json`, `make.json`, `microsoft_power_automation.json`, `n8n.json`, `zapier.json`) that resolve to public slugs `google-apps-script`, `hubspot`, `make`, `microsoft-power-automate`, `n8n`, and `zapier`,
  - `technologies/crms/*.json` CRM/CMS files (`ghl.json`, `jira.json`, `microsoft_dynamo.json`, `odoo.json`, `payload.json`) that resolve to public slugs `gohighlevel`, `jira-crm`, `microsoft-dynamics-365-crm`, `odoo`, and `payload-cms`,
  - `technologies/languages/*.json` language files (for example `java.json`, `python.json`, `ruby.json`, `rust.json`, `javascript-typescript.json`),
  - `technologies/frameworks/*.json` framework files (for example `react-native.json`, `nestjs.json`, `nextjs-nodejs.json`),
  - `technologies/database/*.json` database files (for example `mongodb.json`, `mysql.json`, `supabase.json`, `amazon_dynamodb.json`),
  - `technologies/tools/*.json` platform tool files (for example `shopify.json`, `wordpress.json`, `amazon.json`, `doctorhosters.json`).
- Technology detail JSON schema is custom (separate from industries) and includes:
  - optional `seo_metadata` (`title`, `description`, `keywords`) for Metadata API output,
  - `hero_section` (`side_image`, `primary_cta`, `secondary_cta`),
  - `why_use_section` (`paragraphs` + right-column icon cards),
  - `architecture_section` (`image` + numbered `items`),
  - `edge_section` (`metric` cards),
  - `quote_section`,
  - `conversation_section`.
- Technology detail image fields resolve to technology-scoped WEBP static assets under `public/technologies/<tech-folder>/hero.webp` and `public/technologies/<tech-folder>/scope.webp`; JSON slugs may point to legacy folder names such as `my_sql`, `nest_js`, and `amazon` when the public asset folder uses that name.
- Technology detail JSON still carries `hero_section.primary_cta` and `secondary_cta` fields for compatibility, but `src/components/technologies/hero.tsx` renders fixed hero CTAs: `Book a Discovery Call` to `NEXT_PUBLIC_CALENDLY_15_MIN_MEETING` with `/contact` fallback, and `Contact Us` to `/contact`.
- Public marketing/detail imagery is now standardized on `.webp`; legacy `.png`/`.svg` assets are removed when unused (with `/services_page/hero_bg.svg` retained for hero overlay backgrounds still referenced in code).
- Industry detail JSON supports `carousel_section` (title, subtitle, cards[title/description]); these cards are used in two places:
  - rotating hero copy (title + description transitions),
  - the post-key-benefits carousel section in `src/components/industries/carousel.tsx`.
- `scripts/translate_services.mjs` recursively translates all JSON files under `src/data/english_data` into each target language folder (including `chinese_data`) while preserving non-translatable fields such as links/slugs/assets; pass one or more paths relative to `english_data` to translate only selected JSON files.

### CMS Content (Payload)
Defined in `src/payload.config.ts`:
- Collections:
  - `users` (auth enabled)
  - `media` (uploads + alt text)
  - `blogs` (title, slug hook, cover image, author, date, rich text content, status, after-change newsletter notifications on published/create-update)
  - `careers` (title, type, isActive)
  - `newsletter-subscribers` (email, isActive; stores newsletter recipients in DB table)
- Global:
  - `form-settings` (`isGetStartedFormActive`; after-change newsletter notifications when application form opens/closes)
- DB: PostgreSQL adapter with `DATABASE_URL`.
- Upload storage: S3-compatible storage via Payload S3 plugin.

## API Flow
### Public API Routes
- `POST /api/contact_mail`:
  - receives JSON from contact form,
  - validates required name, email, and phone fields,
  - accepts optional company, country, service name, industry name, source page/type, budget, timeline, and attachment fields,
  - uses visitor-supplied country and request IP context; never waits on third-party IP/geo lookup,
  - validates input/body limits and optional PNG/JPG/WEBP/PDF attachment up to 2 MiB; rejects honeypot and mismatched browser origins; verifies Turnstile on the server when both keys are configured; checks Resend acceptance before success and returns safe errors. The route does not persist enquiries to a CRM/database.
- `POST /api/apply_mail`:
  - similar flow for application form,
  - validates required name, email, and phone fields,
  - includes applicant details and CV attachment.
- `POST /api/newsletter_subscribe`:
  - validates and normalizes email,
  - upserts active subscriber into Payload `newsletter-subscribers`,
  - sends subscription confirmation email via Resend.
- `POST /api/doctorhoster_domain_search`:
  - receives a domain from the Doctor Hosting page,
  - normalizes the input,
  - fetches a DoctorHoster CSRF token/session server-side,
  - posts `.com`, `.co`, `.net`, `.org`, and `.pk` variants to DoctorHoster's WHMCS `/domain/check` endpoint,
  - returns compact JSON results with availability, status, and pricing for same-page list display.

### Payload-Generated Routes
- REST: `src/app/(payload)/api/[...slug]/route.ts`
- GraphQL: `src/app/(payload)/api/graphql/route.ts`
- GraphQL playground: `src/app/(payload)/api/graphql-playground/route.ts`
- Admin UI: `src/app/(payload)/admin/[[...segments]]/page.tsx`

Note: files under `src/app/(payload)` marked generated should not be manually edited.

## i18n Behavior
- Language selector (`src/components/language_switch_component.tsx`) sets `lang` cookie, dispatches `app-language-change`, and calls `router.refresh()`.
- Language normalization includes locale aliases (for example `zh-CN`, `zh-Hans`, `cn` -> `zh`) in both `src/lib/language.ts` and `src/lib/localized-content.ts`.
- Server pages (home/services/privacy/terms/blog listing) read cookie for language.
- Industries main page reads cookie for language.
- Navbar and footer read localized JSON content using the selected `lang` value.
- Contact page copy is injected from `src/data/*_data/contact_page.json` based on cookie language.
- Get-started page copy is injected from `src/data/*_data/get_started_page.json` based on cookie language.
- Service detail pages resolve language in this order: `?lang=` query -> `lang` cookie -> `en`.
- Industry detail pages share a conversion-focused template: the locale-specific industry tagline and five-step homepage questionnaire sit together in the hero, and the form preserves `sourceType: industry` plus the canonical `sourcePage`; the localized shared heading uses “AI & Automation for” plus the industry name. Rotating service titles sit left-aligned below the heading with natural wrapping and an animated boxed description beneath; reduced-motion preferences stop rotation. Gym titles are Workout Automation, AI Fitness Coach, Retention Analytics, and Gym Management Portal, ordered consistently across all seven language datasets.
- Industry detail pages follow with optional per-industry `proof_section` metrics and logo image paths, existing industry-specific friction/solution/benefit content, a shared eight-capability catalog, the automation ROI calculator link, a three-step project process, and CTAs in the architecture and benefits sections that return to the hero brief. The hero CTA consistently reads “Start the transformation” in the selected language. Every brief CTA scrolls to the questionnaire without an attention-grabbing animation. Shared proof-strip figures describe the eight service areas, three delivery steps, and seven supported languages; the wordmark tiles list selected project work rather than implying client endorsements.
- Industry detail pages resolve language in this order: `?lang=` query -> `lang` cookie -> `en`.
- Client-side i18next payload loading has been removed from root layout to reduce JS parsing and hydration cost.

## Navigation and Slug Source of Truth
- Main nav and service links are in `src/data/navbar.json`.
- Localized navbar labels are mirrored in `src/data/*_data/navbar.json`; `src/lib/localized-content.ts` resolves the active language dataset.
- Public `href` values in localized navbar JSON must mirror canonical `src/data/navbar.json` slugs exactly, even when labels are translated or ordered differently.
- Services dropdown columns and links prioritize the owner’s AI/automation/agent/AI-app offers, then web apps and websites. Other groups retain their existing order; canonical hrefs and translated labels remain consistent across languages.
- Services dropdown links are grouped by service category labels but point to flat canonical service routes (`/services/<slug>`). The footer reads these same dropdown groups from localized navbar JSON.
- About uses a one-column dropdown in each navbar JSON file with `CEO`, `Team`, and `Careers` links; the dropdown column title is intentionally empty so no main category heading appears above those links.
- Our Process is linked from the About dropdown in `src/data/navbar.json` and localized navbar files at `/our-process`; the page itself currently uses English JSON content.
- Industries dropdown links are grouped in `src/data/navbar.json` into six columns (`Agriculture`, `Food`, `Healthcare`, `Professional`, `Real Estate`, `Trades`) with 43 flat `/industries/<slug>` sub-industry links. The former Entertainment column remains removed; current moved/new items include `hotels` under Food, `clothing` under Trades, healthcare additions, professional additions, `accountant` under Real Estate, and `mechanic`/`painter` under Trades. SEO replacements resolve in `src/data/loaders/industries.ts`; `/industries/ai-automation-software-solutions` redirects to the main `/industries` listing because it represents the broad industry-solutions page rather than a single detail file.
- Technologies remains sourced from the nested About dropdown in `src/data/navbar.json` and localized navbar files, but `src/components/navbar.js` promotes it into the rendered top-level navbar beside Industries and removes it from the About dropdown at render time. Desktop Technologies uses the same full-width column dropdown behavior as Industries, opens/pins on single click, and navigates to `/technologies` on double-click; mobile Technologies uses the same expandable category behavior as Industries. Footer, service technology cards, and `/technologies` continue to use `findNavbarItemByHref` to find the nested source item.
- Desktop navbar dropdown triggers preview on hover, pin open on single click, stay open when the cursor leaves while pinned, close on outside click/Escape/sublink navigation, and only navigate to the top-level page on double-click; this includes the rendered top-level Technologies item, and the global navigation progress listener ignores the first click on dropdown triggers and starts only when double-click navigation is allowed.
- Technologies dropdown links in `src/data/navbar.json` and localized navbar files point directly to dedicated subcategory routes under `/technologies/[slug]` (for example `google-apps-script`, `hubspot`, `make`, `microsoft-power-automate`, `n8n`, `zapier`, `gohighlevel`, `jira-crm`, `microsoft-dynamics-365-crm`, `odoo`, `payload-cms`, `javascript-typescript`, `nextjs-nodejs`, `java`, `python`, `ruby`, `rust`, `react-native`, `nestjs`, `mongodb`, `amazon-dynamodb`, `doctorhosters`, `shopify`, `wordpress`).
- Technologies dropdown columns in `src/data/navbar.json` also drive the grouped sections and card ordering on `/technologies`.
- Partners uses a one-column dropdown with links to `/partners/doctorhoster` and `/partners/jotform`; the dropdown column title is intentionally empty so no main category heading appears above those links.
- Footer quick links and Services/Industries/Technologies/Partners lists are rendered in `src/components/footer.tsx`; category-based Services/Industries/Technologies lists use navbar dropdown category labels as direct links to matching page section anchors instead of expanding sublink lists, while single empty-title dropdowns such as Partners render their links directly and Privacy/Terms links render in the bottom legal bar. Footer links share pointer cursor plus hover underline styling.
- Service detail loaders must import the JSON files used by `/services/[slug]`; public nav slugs should match the JSON `slug` values directly.
- Old service URLs under category-prefixed paths such as `/services/ai-and-ml/*`, `/services/automations/*`, `/services/cloud/*`, `/services/data-solutions/*`, `/services/design/*`, `/services/testing/*`, `/services/web-and-saas-development/*`, `/services/saas/*`, `/services/web-and-mobile-development/*`, `/services/web_and_mobile_development/*`, and `/services/data_solutions/*` are handled by redirects in `next.config.ts` instead of duplicate public URLs.
- Industry category/slug paths in `src/data/*_data/industries/<category>/<slug>.json` may remain underscore-backed on disk, but public navbar industries links must use flat hyphenated `/industries/<slug>` paths resolved by `src/data/loaders/industries.ts`.
- Legacy typo-backed industry files such as `tutoer` and `elctronics` have been removed with their retired public slugs.
- Sitemap generation (`next-sitemap.config.js`) crawls English service, industry, technology, and partner JSON plus planning resources/tools into deduped canonical URLs without `?lang=` variants. It omits false checkout/build lastmod dates; explicit JSON updatedAt is used when available. `/blog-sitemap.xml` queries all published Payload posts in pages of 500, emits their actual updatedAt, caches successful output for one hour, and returns uncached 503 during CMS failure.
- Sitemap generation gives `/` daily priority and boosts current AI/ML service detail URLs to priority `0.95` so key AI service pages are emphasized in canonical sitemap output.
- `robots.txt` is generated by `next-sitemap.config.js`; it permits public routes and Next static assets, restricts admin/API/internal paths and advertises both the static sitemap index and runtime blog sitemap. Sitemap priority values are hints, not Google ranking controls.

## USA-first AI positioning and growth additions
- Owner priorities: custom AI, automations, agents and AI-powered SaaS/MVP/web/mobile apps first; general web apps and websites second; all other capabilities support them.
- `src/components/home_page/priority_offers.tsx` renders English primary offers and genuine remote market targeting: USA, Canada, Netherlands/Europe, Australia/NZ and Gulf. Do not imply foreign offices.
- `src/lib/service-priorities.ts` orders inquiry options; English primary pages include optional `buyer_guide` data rendered by `sub_services_pages/buyer_guide.tsx` (fit, inputs, deliverables, acceptance and resource link).
- Updated English core anonymous outcomes are labeled illustrative scenarios, not verified client results. Verify permission and evidence before publishing real case studies.
- All English industry pages have authored or industry-specific metadata. Industry hero has one stable H1; rotating offers are supporting copy. Retired non-equivalent related cards are removed; equivalent links point at current routes across every language.
- `/resources` and `/resources/[slug]` render three English planning guides from `src/data/planning-guides.ts`; `/tools/automation-roi` has a browser-side scenario calculator using `src/lib/automation-roi.ts`.
- Public service aliases and normalized variants use permanent redirects; canonical slugs remain stable.
- Both inquiry forms reset submitting state after network/provider/file errors, preserve failure values, support `InquiryProtection`, and emit success analytics only after API acceptance. Direct forms capture the form node before awaiting.
- `AnalyticsConsent` uses the owner-supplied public GA4 measurement ID `G-VYTLPTGT2N` in `analytics-config.ts`. Temporary owner-requested research mode: root-layout `beforeInteractive` bootstrap defaults analytics storage to granted unless the current tab session has declined; advertising storage, ad user data and personalization remain denied. One GA4 script and one manual Clarity tag (project `yrindogf01`) load by default after mount; no automatic banner is displayed. It configures once, sanitizes page/referrer URLs and sends explicit deduplicated route pageviews. Accepted submission, form-error, enquiry start/step-number and booking-link-click events omit all answer/contact data. The `sessionStorage` key `devisgon-analytics-preference-session-v3` holds the current tab preference; old persistent consent is ignored in research mode. Decline persists across navigation and reload in this tab; a new tab session defaults to granted. The shared preference reader also gates enquiry events. Browser session restoration/duplicating a tab may preserve sessionStorage. The footer panel shows the active setting, and every localized privacy policy describes this temporary behavior. Revert this research mode when the owner ends the test; no automatic expiry was requested. Declining clears GA and Clarity cookies; withdrawing after either tag loads reloads without both scripts. A booking link click is not a completed meeting. Disable automatic form/outbound/history-pageview enhanced measurement in GA4 to avoid duplicate or ambiguous counts. An accessible icon beside the footer Privacy Policy link dispatches `devisgon:analytics-preferences` to reopen the root decision panel; the floating preferences button is removed. The temporary decision panel sits at the top so it does not cover footer legal links, and closing it restores focus to its opener. `docs/homepage-conversion-research.md` records primary research, implementation decisions, measurement limitations and GA4 launch/account settings. `npm run verify:homepage` uses jsdom (dev-only) to exercise the actual React wizard and analytics component without sending real submissions or Google requests.
- Optional Turnstile requires `NEXT_PUBLIC_TURNSTILE_SITE_KEY` plus `TURNSTILE_SECRET_KEY`; partial configuration returns 503. Without keys, only validation/origin/honeypot protections apply. Configure deployment edge rate limiting separately; no global in-memory limiter is claimed.
- Payload blog mutations require an authenticated user; anonymous blog reads are restricted to published status. Public growth resources do not add a CMS schema or require a database migration.

## Environment Variables
Required by runtime code:
- `PAYLOAD_SECRET`
- `DATABASE_URL`
- `S3_BUCKET`
- `S3_ENDPOINT`
- `S3_ACCESS_KEY_ID`
- `S3_SECRET_ACCESS_KEY`
- `RESEND_API_KEY`
- `RESEND_DOMAIN`
- `RESEND_EMAIL_USER`
- `NEXT_PUBLIC_CALENDLY_15_MIN_MEETING`
- `NEXT_PUBLIC_CALENDLY_30_MIN_MEETING`
- `NEXT_PUBLIC_CALENDLY_60_MIN_MEETING`

Optional for growth measurement and enquiry verification:
- GA4 uses public `GA4_MEASUREMENT_ID` in `src/lib/analytics-config.ts`; no analytics deployment environment variable is required.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` (must be set together)

Optional for blog auto-translation tuning:
- `BLOG_TRANSLATE_ENGINE` (e.g. `google`, `deepl`, `libre`)
- `BLOG_TRANSLATE_KEY` (required for engines that need an API key)
- `BLOG_TRANSLATE_URL` (custom endpoint for self-hosted translation engines)

Optional for local newsletter testing:
- `NEWSLETTER_DEV_REDIRECT_TO_ADMIN` (`false` by default). When explicitly set to `true` in local/dev, newsletter sends are redirected to `RESEND_EMAIL_USER`; otherwise welcome emails go to the subscribing email and campaigns go to all subscribers.

## Operational Commands
- Dev: `npm run dev`
- Dev (force clean cache once): `npm run dev:clean`
- Lint: `npm run lint`
- Navigation preservation / scheduler checks: `npm run verify:navigation` (Node 22.6+ TypeScript stripping)
- Build: `npm run build`
- Start: `npm run start`
- Sitemap postbuild: `npm run postbuild`
- Image conversion (PNG/SVG -> WEBP): `npm run images:webp` (recursive under `public`; CLI script supports `--dir`, `--quality`, `--force`, `--dry-run`)
- Data hyphen cleanup: `npm run data:hyphen-to-space` (dry run over `src/data`); add `-- --write` to replace hyphens with spaces in text values while skipping slugs, URLs, hrefs, IDs, icons, and asset paths, or `-- --unsafe-all-strings` for a broad replace.
- Data translation: `npm run data:translate` or `node scripts/translate_services.mjs` translates all JSON under `src/data/english_data` into every target language folder; pass one or more paths relative to `english_data` for selected files, or `-- --lang ur` / `--lang ur` for one language.

## Change Impact Guide
If you change this, also check this:
- Service slug in JSON -> direct service route lookup + `navbar.json` link + sitemap output; public service URLs should use lowercase hyphenated `/services/<slug>` paths, not category-prefixed paths, spaces, capitals, or underscores.
- Industry category/slug JSON path -> `src/data/loaders/industries.ts` lookup + `navbar.json` grouped industries links + sitemap output; public industry URLs should use lowercase hyphenated `/industries/<slug>` paths, not category-prefixed paths, spaces, capitals, or underscores.
- Technology slug JSON path (`technologies/<category>/<slug>.json`) -> `src/data/loaders/technologies.ts` slug-to-category lookup + alias/file-name map + `navbar.json` Technologies links + sitemap output; public technology URLs should use hyphens, not underscores, and merged technologies should use the canonical combined slugs.
- Partners landing JSON path (`others/<slug>.json`) -> explicit `src/app/(app)/partners/<slug>/page.tsx` route + `next.config.ts` legacy redirects + component folder under `src/components/others/*` + `src/data/loaders/others.ts` + `navbar.json` Partners dropdown links + sitemap output.
- Service section schema -> shared sub-service components and type files under `src/types/sub_services_page`.
- Industry section schema -> shared industry components under `src/components/industries` + `src/types/industries_page` (including optional `carousel_section` content).
- Changes to `carousel_section.cards` affect both hero rotating copy and the lower carousel cards, so update content with both placements in mind.
- Technology section schema -> dedicated technology components under `src/components/technologies` + `src/types/technologies_page`.
- Theme variable updates in `src/app/(app)/globals.css` also affect `src/components/technologies/*` since technology sections now use global color utility classes end-to-end.
- Service detail technologies marquee styling lives in `src/app/(app)/globals.css`; changes to service technology card behavior should also check `src/components/sub_services_pages/technalogies.tsx`.
- Home services curved carousel behavior lives in `src/components/home_page/services_section.tsx` and `src/components/animations/ServicesSection.module.css`.
- Blog fields -> `src/collections/Blogs.ts` + blog listing/detail components.
- Newsletter subscriber schema or email flow -> `src/collections/NewsletterSubscribers.ts` + `src/app/(app)/api/newsletter_subscribe/route.ts` + `src/lib/newsletter.ts` + `src/components/footer_newsletter_form.tsx`; newsletter forms stay email-only, while contact/apply/lead forms require name, email, and phone.
- Blog language behavior -> single-source published queries in `src/components/blogs_page/blogs.tsx` and `src/app/(app)/blogs/[slug]/page.tsx` + server auto-translation helpers in `src/lib/blog-language.ts` + localized blogs-page UI copy/labels in `src/app/(app)/blogs/page.jsx` and `src/components/blogs_page/blogs_ui.tsx`.
- Career/form toggle behavior -> `src/globals/FormSettings.ts`, team section CTA visibility, get-started redirect logic, and dynamic `Job`/`Internship` option visibility driven by active careers.
- Campaign notifications -> hooks in `src/collections/Blogs.ts`, `src/collections/Careers.ts`, and `src/globals/FormSettings.ts` that trigger subscriber broadcasts via Resend.
- Language behavior -> cookie-based server pages + query-param service detail pages + `context/i18n.js`.
- Navbar/footer/contact/get-started localization data -> `src/lib/localized-content.ts` + `src/data/*_data/{navbar,footer,contact_page,get_started_page}.json`.
- API payload fields -> matching form fields in `contact/page.tsx` or `get-started/page.tsx`.
- Contact/inquiry payload fields -> `src/app/(app)/api/contact_mail/route.ts`, `src/components/contact_page/contact_page_client.tsx`, `src/components/direct_inquiry_form.tsx`, and `src/lib/inquiry-options.ts`.
- DoctorHoster domain search behavior -> `src/components/others/doctorhosting/doctor_hosting_page.tsx` + `src/app/(app)/api/doctorhoster_domain_search/route.ts`.
- Jotform pricing fields -> `src/data/*_data/others/jotform.json`, `src/types/others_page/index.ts`, and pricing renderer `src/components/others/jotform/jotform_pricing.tsx`; per-plan `agent` arrays render in an expandable AI Agent Limits panel when present.
- SEO keywords, page metadata, JSON `seo` / `seo_metadata`, or JSON-LD sitelinks -> `src/lib/seo.ts` + `src/app/(app)/layout.tsx` + relevant page `generateMetadata` functions or metadata exports.

## Known Risks and Technical Debt
- `src/data/loaders/digital_design.ts` has Arabic/German imports swapped for `ar` and `de` language maps.
- Several UI strings show encoding artifacts in source files.
- `scripts/growth-checks.test.mjs` covers inquiry validation/provider error handling, challenge validation, blog sitemap filtering, calculator math and metadata/link invariants. Run with `npm run verify:growth` on Node 22.6+ with TypeScript stripping (validated on Node 24); esbuild is installed transitively with Payload/tsx.
- `eslint.ignoreDuringBuilds` is enabled in `next.config.ts`, so CI should lint explicitly.

## Image delivery

`npm run build` and development scripts prepare responsive WebP files with Sharp in four sequential local batches, then snapshot public CMS covers. The global custom Next image loader serves these static assets without Vercel runtime image transformations. Keep originals; generated assets/manifest are ignored. CMS sources include updatedAt to avoid stale snapshots; unavailable/new images use direct URLs. Future raster uploads are resized and compressed by Payload. See `docs/image-preparation.md`; run `npm run verify:images`.

## Homepage interaction design

The five-step ProjectEnquiry stays in the hero. FlowRoute measures the homepage sections, including streamed CMS articles, and draws the visitor’s scroll position along a continuous route. Use Devisgon primary #40005B and secondary #A71A7F across the route, artwork, and actions. Case studies link to related capabilities. Motion respects system preferences.

## Change Log
- 2026-04-17: Initial codebase flow map added.
- 2026-04-17: Converted dynamic service detail pages to server components (query/cookie language resolution) and removed multiple unused imports/variables across routes and components.
- 2026-04-17: Performance pass: moved key hero/service sections to server rendering, deferred below-the-fold home interactive sections, removed repeating animation loops/autoplay, and enabled cached blog listing fetches.
- 2026-04-17: Reduced client bundle bloat by converting icon-heavy service/sub-service sections from framer-motion client components to server-rendered static components; rebuilt successfully and confirmed large First Load JS reduction.
- 2026-04-17: Homepage SSR-first hardening: converted award/process/team sections to server rendering, limited deferred client island to testimonials, removed unnecessary framer usage in testimonials, and changed marquee animation from infinite loop to single run.
- 2026-04-17: Converted footer to SSR markup with isolated client newsletter form island to reduce page-wide hydration cost.
- 2026-04-17: Added cached language resolver (`src/lib/language.ts`) and migrated pages/routes to use it, using cookie as the only language cache source.
- 2026-04-17: Removed global client i18n import from app layout and simplified language switcher to cookie-based refresh flow.
- 2026-04-17: Converted sub-service hero/process sections from client/framer-heavy implementations to server-rendered components and replaced all-icons import with a targeted icon map.
- 2026-04-17: Added centralized SEO metadata config (`src/lib/seo.ts`) and applied page-level metadata to home, services, privacy, terms, contact, and all dynamic service slug routes via `generateMetadata`.
- 2026-04-17: Split contact route into server metadata wrapper (`src/app/(app)/contact/page.tsx`) + client UI component (`src/components/contact_page/contact_page_client.tsx`) to support SEO metadata with no UI change.
- 2026-04-17: Added local SEO keyword targeting (including Okara intent), JSON-LD primary sitelinks schema for Home/Services/Blogs/Contact/Get Started, blogs page metadata, and updated footer quick links for core indexable pages.
- 2026-04-20: Added full industries feature set with reusable components, language-scoped industry JSON data under each `*_data` folder, dynamic `/industries/[slug]` routing, industries main page, navbar industries dropdown links, and sitemap/SEO support.
- 2026-04-20: Updated industries page visual system to full-width section backgrounds with per-section image backdrops and removed rounded card-shell wrappers for a flatter section-first layout.
- 2026-04-20: Fixed industries route/component source encoding by converting new industries TSX files to UTF-8 to resolve Next.js `stream did not contain valid UTF-8` compile errors.
- 2026-04-20: Revised industries styling so only hero sections use image backgrounds while all other sections use solid primary/secondary theme colors with flush section transitions.
- 2026-04-20: Refined industries non-hero sections with split per-section solid color blocks and restored rounded treatment for cards/forms/items while keeping hero-only image backgrounds.
- 2026-04-20: Implemented strict white/color alternating non-hero industries sections and added left-to-right hover fill transitions on industry cards/tiles with matching text color changes.
- 2026-04-20: Replaced hardcoded industries component colors with global theme variable classes and tuned card hover fill animations to smoother duration/easing for consistent themed interaction.
- 2026-04-20: Reordered post-hero industry section theme flow to start with primary color blocks and set contact form container explicitly to white (`bg-btn-secondary`) while keeping hero image sourced from JSON.
- 2026-04-20: Added grouped industries dropdown columns, canonical `/industries/[category]/[slug]` routing with legacy slug redirects, nested industries data loader fallback, recursive industries translation script support, and sitemap crawling for category-based industry URLs.
- 2026-04-20: Corrected desktop navbar mega-dropdown behavior with title-based conditional full-width positioning (separate margins for Services vs Industries) and stable hover-open state management.
- 2026-04-21: Added optional industry detail carousel section (`carousel_section`) rendered after key benefits via new client component and seeded 5-card carousel content in both `travel_services` and `fields` industry JSON files across all language folders.
- 2026-04-21: Hardened local dev startup by updating `npm run dev` to clear `.next` before boot, preventing stale vendor chunk resolution errors such as missing `react-icons` chunk modules.
- 2026-04-21: Seeded `carousel_section` content across all nested industry category JSON files in every language so the industries carousel renders consistently on every industry detail page.
- 2026-04-21: Updated industries hero to rotate smoothly through `carousel_section.cards` title/description and regenerated all category JSON carousel cards with industry-specific website/AI-agent offerings plus conditional receptionist cards for relevant industries.
- 2026-04-21: Refined industries hero rotation so the main hero title and the description panel animate in sync from the same active carousel card.
- 2026-04-21: Added new `real_estate` industry category (`residential`, `commercial`, `property_management`, `architecture_design`) plus new `healthcare/optometry` pages across all language data folders, updated industries listing cards, navbar dropdown links, and industry loader category mapping.
- 2026-04-21: Reworked `/industries` main page to keep the existing hero and render grouped category subsections (category heading + sub-industry cards) based on Industries dropdown columns in `src/data/navbar.json`, with card content mapped from each sub-industry JSON file.
- 2026-04-21: Restyled `/industries` main hero to use image-backed sub-industry-style layout and updated grouped sub-industry cards with centered category headings, wider card sizing, richer descriptions, and per-category/per-link icons.
- 2026-04-21: Fixed `/industries` runtime `undefined.map` failure by hardening listing-card handling, restoring `src/data/english_data/industries_page.json` to expected schema, and sourcing grouped sub-industry cards from `INDUSTRY_GROUPS` + industry detail JSON files.
- 2026-04-21: Unified public-site typography to one font family by removing the global Inter override/import, enforcing Geist via `font-sans` at root layout, and removing the remaining `font-serif` usage from the homepage CEO section.
- 2026-04-21: Changed npm dev workflow to prevent `.next/routes-manifest.json` ENOENT crashes by restoring `npm run dev` to plain `next dev` and keeping cache deletion only in `npm run dev:clean`.
- 2026-04-22: Added a separate top-level `technologies` feature with `/technologies` + `/technologies/[slug]` routes, new multi-language technology JSON datasets (`languages`, `frameworks`, `database`, `tools`), dedicated technology loader/sitemap coverage, and navbar dropdown groups for all requested tech items.
- 2026-04-22: Refactored technologies pages to use dedicated `src/components/technologies/*` sections (including left-content/right-image hero), migrated technology JSON to a custom schema aligned to the provided section designs, and removed technologies dependency on industries section components.
- 2026-04-22: Updated all dedicated technologies sections to use global CSS theme variables (dark/light compatible) and applied alternating section background flow to match services/industries visual rhythm.
- 2026-04-22: Expanded technologies into per-subcategory pages with separate JSON files for every technology slug across all languages, synced dropdown/listing links to those slugs, and replaced technologies card hover/icon behavior with JSON `icon_type` rendering and a distinct spotlight/underline hover effect.
- 2026-04-22: Reorganized technologies JSON into main-category folder structure (`languages`, `frameworks`, `database`, `tools`) with category `index.json` and nested subcategory files in every language folder, and updated technology loaders/sitemap crawling to resolve slugs from the new nested structure.
- 2026-04-23: Wired all technology detail JSON hero/scope image fields to `public/technologies/*` assets across all languages (including slug-to-folder alias mapping) and normalized the `c` folder by adding `hero.png`.
- 2026-04-23: Added root-level WEBP conversion utility (`convert-public-images-to-webp.mjs`) plus `npm run images:webp` to recursively convert `public` PNG/SVG assets into side-by-side `.webp` files.
- 2026-04-23: Completed full public image WEBP rollout (including embedded-SVG and AVIF edge cases), and updated project image references to prefer `.webp` wherever matching assets exist.
- 2026-04-23: Repaired all remaining broken image references in `src` to valid `public` assets (blogs, team, industries hero backgrounds, SaaS/API integration sections) and verified zero missing image paths.
- 2026-04-23: Sorted navbar dropdown categories and subcategory links alphabetically in both `src/data/navbar.json` and `src/data/urdu_data/navbar.json`.
- 2026-04-23: Reworked `/technologies` main page to match `/industries` grouped-category layout by sourcing Technologies dropdown columns from `src/data/navbar.json` and enriching sub-technology cards from detail JSON data.
- 2026-04-24: Updated all industry JSON hero background paths to use slug-specific `.webp` assets from `public/industries` across all language folders.
- 2026-04-24: Removed unused `.png`/`.svg` files from `public` after reference audit, retaining only actively referenced SVG (`/services_page/hero_bg.svg`) and webp-based assets.
- 2026-04-27: Fixed `scripts/translate_services.mjs` to translate the full `english_data/technologies` tree and `technologies_page.json` into all language folders (including Chinese) and regenerated localized technology JSON files.
- 2026-04-27: Added language-aware navbar/footer/contact localization flow (`src/lib/localized-content.ts`), generated localized `navbar.json`, `footer.json`, and `contact_page.json` datasets for all supported languages, wired `/contact` to cookie-resolved content, and updated `scripts/translate_services.mjs` to full `english_data` website translation scope.
- 2026-04-28: Localized `/get-started` page copy via new per-language `get_started_page.json` datasets and updated form logic to only show application types (`Job`/`Internship`) when active programs exist for that type.
- 2026-04-28: Split `/get-started` into a server route wrapper plus `get_started_client` component and set the route to `force-dynamic` to avoid prerender-time runtime errors.
- 2026-04-28: Rolled back schema-level Payload blog localization changes to restore admin/blog stability, while keeping language-aware UI labels on blogs pages.
- 2026-04-28: Added document-level `language` field to Payload blogs and updated blog list/detail queries to serve selected-language posts with English/legacy fallback.
- 2026-04-28: Added blog UI category reset on language change and switched blog slug uniqueness to per-language validation so one translated post per language can share the same slug.
- 2026-04-28: Switched blogs to single-entry publishing with server-side auto-translation by selected language (title/category/rich text/recent titles), removed language-dependent blog filtering, and restored global unique slugs.
- 2026-04-28: Hardened language normalization for locale variants (`zh-CN`, `zh-Hans`, `cn`) and added Chinese translation target fallbacks (`zh-CN` -> `zh` -> `zh-Hans`) to ensure blogs render correctly in Chinese.
- 2026-04-28: Added strict non-English post-processing for blogs in `ur`/`ar`/`zh` to strip leftover Latin-word tokens when translation providers fail, and translated author/byline text on blog list/detail/recent cards to avoid visible English leftovers.
- 2026-04-28: Localized home-page blog hero heading/subheading by cookie language and fully localized footer labels/newsletter form copy (titles, links, placeholders, button, and validation/success messages) across supported languages.
- 2026-04-28: Implemented functional newsletter subscriptions with `/api/newsletter_subscribe`, added `newsletter-subscribers` collection for DB-backed subscriber storage, wired footer form submission, and added Resend broadcast hooks for blog publish/update, career open/update, and get-started form open/close updates.
- 2026-04-28: Added newsletter campaign diagnostics (recipient counts, per-recipient resend rejection logs, and admin summary email to `RESEND_EMAIL_USER`) to make blog/career/form broadcast delivery issues observable in production logs and inbox.
- 2026-04-28: Added localhost-safe newsletter delivery mode that redirects dev sends to `RESEND_EMAIL_USER` (toggle via `NEWSLETTER_DEV_REDIRECT_TO_ADMIN`) for both subscribe welcome emails and campaign broadcasts.
- 2026-04-28: Changed newsletter delivery default to direct-send mode (welcome -> subscriber email, campaigns -> all subscriber emails), with admin redirect available only when `NEWSLETTER_DEV_REDIRECT_TO_ADMIN=true`.
- 2026-05-05: Added localized About navbar dropdown links for CEO, Team, and Careers, and anchored the home Team section for direct dropdown navigation.
- 2026-05-05: Made name, email, and phone required across public forms, added contact/application API validation, and expanded newsletter subscribers with required name/phone fields.
- 2026-05-05: Added JSON-driven `/others/dctr_hosting` Doctor Hosting landing page with themed pricing cards, Other navbar dropdown link, local hosting imagery, and sitemap coverage for `others` JSON files.
- 2026-05-05: Updated `/others/dctr_hosting` hero to rotate through JSON slider artwork and refined hosting pricing cards with compact equal-height five-across desktop layouts.
- 2026-05-05: Removed Doctor Hosting hero side artwork so the carousel now blinks/fades between JSON background images only.
- 2026-05-05: Restored newsletter subscriptions to email-only UI/API/Payload records while keeping name/email/phone required on non-newsletter public forms.
- 2026-05-05: Converted the shared service-detail technologies section into a seamless multi-copy hover-paused marquee with card links resolved from the Technologies navbar dropdown.
- 2026-05-05: Converted newly added Doctor Hosting and industry raster assets to WEBP, removed their PNG/JPG originals, added the expanded industry category links to localized navbars, and generated localized JSON for the new industry detail pages.
- 2026-05-06: Added localized Food industry detail JSON and navbar links for juice bars, catering, fine dining, and frozen desserts, and expanded `INDUSTRY_GROUPS.food` so listing and legacy industry routing recognize the new slugs.
- 2026-05-06: Converted service and industry inquiry areas into direct Resend-backed forms, added service/industry/source/country context to contact emails, expanded the contact service dropdown from navbar data, and added `$50k+` budget options.
- 2026-05-06: Adjusted the shared service/industry direct inquiry form layout so name/email render on the first row and phone/country render on the second row.
- 2026-05-06: Verified meeting links use Calendly env variables and added fallback behavior so 30/60-minute meeting buttons use `NEXT_PUBLIC_CALENDLY_15_MIN_MEETING` when their specific env keys are absent.
- 2026-05-06: Reworked footer into a two-row, four-column layout with logo/contact, Company, About, and Newsletter on the top row, and Services, Industries, Technologies, and Help on the bottom row.
- 2026-05-06: Adjusted mobile footer ordering so the newsletter section renders at the bottom while desktop keeps the four-column top-row newsletter placement.
- 2026-05-06: Changed Services, Industries, and Technologies main-page hero primary CTAs to `Book a Discovery Call` using the 30-minute Calendly env link with 15-minute fallback.
- 2026-05-06: Restored About and Other dropdown links while removing only their dropdown column headings, and updated navbar rendering to skip empty dropdown titles.
- 2026-05-06: Added temporary local theme persistence so dark/light mode is stored in `localStorage` during the open tab, survives refresh, and resets to light on a fresh tab/session.
- 2026-05-06: Replaced the home award counter animation `any` type with typed Framer Motion animation controls so lint validation passes.
- 2026-05-06: Switched the temporary theme store from `sessionStorage.theme` to `localStorage.theme` with a session marker that clears the saved value on fresh site sessions.
- 2026-05-07: Added localized `/others/jotform` landing-page data, Jotform-specific rendering on the shared Other route, Devisgon referral login CTAs, and Other dropdown links across all navbar language files.
- 2026-05-07: Expanded `/others/jotform` with localized stats, product-suite, template-category, workflow, security, and FAQ sections, and changed repeated CTA labels to generic Jotform actions while keeping the referral URL.
- 2026-05-07: Updated `/others/jotform` feature cards to use code icons instead of JSON image icons and removed the lower integrations logo strip from the page and localized data.
- 2026-05-07: Split Doctor Hosting and Jotform into explicit `/others/dctr_hosting` and `/others/jotform` routes with separate component folders, removed the dynamic Other slug page, moved Jotform pricing closer to the page middle, and tuned Jotform typography/icon colors to the site theme.
- 2026-05-07: Added Jotform as a Technologies tool detail page, added Jotform to Technologies tool dropdowns, fixed DoctorHoster technology slug resolution, and standardized Doctor Hosting/Jotform hero CTAs around Book a Discovery Call plus landing/action links.
- 2026-05-08: Added selected-file support to `scripts/translate_services.mjs` and generated localized Doctor Hosting and Jotform technology JSON files across all supported language folders, including Chinese.
- 2026-05-08: Reworked Doctor Hosting domain search to stay on the Devisgon page by calling an internal DoctorHoster lookup proxy and rendering availability/pricing inline.
- 2026-05-08: Changed Doctor Hosting domain search results from a single status card to a same-page list of common extensions with available/not-available states and pricing.
- 2026-05-09: Renamed the DoctorHoster technology slug to `doctorhosters`, updated localized technology navbar links, and changed the Other nav/footer grouping to Partners.
- 2026-05-09: Hardened the technology JSON loader to strip UTF-8 BOM markers before parsing renamed/localized technology files.
- 2026-05-11: Moved partner landing page URLs to canonical `/partners/dctr_hosting` and `/partners/jotform`, updated nav/CTA/sitemap paths, and kept legacy `/others/*` redirects.
- 2026-05-11: Updated sitemap JSON parsing to strip optional UTF-8 BOMs, matching runtime technology loaders.
- 2026-05-11: Canonicalized public links and JSON slugs to hyphenated URL segments, added legacy underscore redirects, and updated service/industry/technology loaders plus sitemap output to resolve hyphenated slugs.
- 2026-05-11: Removed the footer Help column, kept Services/Industries/Technologies/Partners as the bottom footer grid, and moved Privacy/Terms links into the right side of the bottom legal bar.
- 2026-05-11: Updated footer dropdown rendering so the Partners list displays its direct links from the empty-title Partners dropdown instead of a blank category control.
- 2026-05-11: Added shared footer link hover underline and pointer cursor styling across links and expandable category buttons.
- 2026-05-11: Changed shared service-detail hero videos to loop through a viewport-aware client island that plays only while the hero video is in view and pauses when out of view.
- 2026-05-11: Synced navbar/page JSON slugs to canonical public URLs and added industry loader aliases for typo-backed legacy filenames.
- 2026-05-11: Replaced corrupted Urdu navbar labels with clean Urdu translations while keeping hrefs synced to the canonical navbar.
- 2026-05-11: Replaced corrupted Urdu footer labels and copyright with clean Urdu translations and no placeholder text.
- 2026-05-11: Updated footer language initialization to read the `lang` cookie immediately on the client and render Urdu/Arabic footers in RTL direction.
- 2026-05-11: Added a public App Router loading spinner for service, industry, technology, partner, and other route transitions.
- 2026-05-11: Added a global client-side navigation progress indicator so internal navbar/footer/button link clicks show immediate loading feedback before the next page appears.
- 2026-05-12: Added Jotform pricing support for optional per-plan AI agent limits via expandable AI Agent Limits panels on each pricing card.
- 2026-05-12: Updated the homepage services curved carousel to loop infinitely while visible and pause when scrolled out of view.
- 2026-05-13: Regrouped service detail routes around `/services/ai-and-ml/*` and `/services/web-and-saas-development/*`, synced loaders/nav/footer data, removed duplicate App Router service folders, and added legacy redirects.
- 2026-05-13: Replaced the `/services` bottom direct inquiry form with a CTA band using the existing services-page CTA copy and consultation/contact links.
- 2026-05-13: Replaced service detail page bottom direct inquiry forms with the same services CTA band.
- 2026-05-13: Removed duplicate legacy App Router redirect folders, moved those redirects into `next.config.ts`, and restored footer Partners links by standardizing partner links on `/partners/doctorhoster` and `/partners/jotform`.
- 2026-05-13: Flattened service detail URLs to lowercase hyphenated `/services/<slug>` routes, updated service navigation/sitemaps, and redirected category-prefixed service URLs.
- 2026-05-13: Flattened industry detail URLs to lowercase hyphenated `/industries/<slug>` routes, updated industry navigation/sitemaps, and redirected category-prefixed industry URLs.
- 2026-05-13: Merged C/C++, JavaScript/TypeScript, and Next.js/Node.js technology detail files into combined canonical slugs and moved Make, n8n, and Zapier into a separate Automation technology category.
- 2026-05-13: Added a branded public 404 page with Devisgon-themed recovery copy, shared navigation/footer, and quick links back to core site sections.
- 2026-05-13: Expanded the public root Metadata API defaults with site-wide Open Graph/Twitter cards, robots, icons, canonical metadata, and a generated Devisgon Open Graph image.
- 2026-05-14: Repaired technology detail image references for Amazon, MySQL, NestJS, and GraphQL across localized JSON data and generated WEBP assets for the uploaded GraphQL images.
- 2026-05-14: Normalized newly uploaded service hero videos for CI/CD pipelines, cloud security, database management, DevOps consulting, and graphic design to the canonical filenames already referenced by localized service data.
- 2026-05-18: Updated desktop navbar dropdowns so hover previews still work while top-level single clicks pin/unpin dropdowns, double-click opens the top-level page, and outside clicks, Escape, or sublink navigation close them.
- 2026-05-18: Translated the newly added English service detail JSON files into Arabic, Chinese, French, German, Spanish, and Urdu, removed stale localized copies of deleted service files, wired the new files into service loaders, normalized the low-code service slug, and expanded localized Services navbar links.
- 2026-05-18: Translated new AWS and GCP Cloud/DevOps service detail JSON files into Arabic, Chinese, French, German, Spanish, and Urdu, wired them into the Cloud service loader, and added their Services navbar links.
- 2026-05-18: Moved Technologies out of the top-level navbar and into the About dropdown, added nested dropdown replacement behavior in the navbar, and updated footer/technology consumers to resolve nested navbar items.
- 2026-05-18: Changed nested Technologies navbar rendering to a compact inline list with bold category labels and pipe-separated technology links on desktop and mobile.
- 2026-05-18: Expanded the nested Technologies desktop dropdown to full viewport width and made both category labels and technology links bold.
- 2026-05-18: Spread the full-width nested Technologies dropdown into responsive category blocks so its content fills the available screen width instead of leaving a large empty area.
- 2026-05-18: Changed the nested Technologies desktop dropdown to an edge-to-edge fixed panel with full-width stretched rows and no vertical slide offset.
- 2026-05-18: Restored the nested Technologies panel to the normal rounded dropdown style, kept single-click dropdown pinning, and limited navbar dropdown-trigger progress animation to double-click navigation.
- 2026-05-19: Added the JSON-driven `/our-process` page with metadata/FAQ JSON-LD from `our_process.json`, created the `src/components/proceess` renderer, and linked it from the About navbar dropdown.
- 2026-05-19: Standardized public discovery CTA labels as `Book a Discovery Call` across service, industry, technology, partner, and related JSON-driven pages.
- 2026-05-19: Changed footer Services, Industries, and Technologies category clicks from sublink drill-downs to direct page section anchor links, and added matching anchors on the listing sections.
- 2026-05-21: Reverted the `/industries` main page to the previous hero plus grouped category/sub-industry section layout and removed the expanded industries listing-page type additions.
- 2026-05-21: Updated `/industries` to use expanded `industries_page.json` category/sub-industry copy when available, center the hero and grouped card sections, normalize sub-industry links to flat detail routes, and append the shared services CTA band.
- 2026-05-21: Updated `/technologies` to mirror the industries listing layout, use expanded `technologies_page.json` category/sub-technology copy when available, normalize card links to flat technology routes, and append the shared services CTA band.
- 2026-05-21: Changed navbar rendering so Technologies is promoted to a top-level dropdown using the same full-width column behavior as Industries, removed the special inline Technologies dropdown, and preserved double-click navigation to `/technologies`.
- 2026-05-21: Synced the Technologies source set around the current English detail files by adding CRM, Ruby, Rust, and Payload/Jira/Odoo technology data, removing stale GraphQL/Jotform/C-C++/standalone React/category-index technology files from localized folders, updating technology loader aliases, and refreshing localized technology page/detail data plus navbar links.
- 2026-05-22: Reused existing valid service images/videos for newly added service JSON entries with missing media paths and standardized Services, Industries, and Technologies hero CTAs to 15-minute discovery call plus Contact Us links.
- 2026-05-22: Added `scripts/replace-data-hyphens.mjs` and `npm run data:hyphen-to-space` for dry-run-safe hyphen-to-space cleanup in JSON text values under `src/data`.
- 2026-05-22: Added the `npm run data:translate` command and help/language filtering to `scripts/translate_services.mjs` for whole-website JSON translation from English data.
- 2026-05-22: Ran the JSON hyphen cleanup across `src/data`, replacing hyphens in content strings with spaces while preserving structural slugs, links, IDs, icons, and asset paths.
- 2026-05-22: Normalized service technology carousel icon names for AWS, CrewAI, and n8n across localized service JSON and added a CrewAI alias in the shared icon registry.
- 2026-05-22: Added hover and keyboard-focus pause behavior to the homepage services carousel marquee.
- 2026-05-22: Wired JSON `seo` and `seo_metadata` fields into Metadata API output for Industries, Technologies, and service/industry/technology detail pages with hardcoded fallbacks.
- 2026-05-23: Fixed sitemap generation to emit deduped canonical service, industry, technology, and partner URLs without duplicate `?lang=` query-parameter variants.
- 2026-05-23: Cleared remaining ESLint warnings by replacing raw image tags with `next/image` in public components and removing unused symbols.
- 2026-05-23: Updated generated robots policy to allow public main pages while blocking admin, API, internal, legacy, and query-parameter crawler paths.
- 2026-05-25: Standardized public page canonical Metadata API output, added missing canonical metadata for get-started, partner, and blog detail pages, and made route canonical paths override JSON canonical values.
- 2026-05-25: Shortened SEO titles to a 55-character maximum across metadata and JSON SEO sources, kept canonical English SEO titles/descriptions unique, and added a runtime title compaction guard.
- 2026-05-26: Replaced the Agriculture industry set with agriculture equipment, shelter, fertilizer, grain storage, greenhouse/nursery, pesticide, and seed company detail pages across language folders, refreshed navbar/listing references, and updated the industry loader slugs.
- 2026-06-01: Removed the Industries Entertainment column, moved its linked detail JSON into Food, Professional, and Trades categories, deleted unlinked industry JSON files, and synced navbar/listing/loader slugs across language folders.
- 2026-06-01: Pruned the industry dataset again to match the latest navbar, removing fine dining, restaurants, supermarket, events, media production, tutor, electronics, and welding JSON, and remapped stale explore links to active industry slugs.
- 2026-06-01: Strengthened homepage and AI/ML service SEO signals with richer homepage metadata, Organization/WebPage/Service/Breadcrumb/FAQ JSON-LD, and sitemap priority boosts for AI/ML service URLs.
- 2026-06-01: Translated the newly added English industry JSON files into localized language folders, added matching localized navbar links, refreshed the English industries listing, and updated the industry loader for the new healthcare, professional, real estate, and trades slugs.
- 2026-06-02: Added new Automation and CRM technology links to English and localized navbars, wired their technology loader slugs, and documented the expanded technology source set.
- 2026-06-02: Mirrored new homepage service carousel cards for AI Agents, AI Chatbot, and LLM Prompt Engineering across localized homepage JSON files.
- 2026-06-02: Added a shared contextual internal-link section across major public page templates, including listing pages, detail pages, partners, forms, legal pages, blogs, process, and 404 recovery.
- 2026-06-03: Removed the shared standalone internal-link component from public pages, deleted the unused component file, and replaced the privacy-page placeholder location link with a working map link.
- 2026-06-03: Updated provided service and industry public URLs to long SEO slugs across localized JSON/navbar data, added shared old-to-new slug aliases, and routed the generic industry-solutions alias back to `/industries`.
- 2026-06-03: Removed the separate URL slug alias helper file and kept SEO slug resolution inside existing service and industry route/loader files.
- 2026-06-03: Updated the remaining AI software, agentic AI, AI agent, AI chatbot, AI integration, and computer vision service pages to the provided long SEO slugs across localized JSON/navbar data, homepage links, and sitemap priority entries.
- 2026-06-03: Removed `src/lib/service-detail.ts` and changed `/services/[slug]` to resolve service pages directly from imported loader data and JSON `slug` fields, with the existing custom-bots legacy redirects pointed at the canonical AI Chatbot URL.
- 2026-06-04: Reduced production JavaScript bloat by code-splitting the navbar language switcher and below-the-fold homepage sections, switching country labels to a local ISO list, narrowing the shared `react-icons` registry to named imports, and using Framer `LazyMotion` on form routes.
- 2026-06-04: Prioritized the homepage hero image, moved the expert services section out of client-side Framer animations, and viewport-gated lower homepage dynamic islands to reduce mobile blocking time.

- 2026-10-02: Implemented USA-first AI/automation/agent/AI-app positioning, SSR company anchors, verified-scope content, industry metadata/link repairs, published-only blog sitemap/access, permanent service aliases, resilient bounded enquiries, optional Turnstile/consented GA4, planning resources and automation calculator; added meaningful growth checks and configuration guidance.

- 2026-10-02: Redesigned the English conversion homepage and responsive navbar, preserved all localized navigation destinations, added selected-work route, reduced enquiry friction with optional phone, and added navigation/acceptance checks.

- 2026-10-02: Applied researched purple/magenta homepage design with inline five-step qualified enquiry, preserved navbar design with nonclickable Partners grouping, required/emailed homepage scope and contact fields, and connected owner GA4 G-VYTLPTGT2N with consent defaults, safe route/funnel measurement and React behavior checks.

- 2026-10-02: Added dedicated Team/culture album routes with authorized editable staff placeholders, manual consented Clarity yrindogf01 and masked forms/privacy copy, voice-agent/invoice-automation/AI-receptionist service pages and all localized catalog links, plus a modern footer with complete expertise directories.

- 2026-10-02: Moved analytics preferences to an accessible footer icon beside Privacy Policy, stacked alternating leadership message/full-image rows, and restored staggered pill portraits with hover/focus labels from the owner reference.

- 2026-10-03: Added CEO and CTO profile icon links with new-tab behavior and installed optimized CEO/CTO portraits under the shared public leadership image directory.
- 2026-10-02: Routed all seven homepage languages through the shared conversion layout, applied locale-specific homepage datasets, synchronized document language/direction, and removed unreferenced legacy homepage components and types.
- 2026-10-03: Localized homepage inquiry privacy-link copy and country names for all seven supported languages while preserving the English region values sent to the existing contact endpoint.
- 2026-10-03: Replaced industry detail contact forms with the shared localized homepage questionnaire while retaining each page's conversation headline and subtitle above the form and preserving industry source attribution.
- 2026-10-03: Scoped the shared questionnaire's light/dark color tokens to the form itself so industry pages retain readable text and controls outside homepage styles; added regression coverage.
- 2026-10-03: Restructured every industry slug around a hero-embedded localized project questionnaire, editable proof placeholders, a shared service catalog, the automation calculator, a short project process, and a transformation CTA; removed repeated bottom conversion and generic cross-industry sections.

- 2026-10-03: Aligned animated industry service titles beneath the hero headline, reordered the four Gym titles across all seven languages, added form-pulse behavior to brief CTAs, and added localized calls to action to the architecture and benefits sections.

- 2026-10-03: Restored the animated service-description glass card, standardized every industry hero heading to the localized AI & Automation for <industry> format, and set a shared localized Start the transformation CTA.

- 2026-10-03: Removed the hero form heartbeat animation while keeping smooth CTA scrolling, renamed the architecture CTA to “Discuss your project,” and replaced proof placeholders with capability counts and selected-work wordmarks.
- 2026-10-03: Added MeMyselfI.ai as portfolio project 01 with category filters and a project detail route separating website, web app, mobile, AI, voice, SaaS, design, SEO, AWS deployment and SQA; reserved live-link, logo and gallery upload slots.
- 2026-10-03: Restored the primary featured-work `category` field required by the homepage conversion section while retaining multi-category portfolio filters.
- 2026-10-03: Added the supplied MeMyselfI.ai wordmark, icon and optimized hero artwork to homepage, portfolio cards and the project detail hero.
- 2026-10-03: Replaced MeMyselfI.ai portfolio branding with separate light- and dark-theme wordmarks and symbols, selected through the site's `.dark` class.

- 2026-10-03: Applied owner-requested temporary analytics research mode: no automatic banner, default-on GA4/Clarity with session-only footer opt-out, consistent event/bootstrap gating, localized privacy disclosure and lifecycle regression checks.

- 2026-10-03: Restored the MeMyselfI.ai project hero as its work-card cover and added a click-triggered, repeatable homepage enquiry shake with scroll/focus and reduced-motion support.

- 2026-10-03: Reserved fixed-navbar height in the homepage layout at desktop/mobile breakpoints to prevent the header overlapping the hero and enquiry form.
- 2026-10-29: Reframed the shared homepage SEO title and description around AI agent development, business automation, and US startup buyers to make the search snippet more specific.
- 2026-10-29: Refined homepage and four English service snippets for AI-agent, business-process automation, AI voice-agent and AI receptionist buyer searches; emphasized actual workflows, integrations and human review.
- 2026-10-29: Rewrote homepage and nine English commercial-page title/description/hero combinations for AI agents, agentic AI, AI automation, voice agents, AI receptionists, AI apps, SaaS, custom web apps and SaaS MVP development; used task, integration and delivery language without unverified location or outcome claims.

- 2026-11-18: Prepare static responsive images during build, bypass runtime image optimization, and compress future CMS uploads.

- 2026-11-18: Redesigned the homepage around an interactive automation example, project/service exploration and expandable delivery steps, preserving the hero questionnaire.
- 2026-11-18: Redesigned the homepage around a hands-on routing simulator, selectable project showcase and connected section artwork.

- 2026-11-18: Replaced the boxed simulator with a page-wide, scroll-linked design and case-study routes.

- 2026-11-19: Aligned homepage artwork, section surfaces and interaction states with the Devisgon palette.

- 2026-11-19: Published the HVAC software comparison with precompressed editorial banners.

- 2026-11-19: Added the wireframing and prototyping firm comparison with precompressed banners.

- 2026-11-19: Added the five-platform JavaScript guide and direct contact form anchor.

- 2026-11-19: Added buyer discovery, DemandSphere and analytics automation guides to the blog listing.

- 2026-11-20: Added four sector-specific automation guides with contact-form links.
- 2026-11-26: Added four English service articles to the blog listing.

- 2026-11-27: Added contextual links across guides, service and industry details, and published CMS posts. The full blog directory includes older published posts.
- 2026-11-27: Added five service guides with contextual industry links, precompressed artwork and contact-form CTAs. The AWS and MVP guides use their requested root URLs.
- 2026-12-06: Registered process pricing, security budgeting, procurement, painting and Supabase guides in the listing and related topics with article and breadcrumb schema.
- 2026-12-06: Replaced five guide covers and contact banners with mobile-readable WebP artwork.
- 2026-12-08: Added gym, painter reception, SaaS MVP, DynamoDB and business automation guides to static blog routes, listings and related service and industry topics.

- 2026-12-08: Guides 26–30 use three distinct WebP images each. Include a cover, an in-article hook and a linked closing CTA in each new guide.
- 2026-12-09: Registered five static guides for SaaS MVP services, bookkeeping, property management, bakery manufacturing and mobile integration with three WebPs each and related links.
- 2026-12-11: Added English blog guides 36–40 for Odoo, catering, HVAC, NestJS and accounting, each with three pre-optimised WebPs, a static route and a topic index entry.
- 2026-12-12: Registered articles 41–45 with three optimised WebPs each and inline explanatory figures, including an interactive dashboard cost calculator. Include section-specific diagrams or charts alongside the three standard images where they clarify a workflow, decision or numerical example.
- 2026-12-13: Added English guides 46–50 covering HVAC, electrical, plumbing, mechanic and trade automation, with three WebPs and an explanatory workflow per guide.

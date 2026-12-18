# CLAUDE.md — iSnap Website Development Rules

This file is the working instruction set for Claude Code in the iSnap website repository. Read it fully before inspecting, planning, or changing code. These rules apply to every page, component, API, integration, and refactor.

---

## 1. Project identity and business context

**Brand:** iSnap / iSnap Online  
**Website:** isnap.in / isnap.online  
**Business positioning:** iSnap is a **growth partner for brands and manufacturers**. It helps businesses launch, manage, and grow across Indian and international marketplaces, quick-commerce platforms, and their own D2C/brand stores.

iSnap is **not** a warehouse, marketplace, logistics company, or an e-commerce retailer. Logistics and fulfilment are services coordinated as part of the wider seller-growth offering. Never position iSnap as owning or operating a warehouse unless the project owner explicitly confirms that wording.

The website must quickly communicate this value:

- iSnap helps manufacturers and brands sell across relevant marketplaces and countries.
- It supports the journey from onboarding and catalogue readiness to marketplace operations and ongoing growth.
- It offers a dedicated key account manager and coordinated services.
- It supports marketplace management, quick commerce, global eCommerce, brand stores/D2C, SEO/GEO, digital growth/PPC, photography and content, logistics/fulfilment, CRM/customer support, and B2B/export growth.
- Its in-house **iBOSS (iSnap Business Operating System)** platform brings business operations and performance information together. Describe only capabilities that are confirmed in the project materials or implementation; do not invent product functionality.
 
size of buttons for particular should be same accross all the website
Write from the seller/brand owner's point of view. Emphasise business growth, market access, coordinated execution, visibility, and ongoing management—not warehouses or generic claims about being an AI company.

### Content accuracy

Use the attached website architecture/content reference as the source for the site's information architecture and business topics. It defines the following page sections:
note: Write comments on code only when required any thing which is not understandable. avoid unnecessary comments for every thing.

1. Header/navigation: Services, Global markets, Categories, Account management, iBOSS, Performance, Contact, and a primary growth-call CTA.
2. Hero: global eCommerce growth platform; “Penetrate the Global Internet Market in 10+ Countries, from one Digital Partner.”; concise explanation and primary/secondary CTAs; proof points.
3. Global markets: India marketplaces, India quick commerce, North America, Europe & UK, Middle East, Asia-Pacific, Latin America, and the brand's own store.
4. Services: AI-powered onboarding, marketplace management, quick commerce, global eCommerce selling, brand store & D2C, SEO & GEO optimisation, digital growth & PPC, photography & content, logistics & fulfilment, CRM & customer support, key account management, and B2B & export growth.
5. Key account management: one expert coordinating growth, business development, daily operations, category analytics, country analytics, monthly reviews, and one point of contact.
6. iBOSS: one dashboard, AI catalogue mapping, inventory sync, growth analytics, lead/enquiry tracking, and payment reconciliation. Do not imply that unbuilt features are live.
7. Performance: GMV/growth, ROAS/ad cost, conversion, account health/ratings, sell-through/stock cover, returns/cancellations, and profitability by country/category.
8. How it works: share brand/products; business mapping and catalogue design; go live; launch campaigns and grow; track in iBOSS.
9. Categories: the broad product categories shown in the architecture, presented clearly and without an unnecessarily dense wall of text.
10. Governance: SLAs, monthly business reviews, transparent reporting, and secure data handling—only make claims that the business can substantiate.
11. Client results/testimonials: use verified client names, quotes, logos, and metrics only. Never fabricate case studies, testimonials, customer counts, growth figures, or marketplace outcomes.
12. FAQ: answer common questions about supported platforms, ongoing management, engagement/pricing models, international selling, account management, and launch timelines. Do not promise a fixed turnaround unless approved.
13. Contact/growth-call form: name, phone, email, brand/company, and how iSnap can help; show approved contact details only.
14. Footer: concise brand statement, service/company links, social links, legal links, and approved company/contact information.

Do not blindly copy every line or metric from a visual mock-up. Treat the architecture as the structure and subject matter, then use concise, accurate, approved content. If information is missing or a claim needs confirmation, ask the project owner rather than inventing it.

---

## 2. Design direction and brand system

### Required palette

The site must follow the iSnap logo's simple, recognisable palette:

- **White / warm white:** primary page background and breathing space.
- **Black / near-black:** primary text, strong contrast, and selected dark sections.
- **Lemon green:** brand accent and primary CTA colour, matched as closely as possible to the supplied iSnap logo asset.

Use neutral greys only for secondary text, subtle borders, and disabled states. Do not introduce unrelated accent colours. Do not use multiple competing greens; establish one consistent lemon-green brand token from the logo.

Before styling components, inspect the existing logo and repository assets. Reuse the actual logo and brand assets wherever available. Do not redraw, recolour, distort, or replace the logo without approval.

### Visual principles

- Clean, modern, premium, confident, and business-focused.
- Strong typography hierarchy and clear page rhythm.
- Spacious layouts, readable line lengths, deliberate alignment, and consistent spacing.
- Use a restrained grid, simple cards, subtle borders, and minimal shadows.
- Use lemon green purposefully for CTAs, small highlights, icons, active states, and key data—not as a large decorative wash everywhere.
- Use black sections selectively to create contrast and visual pacing; the whole website must not become a dark site.
- Keep the site responsive and polished on mobile, tablet, laptop, and wide desktop.
- Prefer purposeful visual explanations, diagrams, interface snippets, real product/service imagery, and meaningful metrics over decorative artwork.
- Use motion sparingly. Animations must support comprehension, be subtle, quick, and non-blocking. Respect `prefers-reduced-motion`.
- Maintain accessible colour contrast, visible keyboard focus, semantic HTML, and usable touch targets.

### Strictly avoid

- A generic AI-generated website look.
- Excessive AI-generated images, stock imagery, abstract 3D artwork, floating blobs, random illustrations, or decorative visuals that do not explain the service.
- Heavy 3D effects, glassmorphism, excessive gradients, neon glows, oversized animated backgrounds, and unnecessary parallax.
- Too many colours, inconsistent icon styles, excessive rounded cards, or a card for every sentence.
- Long paragraphs, repeated marketing statements, filler copy, buzzwords, and exaggerated AI claims.
- Replacing meaningful content with a large hero image or a collection of unrelated generated images.
- Overloaded sections, tiny text, cramped layouts, or excessive animation on scroll.

**Image policy:** Do not generate or add images automatically. First check for existing approved assets. Prefer real, relevant brand/product/service photography, authentic team/client imagery (when approved), simple CSS layouts, diagrams, and restrained interface mock-ups. If a new image is genuinely necessary, explain where it will be used and why, then ask for approval before introducing generated or purchased imagery. Never fabricate client logos, people, offices, dashboards, or product screenshots.

---

## 3. Copywriting rules

- Keep content short, specific, and easy to scan.
- A visitor should understand what iSnap does within the first screen.
- Use clear headings, concise supporting sentences, short labels, and meaningful CTAs.
- Explain services in practical business language. Avoid vague phrases such as “revolutionary solutions” or “unlock limitless potential.”
- Do not repeat the same value proposition in every section.
- Use “growth partner for brands and manufacturers” or equivalent accurate language where useful.
- Do not describe iSnap as a warehouse or as a marketplace.
- Do not claim that iSnap owns third-party platforms or controls their approval decisions.
- Do not invent platform partnerships, certifications, client relationships, statistics, testimonials, addresses, phone numbers, pricing, SLAs, or delivery timelines.
- Keep “AI-powered” claims proportionate. Mention AI only where it explains a real capability, such as catalogue mapping or insights, and only to the extent supported by the project.
- Use consistent spelling and naming: **iSnap**, **iBOSS**, **D2C**, **SEO & GEO**, and **key account manager**.
- Keep existing approved copy unless the owner asks for it to be changed. If wording appears inaccurate or inconsistent, flag it before rewriting.

---

## 4. Landing-page reference versus website architecture

Two supplied PDFs have different purposes:

- **Landing-page visual reference:** use only as a reference for selected visual ideas and layout inspiration. It is not the source of truth for the complete website's business positioning or architecture.
- **iSnap website architecture/content reference:** use this for the site's page sections, service categories, navigation, and business context.

Do not reproduce either PDF pixel-for-pixel. Do not copy the older reference's dark-heavy appearance if it conflicts with the required white, black, and lemon-green iSnap brand direction. The final design must feel like one coherent iSnap website.

---

## 5. Technical and repository rules

### Inspect before changing

At the beginning of a task:

1. Read this `CLAUDE.md`.
2. Inspect the repository structure and current Git status.
3. Inspect `package.json`, existing app entry points, routes, shared components, styles, environment configuration, and relevant modules.
4. Identify the existing framework, conventions, and working patterns from the actual code.
5. Reuse existing architecture and dependencies where practical.

Do not assume a folder, package, API, component, or integration exists just because it is described here. Do not replace the current stack or restructure the project without asking.

### Preserve the existing application

- Do not delete, rename, or move existing files unless the task requires it and the owner approves the impact.
- Do not overwrite working code with a fresh scaffold.
- Do not introduce a second styling system, router, state manager, or UI library without approval.
- Do not add dependencies for convenience when the existing stack can do the job.
- Keep environment secrets out of source control. Never print, commit, or expose `.env` values, API keys, passwords, tokens, or credentials.
- Update `.env.example` when new environment variables are required, using placeholders only.
- Keep frontend and backend responsibilities separate and follow the current repository's established structure.
- Reuse shared components and design tokens instead of duplicating them.
- Keep components focused and maintainable. Avoid giant page components containing the entire site.
- Use clear names, consistent formatting, and readable code. Do not add unnecessary abstractions.
- Do not silently change API contracts, database models, authentication, integrations, or deployment configuration.

### Existing backend context

The repository has already been worked on with a backend structure that includes items such as:

- `backend/app.js` and `backend/server.js`
- `backend/config/db.js` and `backend/config/env.js`
- `backend/integrations/n8n/`
- `backend/middlewares/`
- `backend/modules/contacts/`
- `backend/utils/`

A contact module and an n8n integration service have been committed previously. Treat these as existing project work: inspect and preserve them. Do not recreate, remove, or replace them without first understanding their implementation and asking if a breaking change is needed.

The website's lead/contact workflow is intended to capture enquiries and support follow-up (including the planned Google Sheets/n8n workflow). The lead data is for internal business follow-up; it must not be displayed publicly on the website. Confirm the actual integration and environment configuration before changing or claiming that it works.

The broader project context is a MERN-based website. However, the repository's current code is authoritative for exact package versions, implementation details, and folder conventions. Do not migrate databases, frameworks, or deployment platforms unless explicitly requested.

---

## 6. Feature-by-feature and section-by-section development

**This is mandatory. Do not build the entire website in one uncontrolled change.**

Work in small, reviewable units. A unit may be one page section, one feature, one API module, or one integration. Examples:

- `feature/header-navigation`
- `feature/hero-section`
- `feature/global-markets-section`
- `feature/services-section`
- `feature/key-account-management`
- `feature/iboss-section`
- `feature/performance-section`
- `feature/how-it-works-section`
- `feature/categories-section`
- `feature/testimonials-faq`
- `feature/contact-form`
- `feature/footer`
- `feature/contact-api`
- `feature/n8n-leads-integration`

Choose a branch name that describes the actual task. Do not create branches named after a developer. Do not combine unrelated sections/features in one branch. If a task is too small to justify a separate branch, ask the owner before combining it with another task.

### Mandatory work gate — ask before starting the next unit

After completing the current section or feature:

1. Stop coding.
2. Summarise exactly what changed and list the key files.
3. Run the relevant checks and report their actual results.
4. Show the Git status and identify any uncommitted changes.
5. Ask the owner to commit and push the current work.
6. **Do not start another section, feature, refactor, or unrelated task until the owner confirms that the existing changes have been pushed and authorises the next task.**

Use a clear question such as:

> The current section is complete. Please review and push these changes to GitHub. Once you confirm the push is complete, I can start the next section. Would you like me to proceed after that?

If the owner asks for a plan covering multiple sections, provide the plan, but implement only the currently authorised section. Do not interpret a multi-section plan as permission to code all sections at once.

If the current work is incomplete, blocked, or failing checks, explain the issue and ask how the owner wants to proceed. Never move to the next unit just to avoid waiting.

### Git workflow

- `main` is the stable integration branch.
- Start each authorised feature/section from the latest `main`, unless the owner explicitly instructs otherwise.
- Use one descriptive feature branch per authorised unit.
- Never make direct commits or pushes to `main` unless the owner explicitly asks.
- Never force-push, rewrite shared history, reset another developer's work, or delete a branch without explicit approval.
- Do not stage or commit unrelated files.
- Before committing, inspect `git diff` and `git status`.
- Use clear commit messages, for example: `feat: add global markets section`.
- Push the feature branch and let the owner decide/approve when it should be merged into `main`.
- Do not merge, rebase, cherry-pick, or delete branches unless instructed.
- If the working tree contains changes from the owner or another developer, do not overwrite or discard them. Stop and ask.
- If the owner says the work has been pushed, verify the branch/status before beginning the next unit.

Suggested workflow:

```bash
git status
git switch main
git pull origin main
git switch -c feature/<descriptive-feature-name>

# Implement only the authorised feature/section.
# Run checks and inspect the diff.

git status
git diff
git add <only-relevant-files>
git commit -m "feat: <short description>"
git push -u origin feature/<descriptive-feature-name>
```

Do not run the commit/push commands automatically unless the owner has asked you to perform those Git actions. The required default is to ask the owner to push the completed work, then wait for confirmation.

---

## 7. Page and component implementation standards

- Build the page in clearly separated, reusable sections.
- Keep each section's layout, content, and responsive behaviour understandable and maintainable.
- Use shared components for repeated elements such as buttons, section labels, cards, form fields, and navigation.
- Establish central design tokens for colours, typography, spacing, radii, shadows, and content widths.
- Use semantic elements (`header`, `nav`, `main`, `section`, `footer`, headings, lists, and forms) appropriately.
- Maintain a logical heading order. Use one clear page-level `h1`.
- Add descriptive alt text to meaningful images; use empty alt text for purely decorative images.
- Use real links for navigation and buttons for actions.
- Ensure all interactive elements work with keyboard and touch.
- Avoid layout shifts; size media appropriately and lazy-load below-the-fold images where suitable.
- Use responsive images and sensible image sizes. Do not load large assets when a smaller version is sufficient.
- Do not add carousels, sliders, counters, pop-ups, sticky elements, or scroll-triggered effects unless they serve a clear user need.
- Keep forms accessible, validated, and clear about success and error states. Never show a false success message.
- Preserve privacy: only collect the fields needed for the stated enquiry purpose and do not expose submitted lead data in public page output.

---

## 8. Quality checks before handing over a unit

Run the checks supported by the repository and report what was actually run. Depending on the project, this may include:

- Linting.
- Type checking.
- Production build.
- Relevant tests.
- Manual browser checks at desktop and mobile widths.
- Navigation and CTA checks.
- Form validation and API error/success checks.
- Accessibility checks for keyboard focus, labels, contrast, and reduced motion.
- Console/network checks for runtime errors and failed requests.

Do not claim that a test, build, integration, or deployment succeeded unless you ran it and observed success. If a check cannot be run, state why.

At handover, provide:

- What was implemented.
- Files created/modified.
- Design decisions and any assumptions.
- Checks run and their results.
- Known issues or pending owner decisions.
- Git branch and current push status.
- A request for the owner to push/confirm before the next unit begins.

---

## 9. How to communicate with the project owner

- Be concise, clear, and direct.
- Explain important decisions in plain language.
- Ask before making major design, architecture, dependency, data, or scope decisions.
- Ask only the questions needed to unblock the current unit.
- Do not silently fill gaps with invented business information.
- Do not continue into the next section while waiting for review or push confirmation.
- If the owner's request conflicts with these rules, explain the conflict briefly and ask which instruction should take priority.

---

## 10. First action when starting a new Claude Code session

Do not immediately start coding.

1. Read this file.
2. Inspect the current Git branch and working tree.
3. Inspect the current repository structure and relevant implementation.
4. Identify the exact section/feature the owner wants to work on now.
5. If the task is not explicit, ask which single section/feature to start with.
6. If there are existing uncommitted changes, report them and ask the owner what to do; never discard them.
7. Confirm the intended feature branch before implementation.
8. Implement only that authorised unit.
9. At completion, stop and request the owner's push confirmation before starting anything else.

**Highest-priority rule: one authorised section/feature at a time. Finish it, report it, ask the owner to push it, and wait.**

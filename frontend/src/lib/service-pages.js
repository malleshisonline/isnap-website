/*
 * Content of the service pages, keyed by slug (see navigation.js for names and grouping).
 * Source: reference/website-content.md, sections 4 and 5. Headlines, challenges, scope, process steps and
 * deliverables follow that file where it provides them. `highlight` is the part of the headline shown in lime.
 * `drafted` lists the parts the file does not cover: they are written from its facts and need the owner's approval.
 * Rules from the file: no guaranteed approvals, sales, leads, ROAS or ROI; logistics only through 3PL partners;
 * iBOSS is in development (no screenshots, dashboards or login).
 */
const APPROVAL_NOTE = 'Final approval always rests with the respective platform.'

export const servicePages = {
    'marketplace-quick-commerce-ecommerce': {
        layout: { hero: 'routes', challenges: 'list', does: 'card', process: 'track' },
        highlight: '20+ Marketplaces',
        headline: 'Launch Your Brand on 20+ Marketplaces, Without Confusion.',
        intro: 'Marketplace and quick commerce launch, from the first document to daily management.',
        audience: ['Manufacturers entering eCommerce', 'Brands adding more marketplaces', 'Brands preparing for quick commerce'],
        challenges: ['Marketplace account rejection', 'Brand approval delays', 'Incorrect category selection', 'Listings not going live', 'Unclear onboarding requirements'],
        does: ['Marketplace readiness audit', 'Documentation checklist', 'Account setup support', 'Brand approval coordination', 'Category mapping', 'Initial product listing', 'Pricing and inventory setup', 'Go-live quality checks'],
        steps: ['Audit', 'Documents', 'Account', 'Catalog', 'Go-live', 'Manage'],
        deliverables: [
            ['Account setup and onboarding support', 'For each agreed marketplace'],
            ['Live listings', 'Subject to platform approval'],
            ['Launch report', 'Shared through email'],
            ['Quick commerce readiness checklist', 'Documents, barcodes and packs'],
            ['Onboarding status report', 'Progress on each application'],
        ],
        benefits: ['One team for every marketplace', 'Documents checked before you apply', 'A clear status at every stage'],
        faqs: [
            ['Which documents are required?', 'They depend on the marketplace and category. We share a checklist after the readiness audit, so you know what is needed before applying.'],
            ['How long does onboarding take?', 'It depends on your documents and each platform’s review. We follow up on every application and share the status with you.'],
            ['Do you help with brand approval?', 'Yes. We prepare and coordinate the application. The marketplace makes the final decision.'],
            ['Can I launch on several marketplaces together?', 'Yes. We adapt one set of product details to each marketplace and plan the order of launch with you.'],
        ],
        note: APPROVAL_NOTE,
        related: ['catalog-management', 'key-account-management', 'global-selling'],
        drafted: ['benefits', 'faq answers'],
    },

    'catalog-management': {
        layout: { hero: 'split', challenges: 'list', does: 'tiles', process: 'line' },
        highlight: 'Find, Understand and Buy',
        headline: 'Catalogs That Customers Can Find, Understand and Buy.',
        intro: 'Accurate, complete product listings, checked before they are published.',
        audience: ['Brands with incomplete listings', 'Manufacturers with many SKUs', 'Sellers with returns caused by wrong details'],
        challenges: ['Incorrect product titles and attributes', 'Incomplete product information', 'Poor-quality images', 'Missing size and specification details', 'Returns caused by incorrect product information'],
        does: ['SKU master preparation', 'Product title and bullet-point optimisation', 'Attribute and specification mapping', 'Size-chart preparation', 'Keyword optimisation', 'Image and A+ content coordination', 'Listing error correction', 'Final quality checks before publishing'],
        steps: ['Data Collection', 'Cleaning', 'Content Writing', 'Design', 'QC', 'Upload', 'Live Verification'],
        deliverables: [['Catalogue master sheet', 'All SKUs and details in one file'], ['Live listing links', 'For every published product'], ['Quality-check report', 'What was checked and corrected']],
        benefits: ['Products that are easier to find', 'Clear details for buyers', 'One master sheet for every channel'],
        faqs: [
            ['What do you need from us to start?', 'Your product list, specifications, prices and any images you have. We tell you what is missing.'],
            ['Can you correct our existing listings?', 'Yes. We review live listings, correct errors and fill in missing details.'],
            ['Do we need a separate catalog for each marketplace?', 'No. We prepare one master sheet and adapt it to each marketplace’s format.'],
            ['Do you also create product images?', 'Yes, through our Catalog Creatives & Studio service.'],
        ],
        related: ['product-photography-studio', 'marketplace-quick-commerce-ecommerce', 'key-account-management'],
        drafted: ['intro', 'audience', 'benefits', 'faqs'],
    },

    'key-account-management': {
        layout: { hero: 'flip', challenges: 'tiles', does: 'card', process: 'cycle' },
        highlight: 'Managed Professionally',
        headline: 'Daily Marketplace Operations, Managed Professionally.',
        intro: 'One key account manager looks after your accounts, stock, prices, campaigns and reports.',
        audience: ['Brands already live on marketplaces', 'Teams without a marketplace manager', 'Sellers managing several accounts'],
        challenges: ['Price and stock mismatches', 'Uncontrolled advertising expenditure', 'Unreviewed returns and RTO', 'Marketplace account-health issues', 'Lack of regular performance reporting'],
        does: ['Daily account operations', 'Price and inventory monitoring', 'Advertising campaign coordination', 'Offer and promotion planning', 'Returns and RTO reviews', 'Account-health monitoring', 'Weekly and monthly email reports'],
        steps: ['Baseline', 'Plan', 'Execute', 'Monitor', 'Report', 'Improve'],
        deliverables: [['Key Account Management report', 'Weekly and monthly'], ['Action-point tracker', 'What is done and what is next'], ['KPI summary', 'Shared through email']],
        benefits: ['One point of contact', 'Issues noticed early', 'Regular reports with next actions'],
        faqs: [
            ['Will I have one contact person?', 'Yes. Your key account manager is your single contact and coordinates the iSnap teams for your brand.'],
            ['How often will I receive reports?', 'You receive weekly and monthly reports by email, and quick updates on WhatsApp. Once iBOSS launches, you will also see the complete analysis of your business in one place: the work in progress, tasks completed and performance, updated daily.'],
            ['Can you manage accounts we already have?', 'Yes. We start with a baseline review of your current accounts and then agree a plan.'],
            ['Who controls the advertising budget?', 'You approve the budget. We coordinate the campaigns and report on the spend.'],
        ],
        related: ['performance-marketing-automation', 'catalog-management', 'result-as-a-service'],
        drafted: ['intro', 'audience', 'benefits', 'faqs'],
    },

    'global-selling': {
        layout: { hero: 'wide', challenges: 'tiles', does: 'card', process: 'line' },
        highlight: 'to the World',
        headline: 'Sell from India to the World.',
        intro: 'Launch support for Amazon.com, Walmart.com and other suitable international marketplaces.',
        audience: ['Indian manufacturers ready to export', 'Brands already selling well in India', 'Businesses testing a new country'],
        challenges: ['Unclear country eligibility', 'Compliance and document requirements', 'Listings not adapted to local buyers', 'International pricing', 'Coordinating orders across countries'],
        does: ['International account launch support', 'Catalogue localisation', 'International pricing coordination', 'Compliance checklist support', 'Order coordination', 'Key Account Management support'],
        steps: ['Eligibility', 'Compliance', 'Account', 'Localise', 'Launch', 'Manage'],
        extra: {
            title: ['Required before', 'every launch'],
            items: ['Compliance documents for your product', 'Country eligibility', 'Platform approval'],
        },
        deliverables: [['International account and listing launch support', 'For each agreed country'], ['International launch report', 'Status, listings and next steps']],
        benefits: ['One partner for India and abroad', 'Requirements checked first', 'Listings suited to each country'],
        faqs: [
            ['Which countries can I sell in?', 'It depends on your product, its compliance requirements and each marketplace’s rules. We check eligibility before you invest.'],
            ['Do you handle product certification?', 'We share a compliance checklist and coordinate the steps. Certificates are issued by the relevant authorities.'],
            ['Is marketplace approval guaranteed?', 'No. Each platform decides. We help you prepare a complete application.'],
            ['Can you manage the account after launch?', 'Yes. Key account management can continue once your listings are live.'],
        ],
        note: 'Compliance, country eligibility and platform approval are requirements for every international launch.',
        related: ['marketplace-quick-commerce-ecommerce', 'logistics-last-mile-delivery', 'key-account-management'],
        drafted: ['audience', 'challenges', 'steps', 'benefits', 'faqs'],
    },

    'd2c-website-brand-store': {
        layout: { hero: 'wide', challenges: 'photo', does: 'tiles', process: 'track' },
        highlight: 'Built to Sell',
        headline: 'Your Own Online Brand Store, Built to Sell.',
        intro: 'A D2C website that you own, with payments, shipping and analytics set up.',
        audience: ['Brands that sell only on marketplaces', 'Manufacturers starting a D2C brand', 'Businesses with an outdated website'],
        challenges: ['Overdependence on marketplaces', 'Limited control over brand presentation', 'Poor product-page experience', 'Limited customer data and retention opportunities'],
        does: ['D2C website design and development', 'Product-page creation', 'Payment gateway integration', 'Shipping setup', 'Offers and promotional configuration', 'Analytics integration', 'Basic SEO setup', 'Website training and handover'],
        steps: ['Plan', 'Design', 'Build', 'Integrate', 'Test', 'Launch', 'Handover'],
        deliverables: [['Live website', 'Your online brand store'], ['Admin access handover', 'With training for your team'], ['Website launch checklist', 'Checks completed before launch']],
        benefits: ['Control over your brand', 'Direct customer relationships', 'A sales channel you own'],
        faqs: [
            ['Is this an offline store?', 'No. It is an online brand store on your own website.'],
            ['Will we own the website?', 'Yes. We hand over admin access and train your team.'],
            ['Can customers pay online?', 'Yes. We integrate a payment gateway. The provider approves your account.'],
            ['Can we still sell on marketplaces?', 'Yes. Your store works alongside your marketplace channels.'],
        ],
        related: ['performance-marketing-automation', 'product-photography-studio', 'ecommerce-technology-integrations'],
        drafted: ['intro', 'audience', 'steps', 'benefits', 'faqs'],
    },

    'performance-marketing-automation': {
        layout: { hero: 'split', challenges: 'tiles', does: 'card', process: 'cycle' },
        highlight: 'Brings Buyers',
        headline: 'Digital Marketing That Brings Buyers, Not Just Traffic.',
        intro: 'Campaigns planned, managed and measured for your brand.',
        audience: ['Brands with rising advertising costs', 'New brands that need visibility', 'D2C stores that need qualified visitors'],
        challenges: ['Traffic that does not convert', 'Advertising spend without clear reporting', 'Campaigns without a plan', 'Few repeat customers'],
        does: ['Digital presence audit', 'Campaign strategy and planning', 'Creative development coordination', 'Advertising campaign management', 'Landing-page recommendations', 'Performance monitoring', 'Weekly performance reports'],
        steps: ['Audit', 'Strategy', 'Creatives', 'Launch', 'Monitor', 'Report'],
        extra: {
            title: ['Eight', 'marketing capabilities'],
            items: ['Search Engine Optimisation (SEO)', 'Social Media Marketing', 'Paid Advertising and Performance Marketing', 'Content Marketing', 'Email and WhatsApp Marketing', 'Analytics and Measurement', 'Growth and Customer Retention', 'Marketing Strategy and Planning'],
        },
        deliverables: [['Campaign calendar', 'What runs and when'], ['Advertising performance report', 'Spend and results, every week'], ['Next-action plan', 'What we improve next']],
        benefits: ['Clear view of your spend', 'Campaigns linked to a plan', 'Weekly improvements'],
        faqs: [
            ['Do you guarantee sales or ROAS?', 'No. Results depend on your product, price, budget and market. We report performance openly and improve it each week.'],
            ['Who pays for the advertising?', 'The advertising budget is yours, and you approve it before campaigns start.'],
            ['Which channels do you use?', 'Search, social media, marketplaces, email and WhatsApp. We choose them after the audit.'],
            ['How often will we see results?', 'You receive a performance report every week with the next actions.'],
        ],
        note: 'We do not guarantee sales, leads, ROAS or revenue.',
        related: ['d2c-website-brand-store', 'product-photography-studio', 'key-account-management'],
        drafted: ['intro', 'audience', 'challenges', 'steps', 'benefits', 'faqs'],
    },

    'product-photography-studio': {
        layout: { hero: 'wide', challenges: 'photo', does: 'card', process: 'line' },
        highlight: 'Build Trust',
        headline: 'Product Images and A+ Content That Build Trust.',
        intro: 'Images, infographics, A+ modules and short videos that explain your product clearly.',
        audience: ['Brands launching new products', 'Sellers with weak or inconsistent images', 'Brands that need A+ content'],
        challenges: ['Dull or inconsistent product images', 'Poor product-use communication', 'Lack of size and feature clarity', 'Weak product presentation', 'Low customer confidence'],
        does: ['White-background product images', 'Lifestyle creatives', 'Product infographics', 'Feature and comparison charts', 'Marketplace A+ modules', 'Short product videos', 'Brand storytelling content'],
        steps: ['Brief', 'Plan', 'Shoot', 'Design', 'Review', 'Deliver'],
        deliverables: [['Product image set', 'Ready for your listings'], ['A+ content', 'Modules for eligible marketplaces'], ['Final creative files', 'For your own use']],
        benefits: ['A consistent look everywhere', 'Features buyers understand quickly', 'Content you can reuse'],
        faqs: [
            ['Do we need to send our products?', 'For new photography, yes. We confirm the products and quantity in the brief.'],
            ['Can you use our existing photos?', 'Yes, if the quality is suitable. We can improve them and add infographics.'],
            ['Is A+ content available on every marketplace?', 'No. It depends on the marketplace and your brand’s eligibility there.'],
            ['Can we use the files on our own website?', 'Yes. You receive the final creative files.'],
        ],
        related: ['catalog-management', 'd2c-website-brand-store', 'performance-marketing-automation'],
        drafted: ['intro', 'audience', 'steps', 'benefits', 'faqs'],
    },

    'logistics-last-mile-delivery': {
        layout: { hero: 'flip', challenges: 'list', does: 'tiles', process: 'track' },
        highlight: '3PL Partners',
        headline: 'Pickup to Delivery, Coordinated Through 3PL Partners.',
        intro: 'Your shipments, returns and delivery updates, coordinated by one team.',
        audience: ['Sellers shipping their own orders', 'D2C brands with COD orders', 'Brands facing high RTO'],
        challenges: ['High shipping costs', 'Return-to-origin (RTO)', 'Delivery delays', 'Shipment tracking issues', 'Returns and replacement coordination'],
        does: ['Third-party logistics partner coordination', 'Discounted shipping rates, subject to partner availability', 'Pickup and delivery tracking support', 'COD and RTO monitoring', 'Returns coordination', 'Shipment-status follow-up'],
        steps: ['Requirement', 'Partner match', 'Pickup', 'Tracking', 'Delivery', 'Returns'],
        deliverables: [['Shipment-status updates', 'On active shipments'], ['RTO and returns report', 'Reasons and patterns to act on']],
        benefits: ['One team to follow up', 'Better view of RTO and returns', 'Access to partner rates'],
        faqs: [
            ['Does iSnap own delivery vehicles or warehouses?', 'No. Deliveries are managed through third-party logistics (3PL) partners.'],
            ['Are discounted rates available everywhere?', 'They depend on partner availability, location, weight and volume.'],
            ['Can you help reduce RTO?', 'We monitor COD and RTO orders, report the reasons and suggest actions. A fixed reduction cannot be promised.'],
            ['Do you handle returns?', 'Yes. We coordinate returns and replacements with the logistics partner.'],
        ],
        note: 'Logistics are managed through 3PL partners. iSnap does not own delivery fleets or warehouses.',
        related: ['key-account-management', 'd2c-website-brand-store', 'global-selling'],
        drafted: ['intro', 'audience', 'steps', 'benefits', 'faqs'],
    },

    // The reference has no section for this service; only its name was agreed. The scope below uses integrations
    // already mentioned elsewhere in the approved content (payments, shipping, analytics).
    'ecommerce-technology-integrations': {
        layout: { hero: 'split', challenges: 'tiles', does: 'tiles', process: 'line' },
        highlight: 'Systems',
        headline: 'Connect the Systems Behind Your Online Business.',
        intro: 'Payments, shipping and analytics, connected to your online sales.',
        audience: ['Brands using separate tools', 'D2C stores adding payments or shipping', 'Teams entering the same data twice'],
        challenges: ['Stock and sales out of sync', 'Repeated manual data entry', 'Tools that do not work together', 'No clear view of store data'],
        does: ['Current system review', 'Payment gateway integration', 'Shipping integration', 'Analytics integration', 'Go-live checks', 'Testing and team handover'],
        steps: ['Review', 'Plan', 'Connect', 'Test', 'Go-live', 'Support'],
        deliverables: [['Integration plan', 'Systems and data to connect'], ['Tested integrations', 'Checked before go-live'], ['Handover notes', 'For your team']],
        benefits: ['Less manual work', 'Fewer disconnected tools', 'One team for setup and testing'],
        faqs: [
            ['Which integrations do you set up?', 'Payment gateways, shipping and analytics for your online store. We confirm what you need in the first review.'],
            ['Do we need to replace our current tools?', 'Not always. We review what you use and connect it where the tool allows it.'],
            ['Is this the same as iBOSS?', 'No. This service connects the tools you use today. iBOSS is our own platform, now in development.'],
            ['Who provides the third-party accounts?', 'The accounts stay in your name. Each provider’s fees and approval rules apply.'],
        ],
        related: ['d2c-website-brand-store', 'iboss-technology-analytics', 'logistics-last-mile-delivery'],
        drafted: ['everything'],
    },

    'iboss-technology-analytics': {
        layout: { hero: 'wide', challenges: 'tiles', does: 'tiles', process: 'track' },
        highlight: 'iSnap Business Operating System',
        headline: 'iBOSS – iSnap Business Operating System.',
        intro: 'One system to track your online business end to end.',
        status: 'In development. Target launch: November 2027',
        audience: ['Brands selling on several channels', 'Manufacturers who want one view', 'Teams tracking work in many sheets'],
        challenges: ['Data spread across marketplaces', 'Manual tracking and reporting', 'Late notice of price or stock issues', 'Payments that are hard to reconcile'],
        doesTitle: ['Planned', 'features'],
        does: ['Marketplace onboarding tracker', 'Catalogue status tracking', 'Order and return tracking', 'Price and inventory alerts', 'Advertising and sales analytics', 'Payment reconciliation', 'Task and SLA management', 'Business performance reports'],
        stepsTitle: ['How we work', 'today'],
        steps: ['We manage operations', 'We track progress', 'We prepare reports', 'We email them to you'],
        stepsText: 'Our team manages and tracks this work for you today. iBOSS is being developed to bring it into one place, with daily progress you can follow yourself.',
        deliverablesTitle: ['What you receive', 'today'],
        deliverables: [['Business reports', 'Prepared by our team and sent by email']],
        benefitsTitle: ['What it is', 'designed for'],
        benefits: ['One place to follow your business', 'Less manual tracking', 'Earlier alerts'],
        faqs: [
            ['Can I use iBOSS now?', 'No. It is in development, with a target launch of November 2027.'],
            ['Can I see a demo?', 'Not yet. Register your interest and we will contact you when there is something to show.'],
            ['How do I get reports until then?', 'Your key account manager shares weekly and monthly reports by email, and quick updates on WhatsApp. Once iBOSS launches, you will be able to follow work, progress and performance daily in one place.'],
            ['Will the planned features change?', 'They may. The list shows what we are planning and can change during development.'],
        ],
        ctaLabel: 'Register Your Interest',
        ctaTitle: ['Interested', 'in iBOSS?'],
        related: ['ecommerce-technology-integrations', 'key-account-management', 'result-as-a-service'],
        drafted: ['audience', 'challenges', 'benefits', 'faqs'],
    },

    'result-as-a-service': {
        layout: { hero: 'flip', challenges: 'tiles', does: 'card', process: 'cycle' },
        highlight: 'Business Results',
        headline: 'Don’t Just Buy a Service. Focus on Business Results.',
        intro: 'An execution-led, KPI-oriented way to manage your online business.',
        audience: ['Brands that want accountable execution', 'Businesses with several online channels', 'Owners who review progress by numbers'],
        challenges: ['Many services but no shared goal', 'Activity without measurable progress', 'No baseline to compare against', 'No clear next action'],
        does: ['Record your starting baseline', 'Find the gaps', 'Agree an action plan', 'Execute across services', 'Report on agreed KPIs', 'Improve in regular cycles'],
        steps: ['Baseline', 'Gap Analysis', 'Action Plan', 'Execution', 'KPI Reporting', 'Improvement Cycle'],
        extra: {
            title: ['What we', 'measure'],
            items: ['Listings successfully published', 'Conversion-rate movement', 'Order growth', 'Return and cancellation trends', 'Advertising efficiency and ROAS direction', 'Revenue growth direction', 'Operational performance'],
        },
        deliverables: [['Structured 200-day growth-plan framework', 'A structured plan for your brand'], ['Monthly business performance report', 'Progress on agreed KPIs'], ['Improvement and action plan', 'What changes next']],
        benefits: ['Work linked to agreed KPIs', 'Progress reviewed every month', 'One plan across services'],
        faqs: [
            ['Do you guarantee results?', 'No. RaaS is a result-oriented way of working. Targets guide the work, but they are not guaranteed outcomes.'],
            ['What is the difference between a target and a guarantee?', 'A target is a goal we plan and measure against. A guarantee is a promised outcome, which we do not offer.'],
            ['Which KPIs will you track?', 'We agree them with you after the baseline review.'],
            ['Which services are included?', 'It depends on the gaps we find. The action plan lists the services your brand needs.'],
        ],
        note: 'RaaS is not a promise of fixed sales, revenue or ROI.',
        related: ['key-account-management', 'performance-marketing-automation', 'marketplace-quick-commerce-ecommerce'],
        drafted: ['audience', 'challenges', 'benefits', 'faqs'],
    },
}

/*
 * The four marketplace routes, keyed by `<market>/<model>` as in their URL. The reference names them but has no
 * separate text for them: everything here is drafted from its marketplace, quick commerce and global selling sections.
 */
export const marketPages = {
    'national/b2b-ecommerce': {
        market: 'National', model: 'B2B eCommerce',
        layout: { challenges: 'list', does: 'card', process: 'line' },
        intro: 'Sell in bulk to retailers, distributors and other business buyers across India.',
        audience: ['Manufacturers selling by the case', 'Wholesalers moving online', 'Brands looking for retailers and distributors'],
        challenges: ['Prices that change with quantity', 'Minimum order quantities', 'Products listed only for retail buyers', 'Tax and business documents'],
        does: ['B2B readiness audit', 'Business account setup support', 'Bulk catalog and case-pack details', 'Quantity-based price setup', 'Minimum order setup', 'Enquiry and order coordination'],
        steps: ['Audit', 'Documents', 'Bulk catalog', 'Price slabs', 'Go-live', 'Manage'],
        deliverables: [['B2B account setup support', 'For each agreed platform'], ['Bulk product catalog', 'With pack sizes and quantities'], ['Launch report', 'Shared through email']],
        benefits: ['Reach business buyers across India', 'Prices set for each quantity', 'One team for launch and daily work'],
        faqs: [
            ['How is this different from normal eCommerce?', 'Your buyer is a business. Orders are larger, and prices depend on quantity, so the catalog is built around cases and packs.'],
            ['Can I set a minimum order quantity?', 'Yes, where the platform supports it. We set it up with your quantity prices.'],
            ['Can I sell B2B and to shoppers as well?', 'Yes. We keep separate prices and pack sizes for each.'],
            ['Which documents are required?', 'They depend on the platform and category. We share a checklist after the audit.'],
        ],
        note: APPROVAL_NOTE,
    },
    'national/b2c-quick-commerce': {
        market: 'National', model: 'B2C Quick Commerce',
        layout: { challenges: 'list', does: 'tiles', process: 'track' },
        intro: 'Quick Commerce Readiness for Blinkit, Zepto and Instamart.',
        audience: ['Food, grocery and daily-use brands', 'Brands with small, fast-moving packs', 'Sellers new to quick commerce'],
        challenges: ['Unclear platform onboarding requirements', 'Barcode and label readiness', 'Product-pack suitability', 'Inventory and margin planning', 'Platform-specific listing requirements'],
        does: ['Category suitability assessment', 'Document and barcode readiness', 'Pack-size recommendations', 'Inventory planning', 'Onboarding support', 'Product listing content'],
        steps: ['Category check', 'Barcodes', 'Pack size', 'Stock plan', 'Onboarding', 'Listing'],
        deliverables: [['Quick-commerce readiness checklist', 'Documents, barcodes and packs'], ['Onboarding status report', 'Progress on each application']],
        benefits: ['Know if your product fits first', 'Packs and barcodes ready before you apply', 'Stock planned around margins'],
        faqs: [
            ['Is onboarding guaranteed?', 'No. Blinkit, Zepto and Instamart make the final decision. We prepare your brand and follow up on the application.'],
            ['Which products suit quick commerce?', 'Usually small, everyday products that people need soon. We assess your category first.'],
            ['Do I need barcodes?', 'Yes. Barcode and label readiness is part of our checklist.'],
            ['How is it different from selling on Amazon or Flipkart?', 'Quick commerce stores hold fewer products close to the customer, so pack size and stock planning matter more.'],
        ],
        note: 'Onboarding is not guaranteed. Final approval rests with the respective platforms.',
    },
    'international/b2b-ecommerce': {
        market: 'International', model: 'B2B eCommerce',
        layout: { challenges: 'list', does: 'tiles', process: 'line' },
        intro: 'Take bulk orders from importers, distributors and business buyers outside India.',
        audience: ['Manufacturers ready to export', 'Exporters adding online channels', 'Brands looking for overseas distributors'],
        challenges: ['Country eligibility', 'Compliance documents', 'Catalog not written for overseas buyers', 'Export pricing', 'Coordinating large orders'],
        does: ['Target country and category check', 'Compliance checklist support', 'Catalogue localisation', 'International pricing coordination', 'Order and shipping coordination', 'International account launch support'],
        steps: ['Country check', 'Compliance', 'Export catalog', 'Pricing', 'Launch', 'Bulk orders'],
        deliverables: [['Export-ready catalog', 'Localised for the target country'], ['Compliance checklist', 'Documents to arrange'], ['International launch report', 'Status, listings and next steps']],
        benefits: ['Requirements known before you invest', 'A catalog overseas buyers understand', 'One team from India to the buyer'],
        faqs: [
            ['Which countries can I export to?', 'It depends on your product and each country’s rules. We check eligibility before launch.'],
            ['Who arranges the export documents?', 'You hold the licences and certificates. We share the checklist and coordinate the steps.'],
            ['Can I start with one country?', 'Yes. Most launches are easier to manage one country at a time.'],
            ['Do you ship the goods?', 'Shipping is coordinated through third-party logistics (3PL) partners.'],
        ],
        note: 'Compliance, country eligibility and platform approval are requirements for every international launch.',
    },
    'international/b2c-quick-commerce': {
        market: 'International', model: 'B2C Quick Commerce',
        layout: { challenges: 'list', does: 'card', process: 'cycle' },
        intro: 'Check whether fast-delivery platforms abroad suit your product, country by country.',
        audience: ['Brands already selling abroad', 'Food and daily-use brands with overseas demand', 'Brands with stock in the target country'],
        challenges: ['Few platforms, different in each country', 'Local stock is needed', 'Local labels and barcodes', 'Food and product rules'],
        does: ['Platform availability check', 'Category suitability assessment', 'Label and barcode checklist', 'Pack-size recommendations', 'Local stock planning', 'Onboarding support where available'],
        steps: ['Choose country', 'Find platform', 'Check category', 'Labels', 'Local stock', 'Apply'],
        deliverables: [['Country and platform assessment', 'Whether it is suitable, and why'], ['Readiness checklist', 'Labels, barcodes and packs'], ['Onboarding status report', 'Where a platform is available']],
        benefits: ['A clear yes or no before you spend', 'Local requirements listed', 'A plan for each country'],
        faqs: [
            ['Is quick commerce available in every country?', 'No. We first check whether a suitable platform operates in your target country and accepts your category.'],
            ['Can orders be delivered from India in minutes?', 'No. Quick commerce needs stock inside the target country.'],
            ['What if there is no suitable platform?', 'We tell you, and suggest other international marketplaces where your product may fit.'],
            ['Is onboarding guaranteed?', 'No. The platform makes the final decision.'],
        ],
        note: 'Availability depends on the country, the platform and your category.',
    },
}

// How the two models differ, shown on the main marketplace page.
export const modelComparison = {
    columns: ['B2B eCommerce', 'B2C Quick Commerce'],
    rows: [
        ['Who buys', 'Retailers, distributors and businesses', 'Shoppers at home'],
        ['Order size', 'Cases and bulk quantities', 'One or a few items'],
        ['Delivery', 'Planned shipments', 'Fast, from nearby stock'],
        ['What matters most', 'Quantity prices and documents', 'Pack size, barcodes and stock'],
    ],
}

// Earlier service URLs, sent to their current page.
export const oldServiceSlugs = {
    'marketplace-management': 'marketplace-quick-commerce-ecommerce',
    'brand-store': 'd2c-website-brand-store',
    'digital-marketing': 'performance-marketing-automation',
    'photography-content': 'product-photography-studio',
    logistics: 'logistics-last-mile-delivery',
}

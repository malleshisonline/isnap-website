/**
 * @typedef {Object} Solution
 * @property {string} slug
 * @property {string} name
 * @property {string} tagline
 * @property {string} intro
 * @property {string} problem
 * @property {{ title: string; text: string }[]} steps
 * @property {string[]} includes
 * @property {{ value: string; label: string }[]} stats
 */

/** @type {Solution[]} */
export const solutions = [
  {
    slug: "marketplace-launch",
    name: "Marketplace Launch",
    tagline: "Go live on India's biggest marketplaces — fast.",
    intro: "We take your brand from zero to live on Amazon, Flipkart, Meesho, JioMart and more, handling registration, compliance and the first listings for you.",
    problem: "Seller registration, GST, brand approvals and category gating slow most brands down for weeks. We remove every blocker.",
    steps: [
      { title: "Discovery call", text: "We understand your products, margins and target channels." },
      { title: "Account setup", text: "Seller accounts, GST, bank and brand registry — done for you." },
      { title: "First listings", text: "Optimised titles, images and pricing for your hero products." },
      { title: "Go live", text: "Your store opens with ads and inventory ready on day one." },
    ],
    includes: ["Seller account registration", "Brand registry & approvals", "Category ungating", "Launch pricing strategy", "Initial ad setup"],
    stats: [{ value: "48h", label: "to kick-off" }, { value: "8+", label: "channels" }, { value: "1", label: "team for all" }],
  },
  {
    slug: "catalogue-listing",
    name: "Catalogue & Listing",
    tagline: "Listings that get found — and get bought.",
    intro: "From product photography to SEO-rich titles and A+ content, we build catalogues that rank higher and convert better on every marketplace.",
    problem: "Weak titles, poor images and wrong attributes bury products deep in search. Great catalogue work fixes that.",
    steps: [
      { title: "Audit", text: "We review every SKU for gaps in content, images and attributes." },
      { title: "Shoot & write", text: "Studio images, infographics and keyword-rich copy." },
      { title: "Upload", text: "Bulk listing with correct categories and variations." },
      { title: "Optimise", text: "Ongoing tweaks based on search rank and conversion." },
    ],
    includes: ["Product photography", "Keyword research & SEO", "A+ / enhanced content", "Bulk catalogue uploads", "Variation & attribute mapping"],
    stats: [{ value: "10k+", label: "SKUs listed" }, { value: "A+", label: "content" }, { value: "24/7", label: "monitoring" }],
  },
  {
    slug: "kam",
    name: "KAM",
    tagline: "A dedicated Key Account Manager for your brand.",
    intro: "One person who knows your business inside out — tracking performance, solving issues and planning growth across every channel.",
    problem: "Juggling many marketplaces alone means missed cases, slow fixes and lost sales. A KAM keeps everything moving.",
    steps: [
      { title: "Get assigned", text: "A KAM is matched to your category and goals." },
      { title: "Weekly reviews", text: "Sales, stock and ad performance — explained simply." },
      { title: "Issue handling", text: "Cases, claims and account health managed for you." },
      { title: "Growth plans", text: "Sale events, new SKUs and channel expansion." },
    ],
    includes: ["Single point of contact", "Weekly performance reports", "Account health monitoring", "Sale event planning", "Marketplace case handling"],
    stats: [{ value: "1:1", label: "dedicated" }, { value: "Weekly", label: "reviews" }, { value: "Fast", label: "resolutions" }],
  },
  {
    slug: "d2c-websites",
    name: "eCommerce / D2C Websites",
    tagline: "Your own store. Your own customers.",
    intro: "We design and build fast, beautiful D2C websites on Shopify and custom stacks — with payments, shipping and marketing built in.",
    problem: "Marketplaces own the customer relationship. A D2C store lets you build your brand and keep more margin.",
    steps: [
      { title: "Brand & plan", text: "Look, feel and structure designed around your products." },
      { title: "Build", text: "Mobile-first store with payments and shipping connected." },
      { title: "Launch", text: "Testing, tracking and a smooth go-live." },
      { title: "Grow", text: "Conversion tuning, email flows and performance ads." },
    ],
    includes: ["Shopify & custom builds", "Payment gateway setup", "Shipping integrations", "Analytics & tracking", "SEO foundations"],
    stats: [{ value: "Mobile", label: "first" }, { value: "Fast", label: "load times" }, { value: "100%", label: "your brand" }],
  },
  {
    slug: "marketplace-development",
    name: "Marketplace Development",
    tagline: "Scale what's already selling.",
    intro: "For brands already live, we grow revenue with smarter pricing, better ads, wider assortments and stronger account health.",
    problem: "Many sellers plateau after launch. Growth needs data, constant optimisation and a clear plan.",
    steps: [
      { title: "Deep audit", text: "Find leaks in pricing, ads, stock and content." },
      { title: "Fix & optimise", text: "Quick wins applied within the first weeks." },
      { title: "Expand", text: "New SKUs, categories and channels." },
      { title: "Report", text: "Clear monthly reporting on growth." },
    ],
    includes: ["Account audits", "Pricing & Buy Box strategy", "Assortment expansion", "Review & rating management", "Monthly growth reports"],
    stats: [{ value: "3x", label: "growth target" }, { value: "Monthly", label: "reports" }, { value: "Data", label: "driven" }],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    tagline: "Ads that pay for themselves.",
    intro: "Marketplace ads, Meta, Google and influencer campaigns — planned and managed to bring profitable sales, not just clicks.",
    problem: "Ad spend without strategy burns money. We focus every rupee on return.",
    steps: [
      { title: "Strategy", text: "Goals, budgets and channels set together." },
      { title: "Creatives", text: "Scroll-stopping images, videos and copy." },
      { title: "Launch", text: "Campaigns live across marketplaces and social." },
      { title: "Optimise", text: "Daily bid and budget tuning for return." },
    ],
    includes: ["Amazon & Flipkart ads", "Meta & Google ads", "Influencer campaigns", "Creative production", "ROAS reporting"],
    stats: [{ value: "4.2x", label: "avg. return*" }, { value: "Daily", label: "optimisation" }, { value: "All", label: "channels" }],
  },
  {
    slug: "logistics",
    name: "Logistics",
    tagline: "From warehouse to doorstep — handled.",
    intro: "Warehousing, FBA/FBF prep, shipping partners and returns — we keep your orders moving and customers happy.",
    problem: "Late shipping and stock-outs hurt rankings and reviews. Reliable logistics protects your growth.",
    steps: [
      { title: "Plan stock", text: "Forecast demand across channels and warehouses." },
      { title: "Prep & ship", text: "Labelling, packing and inbound shipments." },
      { title: "Deliver", text: "Best-fit courier partners for every order." },
      { title: "Returns", text: "Smooth returns and claim recovery." },
    ],
    includes: ["Warehousing support", "FBA / FBF inbound prep", "Courier partner setup", "Returns management", "Inventory forecasting"],
    stats: [{ value: "Pan-India", label: "delivery" }, { value: "On-time", label: "dispatch" }, { value: "Fewer", label: "returns" }],
  },
];

export const getSolution = (slug) => solutions.find((s) => s.slug === slug);

export const serviceNavigation = [
  { name: "Marketplace", children: [
    { name: "Business Launch", slug: "marketplace-launch" },
    { name: "Catalogue Listing", slug: "catalogue-listing" },
    { name: "KAM", slug: "kam" },
  ] },
  { name: "D2C Websites", slug: "d2c-websites" },
  { name: "Digital Marketing", slug: "digital-marketing" },
  { name: "Logistics", slug: "logistics" },
  { name: "Photography / Video Creation", slug: "photography-video-creation" },
] ;

solutions.push({
  slug: "photography-video-creation",
  name: "Photography / Video Creation",
  tagline: "Show your products at their best.",
  intro: "Product photography and video creation for marketplace listings, your D2C store and digital campaigns.",
  problem: "Customers need to see the details before they buy. Clear images and useful videos help them understand your products.",
  steps: [
    { title: "Plan", text: "Agree on your products, channels and creative brief." },
    { title: "Create", text: "Photograph your products and film their key features and uses." },
    { title: "Edit", text: "Prepare images and videos for the formats your channels need." },
    { title: "Deliver", text: "Review the final assets together and prepare them for publishing." },
  ],
  includes: ["Product photography", "Product demonstration videos", "Lifestyle imagery", "Image and video editing", "Marketplace and campaign formats"],
  stats: [],
});

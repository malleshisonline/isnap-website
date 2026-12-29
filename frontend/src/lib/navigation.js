const MARKETPLACE_SLUG = 'marketplace-quick-commerce-ecommerce'

const market = (name) => {
    const base = `/services/${MARKETPLACE_SLUG}/${name.toLowerCase()}`
    return {
        name,
        links: [
            { name: 'B2B eCommerce', title: `${name} B2B eCommerce`, to: `${base}/b2b-ecommerce` },
            { name: 'B2C Quick Commerce', title: `${name} B2C Quick Commerce`, to: `${base}/b2c-quick-commerce` },
        ],
    }
}

// Names and grouping from reference/iSnap_Service_Website_discussed_pointsFinal.pdf.
// Each service has its own page under /services/<slug>; `markets` is the nested tree in the menu, each with its own page.
const groups = [
    {
        name: 'Marketplace Services',
        services: [
            { name: 'Marketplace Quick Commerce & eCommerce', slug: MARKETPLACE_SLUG, markets: [market('National'), market('International')] },
            { name: 'Catalog Management', slug: 'catalog-management' },
            { name: 'Key Account Management', slug: 'key-account-management' },
            { name: 'Global Selling / International Commerce', slug: 'global-selling' },
        ],
    },
    {
        name: 'Brand Store & Marketing',
        services: [
            { name: 'D2C Website & Brand Store Development', slug: 'd2c-website-brand-store' },
            { name: 'Performance Marketing & Automation', slug: 'performance-marketing-automation' },
            { name: 'Catalog Creatives & Studio', slug: 'product-photography-studio' },
        ],
    },
    {
        name: 'Operations & Growth',
        services: [
            { name: 'eCommerce Logistics & Last-Mile Delivery', slug: 'logistics-last-mile-delivery' },
            { name: 'eCommerce Technology & Integrations', slug: 'ecommerce-technology-integrations' },
            { name: 'iBOSS Technology & Analytics', slug: 'iboss-technology-analytics', inDevelopment: true },
            { name: 'RaaS – Result as a Service', slug: 'result-as-a-service' },
        ],
    },
]

// All 11 services in order.
export const services = groups
    .flatMap((group) => group.services)
    .map((service) => ({ ...service, to: `/services/${service.slug}` }))

export const serviceGroups = groups.map((group) => ({
    name: group.name,
    services: group.services.map(({ slug }) => services.find((service) => service.slug === slug)),
}))

// section: id of a Home section, so a repeat click scrolls to it again.
export const mainLinks = [
    { label: 'Global markets', to: '/#global-markets', section: 'global-markets' },
    { label: 'Categories', to: '/categories' },
    { label: 'iBOSS', to: '/#iboss', section: 'iboss' },
    { label: 'How we work', to: '/how-we-work' },
    { label: 'About us', to: '/about' },
    { label: 'Blogs', to: '/blog' },
]

export const companyLinks = [
    { name: 'About us', to: '/about' },
    { name: 'Careers', to: '/careers' },
    { name: 'News & updates', to: '/news' },
    { name: 'Contact', to: '/contact' },
]

export const exploreLinks = [
    { name: 'Home', to: '/' },
    { name: 'Marketplaces', to: '/marketplaces' },
    { name: 'iBOSS', to: '/#iboss' },
    { name: 'How we work', to: '/how-we-work' },
    { name: 'Blogs', to: '/blog' },
]

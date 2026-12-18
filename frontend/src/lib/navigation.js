import { Camera, Megaphone, MonitorSmartphone, Store, Truck } from 'lucide-react'

// Service pages from fixes.md (C3). Each has its own page under /services/<slug>.
export const services = [
    {
        name: 'Marketplace management',
        slug: 'marketplace-management',
        description: 'eCommerce & quick commerce · India & international · B2B & B2C',
        icon: Store,
    },
    { name: 'Brand store', slug: 'brand-store', icon: MonitorSmartphone },
    { name: 'Digital marketing', slug: 'digital-marketing', icon: Megaphone },
    { name: 'Photography & content', slug: 'photography-content', icon: Camera },
    { name: 'Logistics', slug: 'logistics', icon: Truck },
].map((service) => ({ ...service, to: `/services/${service.slug}` }))

// section: id of a Home section, so a repeat click scrolls to it again.
export const mainLinks = [
    { label: 'Global markets', to: '/#global-markets', section: 'global-markets' },
    { label: 'Categories', to: '/#categories', section: 'categories' },
    { label: 'iBOSS', to: '/#iboss', section: 'iboss' },
    { label: 'Performance', to: '/#performance', section: 'performance' },
    { label: 'How we work', to: '/how-we-work' },
    { label: 'Case studies', to: '/case-studies' },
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
    { name: 'Case studies', to: '/case-studies' },
]

import { contactDetails } from '@/lib/Contact'

export const SITE_URL = 'https://www.isnap.in'
export const DEFAULT_IMAGE = '/og-image.jpg'

// Filled while a page is pre-built (scripts/prerender.mjs), then written into that page's <head>.
let head = {}
export const resetHead = () => { head = {} }
export const readHead = () => head
export const collectHead = (values) => { if (import.meta.env.SSR) Object.assign(head, values) }

const ORGANIZATION_ID = `${SITE_URL}/#organization`

const organization = {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'iSnap',
    legalName: contactDetails.company,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/isnap-logo.webp`,
    description: 'Technology-enabled IT and eCommerce development company, and growth partner for manufacturers and brands.',
    foundingDate: '2024',
    founder: { '@type': 'Person', name: 'Mallesh Chirra', jobTitle: 'Founder & CEO' },
    email: contactDetails.email,
    telephone: contactDetails.phoneHref.replace('tel:', ''),
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'HiTech City, Plot no. 90/3, Phase 3, Kavurihills, Madhapur',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        postalCode: '500081',
        addressCountry: 'IN',
    },
    sameAs: [contactDetails.linkedinHref, 'https://www.instagram.com/isnaponline'],
}

// schema.org data for search engines and AI tools. Only facts that are also visible on the site.
export const pageSchema = ({ url, title, description, image, type, name, faqs }) => {
    const graph = [
        organization,
        { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'iSnap', publisher: { '@id': ORGANIZATION_ID } },
        { '@type': 'WebPage', '@id': url, url, name: title, description, isPartOf: { '@id': `${SITE_URL}/#website` } },
    ]
    if (type === 'service') graph.push({ '@type': 'Service', name, description, url, provider: { '@id': ORGANIZATION_ID } })
    if (type === 'article') graph.push({ '@type': 'BlogPosting', headline: name, description, image, url, mainEntityOfPage: url, author: { '@id': ORGANIZATION_ID }, publisher: { '@id': ORGANIZATION_ID } })
    if (url !== `${SITE_URL}/`) {
        graph.push({
            '@type': 'BreadcrumbList',
            itemListElement: [['Home', `${SITE_URL}/`], [title.split(' | ')[0], url]].map(([label, item], index) => ({ '@type': 'ListItem', position: index + 1, name: label, item })),
        })
    }
    if (faqs?.length) {
        graph.push({
            '@type': 'FAQPage',
            mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
        })
    }
    return { '@context': 'https://schema.org', '@graph': graph }
}

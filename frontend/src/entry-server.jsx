/* eslint-disable react-refresh/only-export-components -- only used by the pre-build step */
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { blogPosts } from '@/lib/blog-posts'
import { contactDetails } from '@/lib/Contact'
import { services } from '@/lib/navigation'
import { pageSchema, readHead, resetHead, SITE_URL } from '@/lib/page-head'
import { marketPages, oldServiceSlugs, servicePages } from '@/lib/service-pages'

export { pageSchema, SITE_URL }

const marketplace = services.find((service) => service.markets)

// Pages listed in the sitemap.
export const routes = [
    '/', '/about', '/how-we-work', '/categories', '/marketplaces', '/blog', '/contact', '/privacy-policy',
    ...services.map((service) => service.to),
    ...Object.keys(marketPages).map((path) => `${marketplace.to}/${path}`),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
]

// Built as pages, but kept out of the sitemap and search results.
export const hiddenRoutes = ['/careers', '/news', '/case-studies']

// Earlier service addresses: [old, current].
export const redirects = Object.entries(oldServiceSlugs).map(([from, to]) => [`/services/${from}`, `/services/${to}`])

export const render = async (path) => {
    resetHead()
    const { prelude } = await prerender(
        <StrictMode>
            <App Router={StaticRouter} routerProps={{ location: path }} />
        </StrictMode>,
        // Keeps every section in place in the HTML, instead of moving large ones in with a script.
        { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
    )
    return { html: await new Response(prelude).text(), head: { ...readHead() } }
}

// Plain-text summary for AI tools: https://llmstxt.org
export const llmsText = () => `# iSnap

> iSnap (${contactDetails.company}) is a technology-enabled IT and eCommerce development company based in Hyderabad, Telangana, India. It is a growth partner for manufacturers and brands: it helps them launch, manage and grow on Indian and international marketplaces, quick commerce platforms and their own D2C stores.

Facts:
- Incorporated in 2024. Founder & CEO: Mallesh Chirra.
- 200+ brands worked with, 20+ marketplaces enabled, 15+ specialised categories, 11 core services.
- Each brand has one dedicated key account manager. Engagement models: subscription and commission.
- Logistics are coordinated through third-party logistics (3PL) partners. iSnap does not own delivery fleets or warehouses.
- iBOSS, the iSnap Business Operating System, is in development with a target launch of November 2027. It is not available yet.
- Marketplaces make the final decision on approvals. iSnap does not guarantee approvals, sales or ROAS.

Contact: ${contactDetails.email}, ${contactDetails.phoneDisplay}

## Services
${services.map((service) => `- [${service.name}](${SITE_URL}${service.to}): ${service.inDevelopment ? 'In development, not available yet. ' : ''}${servicePages[service.slug].intro}`).join('\n')}

## Company
- [About iSnap](${SITE_URL}/about)
- [How we work](${SITE_URL}/how-we-work)
- [Categories](${SITE_URL}/categories)
- [Marketplaces](${SITE_URL}/marketplaces)
- [Contact](${SITE_URL}/contact)
- [Privacy Policy](${SITE_URL}/privacy-policy)

## Articles
${blogPosts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`).join('\n')}
`

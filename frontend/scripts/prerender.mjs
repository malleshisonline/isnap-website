// Runs after `vite build`: saves every page as ready HTML and writes robots.txt, sitemap.xml and llms.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

const dist = path.resolve(process.argv[2] ?? 'dist')
const serverDir = path.join(dist, '.server')
const { render, routes, hiddenRoutes, redirects, pageSchema, llmsText, SITE_URL } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')))

// For a fast first paint, the styles are placed in the page and the code is loaded right after that paint.
const built = await readFile(path.join(dist, 'index.html'), 'utf8')
const [styleTag, styleFile] = built.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
const [scriptTag, scriptFile] = built.match(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/)
const styles = await readFile(path.join(dist, styleFile), 'utf8')
const template = built
    .replace(styleTag, () => `<style>${styles}</style>`)
    .replace(scriptTag, `<script type="module">requestAnimationFrame(() => setTimeout(() => import('${scriptFile}')))</script>`)
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const page = async (route, { noindex = false } = {}) => {
    const { html, head } = await render(route)
    if (!head.title || !html.includes('<h1')) throw new Error(`${route}: page has no title or h1`)
    const url = SITE_URL + route
    const image = SITE_URL + head.image
    const hidden = noindex || head.noindex
    const tags = [
        `<title>${escape(head.title)}</title>`,
        `<meta name="description" content="${escape(head.description)}">`,
        `<meta name="robots" content="${hidden ? 'noindex' : 'index, follow'}">`,
        `<link rel="canonical" href="${url}">`,
        `<meta property="og:site_name" content="iSnap">`,
        `<meta property="og:type" content="${head.type === 'article' ? 'article' : 'website'}">`,
        `<meta property="og:url" content="${url}">`,
        `<meta property="og:title" content="${escape(head.title)}">`,
        `<meta property="og:description" content="${escape(head.description)}">`,
        `<meta property="og:image" content="${image}">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        !hidden && `<script type="application/ld+json">${JSON.stringify(pageSchema({ ...head, url, image })).replace(/</g, '\\u003c')}</script>`,
        // Sections wait for JavaScript to reveal them; show them when it is off.
        `<noscript><style>[data-reveal] *{opacity:1!important}</style></noscript>`,
    ].filter(Boolean).join('\n  ')
    return template
        .replace(/<title>[\s\S]*?<\/title>/, () => tags)
        .replace(/\s*<meta name="description"\s+content="iSnap helps[^>]*>/, '')
        // React asks for every image early; the browser's own order shows the text sooner.
        .replace('<div id="root"></div>', () => `<div id="root">${html.replace(/<link rel="preload" as="image"[^>]*>/g, '')}</div>`)
}

const save = async (file, text) => {
    await mkdir(path.dirname(path.join(dist, file)), { recursive: true })
    await writeFile(path.join(dist, file), text)
}

for (const route of routes) await save(route === '/' ? 'index.html' : `${route.slice(1)}/index.html`, await page(route))
for (const route of hiddenRoutes) await save(`${route.slice(1)}/index.html`, await page(route, { noindex: true }))
await save('404.html', await page('/404', { noindex: true }))

for (const [from, to] of redirects) {
    await save(`${from.slice(1)}/index.html`, `<!doctype html>\n<title>iSnap</title>\n<link rel="canonical" href="${SITE_URL}${to}">\n<meta http-equiv="refresh" content="0; url=${to}">\n<a href="${to}">Continue</a>\n`)
}

await save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`).join('\n')}\n</urlset>\n`)
await save('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
await save('llms.txt', llmsText())
await rm(serverDir, { recursive: true, force: true })
console.log(`Pre-built ${routes.length + hiddenRoutes.length + 1} pages.`)

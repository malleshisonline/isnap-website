// Saves the text of the built pages for the chatbot, which answers only from this file.
// Run after `npm run build` whenever the website wording changes: npm run chat-content
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const dist = new URL('../dist/', import.meta.url)
const target = new URL('../../backend/modules/chat/chat.content.md', import.meta.url)

const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8')
const routes = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)]
    .map(([, path]) => path || '/')
    .filter((path) => !path.startsWith('/blog') && path !== '/privacy-policy' && path.split('/').length <= 3)

const entities = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&nbsp;': ' ' }

const pageText = (html) => html.match(/<main[\s\S]*<\/main>/)[0]
    .replace(/<(style|script|svg|form|noscript)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\/(p|h\d|li|div|section|summary|dt|dd|tr|button|a|figure)>/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[#\w]+;/g, (entity) => entities[entity] ?? entity)
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line, index, lines) => /[\p{L}\p{N}]/u.test(line) && line !== lines[index - 1])
    .join('\n')

// The home page shows one market at a time, so the full list comes from the component's data.
const marketsSource = await readFile(new URL('../src/components/layouts/GlobalMarkets.jsx', import.meta.url), 'utf8')
const markets = [...marketsSource.matchAll(/region: '([^']+)'[\s\S]*?platforms: \[(.*)\],/g)]
    .map(([, region, list]) => `- ${region}: ${[...list.matchAll(/(?:mp\(|name: )'([^']+)'/g)].map(([, name]) => name).join(', ')}`)
if (markets.length < 2) throw new Error('Could not read the markets list from GlobalMarkets.jsx')

const facts = (await readFile(new URL('llms.txt', dist), 'utf8')).split('## Articles')[0].trim()
const pages = await Promise.all(routes.map(async (route) => {
    const html = await readFile(new URL(`.${route === '/' ? '' : route}/index.html`, dist), 'utf8')
    return `## Page: ${route}\n${pageText(html)}`
}))

const text = [facts, `## Platforms by market\n${markets.join('\n')}`, ...pages].join('\n\n') + '\n'
await writeFile(target, text)
console.log(`Saved ${routes.length} pages (${text.length} characters) to ${fileURLToPath(target)}`)

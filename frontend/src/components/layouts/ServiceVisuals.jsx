import { Link } from 'react-router-dom'
import { Check, X } from 'lucide-react'
import { logos } from './Marquee'
import { CELL, DOT_LINE, dotPaths } from '@/lib/map-dots'
import { MAP_LAT_TOP, MAP_STEP } from '@/lib/world-dots'
import { photos } from '@/lib/service-photos'
import shopify from '@/assets/marketplace-logos/shopify-logo.svg'
import meta from '@/assets/social-media-logos/meta-logo.svg'
import instagram from '@/assets/social-media-logos/instagram-logo.svg'
import whatsapp from '@/assets/social-media-logos/whatsapp-logo.svg'

/*
 * One hero visual per service page, drawn from real logos, map data and interface panels. Photos are used only on the
 * brand store and photography pages (owner's choice). Sample listings and ads carry no prices, ratings or results.
 */

const logoByName = Object.fromEntries(logos.map(({ name, asset }) => [name, asset]))

// These two files need more height than the wide wordmarks to look the same size.
const logoSize = { Blinkit: 'h-8 rounded-md', Instamart: 'h-8 w-full' }
const MarketLogo = ({ name, className }) => <img src={logoByName[name]} alt="" className={`max-w-full object-contain ${logoSize[name] ?? className}`} />

const Frame = ({ label, className = '', children }) => (
    <div role="img" aria-label={label} className={`relative overflow-hidden rounded-[1.75rem] border border-lime/50 bg-[#f6faee] shadow-[0_0_24px_-4px_rgba(171,227,89,0.35),0_24px_48px_-24px_rgba(130,190,50,0.45)] text-[#0b0b0b] ${className}`}>{children}</div>
)
const Photo = ({ name, className = '' }) => <img src={photos[name]} alt="" className={`w-full object-cover ${className}`} />
const Paper = ({ className = '', children }) => <div className={`rounded-xl bg-white shadow-[0_1px_2px_rgba(11,11,11,0.08),0_14px_28px_-18px_rgba(11,11,11,0.35)] ${className}`}>{children}</div>
const Caption = ({ title, text }) => (
    <div className="border-t border-lime/50 bg-white px-5 py-3.5">
        <p className="text-xs text-[#0b0b0b]/65">{title}</p>
        <p className="text-base font-bold leading-snug tracking-tight">{text}</p>
    </div>
)

/* Map */
const point = ([lat, lon]) => [((lon + 180) / MAP_STEP) * CELL, ((MAP_LAT_TOP - lat) / MAP_STEP) * CELL]
const land = dotPaths((cell) => cell !== '0' && (cell === '3' ? 'india' : 'other'))
const INDIA = point([22, 79])
const destinations = [['USA', [39, -98]], ['UK', [53, -1.5]], ['UAE', [24.3, 54.4]], ['Australia', [-25, 134]]].map(([name, place]) => [name, point(place)])

const IndiaMap = ({ className }) => (
    <svg viewBox="1212 196 196 184" className={className} fill="none" strokeLinecap="round">
        <path d={land.other} stroke="#dfe4d5" strokeWidth="6" {...DOT_LINE} />
        <path d={land.india} stroke="#0b0b0b" strokeWidth="9.5" {...DOT_LINE} />
        <path d={land.india} stroke="var(--lime)" strokeWidth="8" {...DOT_LINE} />
    </svg>
)

const labelHalo = { fill: '#0b0b0b', stroke: '#f6faee', strokeWidth: 9, paintOrder: 'stroke' }
const mapLabel = (compact) => `font-bold ${compact ? 'text-[52px]' : 'text-[46px] sm:text-[32px]'}`

// The dots sit on their own layer, so the moving routes do not redraw thousands of them on every frame.
const WorldRoutes = ({ className, compact = false }) => (
    <div className="grid w-full *:[grid-area:1/1]">
        <svg viewBox="260 60 1440 660" className={`will-change-transform ${className}`} fill="none" strokeLinecap="round">
            <path d={land.other} stroke="#cfd6c2" strokeWidth="7" {...DOT_LINE} />
            <path d={land.india} stroke="#0b0b0b" strokeWidth="8.5" {...DOT_LINE} />
        </svg>
        <svg viewBox="260 60 1440 660" className={`will-change-transform ${className}`} fill="none" strokeLinecap="round">
            {destinations.map(([name, [x, y]], index) => {
                const path = `M${INDIA[0]} ${INDIA[1]}Q${(INDIA[0] + x) / 2} ${Math.min(INDIA[1], y) - 130} ${x} ${y}`
                return (
                    <g key={name}>
                        <path d={path} stroke="var(--lime)" strokeWidth="5" />
                        <path d={path} pathLength="1" className="circuit-signal stroke-[#0b0b0b]" strokeWidth="7" style={{ animationDelay: `${index * -1.6}s` }} />
                        <circle cx={x} cy={y} r="13" fill="var(--lime)" stroke="#0b0b0b" strokeWidth="4" />
                        <text x={name === 'UAE' ? x - 24 : x} y={name === 'UAE' ? y + 14 : y + (compact ? 66 : 50)} textAnchor={name === 'UAE' ? 'end' : 'middle'} className={mapLabel(compact)} {...labelHalo}>{name}</text>
                    </g>
                )
            })}
            <circle cx={INDIA[0]} cy={INDIA[1]} r="15" fill="#0b0b0b" stroke="var(--lime)" strokeWidth="6" />
            <text x={INDIA[0]} y={INDIA[1] + (compact ? 84 : 62)} textAnchor="middle" className={mapLabel(compact)} {...labelHalo}>India</text>
        </svg>
    </div>
)

/* The four marketplace routes: where you sell (map) and what an order looks like. */
const orders = {
    'National B2B eCommerce': ['Bulk order', [['Buyer', 'Retailer or distributor'], ['Quantity', 'By the carton'], ['Price', 'Changes with quantity'], ['Delivery', 'Planned shipment']]],
    'National B2C Quick Commerce': ['Quick order', [['Buyer', 'Shopper at home'], ['Quantity', 'One or a few items'], ['Delivery', 'Fast, from nearby stock']]],
    'International B2B eCommerce': ['Export order', [['Buyer', 'Importer or distributor'], ['Quantity', 'By the carton'], ['Price', 'Export price'], ['Needs', 'Compliance documents']]],
    'International B2C Quick Commerce': ['Quick order abroad', [['Buyer', 'Shopper in that country'], ['Quantity', 'One or a few items'], ['Stock', 'Kept in that country'], ['Needs', 'Local labels and barcodes']]],
}

export const MarketVisual = ({ market, model }) => {
    const national = market === 'National'
    const [title, rows] = orders[`${market} ${model}`]
    return (
        <Frame label={`${national ? 'Selling within India' : 'Selling from India to other countries'}. ${title}: ${rows.map((row) => row.join(', ')).join('; ')}.`} className={`grid ${national ? 'sm:grid-cols-[1fr_1.1fr]' : ''}`}>
            <div className="flex flex-col justify-between">
                <div className="grid flex-1 place-items-center p-3 sm:p-5">
                    {national ? <IndiaMap className="h-44 w-full sm:h-72" /> : <WorldRoutes compact className="h-44 w-full sm:h-56" />}
                </div>
                <Caption title="Where you sell" text={national ? 'Across India' : 'From India to the world'} />
            </div>
            <div className={`flex flex-col justify-center border-lime/50 bg-white p-5 max-sm:border-t sm:p-6 ${national ? 'sm:border-l' : 'border-t'}`}>
                <p className="text-lg font-bold leading-snug tracking-tight">{title}</p>
                <dl className={`mt-2 grid ${national ? '' : 'sm:grid-cols-2 sm:gap-x-8'}`}>
                    {rows.map(([name, value]) => <div key={name} className="grid grid-cols-[4.75rem_1fr] border-t border-black/[0.07] py-2.5 text-sm leading-5"><dt className="text-[#0b0b0b]/65">{name}</dt><dd className="font-semibold">{value}</dd></div>)}
                </dl>
                {national && model.startsWith('B2C') && (
                    <div className="mt-3 grid grid-cols-3 gap-2">
                        {['Blinkit', 'Zepto', 'Instamart'].map((name) => <div key={name} className="grid h-12 place-items-center rounded-xl border border-black/10 px-2"><MarketLogo name={name} className="max-h-5" /></div>)}
                    </div>
                )}
            </div>
        </Frame>
    )
}

/* Main marketplace page: the four routes, each a link to its own page. */
const routeLogos = { National: ['Amazon', 'Flipkart', 'Meesho', 'Blinkit', 'Zepto', 'Instamart'], International: ['Amazon', 'Walmart', 'eBay', 'Allegro', 'Etsy', 'Bol'] }
export const RouteChoices = ({ markets }) => (
    <nav aria-label="Marketplace options" className="grid gap-5 lg:grid-cols-2 lg:gap-7">
        {markets.map(({ name, links }) => (
            <div key={name} className="overflow-hidden rounded-[1.75rem] border border-lime/50 bg-white text-left shadow-[0_0_24px_-4px_rgba(171,227,89,0.35),0_24px_48px_-24px_rgba(130,190,50,0.45)]">
                <div className="grid grid-cols-[1.1fr_1fr] items-center gap-4 bg-linear-to-br from-lime/20 to-lime/5 p-5 sm:p-7">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#0b0b0b] sm:text-3xl">{name}</h2>
                        <p className="mt-1 text-[15px] leading-6 text-muted-foreground">{name === 'National' ? 'Sell within India' : 'Sell from India to other countries'}</p>
                    </div>
                    {name === 'National' ? <IndiaMap className="h-28 w-full sm:h-36" /> : <WorldRoutes compact className="h-28 w-full sm:h-36" />}
                </div>
                <ul className="grid grid-cols-6 items-center gap-3 border-y border-lime/40 px-5 py-3 sm:gap-5 sm:px-7">
                    {routeLogos[name].map((logo) => <li key={logo} className="grid h-8 place-items-center"><img src={logoByName[logo]} alt={logo} className={`max-w-full object-contain ${logo === 'Blinkit' || logo === 'Instamart' ? 'h-8 rounded-md' : 'max-h-5'}`} /></li>)}
                </ul>
                <div className="grid divide-y divide-black/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                    {links.map((link) => (
                        <Link key={link.to} to={link.to} aria-label={link.title} className="px-5 py-4 transition-colors hover:bg-lime/15 sm:px-7 sm:py-5">
                            <span className="block text-lg font-bold leading-snug tracking-tight text-[#0b0b0b]">{link.name}</span>
                            <span className="mt-0.5 block text-sm leading-6 text-muted-foreground">{link.name.startsWith('B2B') ? 'Bulk orders for business buyers' : 'Fast delivery to shoppers'}</span>
                        </Link>
                    ))}
                </div>
            </div>
        ))}
    </nav>
)

const listing = [['Title', 'Running Shoes, White and Green'], ['Upper', 'Mesh and suede'], ['Sole', 'Rubber'], ['Sizes', 'Size chart added'], ['Keywords', 'running shoes, sports shoes'], ['Images', 'Checked and complete']]
const Catalog = () => (
    <Frame label="An example listing before and after catalog work: missing details are completed" className="p-4 sm:p-6">
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-black/25 p-3">
            <div className="min-w-0 flex-1"><p className="text-xs text-[#0b0b0b]/65">Before</p><p className="text-sm font-medium">shoes white</p></div>
            <p className="flex items-center gap-1 text-xs font-medium text-destructive"><X aria-hidden="true" className="size-3.5" />4 details missing</p>
        </div>
        <Paper className="mt-3 overflow-hidden">
            <div className="p-4 sm:p-5">
                <p className="text-xs text-[#0b0b0b]/65">After</p>
                <dl className="mt-1 divide-y divide-black/10">
                    {listing.map(([name, value]) => <div key={name} className="grid grid-cols-[1rem_5rem_1fr] items-start gap-2 py-2.5 text-sm leading-5"><Check aria-hidden="true" className="mt-0.5 size-4 rounded-full bg-lime p-0.5" strokeWidth={3} /><dt className="text-[#0b0b0b]/65">{name}</dt><dd className="font-medium">{value}</dd></div>)}
                </dl>
            </div>
        </Paper>
    </Frame>
)

const week = [['Mon', 'Price and stock check'], ['Tue', 'Campaign review'], ['Wed', 'Returns and RTO review'], ['Thu', 'Account-health check'], ['Fri', 'Weekly report by email']]
const AccountWeek = () => (
    <Frame label="An example week with a key account manager, from price checks to the weekly report" className="p-4 sm:p-6">
        <p className="text-sm font-semibold">An example week</p>
        <ol className="mt-3 grid gap-2">
            {week.map(([day, task], index) => (
                <li key={day} className={`flex items-center gap-4 rounded-xl px-4 py-3 sm:py-3.5 ${index === week.length - 1 ? 'tech-key' : 'bg-white'}`}>
                    <span className="w-9 text-sm text-[#0b0b0b]/65">{day}</span>
                    <span className="text-[15px] font-semibold">{task}</span>
                </li>
            ))}
        </ol>
    </Frame>
)

const Global = () => (
    <Frame label="Routes from India to the USA, UK, UAE and Australia" className="grid items-center gap-4 p-4 sm:p-6 lg:grid-cols-[1fr_15rem]">
        <WorldRoutes className="h-auto max-h-96 w-full" />
        <div>
            <p className="text-sm font-semibold">Platform examples</p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-1">
                {[['Amazon', 'Amazon.com'], ['Walmart', 'Walmart.com']].map(([name, site]) => <Paper key={name} className="px-4 py-3.5"><MarketLogo name={name} className="h-6" /><p className="mt-1.5 text-xs text-[#0b0b0b]/65">{site}</p></Paper>)}
            </div>
            <p className="mt-3 text-[13px] leading-5 text-[#0b0b0b]/70">And other suitable international marketplaces.</p>
        </div>
    </Frame>
)

const Store = () => (
    <Frame label="An online brand store open in a browser" className="p-3 sm:p-6">
        <Paper className="overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-black/10 px-4 py-2.5">
                {[0, 1, 2].map((dot) => <span key={dot} className="size-2 rounded-full bg-black/20" />)}
                <span className="ml-3 rounded-full bg-black/5 px-4 py-1 text-xs text-[#0b0b0b]/70">www.yourbrand.com</span>
                <img src={shopify} alt="" className="ml-auto h-5 w-auto" />
            </div>
            <div className="grid sm:grid-cols-[1fr_1.3fr]">
                <div className="flex flex-col items-start justify-center gap-3 p-5 sm:p-9">
                    <p className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Your brand, your own store</p>
                    <span className="rounded-full bg-lime px-4 py-2 text-xs font-semibold">Shop now</span>
                </div>
                <Photo name="scene" className="h-44 sm:h-56" />
            </div>
            <div className="grid grid-cols-3 gap-3 p-3 sm:gap-4 sm:p-5">
                {[['sneaker', 'Running shoes'], ['headphones', 'Headphones'], ['skincare', 'Skin care set']].map(([photo, name]) => (
                    <div key={photo}><Photo name={photo} className="h-20 rounded-lg sm:h-36" /><p className="mt-2 text-xs font-semibold sm:text-sm">{name}</p></div>
                ))}
            </div>
        </Paper>
    </Frame>
)

const Marketing = () => (
    <Frame label="The same product promoted on search, social media and WhatsApp" className="grid gap-3 p-4 sm:p-6">
        <Paper className="p-4">
            <p className="text-xs text-[#0b0b0b]/65">Search · Sponsored</p>
            <p className="mt-1 text-base font-bold leading-snug">Daily Skin Care Set | Your Brand</p>
            <p className="text-[13px] text-[#0b0b0b]/70">Order from the official store.</p>
        </Paper>
        <div className="grid grid-cols-[1.25fr_1fr] gap-3">
            <Paper className="overflow-hidden">
                <div className="flex items-center gap-2 px-3 py-2.5 text-xs font-semibold"><img src={instagram} alt="" className="size-5" />Your Brand</div>
                <div className="flex h-40 flex-col justify-end gap-1 bg-linear-to-br from-lime/70 to-lime/15 p-4 sm:h-52">
                    <p className="text-xl font-bold leading-tight tracking-tight">Your new launch</p>
                    <p className="text-[13px] font-medium">See what is new this week</p>
                </div>
            </Paper>
            <div className="grid gap-3">
                <Paper className="grid place-items-center p-3"><img src={meta} alt="" className="h-7 w-auto max-w-full object-contain" /></Paper>
                <Paper className="flex flex-col justify-center gap-2 p-3 text-[13px] font-medium leading-5"><img src={whatsapp} alt="" className="size-6" />Your order has been packed.</Paper>
            </div>
        </div>
    </Frame>
)

const Creatives = () => (
    <Frame label="Examples of a product image, a lifestyle image, an infographic and an A+ module" className="grid grid-cols-2 gap-3 p-3 sm:p-5 lg:grid-cols-4">
        {[
            ['Product image', <Photo key="a" name="skincare" className="h-full" />],
            ['Lifestyle creative', <Photo key="b" name="homeDecor" className="h-full" />],
            ['Infographic', (
                <div key="c" className="relative h-full">
                    <Photo name="headphones" className="h-full" />
                    {[['Padded headband', 'left-2 top-2'], ['Soft ear cushions', 'bottom-2 right-2']].map(([text, place]) => <span key={text} className={`absolute rounded-md bg-white px-2 py-1 text-[11px] font-semibold ${place}`}>{text}</span>)}
                </div>
            )],
            ['A+ module', (
                <div key="d" className="grid h-full grid-rows-[1.4fr_1fr]">
                    <Photo name="sneaker" className="h-full min-h-0" />
                    <div className="grid content-center gap-1 px-3"><p className="text-sm font-bold leading-snug">Made for daily runs</p><p className="text-xs leading-4 text-[#0b0b0b]/65">Material, fit and size guide</p></div>
                </div>
            )],
        ].map(([name, art]) => (
            <Paper key={name} className="overflow-hidden">
                <div className="h-44 overflow-hidden sm:h-64">{art}</div>
                <p className="border-t border-black/10 px-3 py-2.5 text-[13px] font-semibold">{name}</p>
            </Paper>
        ))}
    </Frame>
)

const shipment = [['Pickup', 'Collected by the 3PL partner'], ['In transit', 'Status followed by our team'], ['Out for delivery', 'Update shared with you'], ['Delivered', 'Or the return is coordinated']]
const Logistics = () => (
    <Frame label="A shipment followed from pickup to delivery through a 3PL partner" className="p-4 sm:p-6">
        <Paper className="p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-black/10 pb-4"><p className="text-lg font-bold tracking-tight">Shipment status</p><p className="rounded-full bg-lime/25 px-3 py-1 text-xs font-semibold">Through 3PL partners</p></div>
            <ol className="relative mt-5">
                <svg aria-hidden="true" viewBox="0 0 10 100" preserveAspectRatio="none" className="absolute left-0 top-3 h-[calc(100%-3.5rem)] w-5" fill="none">
                    <path d="M5 0V100" stroke="var(--lime)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                    <path d="M5 0V100" pathLength="1" className="circuit-signal stroke-[#0b0b0b]" strokeWidth="4" vectorEffect="non-scaling-stroke" />
                </svg>
                {shipment.map(([stage, text], index) => (
                    <li key={stage} className="relative pb-6 pl-10 last:pb-0">
                        <span className={`absolute left-0 top-1 size-5 rounded-full border-[3px] border-lime ${index === 3 ? 'bg-lime' : 'bg-white'}`} />
                        <p className="text-base font-bold leading-6">{stage}</p>
                        <p className="text-sm leading-5 text-[#0b0b0b]/65">{text}</p>
                    </li>
                ))}
            </ol>
        </Paper>
    </Frame>
)

const systems = [['Payments', 'left-[4%] top-[8%]', 18, 16], ['Shipping', 'right-[4%] top-[8%]', 82, 16], ['Analytics', 'bottom-[8%] left-[34%]', 50, 84]]
const Integrations = () => (
    <Frame label="An online store connected to payments, shipping and analytics" className="h-80 sm:h-96">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
            {systems.map(([name, , x, y], index) => (
                <g key={name}>
                    <path d={`M${x} ${y}H50V50`} stroke="#0b0b0b" strokeOpacity="0.3" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                    <path d={`M${x} ${y}H50V50`} pathLength="1" className="circuit-signal stroke-lime" strokeWidth="4" vectorEffect="non-scaling-stroke" style={{ animationDelay: `${index * -1.6}s` }} />
                </g>
            ))}
        </svg>
        {systems.map(([name, position]) => <Paper key={name} className={`absolute w-[32%] py-4 text-center text-sm font-semibold sm:py-5 sm:text-base ${position}`}>{name}</Paper>)}
        <div className="tech-key absolute left-1/2 top-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-2xl py-6 text-center text-lg font-bold tracking-tight sm:text-xl">Your store</div>
    </Frame>
)

const roadmap = [['Today', 'Our team tracks your business and emails the reports'], ['Now building', 'iBOSS is in development'], ['November 2027', 'Target launch']]
const Roadmap = () => (
    <Frame label="iBOSS roadmap: manual reports today, in development now, target launch November 2027" className="p-6 sm:p-10">
        <ol className="grid gap-6 sm:grid-cols-3 sm:gap-0">
            {roadmap.map(([time, text], index) => (
                <li key={time} className="relative pl-8 before:absolute before:left-[9px] before:top-3 before:h-[calc(100%+1.5rem)] before:border-l-2 before:border-dashed before:border-lime last:before:hidden sm:pl-0 sm:pr-8 sm:before:left-0 sm:before:top-[9px] sm:before:h-0 sm:before:w-full sm:before:border-l-0 sm:before:border-t-2">
                    <span className={`absolute left-0 top-1 size-5 rounded-full border-2 border-[#0b0b0b] sm:relative sm:top-0 sm:block ${index === 1 ? 'bg-lime' : 'bg-white'}`} />
                    <p className="text-xl font-bold tracking-tight sm:mt-5 sm:text-2xl">{time}</p>
                    <p className="mt-1 max-w-60 text-[15px] leading-6 text-[#0b0b0b]/70">{text}</p>
                </li>
            ))}
        </ol>
    </Frame>
)

const Results = () => (
    <Frame label="A 200-day plan: baseline, action plan, monthly reviews and improvement" className="p-6 sm:p-9">
        <p className="flex items-baseline gap-3"><span className="text-7xl font-extrabold leading-none tracking-tighter sm:text-8xl">200</span><span className="text-lg font-semibold">day growth-plan framework</span></p>
        <ol className="mt-7">
            {[['Start', 'Baseline and gap analysis'], ['Plan', 'Actions and KPIs agreed'], ['Every month', 'Execution and performance report'], ['Day 200', 'Review and next plan']].map(([time, text]) => (
                <li key={time} className="relative grid grid-cols-[6.5rem_1fr] border-l-2 border-lime py-2.5 pl-5 text-[15px] leading-6 before:absolute before:-left-[7px] before:top-4 before:size-3 before:rounded-full before:border-2 before:border-[#0b0b0b] before:bg-lime"><span className="text-[#0b0b0b]/65">{time}</span><span className="font-semibold">{text}</span></li>
            ))}
        </ol>
    </Frame>
)

const visuals = {
    'catalog-management': Catalog,
    'key-account-management': AccountWeek,
    'global-selling': Global,
    'd2c-website-brand-store': Store,
    'performance-marketing-automation': Marketing,
    'product-photography-studio': Creatives,
    'logistics-last-mile-delivery': Logistics,
    'ecommerce-technology-integrations': Integrations,
    'iboss-technology-analytics': Roadmap,
    'result-as-a-service': Results,
}

const ServiceVisual = ({ slug }) => {
    const Visual = visuals[slug]
    return <Visual />
}

export default ServiceVisual

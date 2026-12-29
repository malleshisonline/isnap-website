import { useEffect, useRef, useState } from 'react'
import { Globe2, MapPin, Store, Zap } from 'lucide-react'
import { logos } from './Marquee'
import flipkartMinutes from '@/assets/marketplace-logos/flipkart-minutes-logo.svg'
import lazada from '@/assets/marketplace-logos/lazada-logo.svg'
import mercadoLibre from '@/assets/marketplace-logos/mercado-libre-logo.svg'
import namshi from '@/assets/marketplace-logos/namshi-logo.svg'
import noon from '@/assets/marketplace-logos/noon-logo.svg'
import rakuten from '@/assets/marketplace-logos/rakuten-logo.svg'
import shopee from '@/assets/marketplace-logos/shopee-logo.svg'
import shopify from '@/assets/marketplace-logos/shopify-logo.svg'
import facebook from '@/assets/social-media-logos/facebook-logo.svg'
import instagram from '@/assets/social-media-logos/instagram-logo.svg'
import whatsapp from '@/assets/social-media-logos/whatsapp-logo.svg'
import woocommerce from '@/assets/social-media-logos/woocommerce-logo.svg'

/*
 * Global markets (website architecture reference, page 1) as a "market orbit":
 * your brand is the hub, the eight markets sit on a ring around it. Choosing a
 * market (click, hover or keyboard) links it to the hub and shows that market's
 * marketplaces in the panel, as real logos where we have them.
 * Markets rotate automatically every ROTATE_MS and never pause; hovering or
 * clicking a market selects it and the rotation continues from there.
 * All greens use the brand lime token (same as the site's CTA buttons).
 * Light theme, no entrance animations. Marketplace names are exactly those in
 * the reference; do not add others.
 */

const logoByName = Object.fromEntries(logos.map((logo) => [logo.name, logo.asset]))
// A marketplace tile: display name, logo (Marquee key, imported asset, or a list of square icons), optional note.
const mp = (name, logo, note) => ({
    name,
    logo: typeof logo === 'string' && logoByName[logo] ? logoByName[logo] : logo,
    note,
})

const markets = [
    {
        short: 'India', region: 'India · Marketplaces', icon: MapPin,
        platforms: [mp('Amazon.in', 'Amazon', 'India'), mp('Flipkart', 'Flipkart'), mp('Myntra', 'Myntra'), mp('Ajio', 'Ajio'), mp('JioMart', 'JioMart'), mp('Meesho', 'Meesho'), mp('Nykaa', 'Nykaa'), mp('Tata CLiQ', 'TataCLiQ'), mp('FirstCry', 'FirstCry')],
    },
    {
        short: 'Quick commerce', region: 'India · Quick commerce', icon: Zap,
        platforms: [mp('Blinkit', 'Blinkit'), mp('Zepto', 'Zepto'), mp('Swiggy Instamart', 'Instamart'), mp('Flipkart Minutes', flipkartMinutes)],
    },
    {
        short: 'North America', region: 'North America', icon: Globe2,
        platforms: [mp('Amazon US & Canada', 'Amazon', 'US & Canada'), mp('Walmart', 'Walmart'), mp('eBay', 'Ebay'), mp('Etsy', 'Etsy')],
    },
    {
        short: 'Europe & UK', region: 'Europe & UK', icon: Globe2,
        platforms: [mp('Amazon UK & EU', 'Amazon', 'UK & EU'), mp('eBay', 'Ebay'), mp('Zalando', 'Zalando'), mp('Etsy', 'Etsy'), mp('Otto', 'Otto'), mp('Bol', 'Bol'), mp('Cdiscount', 'CDiscount'), mp('Allegro', 'Allegro')],
    },
    {
        short: 'Middle East', region: 'Middle East', icon: Globe2,
        platforms: [mp('Amazon UAE & Saudi Arabia', 'Amazon', 'UAE & Saudi Arabia'), mp('noon', noon), mp('Namshi', namshi)],
    },
    {
        short: 'Asia-Pacific', region: 'Asia-Pacific', icon: Globe2,
        platforms: [mp('Amazon Australia & Japan', 'Amazon', 'Australia & Japan'), mp('Shopee', [shopee]), mp('Lazada', lazada), mp('Rakuten', rakuten)],
    },
    {
        short: 'Latin America', region: 'Latin America', icon: Globe2,
        platforms: [mp('Mercado Libre', mercadoLibre), mp('Amazon Mexico & Brazil', 'Amazon', 'Mexico & Brazil')],
    },
    {
        short: 'Brand store', region: 'Your own brand store', icon: Store,
        platforms: [mp('Shopify stores', shopify), mp('WooCommerce stores', woocommerce), mp('Instagram & Facebook Shops', [instagram, facebook]), mp('WhatsApp commerce', [whatsapp]), { name: 'Your custom developed store', icon: Store }],
    },
]

/* Node positions on the ring (percent of the square), starting at the top, clockwise. */
const RING = 38
const nodePos = markets.map((_, index) => {
    const angle = (-90 + index * (360 / markets.length)) * (Math.PI / 180)
    return { x: 50 + RING * Math.cos(angle), y: 50 + RING * Math.sin(angle) }
})

const ROTATE_MS = 3500

const GlobalMarkets = () => {
    const [active, setActive] = useState(0)

    // Advance to the next market; a manual choice restarts the countdown.
    useEffect(() => {
        const timer = setTimeout(() => setActive((index) => (index + 1) % markets.length), ROTATE_MS)
        return () => clearTimeout(timer)
    }, [active])

    // Keep the active market centred in the sideways-scrolling picker on phones.
    const pickerRef = useRef(null)
    useEffect(() => {
        const picker = pickerRef.current
        const button = picker?.children[active]
        if (!button || picker.scrollWidth <= picker.clientWidth) return
        const pickerBox = picker.getBoundingClientRect()
        const buttonBox = button.getBoundingClientRect()
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        picker.scrollBy({
            left: buttonBox.left - pickerBox.left - (pickerBox.width - buttonBox.width) / 2,
            behavior: reduceMotion ? 'auto' : 'smooth',
        })
    }, [active])

    const market = markets[active]
    const MarketIcon = market.icon

    return (
        <section
            id="global-markets"
            aria-labelledby="global-title"
            className="relative overflow-hidden bg-white px-5 py-10 sm:px-8 sm:py-16 lg:py-20"
        >
            {/* Soft brand wash behind the orbit. */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/2 size-184 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--lime),transparent_65%)] opacity-10 md:opacity-25" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 xl:grid-cols-[0.95fr_1.05fr] xl:gap-16">
                {/* Copy + selected market */}
                <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">Global markets</p>
                    <h2 id="global-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">
                        One platform. Every <span className="text-lime">marketplace</span> that matters.
                    </h2>
                    <p className="mt-3 max-w-lg text-[15px] leading-6 sm:mt-4 sm:leading-7 text-muted-foreground">
                        Choose a market to see the platforms we can launch and manage for you.
                    </p>

                    {/* Market picker for phones and tablets (the orbit takes over on desktop). */}
                    <div ref={pickerRef} className="-mx-5 mt-5 flex sm:mt-7 gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 xl:hidden" role="group" aria-label="Choose a market">
                        {markets.map((item, index) => (
                            <button
                                key={item.region}
                                type="button"
                                aria-pressed={index === active}
                                onClick={() => setActive(index)}
                                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${index === active ? 'border-lime bg-lime text-[#0b0b0b]' : 'border-lime/60 bg-white text-[#0b0b0b]/80 hover:bg-lime/15'}`}
                            >
                                {item.short}
                            </button>
                        ))}
                    </div>

                    {/* Selected market panel */}
                    <div className="mt-4 rounded-3xl border border-lime/60 bg-lime/10 p-3 sm:mt-7 md:bg-lime/15 sm:p-6 lg:max-w-3xl xl:max-w-none">
                        {/* Visually hidden on phones, where the picker right above already shows the market. */}
                        <div className="flex items-center gap-3 max-sm:sr-only">
                            <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-lime text-[#0b0b0b]">
                                <MarketIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">Selling on</p>
                                <h3 className="truncate text-lg font-bold leading-tight text-[#0b0b0b]">{market.region}</h3>
                            </div>
                        </div>

                        {/* Countdown to the next market. */}
                        <div aria-hidden="true" className="h-0.5 sm:mt-4 overflow-hidden rounded-full bg-lime/25">
                            <span key={active} style={{ animationDuration: `${ROTATE_MS}ms` }} className="gm-progress block h-full bg-lime" />
                        </div>

                        {/* Fixed height: always room for 3 rows of 3 tiles (the largest market has 9), so the panel never resizes. */}
                        <ul className="mt-3 grid h-43 grid-cols-3 sm:mt-5 sm:h-53 content-start gap-2 sm:gap-2.5">
                            {market.platforms.map((platform) => (
                                <li key={platform.name} className="flex h-13 min-w-0 sm:h-16 flex-col items-center justify-center rounded-xl bg-white px-1.5 text-center ring-1 ring-black/5 sm:px-3">
                                    {platform.logo ? (
                                        <>
                                            {Array.isArray(platform.logo) ? (
                                                <span role="img" aria-label={platform.name} className="flex items-center gap-1.5">
                                                    {platform.logo.map((icon) => (
                                                        <img key={icon} src={icon} alt="" width={28} height={28} className="size-6 object-contain sm:size-7" loading="lazy" />
                                                    ))}
                                                </span>
                                            ) : (
                                                <img src={platform.logo} alt={platform.name} width={96} height={24} className="max-h-5 max-w-full sm:max-h-6 object-contain" loading="lazy" />
                                            )}
                                            {platform.note && <span className="mt-1 line-clamp-2 text-[9px] font-medium leading-tight text-stone-500 sm:text-[10px]">{platform.note}</span>}
                                        </>
                                    ) : platform.icon ? (
                                        <span className="flex flex-col items-center gap-1 text-[#0b0b0b] sm:flex-row sm:gap-1.5">
                                            <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-md bg-lime">
                                                <platform.icon className="size-3.5" strokeWidth={2.5} />
                                            </span>
                                            <span className="text-[11px] font-bold leading-tight tracking-tight sm:text-left sm:text-[12px]">Custom store</span>
                                            <span className="sr-only">{platform.name}</span>
                                        </span>
                                    ) : (
                                        <span className="text-[13px] font-semibold leading-tight text-[#0b0b0b]/85">{platform.name}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <p className="mt-3 text-xs leading-5 sm:mt-4 text-muted-foreground">
                        Availability on each marketplace depends on its seller, category and country eligibility rules.
                        Your key account manager handles every application.
                    </p>
                </div>

                {/* Market orbit (desktop) */}
                <div className="relative mx-auto hidden aspect-square w-full max-w-xl xl:block">
                    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
                        <circle cx="50" cy="50" r="46" fill="none" stroke="var(--lime)" strokeOpacity="0.45" strokeWidth="0.25" strokeDasharray="1 1.4" />
                        <circle cx="50" cy="50" r={RING} fill="none" stroke="var(--lime)" strokeOpacity="0.55" strokeWidth="0.3" />
                        <circle cx="50" cy="50" r="24" fill="var(--lime)" fillOpacity="0.08" stroke="var(--lime)" strokeOpacity="0.35" strokeWidth="0.25" />
                        {/* Spokes: faint for every market, solid for the selected one. */}
                        {nodePos.map((pos, index) => (
                            <line
                                key={index}
                                x1="50" y1="50" x2={pos.x} y2={pos.y}
                                stroke="var(--lime)"
                                strokeWidth={index === active ? 0.7 : 0.25}
                                strokeOpacity={index === active ? 1 : 0.4}
                                strokeDasharray={index === active ? undefined : '0.8 1.2'}
                                strokeLinecap="round"
                            />
                        ))}
                    </svg>

                    {/* Hub */}
                    <div className="absolute left-1/2 top-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-center text-[#0b0b0b] shadow-[0_0_0_10px_color-mix(in_oklab,var(--lime)_25%,transparent),0_20px_40px_-18px_rgba(96,140,30,0.6)]">
                        <div>
                            <Globe2 aria-hidden="true" className="mx-auto size-6" />
                            <p className="mt-1 text-sm font-bold leading-tight">Your brand</p>
                            <p className="text-[11px] font-medium text-[#0b0b0b]/70">powered by iSnap</p>
                        </div>
                    </div>

                    {/* Market nodes */}
                    <div role="group" aria-label="Choose a market">
                        {markets.map((item, index) => {
                            const Icon = item.icon
                            const isActive = index === active
                            return (
                                <button
                                    key={item.region}
                                    type="button"
                                    aria-pressed={isActive}
                                    aria-label={item.region}
                                    onClick={() => setActive(index)}
                                    onMouseEnter={() => setActive(index)}
                                    onFocus={() => setActive(index)}
                                    style={{ left: `${nodePos[index].x}%`, top: `${nodePos[index].y}%` }}
                                    className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border py-2 pl-2 pr-4 text-sm font-semibold outline-none transition-[background-color,border-color,box-shadow,scale] duration-200 focus-visible:ring-[3px] focus-visible:ring-ring/50 ${isActive
                                        ? 'scale-105 border-lime bg-lime text-[#0b0b0b] shadow-[0_12px_24px_-12px_rgba(96,140,30,0.7)]'
                                        : 'border-lime/60 bg-white text-[#0b0b0b]/80 shadow-[0_6px_16px_-12px_rgba(96,140,30,0.5)] hover:border-lime'}`}
                                >
                                    <span aria-hidden="true" className={`grid size-7 place-items-center rounded-full ${isActive ? 'bg-white/70' : 'bg-lime/20'}`}>
                                        <Icon className="size-3.5" />
                                    </span>
                                    {item.short}
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default GlobalMarkets

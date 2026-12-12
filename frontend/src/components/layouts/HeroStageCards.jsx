import { useId } from 'react'
import {
    BarChart3, Baby, CookingPot, Gem, Megaphone, Rocket, RotateCcw,
    Shirt, Sofa, Sparkles, Tag, TrendingUp, Truck, Users, Watch,
} from 'lucide-react'
import { logos } from './Marquee'

/*
 * The five "How it works" stages under the hero headline (from the website
 * architecture reference), drawn as a journey path rather than cards.
 *
 * Desktop (lg+): five icon bubbles joined by one wavy line. With motion on, the
 * line fills green from node 1 to node 5; as the fill reaches a
 * stage, the bubble fills lime and pops, sparkles twinkle, and a small floating
 * card shows that stage's visual. One loop takes FLOW_CYCLE seconds.
 * Mobile: a simple vertical timeline that lights up stage by stage.
 *
 * Timings are shared with CSS through --flow-cycle / --flow-start / --fd
 * (see "Stage flow" in index.css). Decorative motion is aria-hidden and
 * switched off for reduced-motion users.
 */

const RISE_STAGGER = 0.12
const FLOW_CYCLE = 9 // seconds per loop
// The flow covers the path in the first 85% of a loop, then everything stays green
// for a moment before resetting. Keep in sync with the stage-fill / stage-progress keyframes.
const TRAVEL = 0.85
// When the flow reaches stage i (as a fraction of the loop): nodes sit at 0/25/50/75/100% of the path.
const arrival = (index) => TRAVEL * 0.25 * index
const logoByName = Object.fromEntries(logos.map((logo) => [logo.name, logo.asset]))

const catalogue = [Shirt, Sofa, Watch, CookingPot, Gem, Baby]
const platforms = ['Amazon', 'Flipkart', 'Myntra', 'Walmart', 'Blinkit', 'Zepto']

const stages = [
    { icon: Tag, short: 'Share your brand', title: 'Share your brand & products', line: 'Send your catalog, brand details and target markets.', Visual: CatalogueVisual },
    { badge: 'AI', short: 'AI mapping', title: 'AI business mapping & catalog design', line: 'AI maps your offering to the right eCommerce and quick commerce categories.', Visual: MappingVisual },
    { icon: Rocket, short: 'Go live', title: 'Go live across key platforms', line: 'Storefronts and listings launch on marketplaces, quick commerce and your D2C store.', Visual: PlatformVisual },
    { icon: Megaphone, short: 'Launch & grow', title: 'Launch campaigns & drive growth', line: 'Our team runs performance ads and optimises every week.', Visual: GrowthVisual },
    { icon: BarChart3, short: 'Track in iBOSS', title: 'Track everything in iBOSS', line: 'Sales, fulfilment, returns and customers, in one dashboard.', Visual: DashboardVisual },
]

/* Journey geometry in a 1000 x 140 box; nodes alternate low / high on the curve. */
const VIEW_W = 1000
const VIEW_H = 140
const nodes = [[100, 92], [300, 48], [500, 92], [700, 48], [900, 92]]
// The wavy line starts at node 1 and ends at node 5.
const journeyPath =
    'M100,92 C170,92 230,48 300,48 C370,48 430,92 500,92 ' +
    'C570,92 630,48 700,48 C770,48 830,92 900,92'

const HeroStageCards = ({ startDelay = 0 }) => {
    const at = (index) => startDelay + index * RISE_STAGGER
    // The flow starts once every stage has risen in.
    const flowStart = at(stages.length) + 1
    // Each stage's highlight window opens just before the spark arrives.
    const flowDelay = (index) => flowStart + (arrival(index) - 0.03) * FLOW_CYCLE
    const flowVars = { '--flow-cycle': `${FLOW_CYCLE}s`, '--flow-start': `${flowStart}s` }

    return (
        <div style={flowVars}>
            <JourneyPath stages={stages} at={at} flowDelay={flowDelay} />
            <JourneyList stages={stages} at={at} flowDelay={flowDelay} />
        </div>
    )
}

/* Desktop: nodes joined by a wavy line, with pop-up visuals. */
function JourneyPath({ stages, at, flowDelay }) {
    // Start drawing the line once the first node has risen in.
    const drawDelay = at(0) + 0.4
    return (
        <div className="mx-auto hidden max-w-6xl pt-32 pb-10 lg:block">
            <div className="relative" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
                <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
                    {/* The line draws itself from node 1 to node 5 on load (mask), then its dashes keep flowing along it. */}
                    <defs>
                        <mask id="journey-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width={VIEW_W} height={VIEW_H}>
                            <path d={journeyPath} fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" pathLength="1" style={{ '--d': `${drawDelay}s` }} className="journey-draw" />
                        </mask>
                    </defs>
                    <g mask="url(#journey-reveal)">
                        <path d={journeyPath} fill="none" stroke="var(--brand-green)" strokeOpacity="0.25" strokeWidth="8" strokeLinecap="round" />
                        <path d={journeyPath} fill="none" stroke="var(--brand-green)" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" className="journey-dash" />
                    </g>
                    {/* Progress (motion on only): the line turns solid green from node 1 to 5. */}
                    <path d={journeyPath} fill="none" stroke="var(--brand-green)" strokeWidth="4" strokeLinecap="round" pathLength="1" className="stage-progress" />
                </svg>

                <ol aria-label="How iSnap takes your products to market, in five steps">
                    {stages.map(({ Visual, ...stage }, index) => (
                        <JourneyNode
                            key={stage.title}
                            {...stage}
                            number={index + 1}
                            index={index}
                            x={(nodes[index][0] / VIEW_W) * 100}
                            y={(nodes[index][1] / VIEW_H) * 100}
                            delay={at(index)}
                            flowDelay={flowDelay(index)}
                        >
                            <Visual />
                        </JourneyNode>
                    ))}
                </ol>
            </div>
        </div>
    )
}

function JourneyNode({ x, y, number, index, delay, flowDelay, icon: Icon, badge, short, title, line, children }) {
    return (
        <li
            style={{ left: `${x}%`, top: `${y}%`, '--d': `${delay}s`, '--fd': `${flowDelay}s` }}
            className="absolute size-0"
        >
            {/* Pop-up visual above the node while it is the active stage. */}
            <div aria-hidden="true" className="absolute bottom-11 left-1/2 w-48 -translate-x-1/2">
                <div className="stage-popcard rounded-2xl border border-lime/60 bg-[#f1f9e3] p-2 shadow-[0_12px_24px_-16px_rgba(96,140,30,0.45)]">
                    <div className="h-24 rounded-xl bg-white p-2">{children}</div>
                    <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-b border-r border-lime/60 bg-[#f1f9e3]" />
                </div>
            </div>

            {/* Bubble */}
            <div className="hero-rise absolute left-0 top-0">
                <div className="stage-node relative -ml-7 -mt-7 grid size-14 place-items-center rounded-full border-2 border-lime/70 bg-[#f1f9e3] text-[#0b0b0b]/80">
                    <span aria-hidden="true" className="stage-ping-now absolute inset-0 rounded-full bg-lime" />
                    {/* Turns green when the spark arrives and stays green for the rest of the loop. */}
                    <span aria-hidden="true" className={`stage-fill-${index} absolute -inset-0.5 rounded-full bg-lime`} />
                    {/* Halo while this is the active stage. */}
                    <span aria-hidden="true" className="stage-glow absolute -inset-2 rounded-full ring-2 ring-lime/60" />
                    <span aria-hidden="true" className={`relative ${badge ? 'text-sm font-bold' : ''}`}>
                        {badge ?? <Icon className="size-5" />}
                    </span>
                    <span aria-hidden="true" className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-white text-[10px] font-bold text-[#0b0b0b]/70 ring-1 ring-lime/60">
                        {number}
                    </span>
                    <span aria-hidden="true" className="pointer-events-none absolute -inset-3">
                        <Sparkle className="stage-twinkle absolute -right-1 top-0 size-3.5" />
                        <Sparkle className="stage-twinkle absolute -left-1 top-1/3 size-2.5 [--tw:0.25s]" />
                        <Sparkle className="stage-twinkle absolute bottom-0 right-1/4 size-3 [--tw:0.5s]" />
                    </span>
                </div>
            </div>

            {/* Label */}
            <p className="hero-rise absolute left-0 top-11 w-40 -translate-x-1/2 text-center">
                <span aria-hidden="true" className="relative inline-block overflow-hidden rounded-full border border-lime/60 bg-[#f1f9e3] px-3 py-1 text-[13px] font-semibold text-[#0b0b0b]">
                    <span className={`stage-fill-${index} absolute inset-0 bg-lime/70`} />
                    <span className="relative">{short}</span>
                </span>
                <span className="sr-only">{title}: {line}</span>
            </p>
        </li>
    )
}

/* Mobile / tablet: vertical timeline. */
function JourneyList({ stages, at, flowDelay }) {
    return (
        <ol aria-label="How iSnap takes your products to market, in five steps" className="relative mx-auto max-w-md space-y-5 lg:hidden">
            <span aria-hidden="true" className="absolute bottom-5 left-5 top-5 w-0.5 -translate-x-1/2 rounded-full bg-lime/40" />
            {/* Progress: the line fills green from the top as the flow moves down. */}
            <span aria-hidden="true" className="stage-progress-y absolute bottom-5 left-5 top-5 w-1 -translate-x-1/2 rounded-full bg-lime" />
            {stages.map(({ icon: Icon, badge, title, line }, index) => (
                <li key={title} style={{ '--d': `${at(index)}s`, '--fd': `${flowDelay(index)}s` }} className="hero-rise relative flex gap-4">
                    <span aria-hidden="true" className="stage-node relative grid size-10 shrink-0 place-items-center rounded-full border-2 border-lime/70 bg-[#f1f9e3] text-[#0b0b0b]/80">
                        <span className={`stage-fill-${index} absolute -inset-0.5 rounded-full bg-lime`} />
                        <span className={`relative ${badge ? 'text-xs font-bold' : ''}`}>{badge ?? <Icon className="size-4" />}</span>
                    </span>
                    <div className="pt-1 text-left">
                        <p className="text-sm font-bold text-[#0b0b0b]">{title}</p>
                        <p className="mt-0.5 text-xs leading-snug text-stone-500">{line}</p>
                    </div>
                </li>
            ))}
        </ol>
    )
}

/* Four-point glitter star. */
function Sparkle({ className = '' }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`text-lime drop-shadow-[0_0_4px_rgba(171,227,89,0.95)] ${className}`}>
            <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="currentColor" />
        </svg>
    )
}

/* 01 · Your catalogue: product tiles appearing one by one. */
function CatalogueVisual() {
    return (
        <ul aria-hidden="true" className="grid h-full grid-cols-3 gap-1.5">
            {catalogue.map((Icon, index) => (
                <li
                    key={index}
                    className={`grid place-items-center rounded-lg ${index === 0 ? 'bg-lime text-lime-foreground' : 'bg-white text-[#0b0b0b]/70 ring-1 ring-black/5'}`}
                >
                    <Icon className="size-4" />
                </li>
            ))}
        </ul>
    )
}

/* 02 · AI mapping: products routed through AI to the right categories. */
function MappingVisual() {
    const products = [Shirt, Watch, CookingPot]
    const categories = ['Fashion', 'Watches', 'Kitchen']
    const rows = [16, 50, 84]

    return (
        <div aria-hidden="true" className="grid h-full grid-cols-[auto_1fr_auto] items-stretch gap-1.5">
            <ul className="flex flex-col justify-around">
                {products.map((Icon, index) => (
                    <li key={index} className="grid size-6 place-items-center rounded-md bg-white text-[#0b0b0b]/70 ring-1 ring-black/5">
                        <Icon className="size-3" />
                    </li>
                ))}
            </ul>
            <div className="relative">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
                    {rows.map((y) => (
                        <g key={y}>
                            <path d={`M0,${y} C30,${y} 25,50 50,50`} fill="none" stroke="var(--brand-green)" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                            <path d={`M50,50 C75,50 70,${y} 100,${y}`} fill="none" stroke="var(--brand-green)" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                        </g>
                    ))}
                </svg>
                <span className="absolute left-1/2 top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0b0b0b]/80 ring-2 ring-lime shadow-[0_0_0_4px_rgba(171,227,89,0.25)]">
                    <Sparkles className="size-3" />
                </span>
            </div>
            <ul className="flex flex-col justify-around">
                {categories.map((name, index) => (
                    <li key={name} className={`rounded-md px-1.5 py-0.5 text-center text-[9px] font-semibold ${index === 0 ? 'bg-lime text-lime-foreground' : 'bg-white ring-1 ring-black/5'}`}>
                        {name}
                    </li>
                ))}
            </ul>
        </div>
    )
}

/* 03 · Real marketplace and quick commerce logos going live. */
function PlatformVisual() {
    return (
        <ul className="grid h-full grid-cols-3 gap-1.5">
            {platforms.map((name) => (
                <li
                    key={name}
                    className="relative grid place-items-center rounded-lg bg-white px-1.5 ring-1 ring-black/5"
                >
                    <img src={logoByName[name]} alt={name} width={72} height={20} className="max-h-4 max-w-full object-contain" />
                    <span aria-hidden="true" className="absolute right-1 top-1 size-1.5 rounded-full bg-lime ring-1 ring-white" />
                </li>
            ))}
        </ul>
    )
}

/* 04 · Growth chart that draws itself in, with a live end point. */
function GrowthVisual() {
    const gradientId = useId()
    const line = 'M0,82 C22,80 30,66 50,68 S82,52 100,54 S138,34 156,32 S186,14 200,10'

    return (
        <div aria-hidden="true" className="relative h-full">
            <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
                <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--brand-green)" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="var(--brand-green)" stopOpacity="0" />
                    </linearGradient>
                </defs>
                {[25, 50, 75].map((y) => (
                    <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="black" strokeOpacity="0.07" vectorEffect="non-scaling-stroke" />
                ))}
                <path d={`${line} L200,100 L0,100 Z`} fill={`url(#${gradientId})`} />
                <path d={line} fill="none" stroke="var(--brand-green)" strokeWidth="2.5" strokeLinecap="round" pathLength="1" />
            </svg>
            {/* End point in HTML (line ends at x=100%, y=10%) so it stays round in the stretched SVG. */}
            <span className="absolute right-0 top-[10%] size-2.5 -translate-y-1/2 translate-x-1/2">
                <span className="absolute inset-0 rounded-full bg-lime ring-2 ring-white" />
            </span>
        </div>
    )
}

/* 05 · iBOSS: the four things tracked in one dashboard (illustrative, no figures). */
function DashboardVisual() {
    const tiles = [
        { icon: TrendingUp, label: 'Sales' },
        { icon: Truck, label: 'Fulfilment' },
        { icon: RotateCcw, label: 'Returns' },
        { icon: Users, label: 'Customers' },
    ]

    return (
        <ul aria-hidden="true" className="grid h-full grid-cols-2 gap-1.5">
            {tiles.map(({ icon: Icon, label }, index) => (
                <li
                    key={label}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-lg text-[9px] font-semibold ${index === 0 ? 'bg-lime text-lime-foreground' : 'bg-white ring-1 ring-black/5'}`}
                >
                    <Icon className="size-3.5" />
                    {label}
                </li>
            ))}
        </ul>
    )
}

export default HeroStageCards

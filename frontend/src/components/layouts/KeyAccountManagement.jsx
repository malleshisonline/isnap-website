import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

/*
 * Key account management (website architecture reference, page 2).
 * Owner-chosen "photo-led feature" layout, with a drawn visual instead of a
 * photo (no stock/AI people):
 *   Left:  heading in the same style and position as Global markets/Services,
 *          description, all six reference points (four capabilities plus
 *          Monthly growth reviews and One point of contact) as one numbered
 *          list, and the CTA.
 *   Right: a large lime panel with the KAM profile card, linked to the iSnap
 *          teams they coordinate (one point of contact, shown visually).
 * Copy is the reference's wording. Light theme, no icons, no entrance
 * animations.
 */

const capabilities = [
    { title: 'Business development', text: 'New marketplaces, new countries and new categories, planned from your point of view as a seller.' },
    { title: 'Smooth daily operations', text: 'Orders, inventory, pricing, returns, payments and compliance kept running without friction.' },
    { title: 'Category-by-category analytics', text: 'Know what sells, at what margin, in every category you trade.' },
    { title: 'Country-by-country analytics', text: 'Compare demand, growth and profitability market by market.' },
    { title: 'Monthly growth reviews', text: 'Clear metrics, clear decisions and an action plan for the next month.' },
    { title: 'One point of contact', text: 'A single expert who coordinates every iSnap vertical for you.' },
]

// iSnap teams the KAM coordinates (from the Services section), placed at the panel corners.
const teams = [
    { name: 'Marketplace management', pos: 'left-[6%] top-[8%]', x: 18, y: 12 },
    { name: 'Digital growth & PPC', pos: 'right-[6%] top-[8%]', x: 82, y: 12 },
    { name: 'Photography & content', pos: 'bottom-[8%] left-[6%]', x: 18, y: 88 },
    { name: 'Logistics & fulfilment', pos: 'bottom-[8%] right-[6%]', x: 82, y: 88 },
]

const coverage = [
    ['Verticals', 'Every iSnap team'],
    ['Markets', 'Every country you sell in'],
    ['Categories', 'Every category you trade'],
]

// Decorative bar heights for the review mini-chart (no data implied).
const bars = [38, 52, 46, 68, 82]

const TeamPill = ({ name, className = '' }) => (
    <span className={`whitespace-nowrap rounded-full border border-lime bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b0b0b] shadow-[0_8px_18px_-12px_rgba(96,140,30,0.7)] ${className}`}>
        {name}
    </span>
)

const KamVisual = () => (
    <div className="relative overflow-hidden rounded-[2rem] border border-lime/60 bg-[linear-gradient(155deg,color-mix(in_oklab,var(--lime)_45%,white)_0%,color-mix(in_oklab,var(--lime)_12%,white)_60%,white_100%)] px-5 py-8 sm:min-h-136 sm:p-0">
        <div aria-hidden="true" className="grain absolute inset-0 opacity-70" />

        {/* Links from each team to the KAM card (sm and up). */}
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden size-full sm:block">
            {teams.map((team) => (
                <line key={team.name} x1={team.x} y1={team.y} x2="50" y2="50" stroke="#0b0b0b" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
            ))}
        </svg>
        {teams.map((team) => (
            <TeamPill key={team.name} name={team.name} className={`absolute hidden sm:block ${team.pos}`} />
        ))}

        {/* KAM profile card */}
        <div className="relative mx-auto w-full max-w-76 sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
            <div className="rounded-3xl bg-white p-5 shadow-[0_30px_60px_-30px_rgba(60,90,20,0.55)] ring-1 ring-black/5">
                <div className="flex items-center gap-3.5">
                    <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-lime text-sm font-extrabold tracking-wide text-[#0b0b0b] ring-4 ring-lime/30">
                        KAM
                    </span>
                    <div className="min-w-0">
                        <p className="text-[15px] font-bold leading-tight text-[#0b0b0b]">Your key account manager</p>
                        <p className="mt-0.5 text-xs font-medium text-stone-500">Dedicated to your brand</p>
                    </div>
                </div>

                <dl className="mt-5 divide-y divide-black/5 border-y border-black/5">
                    {coverage.map(([label, value]) => (
                        <div key={label} className="flex items-baseline justify-between gap-3 py-2.5">
                            <dt className="text-xs text-stone-500">{label}</dt>
                            <dd className="text-right text-xs font-semibold text-[#0b0b0b]">{value}</dd>
                        </div>
                    ))}
                </dl>

                <div className="mt-4 flex items-end justify-between gap-4 rounded-2xl bg-lime/20 px-4 py-3">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-600">Every month</p>
                        <p className="mt-0.5 text-sm font-bold text-[#0b0b0b]">Growth review</p>
                    </div>
                    <div aria-hidden="true" className="flex h-9 items-end gap-1">
                        {bars.map((height, index) => (
                            <span key={index} style={{ height: `${height}%` }} className={`w-1.5 rounded-full ${index === bars.length - 1 ? 'bg-[#0b0b0b]' : 'bg-lime'}`} />
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Teams on phones: a simple row under the card. */}
        <div className="relative mt-6 sm:hidden">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-600">Coordinating your iSnap teams</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
                {teams.map((team) => <TeamPill key={team.name} name={team.name} />)}
            </div>
        </div>
    </div>
)

const KeyAccountManagement = () => (
    <section id="account-management" aria-labelledby="kam-title" className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                {/* Left: heading, description, the six points and CTA (same side as other sections). */}
                <div>
                    {/* Heading: same style as Global markets and Services. */}
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">Key account management</p>
                    <h2 id="kam-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">
                        One expert who <span className="text-lime">owns your growth</span>, across every vertical and every country
                    </h2>
                    <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted-foreground">
                        Your key account manager understands your business from the seller's side and turns it into
                        simple, practical decisions: where to sell next, what to price, which campaigns to run, and how
                        to keep operations smooth.
                    </p>

                    <ol className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                        {capabilities.map(({ title, text }, index) => (
                            <li key={title} className="border-t-2 border-[#0b0b0b]/10 pt-4">
                                <div className="flex items-baseline gap-3">
                                    <span aria-hidden="true" className="text-sm font-extrabold text-[#0b0b0b]/30">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <h3 className="text-base font-bold leading-snug text-[#0b0b0b]">{title}</h3>
                                </div>
                                <p className="mt-1.5 text-sm leading-6 text-[#0b0b0b]/65">{text}</p>
                            </li>
                        ))}
                    </ol>

                    <div className="mt-9">
                        <Button asChild variant="brand" size="nav" className="text-white">
                            <Link to="/contact">Meet your account manager</Link>
                        </Button>
                    </div>
                </div>

                {/* Right: KAM visual */}
                <KamVisual />
            </div>
        </div>
    </section>
)

export default KeyAccountManagement

import {
    Globe2, Layers, MousePointerClick, PackageCheck, ShieldCheck, Target, TrendingUp, Undo2,
} from 'lucide-react'

/*
 * Performance (website architecture reference, page 3).
 * One unit, side by side:
 *   Left:  heading in the site style (eyebrow + h2 with a lime word), the
 *          reference line, and how it is reported (in iBOSS, by category, by
 *          country: from that line).
 *   Right: the "monthly growth review" panel listing the eight reference
 *          metrics as minimal cards (icon, area, metric name).
 * Light theme, no entrance animations.
 */

const metrics = [
    { title: 'GMV and growth rate', area: 'Growth', icon: TrendingUp },
    { title: 'ROAS and ad cost of sale', area: 'Advertising', icon: Target },
    { title: 'Conversion rate', area: 'Sales', icon: MousePointerClick },
    { title: 'Account health and ratings', area: 'Account', icon: ShieldCheck },
    { title: 'Sell-through and stock cover', area: 'Inventory', icon: PackageCheck },
    { title: 'Returns and cancellations', area: 'Operations', icon: Undo2 },
    { title: 'Profitability by country', area: 'Profit', icon: Globe2 },
    { title: 'Profitability by category', area: 'Profit', icon: Layers },
]

const Performance = () => (
    <section id="performance" aria-labelledby="performance-title" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
            {/* Left: heading, line, how it is reported */}
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">Performance</p>
                <h2 id="performance-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">
                    Growth you can <span className="text-lime">measure</span>, in every market
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
                    Every account runs on clear targets. Your key account manager reports these metrics every month in
                    iBOSS, by category and by country, with the actions that move them.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                    {['Every month', 'In iBOSS', 'By category', 'By country'].map((tag) => (
                        <li key={tag} className="rounded-full border border-lime/60 bg-[color-mix(in_oklab,var(--lime)_12%,white)] px-3 py-1 text-xs font-semibold text-[#0b0b0b]">
                            {tag}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right: the metrics, as one monthly review */}
            <div className="rounded-[1.75rem] border border-black/5 bg-[#f7f9f2] p-3 sm:p-4">
                <div className="flex items-center justify-between gap-3 px-2 pb-4 pt-1 sm:px-3">
                    <p className="flex items-center gap-2 text-sm font-bold text-[#0b0b0b]">
                        <span className="size-2 rounded-full bg-lime ring-4 ring-lime/25" />
                        Your monthly growth review
                    </p>
                    <span className="text-xs font-semibold text-stone-500">{metrics.length} metrics</span>
                </div>

                <ul className="grid gap-2.5 sm:grid-cols-2">
                    {metrics.map(({ title, area, icon: Icon }) => (
                        <li key={title}
                            className="group flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_24px_-18px_rgba(60,90,20,0.45)] ring-1 ring-black/5 transition duration-200 hover:-translate-y-0.5 hover:ring-lime motion-reduce:hover:translate-y-0 sm:gap-3.5 sm:p-4">
                            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-lime/25 sm:size-11 transition-colors duration-200 group-hover:bg-lime">
                                <Icon className="size-5 text-[#0b0b0b]" strokeWidth={2} />
                            </span>
                            <div className="min-w-0">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-400">{area}</p>
                                <h3 className="mt-0.5 text-sm font-semibold leading-snug text-[#0b0b0b] sm:text-[15px]">{title}</h3>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
)

export default Performance

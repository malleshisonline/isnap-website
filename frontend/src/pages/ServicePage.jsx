import { useEffect, useId, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import AuditButton from '@/components/layouts/AuditButton'
import Reveal from '@/components/layouts/Reveal'
import SectionDivider from '@/components/layouts/SectionDivider'
import ServiceVisual, { MarketVisual, RouteChoices } from '@/components/layouts/ServiceVisuals'
import PageNotFound from '@/pages/PageNotFound'
import { contactDetails } from '@/lib/Contact'
import { services } from '@/lib/navigation'
import { marketPages, modelComparison, oldServiceSlugs, servicePages } from '@/lib/service-pages'
import { challengePhotos } from '@/lib/service-photos'
import { useBlogPage } from '@/lib/use-blog-page'

/*
 * Service pages: the parts required by reference/website-content.md, section 4, each as its own section and in that
 * order. `layout` in lib/service-pages.js picks how the hero, challenges, scope and process look, so pages differ.
 * Styling follows the Home page: glow and grid hero, one lime word per heading, dividers between sections.
 */

const blockClass = 'mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16'
const cardClass = 'rounded-[1.75rem] border border-lime/50 shadow-[inset_0_1px_0_#fff,0_0_24px_-4px_rgba(171,227,89,0.35),0_24px_48px_-24px_rgba(130,190,50,0.45)]'
const STEP_MS = 1800

const Heading = ({ text: [plain, lime], ...props }) => (
    <h2 className="text-balance text-2xl font-bold leading-[1.15] tracking-tight text-[#0b0b0b] sm:text-3xl lg:text-4xl" {...props}>{plain} <span className="text-lime">{lime}</span></h2>
)

const Text = ({ children }) => <p className="mt-3 max-w-md text-[15px] leading-7 text-muted-foreground">{children}</p>

const Actions = ({ name, ctaLabel, className = '' }) => {
    const message = encodeURIComponent(`Hi iSnap, I would like to know more about ${name}.`)
    return (
        <div className={`flex flex-wrap gap-3 ${className}`}>
            {ctaLabel ? (
                <Button asChild variant="brand" size="nav" className="text-white"><Link to="/contact">{ctaLabel}</Link></Button>
            ) : (
                <AuditButton className="text-white">Book a Business Audit Call</AuditButton>
            )}
            <Button asChild variant="brandOutline" size="nav" className="bg-white">
                <a href={`${contactDetails.whatsappHref}?text=${message}`} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp aria-hidden="true" />
                    Enquire on WhatsApp
                    <span className="sr-only">(opens in a new tab)</span>
                </a>
            </Button>
        </div>
    )
}

// Moves a highlight through the steps.
const useStep = (count) => {
    const [active, setActive] = useState(0)
    useEffect(() => {
        const timer = setInterval(() => setActive((index) => (index + 1) % count), STEP_MS)
        return () => clearInterval(timer)
    }, [count])
    return active
}

const TrackProcess = ({ steps }) => {
    const id = useId()
    const active = useStep(steps.length)
    return (
        <ol style={{ '--steps': steps.length }} className="tech-card mt-5 grid grid-cols-2 gap-1 rounded-2xl p-2 sm:mt-7 sm:grid-cols-4 lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))]">
            {steps.map((step, index) => (
                <li key={step} className="relative flex items-center gap-2.5 px-3 py-2.5 lg:flex-col lg:items-start lg:gap-3 lg:px-4 lg:py-4">
                    {index === active && (
                        <motion.span layoutId={id} aria-hidden="true" transition={{ type: 'spring', stiffness: 260, damping: 28 }} className="tech-key absolute inset-0 rounded-xl" />
                    )}
                    <span aria-hidden="true" className="relative text-sm tabular-nums text-[#0b0b0b]/65">{index + 1}</span>
                    <span className="relative text-sm font-semibold leading-5 text-[#0b0b0b] lg:text-[15px]">{step}</span>
                </li>
            ))}
        </ol>
    )
}

// A line that fills up to the current step: across on laptops, down on phones.
const LineProcess = ({ steps }) => {
    const active = useStep(steps.length)
    return (
        <ol style={{ '--steps': steps.length }} className="mt-6 grid rounded-[1.75rem] border border-black/5 bg-[#f7f9f2] p-6 sm:mt-8 sm:p-9 lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))]">
            {steps.map((step, index) => (
                <li key={step} className="relative flex items-center gap-4 pb-5 last:pb-0 lg:block lg:pb-0 lg:pr-4">
                    {index < steps.length - 1 && (
                        <span aria-hidden="true" className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-0.5 bg-black/10 lg:left-9 lg:top-[17px] lg:h-0.5 lg:w-[calc(100%-2.25rem)]">
                            <span className={`block size-full origin-top bg-lime transition-transform duration-700 lg:origin-left ${index < active ? 'scale-100' : 'scale-y-0 lg:scale-x-0 lg:scale-y-100'}`} />
                        </span>
                    )}
                    <span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-full border-2 text-sm font-bold tabular-nums text-[#0b0b0b] transition-colors duration-500 ${index <= active ? 'border-lime bg-lime' : 'border-black/15 bg-white'}`}>{index + 1}</span>
                    <span className="text-base font-semibold leading-snug text-[#0b0b0b] lg:mt-4 lg:block">{step}</span>
                </li>
            ))}
        </ol>
    )
}

// For work that repeats: the steps sit on a ring.
const CycleProcess = ({ steps }) => {
    const active = useStep(steps.length)
    return (
        <div className="relative mx-auto mt-3 aspect-square w-full max-w-88 sm:max-w-md lg:mt-0">
            <span aria-hidden="true" className="absolute inset-[14%] rounded-full border-2 border-dashed border-lime" />
            <p aria-hidden="true" className="absolute inset-[32%] grid place-items-center text-center text-sm leading-5 text-[#0b0b0b]/65">Then the cycle repeats</p>
            <ol>
                {steps.map((step, index) => {
                    const angle = (index / steps.length) * 2 * Math.PI - Math.PI / 2
                    return (
                        <li
                            key={step}
                            style={{ left: `${50 + 36 * Math.cos(angle)}%`, top: `${50 + 36 * Math.sin(angle)}%` }}
                            className={`absolute grid min-h-14 w-26 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border px-2 py-2 text-center text-[13px] font-semibold leading-4 text-[#0b0b0b] transition-colors duration-500 sm:w-32 sm:text-[15px] sm:leading-5 ${index === active ? 'border-lime bg-lime' : 'border-black/15 bg-white'}`}
                        >
                            {step}
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}

const processes = { track: TrackProcess, line: LineProcess, cycle: CycleProcess }

/* 1. Hero */
const Backdrop = () => (
    <>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_62%_at_50%_26%,rgba(171,227,89,0.2),transparent_72%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mask-[radial-gradient(ellipse_60%_55%_at_50%_30%,black,transparent)] bg-[linear-gradient(to_right,rgba(11,11,11,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,11,0.05)_1px,transparent_1px)] bg-size-[56px_56px]" />
    </>
)

const Headline = ({ text, highlight }) => {
    const [before, after] = text.split(highlight)
    return <>{before}<span className="text-lime">{highlight}</span>{after}</>
}

const HeroText = ({ name, page, wide }) => (
    <div className={wide ? 'mx-auto flex max-w-4xl flex-col items-center text-center' : ''}>
        <p className="text-xs font-bold uppercase leading-5 tracking-[0.2em] text-link">{name}</p>
        <h1 id="service-title" className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl"><Headline text={page.headline} highlight={page.highlight} /></h1>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground">{page.intro}</p>
        {page.status && <p className="mt-4 w-fit rounded-full border border-lime/60 bg-lime/15 px-3.5 py-1 text-xs font-medium leading-5 text-[#0b0b0b] sm:text-sm">{page.status}</p>}
        <Actions name={name} ctaLabel={page.ctaLabel} className={`mt-6 ${wide ? 'justify-center' : ''}`} />
    </div>
)

const heroGrid = {
    split: 'grid items-center gap-8 lg:grid-cols-2 lg:gap-14',
    flip: 'grid items-center gap-8 lg:grid-cols-2 lg:gap-14 lg:*:first:order-2',
    wide: 'grid gap-8 lg:gap-10',
}

const Hero = ({ service, page }) => {
    const { hero } = page.layout
    const routes = hero === 'routes'
    const wide = routes || hero === 'wide'
    return (
        <section aria-labelledby="service-title" className="relative overflow-hidden">
            <Backdrop />
            <div className={`relative mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-12 ${heroGrid[wide ? 'wide' : hero]}`}>
                <HeroText name={service.name} page={page} wide={wide} />
                {routes ? <RouteChoices markets={service.markets} /> : <ServiceVisual slug={service.slug} />}
            </div>
        </section>
    )
}

// The four marketplace routes as tabs, so visitors see which one is open and can switch.
const RouteTabs = ({ markets }) => {
    const { pathname } = useLocation()
    return (
        <nav aria-label="Marketplace options" className="grid grid-cols-2 gap-x-6 border-b border-black/10 lg:flex lg:gap-x-14">
            {markets.map((market) => (
                <div key={market.name} className="lg:flex lg:items-center lg:gap-x-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b0b0b]/60">{market.name}</p>
                    <div className="grid lg:flex lg:gap-x-6">
                        {market.links.map((link) => {
                            const current = pathname === link.to
                            return <Link key={link.to} to={link.to} aria-label={link.title} aria-current={current ? 'page' : undefined} className={`flex min-h-11 items-center border-b-[3px] text-sm leading-5 text-[#0b0b0b] lg:text-[15px] ${current ? 'border-lime font-bold' : 'border-transparent hover:border-black/20'}`}>{link.name}</Link>
                        })}
                    </div>
                </div>
            ))}
        </nav>
    )
}

const MarketHero = ({ service, page }) => (
    <section aria-labelledby="service-title" className="relative overflow-hidden">
        <Backdrop />
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-5 sm:px-8 lg:pb-16">
            <RouteTabs markets={service.markets} />
            <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
                <div>
                    <h1 id="service-title" className="text-4xl font-bold leading-[1.05] tracking-tight text-[#0b0b0b] sm:text-5xl lg:text-6xl">{page.market} <span className="block text-lime">{page.model}</span></h1>
                    <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">{page.intro}</p>
                    <Actions name={page.name} className="mt-6" />
                </div>
                <MarketVisual market={page.market} model={page.model} />
            </div>
        </div>
    </section>
)

/* 2. Who the service is for: a soft lime band, like the numbers strip on Home. */
const Audience = ({ page, compare }) => (
    <section aria-labelledby="audience" className="border-y border-lime/40 bg-[linear-gradient(90deg,#ffffff_0%,#eef8dc_18%,#e4f4c6_50%,#eef8dc_82%,#ffffff_100%)]">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-12">
            {/* Black here: lime text would disappear on the lime band. */}
            <h2 id="audience" className="text-2xl font-bold leading-[1.15] tracking-tight text-[#0b0b0b] sm:text-3xl">Who this service is for</h2>
            <ul className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-5">
                {page.audience.map((item) => <li key={item} className="flex items-center rounded-2xl bg-white/85 px-5 py-4 text-base font-semibold leading-6 text-[#0b0b0b] shadow-[inset_0_1px_0_#fff,0_12px_24px_-18px_rgba(60,90,20,0.6)] sm:min-h-24">{item}</li>)}
            </ul>
            {compare && (
                <div className="mt-5 rounded-2xl bg-white/85 px-5 py-2 sm:px-7">
                    <table className="w-full table-fixed text-left text-sm leading-6 text-[#0b0b0b] sm:text-[15px]">
                        <caption className="sr-only">B2B eCommerce compared with B2C Quick Commerce</caption>
                        <thead><tr><td className="w-[24%]" />{modelComparison.columns.map((column) => <th key={column} scope="col" className="py-3 pr-3 font-bold sm:text-lg">{column}</th>)}</tr></thead>
                        <tbody>
                            {modelComparison.rows.map(([row, ...cells]) => (
                                <tr key={row} className="border-t border-black/10 align-top"><th scope="row" className="py-2.5 pr-3 font-medium text-[#0b0b0b]/65">{row}</th>{cells.map((cell) => <td key={cell} className="py-2.5 pr-3">{cell}</td>)}</tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    </section>
)

/* 3. Common business challenges: a list beside the heading, a panel of tiles, or beside a photo. */
const Challenges = ({ page, photo }) => {
    const heading = <Heading id="challenges" text={['Common business', 'challenges']} />
    const item = (text) => (
        <li key={text} className="flex items-center gap-3.5 rounded-2xl bg-white p-4 text-[15px] font-semibold leading-6 text-[#0b0b0b] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_24px_-18px_rgba(60,90,20,0.45)] ring-1 ring-black/5">
            <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-black/5"><X className="size-3.5" strokeWidth={2.5} /></span>
            {text}
        </li>
    )
    if (page.layout.challenges === 'photo') {
        const [src, alt] = photo
        return (
            <section aria-labelledby="challenges">
                <div className={`${blockClass} grid items-center gap-7 lg:grid-cols-2 lg:gap-14`}>
                    <img src={src} alt={alt} loading="lazy" className="h-56 w-full rounded-[1.75rem] object-cover sm:h-80 lg:h-full lg:max-h-112" />
                    <div>
                        {heading}
                        <ul className="mt-5 grid gap-2.5 rounded-[1.75rem] bg-[#f7f9f2] p-3 sm:mt-7 sm:p-4">{page.challenges.map(item)}</ul>
                    </div>
                </div>
            </section>
        )
    }
    if (page.layout.challenges === 'list') {
        return (
            <section aria-labelledby="challenges">
                <div className={`${blockClass} grid gap-5 lg:grid-cols-[0.6fr_1fr] lg:gap-14`}>
                    {heading}
                    <ul className="grid gap-2.5 rounded-[1.75rem] border border-black/5 bg-[#f7f9f2] p-3 sm:p-4">{page.challenges.map(item)}</ul>
                </div>
            </section>
        )
    }
    return (
        <section aria-labelledby="challenges">
            <div className={blockClass}>
                {heading}
                <ul className={`mt-5 flex flex-wrap gap-2.5 rounded-[1.75rem] border border-black/5 bg-[#f7f9f2] p-3 *:w-full sm:mt-7 sm:gap-3 sm:p-5 sm:*:w-[calc(50%-0.375rem)] ${page.challenges.length === 4 ? '' : 'lg:*:w-auto lg:*:flex-[1_1_30%]'}`}>{page.challenges.map(item)}</ul>
            </div>
        </section>
    )
}

/* 4. What iSnap does: one lime card like Home Services, or a grid of feature cards. */
const Scope = ({ page }) => {
    const heading = <Heading id="scope" text={page.doesTitle ?? ['What iSnap', 'does']} />
    return (
        <section aria-labelledby="scope">
            <div className={blockClass}>
                {page.layout.does === 'card' ? (
                    <div className={`grid gap-5 bg-linear-to-br from-lime/25 via-white to-lime/10 p-6 sm:p-10 lg:grid-cols-[0.6fr_1fr] lg:gap-14 ${cardClass}`}>
                        {heading}
                        <ul className="grid gap-x-10 sm:grid-cols-2">
                            {page.does.map((item) => <li key={item} className="flex items-start gap-3.5 border-b border-black/[0.07] py-3.5 text-[15px] font-semibold leading-6 text-[#0b0b0b] sm:text-base"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-lime" />{item}</li>)}
                        </ul>
                    </div>
                ) : (
                    <>
                        {heading}
                        <ul className={`mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 ${page.does.length === 8 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                            {page.does.map((item) => <li key={item} className="flex min-h-24 items-end rounded-2xl border border-lime/60 bg-linear-to-b from-white to-lime/20 p-4 text-sm font-semibold leading-5 text-[#0b0b0b] sm:min-h-32 sm:p-5 sm:text-base sm:leading-6">{item}</li>)}
                        </ul>
                    </>
                )}
                {page.extra && (
                    <div className="mt-6 rounded-[1.75rem] border border-black/5 bg-[#f7f9f2] p-6 sm:p-8">
                        <h3 className="text-xl font-bold leading-tight tracking-tight text-[#0b0b0b] sm:text-2xl">{page.extra.title.join(' ')}</h3>
                        <ul className="mt-4 flex flex-wrap gap-2.5">
                            {page.extra.items.map((item) => <li key={item} className="rounded-xl bg-white px-4 py-2.5 text-sm font-medium leading-5 text-[#0b0b0b] ring-1 ring-black/5 sm:text-[15px]">{item}</li>)}
                        </ul>
                    </div>
                )}
            </div>
        </section>
    )
}

/* 5. Step-by-step process */
const ProcessSection = ({ page }) => {
    const Process = processes[page.layout.process]
    const cycle = page.layout.process === 'cycle'
    return (
        <section aria-labelledby="process">
            <div className={blockClass}>
                <div className={cycle ? `grid items-center bg-linear-to-br from-white to-lime/15 p-5 sm:p-9 lg:grid-cols-2 lg:gap-14 ${cardClass}` : ''}>
                <div>
                    <Heading id="process" text={page.stepsTitle ?? ['Our step-by-step', 'process']} />
                    {(page.stepsText || cycle) && <Text>{page.stepsText ?? `${page.steps.length} steps that we repeat, so each round starts from what the last one showed.`}</Text>}
                </div>
                <Process steps={page.steps} />
                </div>
            </div>
        </section>
    )
}

/* 6. Deliverables table */
const Deliverables = ({ page }) => (
    <section aria-labelledby="deliverables">
        <div className={`${blockClass} grid gap-6 lg:grid-cols-[0.6fr_1fr] lg:gap-14`}>
            <div>
                <Heading id="deliverables" text={page.deliverablesTitle ?? ['Your', 'deliverables']} />
                {page.note && <Text>{page.note}</Text>}
            </div>
            <div className={`overflow-hidden bg-white ${cardClass}`}>
                <table aria-labelledby="deliverables" className="w-full text-left text-[15px] leading-6 text-[#0b0b0b]">
                    <thead className="bg-lime/25 text-sm">
                        <tr><th scope="col" className="w-1/2 px-5 py-3.5 font-bold sm:px-7">Deliverable</th><th scope="col" className="px-5 py-3.5 font-bold sm:px-7">Details</th></tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.07]">
                        {page.deliverables.map(([name, detail]) => <tr key={name} className="align-top"><th scope="row" className="px-5 py-4 font-semibold sm:px-7">{name}</th><td className="px-5 py-4 text-muted-foreground sm:px-7">{detail}</td></tr>)}
                    </tbody>
                </table>
            </div>
        </div>
    </section>
)

/* 7. Key business benefits */
const Benefits = ({ page }) => (
    <section aria-labelledby="benefits">
        <div className={blockClass}>
            <Heading id="benefits" text={page.benefitsTitle ?? ['Key business', 'benefits']} />
            <ol className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-3 sm:gap-6">
                {page.benefits.map((item, index) => (
                    <li key={item} className="tech-card rounded-2xl p-5 sm:p-7">
                        <span aria-hidden="true" className="tech-key grid size-9 place-items-center rounded-lg text-sm font-bold tabular-nums text-[#0b0b0b]">{index + 1}</span>
                        <p className="mt-4 text-lg font-bold leading-snug tracking-tight text-[#0b0b0b]">{item}</p>
                    </li>
                ))}
            </ol>
        </div>
    </section>
)

/* 8. FAQs, as on Home */
const Faqs = ({ page }) => (
    <section aria-labelledby="service-faq" className="bg-[#fafaf9]">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
            <Heading id="service-faq" text={['Frequently asked', 'questions']} />
            <div className="mt-5 divide-y divide-black/10 sm:mt-7">
                {page.faqs.map(([question, answer]) => (
                    <details key={question} name="service-faq" className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                            <h3 className="text-base font-semibold leading-snug text-[#0b0b0b] sm:text-lg">{question}</h3>
                            <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-[#0b0b0b]/60 transition-transform duration-200 group-open:rotate-180" />
                        </summary>
                        <p className="pb-5 pr-9 text-[15px] leading-7 text-[#0b0b0b]/70">{answer}</p>
                    </details>
                ))}
            </div>
        </div>
    </section>
)

/* 9 and 10. Audit call and WhatsApp */
const CallToAction = ({ name, page }) => (
    <section aria-labelledby="cta">
        <div className={blockClass}>
            <div className="relative overflow-hidden rounded-[2rem] border border-lime/60 bg-[linear-gradient(155deg,color-mix(in_oklab,var(--lime)_45%,white)_0%,color-mix(in_oklab,var(--lime)_12%,white)_60%,white_100%)] px-6 py-10 text-center sm:py-14">
                <div aria-hidden="true" className="grain absolute inset-0 opacity-70" />
                <div className="relative">
                    <h2 id="cta" className="text-balance text-2xl font-bold leading-[1.15] tracking-tight text-[#0b0b0b] sm:text-3xl lg:text-4xl">{(page.ctaTitle ?? ['Ready to discuss', 'your brand?']).join(' ')}</h2>
                    <p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-[#0b0b0b]/75">{page.ctaLabel ? 'Leave your details, or talk to iSnap on WhatsApp.' : 'Book a call for a review of your business, or ask us on WhatsApp.'}</p>
                    <Actions name={name} ctaLabel={page.ctaLabel} className="mt-6 justify-center" />
                </div>
            </div>
        </div>
    </section>
)

/* 11. Related services */
const Related = ({ slugs }) => (
    <section aria-labelledby="related">
        <div className={blockClass}>
            <Heading id="related" text={['Related iSnap', 'services']} />
            <ul className="mt-4 grid sm:grid-cols-3 sm:gap-8">
                {slugs.map((slug) => services.find((item) => item.slug === slug)).map((item) => (
                    <li key={item.slug}><Link to={item.to} className="flex h-full items-center border-b border-black/15 py-4 text-base font-semibold leading-6 text-[#0b0b0b] transition-colors hover:border-lime sm:border-b-2">{item.name}</Link></li>
                ))}
            </ul>
        </div>
    </section>
)

const Service = ({ service, page, photo }) => {
    const name = page.name ?? service.name
    useBlogPage(`${name} | iSnap`, `${page.headline ?? name}. ${page.intro}`.replace('..', '.'))
    return (
        <main className="bg-white">
            {page.market ? <MarketHero service={service} page={page} /> : <Hero service={service} page={page} />}
            <Reveal><Audience page={page} compare={page.layout.hero === 'routes'} /></Reveal>
            <Reveal effect={page.layout.challenges === 'tiles' ? 'rise' : 'sides'}><Challenges page={page} photo={photo} /></Reveal>
            <SectionDivider />
            <Reveal><Scope page={page} /></Reveal>
            <SectionDivider />
            <Reveal><ProcessSection page={page} /></Reveal>
            <SectionDivider />
            <Reveal effect="sides"><Deliverables page={page} /></Reveal>
            <SectionDivider />
            <Reveal><Benefits page={page} /></Reveal>
            <Reveal><Faqs page={page} /></Reveal>
            <Reveal effect="zoom"><CallToAction name={name} page={page} /></Reveal>
            <SectionDivider />
            <Reveal><Related slugs={page.related} /></Reveal>
        </main>
    )
}

const ServicePage = () => {
    const { slug, market, model } = useParams()
    if (oldServiceSlugs[slug]) return <Navigate to={`/services/${oldServiceSlugs[slug]}`} replace />
    const service = services.find((item) => item.slug === slug)
    // key: a fresh page each time, so the process and open questions reset.
    if (market) {
        const route = service?.markets && marketPages[`${market}/${model}`]
        if (!route) return <PageNotFound />
        const page = { related: servicePages[slug].related, ...route, name: `${route.market} ${route.model}` }
        return <Service key={page.name} service={service} page={page} />
    }
    return service && servicePages[slug] ? <Service key={slug} service={service} page={servicePages[slug]} photo={challengePhotos[slug]} /> : <PageNotFound />
}

export default ServicePage

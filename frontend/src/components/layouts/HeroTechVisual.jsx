import { useState } from 'react'
import {
    Check, CreditCard, FileText, Images, IndianRupee, MapPin, MessageSquareText, Package,
    PackageSearch, RefreshCw, Store, TrendingUp, UserRound, Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { logos } from './Marquee'

/*
 * Right side of the hero: complete boxes that slide in, with a button for each below.
 * They change only when a button is clicked.
 * Owner-approved to keep sliding with reduced motion.
 * Everything shown is illustrative, so it carries no figures. Labels and logos
 * are chosen not to repeat the headline copy or the five-step journey below.
 */
const views = [
        { id: 'change', button: 'Analytics', title: 'Operations workflow', line: 'What is missing, what we do, and what you gain.', View: WorkflowView },

    { id: 'automation', button: 'Automation', title: 'Everyday store tasks', line: 'Automation support with iSnap Intelligence: your business data, used to improve every task.', View: AutomationView },
    { id: 'integration', button: 'Marketplaces', title: 'Marketplace integration', line: 'One product record, adapted for each channel.', View: IntegrationView },
    // { id: 'global', button: 'Global orders', title: 'Global commerce', line: 'Every export order, tracked to the door.', View: GlobalView },
]

const surface = 'rounded-xl border border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(11,11,11,0.05),0_10px_20px_-14px_rgba(11,11,11,0.22)]'

const HeroTechVisual = () => {
    // `previous` is null until the first change, so the box does not slide on page load.
    const [{ active, previous }, setSlide] = useState({ active: 0, previous: null })

    const show = (index) => {
        setSlide((slide) => (index === slide.active ? slide : { active: index, previous: slide.active }))
    }

    const slideClass = (index) => {
        if (index === active) return previous === null ? '' : 'hero-slide-in'
        return index === previous ? 'hero-slide-out' : 'invisible'
    }

    return (
        <div role="group" aria-label="iSnap technology" style={{ '--d': '0.45s' }} className="hero-reveal mx-auto w-full min-w-0 max-w-2xl text-[#0b0b0b] lg:max-w-none">
            {/* Clips the boxes sideways only, so their shadow stays visible below. */}
            <div className="-mx-4 grid overflow-x-clip px-4 sm:-mx-5 sm:px-5">
                {views.map(({ id, title, line, View }, index) => (
                    <div key={id} aria-hidden={index !== active} className={`relative min-w-0 [grid-area:1/1] ${slideClass(index)}`}>
                        {/* Second surface behind the window, for depth. */}
                        <div aria-hidden="true" className="absolute inset-x-6 -bottom-3 h-16 rounded-2xl border border-black/[0.06] bg-white shadow-[0_24px_40px_-24px_rgba(11,11,11,0.3)]" />

                        <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-[#fbfcf8] shadow-[0_2px_4px_rgba(11,11,11,0.04),0_32px_56px_-32px_rgba(11,11,11,0.32)]">
                            <div className="border-b border-black/[0.07] bg-white px-4 py-3 sm:px-5">
                                <p className="text-sm font-bold leading-5 sm:text-[15px]">{title}</p>
                                <p className="text-[11px] leading-5 text-muted-foreground sm:text-xs">{line}</p>
                            </div>
                            <div className="h-72 p-4 sm:h-80 sm:p-5 xl:h-[21.5rem]">
                                <View />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="relative mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
                {views.map(({ id, button }, index) => (
                    <Button
                        key={id}
                        type="button"
                        size="nav"
                        aria-pressed={index === active}
                        onClick={() => show(index)}
                        className={`border border-[#0b0b0b] font-semibold max-sm:px-3.5 max-sm:text-xs ${index === active ? 'bg-[#0b0b0b] text-white hover:bg-[#0b0b0b]' : 'bg-white text-[#0b0b0b] hover:bg-black/5'}`}
                    >
                        {button}
                    </Button>
                ))}
            </div>
        </div>
    )
}

/* 1 · Six routine jobs handled by the iSnap team. */
const jobs = [
    { icon: Images, label: 'Image clean-up' },
    { icon: IndianRupee, label: 'Price updates' },
    { icon: RefreshCw, label: 'Stock sync' },
    { icon: MessageSquareText, label: 'Buyer queries' },
    { icon: CreditCard, label: 'Payment matching' },
    { icon: PackageSearch, label: 'Order routing' },
]

function AutomationView() {
    const rows = [16.5, 50, 83.5]
    const column = (items) => (
        <ul className="relative flex h-full flex-col justify-between">
            {items.map(({ icon: Icon, label }) => (
                <li key={label} className={`flex h-[29%] flex-col justify-center gap-1.5 px-2.5 sm:flex-row sm:items-center sm:justify-start sm:gap-2.5 sm:px-3 ${surface}`}>
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#f1f9e3] sm:size-8">
                        <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <span className="text-[11px] font-semibold leading-tight sm:text-[13px]">{label}</span>
                </li>
            ))}
        </ul>
    )

    return (
        <div className="relative grid h-full grid-cols-[1fr_0.95fr_1fr]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full" fill="none">
                {rows.flatMap((y) => [`M30,${y} C42,${y} 38,50 50,50`, `M50,50 C62,50 58,${y} 70,${y}`]).map((d) => (
                    <g key={d}>
                        <path d={d} stroke="#0b0b0b" strokeOpacity="0.1" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                        <path d={d} stroke="var(--brand-green)" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" className="journey-dash" />
                    </g>
                ))}
            </svg>
            {column(jobs.slice(0, 3))}
            <div className="relative grid place-items-center">
                <div className="rounded-3xl border border-white bg-lime/20 p-1.5 shadow-[0_18px_32px_-18px_rgba(11,11,11,0.35)] backdrop-blur-sm sm:p-2">
                    <div className="grid size-20 place-items-center rounded-2xl border border-black/[0.07] bg-linear-to-b from-white to-[#f3f8e8] shadow-[inset_0_1px_0_#fff] sm:size-28">
                        <div className="text-center">
                            <Users aria-hidden="true" className="mx-auto size-8 sm:size-11" strokeWidth={1.4} />
                            <p className="mt-1 text-[11px] font-bold sm:mt-1.5 sm:text-xs">iSnap team</p>
                        </div>
                    </div>
                </div>
            </div>
            {column(jobs.slice(3))}
        </div>
    )
}

/* 2 · One product record checked against what each marketplace asks for. */
const fields = ['Title', 'Attributes', 'Size chart', 'Tax code']
const channels = [
    { name: 'Ajio', review: 2 },
    { name: 'Nykaa' },
    { name: 'Meesho' },
    { name: 'eBay', review: 3 },
    { name: 'Etsy' },
]
const logoByName = Object.fromEntries(logos.map(({ name, asset }) => [name, asset]))

function IntegrationView() {
    return (
        <div className={`flex h-full flex-col overflow-hidden ${surface}`}>
            <div className="flex items-center gap-2.5 border-b border-black/[0.07] px-3 py-2.5 sm:px-4">
                <span aria-hidden="true" className="grid size-7 place-items-center rounded-lg bg-[#f1f9e3]"><Package className="size-4" strokeWidth={1.75} /></span>
                <p className="text-xs font-semibold sm:text-[13px]">Product record</p>
                <ul className="ml-auto flex gap-3 text-[11px] text-muted-foreground">
                    <li className="flex items-center gap-1.5"><StatusMark ready />Ready</li>
                    <li className="flex items-center gap-1.5"><StatusMark />In review</li>
                </ul>
            </div>
            <table className="w-full flex-1 table-fixed text-center">
                <thead>
                    <tr className="text-[10px] text-muted-foreground sm:text-[11px]">
                        <th scope="col" className="w-[26%]"><span className="sr-only">Marketplace</span></th>
                        {fields.map((field) => <th key={field} scope="col" className="font-medium">{field}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {channels.map(({ name, review }) => (
                        <tr key={name} className="border-t border-black/[0.06]">
                            <th scope="row" className="px-3 sm:px-4">
                                <img src={logoByName[name]} alt={name} width={72} height={20} className="h-4 w-14 object-contain object-left sm:h-5 sm:w-[4.5rem]" />
                            </th>
                            {fields.map((field, index) => (
                                <td key={field}>
                                    <span className="grid place-items-center">
                                        <StatusMark ready={index !== review} />
                                        <span className="sr-only">{index === review ? 'In review' : 'Ready'}</span>
                                    </span>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

function StatusMark({ ready = false }) {
    return ready ? (
        <span aria-hidden="true" className="grid size-4 place-items-center rounded-full bg-lime"><Check className="size-2.5" strokeWidth={3.5} /></span>
    ) : (
        <span aria-hidden="true" className="size-4 rounded-full border-2 border-dashed border-black/30" />
    )
}

/* 3 · Three screens: what a seller is missing, what iSnap does, what they have after. No figures, as none are verified. */
const glass = 'hero-glass rounded-lg border border-white sm:rounded-xl'

function Screen({ tag, title, className, children }) {
    return (
        <div className={`relative isolate flex h-full flex-col overflow-hidden rounded-xl border p-3 sm:p-5 lg:max-xl:p-4 ${className}`}>
            <p className="font-mono text-[10px] font-semibold leading-4 text-[#0b0b0b]/60 sm:text-xs">{tag}</p>
            <p className="text-sm font-bold leading-5 tracking-tight sm:text-lg sm:leading-6 lg:max-xl:text-base">{title}</p>
            <div className="relative mt-2.5 min-h-0 flex-1 sm:mt-4">{children}</div>
        </div>
    )
}

const gaps = [
    { icon: IndianRupee, text: 'Prices differ by channel' },
    { icon: RefreshCw, text: 'Stock out of sync' },
    { icon: FileText, text: 'No regular reports' },
]

function MissingView() {
    return (
        <Screen tag="Before iSnap" title="What is missing" className="hero-screen-before border-black/10">
            <div className="grid h-full grid-cols-2 items-center gap-3 sm:gap-6">
                <div className={`${glass} p-2.5 sm:p-3.5`}>
                    <div className="flex gap-2.5 sm:gap-3">
                        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-lg border border-dashed border-black/25 text-[#0b0b0b]/35 sm:size-16 lg:max-xl:size-12"><Images className="size-4 sm:size-5" strokeWidth={1.5} /></span>
                        <span aria-hidden="true" className="flex flex-1 flex-col justify-center gap-1.5 sm:gap-2">
                            <span className="h-1.5 w-full rounded-full bg-black/10 sm:h-2" />
                            <span className="h-1.5 w-2/3 rounded-full bg-black/10 sm:h-2" />
                        </span>
                    </div>
                    <dl className="mt-2.5 space-y-1.5 text-[10px] sm:mt-3.5 sm:space-y-2 sm:text-xs">
                        {['Images', 'Attributes', 'Size chart'].map((field) => (
                            <div key={field} className="flex items-center justify-between gap-1">
                                <dt className="text-[#0b0b0b]/60">{field}</dt>
                                <dd className="rounded border border-dashed border-black/25 px-1.5 font-medium text-[#0b0b0b]/60">Missing</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <ul className="space-y-2 sm:space-y-3">
                    {gaps.map(({ icon: Icon, text }, index) => (
                        <li key={text} className={`${glass} flex items-center gap-2 px-2.5 py-2 text-[11px] font-semibold leading-3.5 text-[#0b0b0b]/75 sm:gap-2.5 sm:px-3.5 sm:py-3 sm:text-[13px] sm:leading-4 lg:max-xl:text-xs ${index === 1 ? 'ml-2 -mr-1 sm:ml-5 sm:-mr-2' : 'mr-1 sm:mr-3'}`}>
                            <Icon aria-hidden="true" className="size-3.5 shrink-0 text-[#0b0b0b]/45 sm:size-4" strokeWidth={1.75} />
                            {text}
                        </li>
                    ))}
                </ul>
            </div>
        </Screen>
    )
}

const completed = [['Images', 'Added'], ['Attributes', 'Mapped'], ['Size chart', 'Added']]
const services = [
    { icon: Store, text: 'Marketplace launch' },
    { icon: TrendingUp, text: 'Ads reviewed every week' },
    { icon: UserRound, text: 'Your key account manager' },
]

/* The product card from the first screen, now completed by AI, beside what the team does. */
function EngineView() {
    return (
        <Screen tag="With iSnap" title="What we do" className="hero-screen-engine border-lime/70">
            <div className="grid h-full grid-cols-2 items-center gap-3 sm:gap-6">
                <div className={`${glass} relative p-2.5 sm:p-3.5`}>
                    <span className="absolute -right-1.5 -top-2.5 rounded-full border border-white bg-linear-to-b from-[#d9f5a9] to-lime px-2 text-[10px] font-semibold leading-5 shadow-[0_6px_12px_-6px_rgba(110,165,35,0.7)] sm:-right-2 sm:-top-3 sm:px-2.5 sm:text-xs sm:leading-6">AI mapping</span>
                    <div className="flex gap-2.5 sm:gap-3">
                        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-lg bg-linear-to-br from-[#eefad9] to-[#c9ef90] text-[#0b0b0b]/70 sm:size-16 lg:max-xl:size-12"><Package className="size-5 sm:size-7 lg:max-xl:size-5" strokeWidth={1.5} /></span>
                        <span aria-hidden="true" className="flex flex-1 flex-col justify-center gap-1.5 sm:gap-2">
                            <span className="h-1.5 w-full rounded-full bg-lime sm:h-2" />
                            <span className="h-1.5 w-2/3 rounded-full bg-lime/50 sm:h-2" />
                        </span>
                    </div>
                    <dl className="mt-2.5 space-y-1.5 text-[10px] sm:mt-3.5 sm:space-y-2 sm:text-xs">
                        {completed.map(([field, state]) => (
                            <div key={field} className="flex items-center justify-between gap-1">
                                <dt className="text-[#0b0b0b]/60">{field}</dt>
                                <dd className="flex items-center gap-1 rounded bg-lime/30 px-1.5 font-medium text-[#0b0b0b]/80"><Check aria-hidden="true" className="size-2.5 sm:size-3" strokeWidth={2.5} />{state}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <ul className="space-y-2 sm:space-y-3">
                    {services.map(({ icon: Icon, text }, index) => (
                        <li key={text} className={`${glass} flex items-center gap-2 px-2 py-2 text-[11px] font-semibold leading-3.5 text-[#0b0b0b]/80 sm:gap-2.5 sm:px-3 sm:py-2.5 sm:text-[13px] sm:leading-4 lg:max-xl:text-xs ${index === 1 ? 'mr-1 sm:mr-3' : 'ml-1 sm:ml-3'}`}>
                            <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-md bg-lime/35 sm:size-6"><Icon className="size-3 sm:size-3.5" strokeWidth={2} /></span>
                            {text}
                        </li>
                    ))}
                </ul>
            </div>
        </Screen>
    )
}

const reach = [
    { label: 'First marketplace', x: 38, y: 82 },
    { label: 'More marketplaces', x: 57, y: 60 },
    { label: 'Quick commerce', x: 76, y: 36 },
    { label: 'Global markets', x: 95, y: 10 },
]
const reachLine = 'M-6,98 C12,97 26,92 38,82 C46,75 51,68 57,60 C64,51 70,44 76,36 C83,27 89,18 95,10 L106,-4'
const gains = ['Complete listings', 'Prices and stock aligned', 'Regular reports']

function GrowthView() {
    return (
        <Screen tag="After iSnap" title="What you have" className="hero-screen-after border-lime">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 -z-10 size-full overflow-visible" fill="none">
                <defs>
                    <linearGradient id="reach-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="var(--brand-green)" stopOpacity="0.95" />
                        <stop offset="1" stopColor="var(--brand-green)" stopOpacity="0.35" />
                    </linearGradient>
                </defs>
                <path d={`${reachLine} V120 H-6 Z`} fill="url(#reach-area)" />
                <path d={reachLine} stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol>
                {reach.map(({ label, x, y }) => (
                    <li key={label} style={{ left: `${x}%`, top: `${y}%` }} className="absolute">
                        <span aria-hidden="true" className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-[#0b0b0b] shadow-[0_2px_6px_rgba(11,11,11,0.25)] sm:size-3.5" />
                        <span className={`${glass} absolute right-3 top-0 -translate-y-1/2 whitespace-nowrap px-2 py-1 text-[10px] font-semibold leading-4 sm:right-4 sm:px-3 sm:py-1.5 sm:text-[13px] lg:max-xl:text-[11px]`}>{label}</span>
                    </li>
                ))}
            </ol>
            <ul className="absolute bottom-0 right-0 space-y-1 text-[10px] font-semibold leading-3.5 sm:space-y-2 sm:text-[13px] sm:leading-4 lg:max-xl:space-y-1 lg:max-xl:text-[11px]">
                {gains.map((gain) => (
                    <li key={gain} className="flex items-center gap-1.5 sm:gap-2"><Check aria-hidden="true" className="size-3 shrink-0 sm:size-4" strokeWidth={2.5} />{gain}</li>
                ))}
            </ul>
        </Screen>
    )
}

/* First slide: a window that scrolls through three screens, then returns to the first. Hovering holds it still. */
function WorkflowView() {
    return (
        <div className="hero-scroll h-full overflow-hidden rounded-xl">
            <div className="hero-scroll-track flex h-full flex-col gap-5">
                {[MissingView, EngineView, GrowthView].map((View, index) => (
                    <div key={index} className="h-full shrink-0"><View /></div>
                ))}
            </div>
        </div>
    )
}

/* 4 · Orders leaving India, each at a different point of its trip. */
const orderSteps = ['Confirmed', 'Packed', 'Customs', 'In transit', 'Delivered']
const destinations = [
    { country: 'USA', step: 3 },
    { country: 'UK', step: 4 },
    { country: 'UAE', step: 2 },
    { country: 'Singapore', step: 1 },
    { country: 'Australia', step: 0 },
]

function GlobalView() {
    const rows = [8.5, 29.25, 50, 70.75, 91.5]
    return (
        <div className="relative h-full">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full" fill="none">
                {rows.map((y) => (
                    <g key={y}>
                        <path d={`M14,50 C32,50 24,${y} 42,${y}`} stroke="#0b0b0b" strokeOpacity="0.1" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                        <path d={`M14,50 C32,50 24,${y} 42,${y}`} stroke="var(--brand-green)" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" className="journey-dash" />
                    </g>
                ))}
            </svg>
            <div className={`absolute left-0 top-1/2 grid w-[23%] -translate-y-1/2 place-items-center gap-1.5 py-4 sm:py-5 ${surface}`}>
                <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-lime sm:size-10"><MapPin className="size-5" strokeWidth={1.75} /></span>
                <p className="text-xs font-bold sm:text-[13px]">India</p>
            </div>
            <ul className="absolute inset-y-0 right-0 flex w-[60%] flex-col justify-between">
                {destinations.map(({ country, step }) => (
                    <li key={country} className={`flex h-[17%] flex-col justify-center gap-1.5 px-3 sm:px-4 ${surface}`}>
                        <p className="flex items-baseline justify-between gap-2 leading-none">
                            <span className="text-xs font-semibold sm:text-[13px]">{country}</span>
                            <span className="text-[11px] text-muted-foreground">{orderSteps[step]}</span>
                        </p>
                        <span aria-hidden="true" className="flex gap-1">
                            {orderSteps.map((name, index) => <span key={name} className={`h-1 flex-1 rounded-full ${index <= step ? 'bg-lime' : 'bg-black/10'}`} />)}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default HeroTechVisual

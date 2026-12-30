import { Actions, Faqs } from '@/components/layouts/PageParts'
import Reveal from '@/components/layouts/Reveal'
import TechBackdrop from '@/components/layouts/TechBackdrop'
import { blockClass } from '@/lib/page-styles'
import { useBlogPage } from '@/lib/use-blog-page'
import { useStep } from '@/lib/use-step'

/*
 * How we work (reference/fixes.md C5 and reference/website-content.md, section 5): the execution cycle, and the
 * subscription and commission models without prices. The files give only the step and model names; the
 * descriptions, responsibilities and "suits you if" lists are drafted and need the owner's approval.
 * It borrows the About page's backdrop, light and bold headings and shiny cards (owner request).
 */

// [step, what iSnap does, what the client receives]
const steps = [
    ['Audit', 'We review your products, documents and current sales channels.', 'Findings and a launch plan'],
    ['Launch', 'We prepare your accounts and follow up on each application.', 'Status of every application'],
    ['Catalog', 'We write, check and publish your product listings.', 'Catalogue master sheet'],
    ['Manage', 'We look after stock, prices, orders and account health.', 'One key account manager'],
    ['Market', 'We plan campaigns and run them within your approved budget.', 'Campaign calendar'],
    ['Deliver', 'We coordinate shipping and returns through 3PL partners.', 'Shipment updates'],
    ['Report', 'We review the numbers and email them to you.', 'Weekly and monthly reports'],
    ['Grow', 'We choose the next products, channels and countries with you.', 'Next action plan'],
]

const roles = [
    ['iSnap', ['Prepares accounts, listings and campaigns', 'Runs daily marketplace work', 'Follows up with platforms and partners', 'Reports progress and suggests next actions']],
    ['Your team', ['Shares product details and documents', 'Approves prices, offers and budgets', 'Keeps stock ready for orders', 'Reviews the monthly report with us']],
]

const updates = [['As needed', 'Quick updates on WhatsApp'], ['Every week', 'Performance report by email'], ['Every month', 'Business review and next actions'], ['Once iBOSS launches', 'Daily progress and full analysis in one place']]

const models = [
    ['Subscription', 'Ongoing management, planned month by month.', ['You want steady support across channels', 'You need catalogue, marketing and operations together', 'You are building your online business step by step']],
    ['Commission', 'An engagement linked to the sales we manage.', ['Your products are ready to sell', 'You have regular stock', 'You want our work tied to sales']],
]

const included = ['A dedicated key account manager', 'Set-up and ongoing management', 'Weekly and monthly reports', 'One team for all services']

const faqs = [
    ['Which model is right for my brand?', 'It depends on your products, channels and stage of growth. We suggest a model after the audit and explain why.'],
    ['Do both models include a key account manager?', 'Yes. You have one contact person in both models.'],
    ['Can iSnap only set up my accounts?', 'No. We do not take launch-only projects. Every engagement includes set-up and ongoing management.'],
    ['Do you guarantee sales?', 'No. We agree targets and report on them openly, but sales depend on your product, price and market.'],
]

const Heading = ({ text: [light, bold], ...props }) => (
    <h2 className="text-balance text-[1.75rem] font-normal leading-tight tracking-tight text-[#0b0b0b] sm:text-4xl" {...props}>{light} <strong className="font-extrabold">{bold}</strong></h2>
)

// The eight steps as a loop around the key account manager.
const CycleRing = ({ active }) => (
    <div role="img" aria-label={`A repeating cycle: ${steps.map(([name]) => name).join(', ')}, led by your key account manager`} className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none">
            <circle cx="50" cy="50" r="39" fill="#fff" stroke="var(--lime)" strokeWidth="0.7" />
            <circle cx="50" cy="50" r="39" pathLength="1" className="circuit-signal stroke-[#0b0b0b]" strokeWidth="1" transform="rotate(-90 50 50)" />
            <circle cx="50" cy="50" r="27" stroke="var(--lime)" strokeOpacity="0.6" strokeWidth="0.4" strokeDasharray="1.2 1.4" />
        </svg>
        {/* Wrapper because .tech-card sets its own position. */}
        <div className="absolute inset-[29%]">
            <div className="tech-card grid size-full place-content-center rounded-full px-3 text-center">
                <p className="text-sm font-bold leading-tight tracking-tight text-[#0b0b0b] sm:text-lg">Your key account manager</p>
                <p className="mt-1 text-xs leading-4 text-[#0b0b0b]/65 sm:text-sm">leads every step</p>
            </div>
        </div>
        {steps.map(([name], index) => {
            const angle = (index / steps.length) * 2 * Math.PI - Math.PI / 2
            return (
                <span
                    key={name}
                    style={{ left: `${50 + 39 * Math.cos(angle)}%`, top: `${50 + 39 * Math.sin(angle)}%` }}
                    className={`absolute grid h-10 w-18 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl border text-[13px] font-semibold text-[#0b0b0b] transition-colors duration-500 sm:h-12 sm:w-24 sm:text-base ${index === active ? 'border-lime bg-lime' : 'border-lime/60 bg-white'}`}
                >
                    {name}
                </span>
            )
        })}
    </div>
)

const HowWeWork = () => {
    const active = useStep(steps.length)
    useBlogPage('How We Work | iSnap', 'How iSnap works with brands and manufacturers: the full execution cycle from audit to growth, and our subscription and commission models.')

    return (
        <main className="relative isolate overflow-x-clip bg-white">
            <TechBackdrop circuitClassName="max-lg:hidden" />
            <section aria-labelledby="how-title">
                <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:pb-16 lg:pt-12">
                    <div>
                        <p className="text-xs font-bold uppercase leading-5 tracking-[0.2em] text-link">How we work</p>
                        <h1 id="how-title" className="mt-3 text-balance text-[2.1rem] font-normal leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-5xl">One team, from the first audit to <strong className="font-extrabold">ongoing growth</strong></h1>
                        <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground">We do not stop at launch. Every brand follows the same clear cycle, led by one key account manager.</p>
                        <Actions name="how iSnap works" className="mt-6" />
                    </div>
                    <CycleRing active={active} />
                </div>
            </section>

            <Reveal>
                <section aria-labelledby="models">
                    <div className={blockClass}>
                        <Heading id="models" text={['Two ways to', 'work with us']} />
                        <div className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-2 lg:gap-7">
                            {models.map(([name, text, fits]) => (
                                <div key={name} className="tech-card rounded-3xl p-6 sm:p-9">
                                    <h3 className="text-2xl font-bold leading-tight tracking-tight text-[#0b0b0b] sm:text-3xl">{name}</h3>
                                    <p className="mt-2 text-[15px] leading-7 text-muted-foreground sm:text-base">{text}</p>
                                    <p className="mt-5 text-sm font-bold text-[#0b0b0b]">Suits you if</p>
                                    <ul className="mt-1 divide-y divide-black/[0.07]">
                                        {fits.map((fit) => <li key={fit} className="py-3 text-[15px] font-medium leading-6 text-[#0b0b0b]">{fit}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="mt-5 grid gap-x-12 gap-y-4 rounded-[1.75rem] border border-black/5 bg-[#f7f9f2] p-6 sm:p-8 lg:mt-7 lg:grid-cols-[auto_1fr] lg:items-center">
                            <h3 className="text-xl font-bold tracking-tight text-[#0b0b0b]">Included in both</h3>
                            <ul className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                                {included.map((item) => <li key={item} className="flex items-center rounded-xl bg-white px-4 py-3 text-sm font-semibold leading-5 text-[#0b0b0b] ring-1 ring-black/5">{item}</li>)}
                            </ul>
                        </div>
                    </div>
                </section>
            </Reveal>

            <Reveal>
                <section aria-labelledby="cycle">
                    <div className={blockClass}>
                        <Heading id="cycle" text={['Our complete', 'execution cycle']} />
                        <ol className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                            {steps.map(([name, work, result], index) => (
                                <li key={name} className="tech-card flex flex-col rounded-2xl p-5 sm:p-6">
                                    <div className="flex items-center gap-3">
                                        <span aria-hidden="true" className={`grid size-9 place-items-center rounded-lg text-sm font-bold tabular-nums text-[#0b0b0b] ${index === active ? 'tech-key' : 'bg-black/5'}`}>{index + 1}</span>
                                        <h3 className="text-xl font-bold leading-tight tracking-tight text-[#0b0b0b]">{name}</h3>
                                    </div>
                                    <p className="mb-4 mt-3 text-[15px] leading-6 text-[#0b0b0b]/75">{work}</p>
                                    <p className="mt-auto border-t border-black/10 pt-3 text-sm leading-5 text-[#0b0b0b]/65">You receive <span className="block font-semibold text-[#0b0b0b]">{result}</span></p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>
            </Reveal>

            <Reveal>
                <section aria-labelledby="roles" className="border-y border-lime/40 bg-[linear-gradient(90deg,#ffffff_0%,#eef8dc_18%,#e4f4c6_50%,#eef8dc_82%,#ffffff_100%)]">
                    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
                        <Heading id="roles" text={['Who does', 'what']} />
                        <div className="mt-6 grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_48px_-28px_rgba(60,90,20,0.6)] sm:mt-8 md:grid-cols-2">
                            {roles.map(([who, tasks], index) => (
                                <div key={who} className={`p-6 sm:p-8 ${index ? 'border-t border-black/10 md:border-l md:border-t-0' : ''}`}>
                                    <h3 className="text-xl font-bold tracking-tight text-[#0b0b0b]">{who}</h3>
                                    <ul className="mt-3 divide-y divide-black/[0.07]">
                                        {tasks.map((task) => <li key={task} className="flex items-start gap-3.5 py-3 text-[15px] leading-6 text-[#0b0b0b]"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-lime" />{task}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <dl className="mt-5 grid gap-x-8 sm:mt-7 sm:grid-cols-2 lg:grid-cols-4">
                            {updates.map(([when, what]) => <div key={when} className="border-t border-black/15 py-3.5"><dt className="text-sm leading-5 text-[#0b0b0b]/70">{when}</dt><dd className="text-base font-semibold leading-6 text-[#0b0b0b]">{what}</dd></div>)}
                        </dl>
                    </div>
                </section>
            </Reveal>

            <Reveal><Faqs items={faqs} /></Reveal>

            <Reveal effect="zoom">
                <section aria-labelledby="how-cta">
                    <div className={blockClass}>
                        <div className="relative overflow-hidden rounded-[2rem] border border-lime/60 bg-[linear-gradient(155deg,color-mix(in_oklab,var(--lime)_45%,white)_0%,color-mix(in_oklab,var(--lime)_12%,white)_60%,white_100%)] px-6 py-10 text-center sm:py-14">
                            <div aria-hidden="true" className="grain absolute inset-0 opacity-70" />
                            <div className="relative">
                                <h2 id="how-cta" className="text-balance text-[1.75rem] font-normal leading-tight tracking-tight text-[#0b0b0b] sm:text-4xl">Not sure <strong className="font-extrabold">which model fits?</strong></h2>
                                <p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-[#0b0b0b]/75">Tell us about your brand and we will suggest one.</p>
                                <Actions name="the right engagement model for my brand" className="mt-6 justify-center" />
                            </div>
                        </div>
                    </div>
                </section>
            </Reveal>
        </main>
    )
}

export default HowWeWork

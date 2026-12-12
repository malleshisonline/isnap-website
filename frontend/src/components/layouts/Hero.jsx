import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import HeroStageCards from './HeroStageCards'

/*
 * PLACEHOLDERS: the stats below are not yet verified. Replace each bracketed
 * value with an approved number before launch.
 */
const stats = [
    { value: '[00+]', label: 'Brands served' },
    { value: '[0,000+]', label: 'Products listed' },
    { value: '[0 + D2C]', label: 'Marketplaces and websites' },
    { value: '[0+]', label: 'Years of experience' },
]

// Stagger delay for the load-in animation (see .hero-rise in index.css).
const delay = (seconds) => ({ '--d': `${seconds}s` })

const Hero = () => {
    return (
        <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-background">
            {/* Soft brand glow and a faint grid, fading out from the headline. */}
            <div
                aria-hidden="true"
                className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_60%_62%_at_50%_26%,rgba(171,227,89,0.42),transparent_72%)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[44rem] [background-image:linear-gradient(to_right,rgba(11,11,11,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,11,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_30%,black,transparent)]"
            />

            <div className="relative mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:pt-12">
                <div className="mx-auto max-w-6xl text-center">
                    <p
                        style={delay(0)}
                        className="hero-rise inline-flex cursor-default items-center gap-2 rounded-full border-[0.1px] border-lime bg-lime-50 px-8 py-2.5 text-xs text-lime-500 backdrop-blur-sm transition-[translate,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-lime-100 hover:shadow-[0_6px_14px_-8px_rgba(96,140,30,0.45)] motion-reduce:hover:translate-y-0 sm:text-sm"
                    >
                        {/* <Zap aria-hidden="true" className="size-3.5" /> */}
                        Global eCommerce growth platform
                    </p>

                    <h1
                        id="hero-title"
                        style={delay(0.1)}
                        className="hero-rise mx-auto mt-5 text-[2rem] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[2.6rem] lg:whitespace-nowrap lg:text-[clamp(2.5rem,4.2vw,3.375rem)]"
                    >
                        {/* One line from lg up; the size scales with the viewport so it always fits. */}
                        Sell oEn every market.{' '}
                        {/* Owner-approved: brand green text (#ABE359). Low contrast on white (~1.5:1). */}
                        <span className="text-lime">Grow</span> in every country.
                    </h1>

                    <p
                        style={delay(0.25)}
                        className="hero-rise mx-auto mt-5 max-w-3xl text-sm leading-7 text-muted-foreground text-balance sm:text-[15px] lg:leading-7"
                    >
                        iSnap is a global eCommerce service platform for brands and manufacturers. We launch,
                        manage and grow your business on marketplaces, quick commerce and your own brand store,
                        in India and around the world, with a dedicated key account manager and performance
                        analytics in one AI-powered dashboard.
                    </p>

                    {/* Explore iBOSS: same button as the header CTA; jumps to the iBOSS section (Navbar scrolls to the hash). */}
                    <div style={delay(0.4)} className="hero-rise mt-6">
                        <Button asChild variant="brand" size="nav" className="text-white">
                            <Link to="/#iboss">
                                Explore iBOSS
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="mt-10 pb-16 lg:mt-0 lg:pb-10">
                    <HeroStageCards startDelay={0.5} />
                </div>
            </div>

            <div className="relative border-y border-border bg-secondary/60">
                <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 py-12 sm:px-8 lg:grid-cols-4 lg:py-14">
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className={`flex flex-col-reverse items-center text-center ${index % 2 === 1 ? 'border-l border-border' : ''} ${index === 2 ? 'border-border lg:border-l' : ''}`}
                        >
                            <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
                            <dd className="text-3xl font-bold tracking-tight sm:text-[2.75rem]">{stat.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}

export default Hero

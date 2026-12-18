import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import HeroStageCards from './HeroStageCards'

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

            <div className="relative mx-auto max-w-7xl px-4 pt-6 min-[769px]:px-8 min-[769px]:pt-10 lg:pt-12">
                <div className="mx-auto max-w-6xl text-center">
                    <p
                        style={delay(0)}
                        className="hero-rise inline-flex cursor-default items-center gap-2 rounded-full border-[0.1px] border-lime bg-lime-50 px-5 py-2 text-xs min-[769px]:px-8 min-[769px]:py-2.5 text-lime-500 backdrop-blur-sm transition-[translate,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-lime-100 hover:shadow-[0_6px_14px_-8px_rgba(96,140,30,0.45)] motion-reduce:hover:translate-y-0 sm:text-sm"
                    >
                        {/* <Zap aria-hidden="true" className="size-3.5" /> */}
                        Global eCommerce growth platform
                    </p>

                    <h1
                        id="hero-title"
                        style={delay(0.1)}
                        className="hero-rise mx-auto mt-4 max-w-5xl text-balance text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[2.25rem] min-[769px]:mt-5 min-[769px]:text-[2.6rem] lg:text-[clamp(2.5rem,4.2vw,3.375rem)]"
                    >
                        Penetrate the Global Internet Market in{' '}
                        {/* Owner-approved: brand green text (#ABE359). Low contrast on white (~1.5:1). */}
                        <span className="text-lime">10+ Countries</span>, from one Digital Partner.
                    </h1>

                    <p
                        style={delay(0.25)}
                        className="hero-rise mx-auto mt-4 max-w-3xl text-sm leading-6 text-muted-foreground text-balance min-[769px]:mt-5 min-[769px]:text-[15px] min-[769px]:leading-7"
                    >
                        <span className="min-[769px]:hidden">
                            We launch, manage and grow your brand on marketplaces, quick commerce and your own store,
                            in India and worldwide.
                        </span>
                        <span className="hidden min-[769px]:inline">
                            iSnap is a global eCommerce service platform for brands and manufacturers. We launch,
                            manage and grow your business on marketplaces, quick commerce and your own brand store,
                            in India and around the world, with a dedicated key account manager and performance
                            analytics in one AI-powered dashboard.
                        </span>
                    </p>

                    {/* Explore iBOSS jumps to the iBOSS section (Navbar scrolls to the hash). */}
                    <div style={delay(0.4)} className="hero-rise mt-5 min-[769px]:mt-6">
                        <Button asChild variant="brand" size="nav" className="text-white">
                            <Link to="/#iboss">
                                Explore iBOSS
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="mt-6 pb-8 min-[769px]:mt-0 min-[769px]:pb-14 lg:pb-12">
                    <HeroStageCards startDelay={0.5} />
                </div>
            </div>

        </section>
    )
}

export default Hero

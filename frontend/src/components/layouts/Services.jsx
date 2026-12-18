import {
    Building2, Camera, Globe2, Headphones, Megaphone, MonitorSmartphone,
    Search, Store, Truck, UserRoundCheck, WandSparkles, Zap,
} from 'lucide-react'

/*
 * Services (website architecture reference, page 2).
 * Heading styled exactly like Global markets. Twelve green cards, each with an
 * icon, the service name and the reference's description (wording unchanged).
 * Light theme, brand lime token, no entrance animations.
 */

const services = [
    { title: 'AI-powered onboarding', icon: WandSparkles, text: 'One setup to launch on every marketplace, with automated catalog creation, image optimisation and data mapping.' },
    { title: 'Marketplace management', icon: Store, text: 'Uploads, catalog updates, pricing, inventory sync, returns, reconciliation and sales analytics, handled daily.' },
    { title: 'Quick commerce', icon: Zap, text: 'Get listed and stocked on Blinkit, Zepto and Swiggy Instamart for 10-minute delivery demand.' },
    { title: 'Global eCommerce selling', icon: Globe2, text: 'Launch on global marketplaces across North America, Europe, the Middle East, Asia-Pacific and Latin America, with compliant listings, pricing and logistics.' },
    { title: 'Brand store & D2C', icon: MonitorSmartphone, text: 'Fast, mobile-first Shopify stores built for conversions, payments and COD.' },
    { title: 'SEO & GEO optimisation', icon: Search, text: 'Be found on Google and in AI answers from ChatGPT, Gemini and Perplexity.' },
    { title: 'Digital growth & PPC', icon: Megaphone, text: 'Google, Meta, YouTube and marketplace ads with targeting, remarketing and full-funnel reporting.' },
    { title: 'Photography & content', icon: Camera, text: 'Studio and lifestyle shoots, A+ content, reels and banners that lift click-through and conversion.' },
    { title: 'Logistics & fulfilment', icon: Truck, text: 'Pan-India pickup, last-mile delivery and cross-border shipping coordinated with leading logistics partners.' },
    { title: 'CRM & customer support', icon: Headphones, text: 'Order tracking, returns, buyer queries and analytics, in one dashboard.' },
    { title: 'Key account management', icon: UserRoundCheck, text: 'One dedicated expert across every vertical, every category and every country you sell in.' },
    { title: 'B2B & export growth', icon: Building2, text: 'B2B marketplaces, wholesale platforms and export lead generation for manufacturers worldwide.' },
]

const Services = () => (
    <section id="services" aria-labelledby="services-title" className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
            {/* Heading: same style as Global markets. */}
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">Services</p>
            <h2 id="services-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">
                Everything your brand needs to <span className="text-lime">grow</span> online
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted-foreground">
                One partner, end to end: from your first listing to predictable monthly sales across every channel.
            </p>

            {/* Green cards */}
            <ul className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
                {services.map(({ title, icon: Icon, text }) => (
                    <li
                        key={title}
                        className="group rounded-[1.5rem] border border-lime/60 bg-white p-1.5 sm:rounded-[1.75rem] sm:p-2.5 shadow-[0_18px_36px_-28px_rgba(96,140,30,0.9)] transition-[border-color,box-shadow] duration-200 hover:border-lime hover:shadow-[0_24px_44px_-26px_rgba(96,140,30,1)]"
                    >
                        <div className="flex h-full flex-col rounded-[1.2rem] bg-[linear-gradient(150deg,color-mix(in_oklab,var(--lime)_60%,white)_0%,color-mix(in_oklab,var(--lime)_28%,white)_100%)] p-4 sm:rounded-[1.35rem] sm:p-5">
                            <div className="flex items-center gap-3 sm:block">
                                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white text-[#0b0b0b] shadow-[0_6px_14px_-8px_rgba(96,140,30,0.8)] transition-colors duration-200 group-hover:bg-lime sm:size-11">
                                    <Icon className="size-5" />
                                </span>
                                <h3 className="text-base font-bold leading-snug text-[#0b0b0b] sm:mt-5">{title}</h3>
                            </div>
                            <p className="mt-2 text-sm leading-6 text-[#0b0b0b]/70">{text}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </section>
)

export default Services

import amazon from '@/assets/Marketplace logos/amazon-wordmark.png'
import flipkart from '@/assets/Marketplace logos/flipkart.svg'
import shopify from '@/assets/marketplace-logos/shopify-logo.svg'

const platforms = [
    { name: 'Amazon', logo: amazon },
    { name: 'Flipkart', logo: flipkart },
    { name: 'Shopify', logo: shopify },
]

const MarketplacePartners = () => (
    <section id="platforms" aria-labelledby="platforms-title" className="scroll-mt-20 bg-white px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-9 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            <div className="lg:max-w-md">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">Platform coverage</p>
                <h2 id="platforms-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl">
                    Support for the <span className="text-lime">platforms</span> you sell on
                </h2>
            </div>
            <ul className="flex flex-1 items-center justify-between gap-6 sm:gap-10 lg:max-w-2xl">
                {platforms.map(({ name, logo }) => (
                    <li key={name} className="min-w-0">
                        <img src={logo} alt={name} loading="lazy" className="h-8 w-40 max-w-full object-contain sm:h-12 sm:w-44" />
                    </li>
                ))}
            </ul>
        </div>
    </section>
)

export default MarketplacePartners

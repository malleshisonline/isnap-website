import { Link } from 'react-router-dom'
import {
    ArrowRight, Baby, BookOpen, Car, Dumbbell, Factory, Flower2, Gift, Hammer, HeartPulse, Laptop, Leaf, Luggage, Music,
    Palette, PawPrint, Pencil, Pill, Recycle, Refrigerator, Shirt, ShoppingBasket, Sprout, UtensilsCrossed,
} from 'lucide-react'
import { Actions, Backdrop } from '@/components/layouts/PageParts'
import Reveal from '@/components/layouts/Reveal'
import { blockClass } from '@/lib/page-styles'
import { useBlogPage } from '@/lib/use-blog-page'
import footwear from '@/assets/categories/footwear.webp'
import watches from '@/assets/categories/watches.webp'
import beauty from '@/assets/categories/beauty.webp'
import electronics from '@/assets/categories/electronics.webp'
import kitchen from '@/assets/categories/kitchen.webp'
import decor from '@/assets/categories/decor.webp'
import handloom from '@/assets/categories/handloom.webp'
import toys from '@/assets/categories/toys.webp'

// Category names follow reference/image.png. To move a category to a photo card, add its image and entry here.
const photoCategories = [
    ['Footwear', footwear],
    ['Jewellery & watches', watches],
    ['Beauty & personal care', beauty],
    ['Mobiles & electronics', electronics],
    ['Home & kitchen', kitchen],
    ['Furniture & décor', decor],
    ['Handlooms & handicrafts', handloom],
    ['Toys & games', toys],
]

const iconCategories = [
    ['Fashion & apparel', Shirt],
    ['Bags & luggage', Luggage],
    ['Health & wellness', HeartPulse],
    ['Pharma & OTC', Pill],
    ['Ayurveda & herbal', Leaf],
    ['Food & beverages', UtensilsCrossed],
    ['Grocery & FMCG', ShoppingBasket],
    ['Organic & natural', Sprout],
    ['Tools & home improvement', Hammer],
    ['Computers & accessories', Laptop],
    ['Appliances', Refrigerator],
    ['Baby & kids', Baby],
    ['Sports & fitness', Dumbbell],
    ['Automotive', Car],
    ['Industrial & B2B supplies', Factory],
    ['Office & stationery', Pencil],
    ['Books & media', BookOpen],
    ['Pet supplies', PawPrint],
    ['Garden & outdoor', Flower2],
    ['Eco-friendly products', Recycle],
    ['Art & collectibles', Palette],
    ['Musical instruments', Music],
    ['Gifts & festive', Gift],
]

const tileClass = 'flex h-full min-h-16 items-center gap-3 rounded-2xl border p-3 text-[13px] font-semibold leading-snug text-[#0b0b0b] sm:gap-3.5 sm:p-3.5 sm:text-[15px]'

const Categories = () => {
    useBlogPage('Categories | iSnap', 'Product categories iSnap works with on marketplaces worldwide, from fashion, beauty and electronics to grocery, home and industrial supplies.')

    return (
        <main className="bg-white">
            <section aria-labelledby="categories-title" className="relative overflow-hidden">
                <Backdrop />
                <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase leading-5 tracking-[0.2em] text-link">Categories</p>
                            <h1 id="categories-title" className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">Every category, <span className="text-lime">every country</span></h1>
                            <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground">We sell across all major eCommerce categories on marketplaces worldwide, and help you with each platform’s category approvals.</p>
                        </div>
                        <Actions name="selling my product category" className="shrink-0" />
                    </div>

                    <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-10 lg:grid-cols-4">
                        {photoCategories.map(([name, image]) => (
                            <li key={name} className="flex flex-col overflow-hidden rounded-2xl border border-lime/50 bg-white shadow-[0_18px_36px_-24px_rgba(130,190,50,0.6)]">
                                {/* Decorative: the name below says what it shows. */}
                                <img src={image} alt="" width={400} height={320} className="aspect-5/4 w-full object-cover" />
                                <h2 className="flex grow items-center px-3.5 py-3 text-[13px] font-semibold leading-snug text-[#0b0b0b] sm:px-4 sm:py-3.5 sm:text-base">{name}</h2>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <Reveal>
                <section aria-labelledby="more-categories" className="border-t border-black/10 bg-[#fcfcfb]">
                    <div className={blockClass}>
                        <h2 id="more-categories" className="text-2xl font-bold leading-[1.15] tracking-tight text-[#0b0b0b] sm:text-3xl lg:text-4xl">More categories <span className="text-lime">we cover</span></h2>
                        <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3.5 md:grid-cols-3 lg:grid-cols-4">
                            {iconCategories.map(([name, Icon]) => (
                                <li key={name} className={`${tileClass} border-black/10 bg-white`}>
                                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-lime/25 sm:size-10"><Icon aria-hidden="true" className="size-[18px] sm:size-5" strokeWidth={1.75} /></span>
                                    {name}
                                </li>
                            ))}
                            <li>
                                <Link to="/contact" className={`${tileClass} justify-between border-lime bg-lime/20 transition-colors hover:bg-lime/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]`}>
                                    Not listed? Ask us
                                    <ArrowRight aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </section>
            </Reveal>
        </main>
    )
}

export default Categories

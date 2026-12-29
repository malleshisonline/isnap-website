import blackstoneBooks from '@/assets/sellers-logo/blackstone-books-logo.svg'
import everg from '@/assets/sellers-logo/everg-logo.svg'
import shoots from '@/assets/sellers-logo/shoots-logo.svg'
import sriBakers from '@/assets/sellers-logo/sri-bakers-logo.webp'

// Heights differ so that wide and compact logos look the same size.
const brands = [
    { name: 'Blackstone Books', logo: blackstoneBooks, size: 'h-4 sm:h-5' },
    { name: 'Everg', logo: everg, size: 'h-9 sm:h-11' },
    { name: 'Shoots', logo: shoots, size: 'h-11 sm:h-14' },
    { name: 'Sri Bakers', logo: sriBakers, size: 'h-14 sm:h-18' },
]

const TrustedBrands = () => (
    <section aria-labelledby="trusted-title" className="bg-white px-5 py-12 sm:px-8 lg:py-16">
        <h2 id="trusted-title" className="text-center text-base font-semibold text-[#0b0b0b]/70 sm:text-lg">
            Trusted by <span className="font-bold text-[#0b0b0b]">200+</span> brands and manufacturers
        </h2>
        <ul className="mx-auto mt-6 grid max-w-5xl grid-cols-2 items-center justify-items-center gap-x-6 gap-y-7 sm:mt-8 md:flex md:justify-between md:gap-10">
            {brands.map(({ name, logo, size }) => (
                <li key={name}>
                    <img src={logo} alt={name} loading="lazy" className={`w-auto max-w-full object-contain ${size}`} />
                </li>
            ))}
        </ul>
    </section>
)

export default TrustedBrands

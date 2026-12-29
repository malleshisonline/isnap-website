import aaegis from '@/assets/sellers-logo/aaegis-logo.png'
import blackstoneBooks from '@/assets/sellers-logo/blackstone-books-logo.svg'
import charminar from '@/assets/sellers-logo/charminar-logo.png'
import everg from '@/assets/sellers-logo/everg-logo.svg'
import floBites from '@/assets/sellers-logo/flo-bites-logo.webp'
import karmaTerra from '@/assets/sellers-logo/karma-terra-logo.png'
import laadliBytes from '@/assets/sellers-logo/laadli-bytes-logo.svg'
import prismosB from '@/assets/sellers-logo/prismos-b-logo.webp'
import rajpal from '@/assets/sellers-logo/rajpal-logo.png'
import rspGoldenDew from '@/assets/sellers-logo/rsp-golden-dew-logo.webp'
import sherkotti from '@/assets/sellers-logo/sherkotti-logo.webp'
import shoots from '@/assets/sellers-logo/shoots-logo.svg'
import sleepFine from '@/assets/sellers-logo/sleepfine-logo.png'
import sriBakers from '@/assets/sellers-logo/sri-bakers-logo.webp'
import sweetone from '@/assets/sellers-logo/sweetone-logo.webp'
import truelay from '@/assets/sellers-logo/truelay-logo.svg'
import under14 from '@/assets/sellers-logo/under14-logo.webp'
import unicare from '@/assets/sellers-logo/unicare-logo.svg'
import vitro from '@/assets/sellers-logo/vitro-logo.webp'

// Heights differ so that wide and compact logos look the same size.
// width and height only set the proportions, so the strip keeps its length while the logos load.
const brands = [
    { name: 'Charminar', logo: charminar, width: 180, height: 74, size: 'h-12 sm:h-14' },
    { name: 'Blackstone Books', logo: blackstoneBooks, width: 400, height: 36, size: 'h-4 sm:h-5' },
    { name: 'Rajpal', logo: rajpal, width: 360, height: 158, size: 'h-12 sm:h-14' },
    { name: 'Everg', logo: everg, width: 231, height: 73, size: 'h-9 sm:h-11' },
    { name: 'Vitro Life Science', logo: vitro, width: 340, height: 375, size: 'h-14 sm:h-18' },
    { name: 'Under14', logo: under14, width: 300, height: 133, size: 'h-13 sm:h-16' },
    { name: 'SleepFine', logo: sleepFine, width: 200, height: 120, size: 'h-12 sm:h-15' },
    { name: 'Laadli Bytes', logo: laadliBytes, width: 1857, height: 1298, size: 'h-14 sm:h-18' },
    { name: 'Shoots', logo: shoots, width: 1140, height: 436, size: 'h-11 sm:h-14' },
    { name: 'Unicare', logo: unicare, width: 144, height: 58, size: 'h-12 sm:h-14' },
    { name: 'Flo Bites', logo: floBites, width: 256, height: 145, size: 'h-12 sm:h-14' },
    { name: 'Sherkotti', logo: sherkotti, width: 360, height: 316, size: 'h-14 sm:h-18' },
    { name: 'Karma Terra', logo: karmaTerra, width: 300, height: 59, size: 'h-6 sm:h-8' },
    { name: 'Sri Bakers', logo: sriBakers, width: 400, height: 256, size: 'h-14 sm:h-18' },
    { name: 'RSP Golden Dew', logo: rspGoldenDew, width: 1774, height: 887, size: 'h-14 sm:h-18' },
    { name: 'Prismos-B', logo: prismosB, width: 200, height: 200, size: 'h-16 sm:h-20' },
    // White logo: it needs a dark backing to be visible on the white page.
    { name: 'Truelay', logo: truelay, width: 397, height: 109, size: 'h-6 sm:h-7', backing: 'rounded-lg bg-[#0b0b0b] px-3.5 py-2.5' },
    { name: 'Sweetone', logo: sweetone, width: 250, height: 150, size: 'h-14 sm:h-18' },
    { name: 'Aaegis', logo: aaegis, width: 88, height: 88, size: 'h-12 sm:h-14' },
]

const BrandList = ({ copy = false }) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center">
        {brands.map(({ name, logo, width, height, size, backing = '' }) => (
            <li key={name} className="shrink-0 px-6 sm:px-9">
                <span className={`block ${backing}`}>
                    <img src={logo} alt={copy ? '' : name} width={width} height={height} decoding="async" fetchPriority="low" className={`w-auto max-w-none object-contain ${size}`} />
                </span>
            </li>
        ))}
    </ul>
)

const TrustedBrands = () => (
    <section aria-labelledby="trusted-title" className="bg-white py-12 lg:py-16">
        <h2 id="trusted-title" className="px-5 text-center text-base font-semibold text-[#0b0b0b]/70 sm:px-8 sm:text-lg">
            Trusted by <span className="font-bold text-[#0b0b0b]">200+</span> brands and manufacturers
        </h2>
        {/* Two identical lists: the track moves by exactly one list, so the loop has no jump. */}
        <div className="mt-6 overflow-hidden mask-x-from-92% sm:mt-8">
            <div className="brand-track flex w-max">
                <BrandList />
                <BrandList copy />
            </div>
        </div>
    </section>
)

export default TrustedBrands

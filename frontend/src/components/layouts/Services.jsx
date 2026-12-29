import { Link } from 'react-router-dom'
import { serviceGroups } from '@/lib/navigation'

const [mainGroup, ...otherGroups] = serviceGroups

// Soft lime glow with a white edge highlight.
const cardClass = 'rounded-[1.75rem] border border-lime/50 shadow-[inset_0_1px_0_#fff,0_0_24px_-4px_rgba(171,227,89,0.35),0_24px_48px_-24px_rgba(130,190,50,0.45)] transition-shadow duration-300 hover:shadow-[inset_0_1px_0_#fff,0_0_36px_-2px_rgba(171,227,89,0.55),0_28px_56px_-24px_rgba(130,190,50,0.55)]'

const ServiceLinks = ({ services, className }) => (
    <ul className="divide-y divide-black/[0.07]">
        {services.map((service) => (
            <li key={service.slug}>
                <Link
                    to={service.to}
                    className={`flex items-center gap-3.5 font-semibold leading-6 tracking-tight text-[#0b0b0b] ${className}`}
                >
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-lime" />
                    <span>{service.name}</span>
                    {service.inDevelopment && (
                        <span className="ml-auto shrink-0 rounded-full border border-lime/60 bg-lime/15 px-2.5 py-0.5 text-xs font-medium leading-5 tracking-normal">In development</span>
                    )}
                </Link>
            </li>
        ))}
    </ul>
)

const Services = () => (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">Services</p>
            <h2 id="services-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">
                Everything your brand needs to <span className="text-lime">grow</span> online
            </h2>

            <div className="mt-8 grid gap-5 sm:mt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-7">
                <div className={`flex flex-col justify-between gap-8 bg-linear-to-br from-lime/20 via-white to-lime/10 p-6 sm:p-10 lg:row-span-2 ${cardClass}`}>
                    <h3 className="max-w-md text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">{mainGroup.name}</h3>
                    <ServiceLinks services={mainGroup.services} className="py-4 text-base sm:text-lg" />
                </div>
                {otherGroups.map((group) => (
                    <div key={group.name} className={`bg-linear-to-br from-white to-lime/10 p-6 sm:p-8 ${cardClass}`}>
                        <h3 className="mb-3 text-xl font-bold leading-tight tracking-tight text-[#0b0b0b] sm:text-2xl">{group.name}</h3>
                        <ServiceLinks services={group.services} className="py-3 text-[15px] sm:text-base" />
                    </div>
                ))}
            </div>
        </div>
    </section>
)

export default Services

import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import AuditButton from '@/components/layouts/AuditButton'
import { contactDetails } from '@/lib/Contact'
import { collectHead } from '@/lib/page-head'

// Parts shared by the service pages and How we work. Home uses Faqs too.

export const Heading = ({ text: [plain, lime], ...props }) => (
    <h2 className="text-balance text-2xl font-bold leading-[1.15] tracking-tight text-[#0b0b0b] sm:text-3xl lg:text-4xl" {...props}>{plain} <span className="text-lime">{lime}</span></h2>
)

export const Actions = ({ name, ctaLabel, className = '' }) => {
    const message = encodeURIComponent(`Hi iSnap, I would like to know more about ${name}.`)
    return (
        <div className={`flex flex-wrap gap-3 ${className}`}>
            {ctaLabel ? (
                <Button asChild variant="brand" size="nav" className="text-white"><Link to="/contact">{ctaLabel}</Link></Button>
            ) : (
                <AuditButton className="text-white">Book a Business Audit Call</AuditButton>
            )}
            <Button asChild variant="brandOutline" size="nav" className="bg-white">
                <a href={`${contactDetails.whatsappHref}?text=${message}`} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp aria-hidden="true" />
                    Enquire on WhatsApp
                    <span className="sr-only">(opens in a new tab)</span>
                </a>
            </Button>
        </div>
    )
}

// Home hero background: soft lime glow and faint grid.
export const Backdrop = () => (
    <>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_62%_at_50%_26%,rgba(171,227,89,0.2),transparent_72%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mask-[radial-gradient(ellipse_60%_55%_at_50%_30%,black,transparent)] bg-[linear-gradient(to_right,rgba(11,11,11,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,11,0.05)_1px,transparent_1px)] bg-size-[56px_56px]" />
    </>
)

// The one FAQ design for the whole site. items: [question, answer] pairs.
export const Faqs = ({ items, id }) => {
    collectHead({ faqs: items })
    return (
        <section id={id} aria-labelledby="faq-title" className="scroll-mt-20 bg-[#fcfcfb] px-5 py-12 sm:px-8 lg:py-16">
            <div className="mx-auto max-w-4xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">FAQ</p>
                <h2 id="faq-title" className="mt-3 text-2xl font-bold leading-[1.15] tracking-tight text-[#0b0b0b] sm:text-3xl lg:text-4xl">
                    Frequently asked <span className="text-lime">questions</span>
                </h2>

                <div className="mt-6 divide-y divide-black/[0.07] sm:mt-8">
                    {items.map(([question, answer]) => (
                        // The shared name lets the browser keep only one answer open at a time.
                        <details key={question} name="faq" className="group">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] sm:py-4 [&::-webkit-details-marker]:hidden">
                                <h3 className="text-[15px] font-medium leading-snug text-[#0b0b0b] sm:text-base">{question}</h3>
                                <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#0b0b0b]/60 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
                            </summary>
                            <p className="pb-4 pr-8 text-sm leading-6 text-[#0b0b0b]/70 sm:pb-5">{answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}

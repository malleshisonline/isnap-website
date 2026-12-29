import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import AuditButton from '@/components/layouts/AuditButton'
import { contactDetails } from '@/lib/Contact'

// Parts shared by the service pages and How we work.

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

// FAQ list, as on Home.
export const Faqs = ({ items, Title = Heading }) => (
    <section aria-labelledby="page-faq" className="bg-[#fafaf9]">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
            <Title id="page-faq" text={['Frequently asked', 'questions']} />
            <div className="mt-5 divide-y divide-black/10 sm:mt-7">
                {items.map(([question, answer]) => (
                    <details key={question} name="page-faq" className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                            <h3 className="text-base font-semibold leading-snug text-[#0b0b0b] sm:text-lg">{question}</h3>
                            <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-[#0b0b0b]/60 transition-transform duration-200 group-open:rotate-180" />
                        </summary>
                        <p className="pb-5 pr-9 text-[15px] leading-7 text-[#0b0b0b]/70">{answer}</p>
                    </details>
                ))}
            </div>
        </div>
    </section>
)

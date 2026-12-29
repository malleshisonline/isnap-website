import { ChevronDown } from 'lucide-react'

const faqs = [
    {
        question: 'Which platforms can iSnap launch my brand on?',
        answer: 'Marketplaces in India and abroad, quick commerce apps and your own brand store. The Global markets section above lists them by region.',
    },
    {
        question: 'How long does it take to onboard with iSnap?',
        answer: 'Timelines depend on your documents and each platform’s approval. Once you share your catalogue, brand details and documents, we prepare your accounts and listings and follow up on each application.',
    },
    {
        question: 'Do I need to create listings separately for each marketplace?',
        answer: 'No. We adapt one set of product details to each marketplace’s format.',
    },
    {
        question: 'Can I start with just one product category?',
        answer: 'Yes. Start with one product or a full catalogue, and we scale as your brand grows.',
    },
    {
        question: 'Will iSnap handle product images and descriptions?',
        answer: 'Yes. Our team can enhance your product images and write optimised descriptions for each platform.',
    },
    {
        question: 'Can I integrate my existing POS with iSnap?',
        answer: 'Yes. We support many popular POS systems. For a custom POS, our tech team helps with the integration so inventory and sales stay in sync.',
    },
    {
        question: 'Do you only set up my accounts?',
        answer: 'No. We don’t take launch-only projects. Every engagement includes set-up plus ongoing growth management and operations.',
    },
    {
        question: 'Will I have a dedicated account manager?',
        answer: 'Yes. One key account manager is your single contact and coordinates every iSnap team for your brand.',
    },
    {
        question: 'Can iSnap help us sell internationally?',
        answer: 'Yes. We support marketplace launch, daily management and cross-border shipping. Each platform and country has its own eligibility rules.',
    },
    {
        question: 'What engagement models do you offer?',
        answer: 'Two: a subscription model and a commission model. Both include a key account manager, and we help you choose the one that suits your brand.',
    },
]

const Faq = () => (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 bg-[#fcfcfb] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">FAQ</p>
            <h2 id="faq-title" className="mt-3 text-2xl font-bold leading-[1.15] tracking-tight text-[#0b0b0b] sm:text-3xl lg:text-4xl">
                Frequently asked <span className="text-lime">questions</span>
            </h2>

            <div className="mt-6 divide-y divide-black/[0.07] sm:mt-8">
                {faqs.map(({ question, answer }) => (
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

export default Faq

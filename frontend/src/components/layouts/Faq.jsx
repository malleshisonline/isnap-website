import { ChevronDown } from 'lucide-react'

const faqs = [
    {
        question: 'Which platforms can iSnap launch my brand on?',
        answer: 'Indian marketplaces such as Amazon, Flipkart, Myntra, Ajio, JioMart and Meesho; quick commerce on Blinkit, Zepto and Swiggy Instamart; global marketplaces across North America, Europe, the Middle East, Asia-Pacific and Latin America; and your own brand store.',
    },
    {
        question: 'How long does it take to onboard with iSnap?',
        answer: 'Within 10 days. Once you share your catalogue, brand details and documents, we set up your accounts and go live across your chosen marketplaces.',
    },
    {
        question: 'Do I need to create listings separately for each marketplace?',
        answer: 'No. You submit your product data once. Our AI maps and formats it, then your listings go out across multiple platforms.',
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
        answer: 'Yes. Your key account manager works across every iSnap vertical and reports performance by category and by country every month.',
    },
    {
        question: 'Can iSnap help us sell internationally?',
        answer: 'Yes. We launch and manage brands on global marketplaces in every major region, coordinate cross-border logistics and run export lead generation for manufacturers.',
    },
    {
        question: 'What engagement models do you offer?',
        answer: 'Two: a subscription model and a commission model. Both include a key account manager, and we help you choose the one that suits your brand.',
    },
]

const Faq = () => (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 bg-[#fafaf9] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-link">FAQ</p>
            <h2 id="faq-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">
                Frequently asked <span className="text-lime">questions</span>
            </h2>

            <div className="mt-8 divide-y divide-black/10 sm:mt-10">
                {faqs.map(({ question, answer }) => (
                    // The shared name lets the browser keep only one answer open at a time.
                    <details key={question} name="faq" className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] sm:py-5 [&::-webkit-details-marker]:hidden">
                            <h3 className="text-base font-semibold leading-snug text-[#0b0b0b] sm:text-lg">{question}</h3>
                            <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-[#0b0b0b]/60 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
                        </summary>
                        <p className="pb-5 pr-9 text-[15px] leading-7 text-[#0b0b0b]/70 sm:pb-6">{answer}</p>
                    </details>
                ))}
            </div>
        </div>
    </section>
)

export default Faq

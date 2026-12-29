import { Faqs } from '@/components/layouts/PageParts'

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

const Faq = () => <Faqs id="faq" items={faqs.map(({ question, answer }) => [question, answer])} />

export default Faq

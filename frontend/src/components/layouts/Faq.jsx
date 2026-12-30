import { Faqs } from '@/components/layouts/PageParts'
import { homeFaqs } from '@/lib/home-faqs'

const Faq = () => <Faqs id="faq" items={homeFaqs.map(({ question, answer }) => [question, answer])} />

export default Faq

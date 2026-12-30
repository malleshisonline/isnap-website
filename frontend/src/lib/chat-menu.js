import { Camera, Globe2, Handshake, LayoutGrid, Megaphone, PlugZap, Rocket, ShoppingBag, Store, Truck, UserRound } from 'lucide-react'
import { homeFaqs } from '@/lib/home-faqs'
import { services } from '@/lib/navigation'
import { servicePages } from '@/lib/service-pages'

/*
 * The guided part of the chat. Every reply is approved website text, so it uses no AI credits.
 * topics: cards that give a reply. contact: ways to reach the team. links: small buttons to move around.
 */
const faqAnswer = (question) => homeFaqs.find((faq) => faq.question === question).answer

const mainMenu = { label: 'Main menu', reply: 'What would you like to know?', next: 'menu' }

const noThanks = { label: 'No, thank you', reply: 'Thank you for contacting iSnap. We look forward to working with you.', next: 'closed' }

const serviceIcons = {
    'marketplace-quick-commerce-ecommerce': Store,
    'global-selling': Globe2,
    'key-account-management': UserRound,
    'd2c-website-brand-store': ShoppingBag,
    'performance-marketing-automation': Megaphone,
    'product-photography-studio': Camera,
    'logistics-last-mile-delivery': Truck,
    'ecommerce-technology-integrations': PlugZap,
}

const serviceOptions = services.map(({ name, slug }) => ({
    label: name,
    icon: serviceIcons[slug],
    title: name,
    reply: `${servicePages[slug].intro}\n${servicePages[slug].does.slice(0, 4).map((item) => `- ${item}`).join('\n')}\nAre you interested in this service?`,
    next: name,
}))

const chooseService = { label: 'Our services', icon: LayoutGrid, reply: 'Which service are you interested in?', next: 'services' }

const topics = [
    chooseService,
    { label: 'How to get started', icon: Rocket, reply: `${faqAnswer('How long does it take to onboard with iSnap?')}\nHow would you like to start?`, next: 'start' },
    { label: 'Sell in other countries', icon: Globe2, reply: faqAnswer('Can iSnap help us sell internationally?'), next: 'menu' },
    { label: 'Engagement models', icon: Handshake, reply: faqAnswer('What engagement models do you offer?'), next: 'menu' },
    { label: 'Your account manager', icon: UserRound, reply: faqAnswer('Will I have a dedicated account manager?'), next: 'menu' },
]

// `next` is 'menu', 'services', 'start', 'ai', 'end', 'closed' or the name of the service just shown. `chosen` is the last option picked:
// the main menu is always complete, and only the topic just answered is left out below its own answer.
export const optionsFor = (next, chosen) => {
    if (next === 'services') return { topics: serviceOptions, links: [mainMenu] }
    if (next === 'start') return { contact: true, links: [mainMenu] }
    if (next === 'ai') return { contact: true, links: [chooseService, mainMenu] }
    if (next === 'end') return { links: [mainMenu, noThanks] }
    if (next === 'closed') return { links: [mainMenu] }
    if (next !== 'menu') return { interestedIn: next, links: [{ ...chooseService, label: 'See other services' }, mainMenu] }

    return { topics: topics.filter(({ label }) => label !== chosen), contact: true }
}

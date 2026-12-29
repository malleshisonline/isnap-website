import PageHero from '@/components/layouts/PageHero'
import SectionDivider from '@/components/layouts/SectionDivider'
import { contactDetails } from '@/lib/Contact'
import { effectiveDate, policyIntro, policySections } from '@/lib/privacy-policy'
import { useBlogPage } from '@/lib/use-blog-page'

const linkClass = 'break-words font-medium text-[#0b0b0b] underline decoration-lime decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]'

const contactLines = [
    ['Email', [[contactDetails.email, `mailto:${contactDetails.email}`]]],
    ['Phone', [[contactDetails.phoneDisplay, contactDetails.phoneHref]]],
    ['Website', [['www.isnap.in', 'https://www.isnap.in'], ['www.isnap.online', 'https://www.isnap.online']]],
]

const Paragraph = ({ text }) => {
    const [before, after] = text.split(contactDetails.email)
    if (after === undefined) return <p>{text}</p>
    return <p>{before}<a href={`mailto:${contactDetails.email}`} className={linkClass}>{contactDetails.email}</a>{after}</p>
}

const Block = ({ block }) => {
    if (typeof block === 'string') return <Paragraph text={block} />
    if (block.heading) return <h3 className="pt-2 font-semibold text-[#0b0b0b]">{block.heading}</h3>
    return (
        <ul className="list-disc space-y-1.5 pl-5 marker:text-lime">
            {block.map((item) => <li key={item} className="pl-1">{item}</li>)}
        </ul>
    )
}

const PrivacyPolicy = () => {
    useBlogPage(
        'Privacy Policy | iSnap',
        'How iSnap collects, uses, stores, shares and protects the personal and business information of sellers and website users.',
    )

    return (
        <main className="bg-white">
            <PageHero title={<>Privacy <span className="text-lime">Policy</span></>} text={`Effective Date: ${effectiveDate}`} />
            <SectionDivider />
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16 lg:py-14">
                <nav aria-label="Privacy Policy sections" className="hidden self-start lg:sticky lg:top-28 lg:block">
                    <ol className="space-y-2.5 border-l border-black/10 pl-5 text-sm leading-5 text-[#0b0b0b]/65">
                        {policySections.map(({ id, title }, index) => (
                            <li key={id}>
                                <a href={`#${id}`} className="hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]">{index + 1}. {title}</a>
                            </li>
                        ))}
                    </ol>
                </nav>

                <div className="min-w-0 space-y-9 text-[15px] leading-7 text-[#0b0b0b]/75">
                    <div className="space-y-3">
                        {policyIntro.map((text) => <p key={text}>{text}</p>)}
                    </div>
                    {policySections.map(({ id, title, blocks }, index) => (
                        <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 space-y-3">
                            <h2 id={`${id}-title`} className="text-lg font-bold leading-snug tracking-tight text-[#0b0b0b] sm:text-xl">{index + 1}. {title}</h2>
                            {blocks.map((block, blockIndex) => <Block key={blockIndex} block={block} />)}
                            {id === 'contact-us' && (
                                <ul className="space-y-1.5">
                                    {contactLines.map(([label, links]) => (
                                        <li key={label}>
                                            {label}: {links.map(([text, href], linkIndex) => (
                                                <span key={href}>{linkIndex > 0 && ' | '}<a href={href} className={linkClass}>{text}</a></span>
                                            ))}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default PrivacyPolicy

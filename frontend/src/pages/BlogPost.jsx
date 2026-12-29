import { ChevronDown } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageHero from '@/components/layouts/PageHero'
import { Button } from '@/components/ui/button'
import { blogPosts } from '@/lib/blog-posts'
import { contactDetails } from '@/lib/Contact'
import { collectHead } from '@/lib/page-head'
import { useBlogPage } from '@/lib/use-blog-page'
import PageNotFound from '@/pages/PageNotFound'

const FAQ_HEADING = 'Frequently asked questions'

// Splits the flat list of blocks into sections, one per h2.
const toSections = (body) => body.reduce((sections, block) => {
    if (block.type === 'h2') return [...sections, { heading: block.text, blocks: [] }]
    const last = sections.at(-1) ?? { blocks: [] }
    return [...sections.slice(0, -1), { ...last, blocks: [...last.blocks, block] }]
}, [])

const Highlighted = ({ text, highlight }) => {
    const [before, after] = text.split(highlight)
    return <>{before}<span className="text-lime">{highlight}</span>{after}</>
}

const Block = ({ block }) => {
    if (block.type === 'list') {
        return (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-lime">
                {block.items.map(({ lead, text }) => (
                    <li key={text} className="pl-1">
                        {lead && <strong className="font-semibold text-[#0b0b0b]">{lead} </strong>}
                        {text}
                    </li>
                ))}
            </ul>
        )
    }
    if (block.type === 'quote') {
        return (
            <blockquote className="mt-5 text-lg font-medium italic leading-snug text-[#0b0b0b] sm:text-xl">
                <p className="border-l-2 border-lime pl-4">{block.text}</p>
            </blockquote>
        )
    }
    return <p className="mt-3">{block.text}</p>
}

// Question and answer pairs, as in the Home page FAQ.
const faqPairs = (blocks) => blocks.flatMap((block, index) => (block.type === 'h3' ? [[block.text, blocks[index + 1].text]] : []))

const Faq = ({ blocks }) => (
    <div className="mt-2 divide-y divide-black/[0.07]">
        {blocks.filter(({ type }) => type === 'h3').map((question) => (
            <details key={question.text} name="blog-faq" className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] sm:py-4 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[15px] font-medium leading-snug text-[#666666] sm:text-base">{question.text}</h3>
                    <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#0b0b0b]/60 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="pb-4 pr-8 text-sm leading-6 sm:pb-5">{blocks[blocks.indexOf(question) + 1].text}</p>
            </details>
        ))}
    </div>
)

const headingStyle = 'text-lg font-bold leading-snug tracking-tight text-[#666666] sm:text-xl'
const contactLink = 'font-semibold text-[#0b0b0b] transition-colors hover:text-[#0b0b0b]/65'

const Article = ({ post }) => {
    useBlogPage(post.seoTitle, post.description, { type: 'article', name: post.title, image: post.image })
    const [intro, ...sections] = toSections(post.body)
    collectHead({ faqs: faqPairs(sections.find(({ heading }) => heading === FAQ_HEADING)?.blocks ?? []) })

    return (
        <main className="bg-white">
            <article>
                <PageHero title={<Highlighted text={post.title} highlight={post.highlight} />} text={post.summary} />

                <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-0">
                    <div className="text-[15px] leading-7 text-muted-foreground">
                        {/* The text wraps around the image on larger screens. */}
                        {post.image && (
                            <img
                                src={post.image}
                                alt={post.imageAlt}
                                style={{ objectPosition: `50% ${post.imageArticleFocus ?? '0%'}` }}
                                className="mb-5 aspect-3/2 w-full rounded-2xl object-cover md:float-right md:mb-6 md:ml-8 md:mt-2 md:w-[46%] lg:ml-10"
                            />
                        )}
                        <div className="[&>*:first-child]:mt-0">
                            {intro.blocks.map((block, position) => <Block key={position} block={block} />)}
                        </div>

                        {sections.map(({ heading, blocks }) => (
                            <section key={heading} className={`mt-8 ${heading === FAQ_HEADING ? 'clear-both' : ''}`}>
                                <h2 className={headingStyle}>
                                    {heading === FAQ_HEADING ? <Highlighted text={heading} highlight="questions" /> : heading}
                                </h2>
                                {heading === FAQ_HEADING
                                    ? <Faq blocks={blocks} />
                                    : blocks.map((block, position) => <Block key={position} block={block} />)}
                            </section>
                        ))}
                    </div>

                    <aside className="mt-8 flex flex-col items-start gap-4 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className={headingStyle}>{post.cta}</h2>
                            <p className="mt-1 text-[15px] leading-7 text-muted-foreground">
                                Speak with the iSnap team:{' '}
                                <a href={contactDetails.phoneHref} className={contactLink}>{contactDetails.phoneDisplay}</a> or{' '}
                                <a href={`mailto:${contactDetails.email}`} className={contactLink}>{contactDetails.email}</a>
                            </p>
                        </div>
                        <Button asChild variant="brand" size="nav" className="shrink-0 text-white">
                            <Link to="/contact">Contact us</Link>
                        </Button>
                    </aside>
                </div>
            </article>
        </main>
    )
}

const BlogPost = () => {
    const { slug } = useParams()
    const post = blogPosts.find((item) => item.slug === slug)
    return post ? <Article key={slug} post={post} /> : <PageNotFound />
}

export default BlogPost

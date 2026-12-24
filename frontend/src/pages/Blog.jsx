import { BookOpen } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import BlogImage, { BlogCover } from '@/components/layouts/BlogImage'
import PageHero from '@/components/layouts/PageHero'
import SectionDivider from '@/components/layouts/SectionDivider'
import { blogPosts } from '@/lib/blog-posts'
import { contactDetails } from '@/lib/Contact'
import { useBlogPage } from '@/lib/use-blog-page'

// Shades of the brand lime, ordered so that neighbouring cards differ.
const tones = [
    'color-mix(in oklab, var(--lime) 26%, white)',
    'color-mix(in oklab, var(--lime) 10%, white)',
    'color-mix(in oklab, oklch(from var(--lime) l c calc(h + 12)) 24%, white)',
    'color-mix(in oklab, var(--lime) 14%, white)',
    'color-mix(in oklab, oklch(from var(--lime) l c calc(h - 10)) 26%, white)',
    'color-mix(in oklab, var(--lime) 10%, white)',
]

// The link covers the whole card.
const cardLink = 'after:absolute after:inset-0 after:z-[2] after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[#0b0b0b] sm:after:rounded-3xl'

const readingMinutes = (body) => {
    const words = body.flatMap(({ text = '', items = [] }) => [text, ...items.flatMap((item) => [item.lead ?? '', item.text])])
        .join(' ').split(/\s+/).filter(Boolean).length
    return Math.max(1, Math.round(words / 200))
}

const coverStyle = 'w-[36%] shrink-0 lg:w-[40%]'

// Text on the left, the tall banner filling the right side.
const Card = ({ tone, cover, icon: Icon, label, tag, title, action, meta }) => (
    <li
        style={{ '--tone': tone }}
        className="group relative flex min-h-52 overflow-hidden rounded-2xl border border-lime/40 bg-[linear-gradient(165deg,white_0%,var(--tone)_70%)] shadow-[0_14px_30px_-24px_rgba(96,140,30,0.5)] transition-[border-color,box-shadow] duration-300 hover:border-lime hover:shadow-[0_20px_38px_-22px_rgba(96,140,30,0.6)] sm:rounded-3xl md:min-h-64 lg:min-h-76"
    >
        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5 lg:p-7">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs font-semibold text-[#0b0b0b]/65">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 font-bold text-[#0b0b0b]">
                    <Icon aria-hidden="true" className="size-3.5" />
                    {label}
                </span>
                {tag}
            </p>
            <h2 className="mb-5 mt-4 text-[17px] font-semibold leading-snug tracking-tight text-[#949494] sm:text-xl md:text-lg lg:mt-6 lg:text-2xl">{title}</h2>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-xs text-[#0b0b0b]/65 sm:text-[13px]">
                <span aria-hidden="true" className="font-semibold text-[#0b0b0b]/85">{action}</span>
                {meta && <span>{meta}</span>}
            </div>
        </div>
        {cover}
    </li>
)

const BlogCard = ({ post, tone, eager }) => (
    <Card
        tone={tone}
        cover={<BlogImage post={post} eager={eager} className={coverStyle} />}
        icon={BookOpen}
        label="Blog"
        tag={post.category}
        title={<Link to={`/blog/${post.slug}`} className={cardLink}>{post.title}</Link>}
        action="Read blog"
        meta={`${readingMinutes(post.body)} min read`}
    />
)

const FollowCard = ({ tone }) => (
    <Card
        tone={tone}
        cover={(
            <div aria-hidden="true" className={coverStyle}>
                <BlogCover><FaLinkedin className="relative size-12 text-[#0b0b0b]/80" /></BlogCover>
            </div>
        )}
        icon={FaLinkedin}
        label="LinkedIn"
        title={(
            <a href={contactDetails.linkedinHref} target="_blank" rel="noopener noreferrer" className={cardLink}>
                Follow iSnap for more updates
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        )}
        action="Visit LinkedIn"
    />
)

const Blog = () => {
    useBlogPage(
        'Blogs | iSnap',
        'Practical articles from iSnap for brands and manufacturers on marketplaces, logistics and eCommerce growth.',
    )

    return (
        <main className="bg-white">
            <PageHero
                title={<>iSnap Blogs: Ideas to help your brand <span className="text-lime">grow</span></>}
                text="Practical reading for brands and manufacturers."
            />
            <SectionDivider />
            <div className="px-5 py-10 sm:px-8 lg:py-14">
                <ul aria-label="All blogs" className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:gap-6">
                    {blogPosts.map((post, index) => <BlogCard key={post.slug} post={post} tone={tones[index % tones.length]} eager={index < 4} />)}
                    <FollowCard tone={tones[blogPosts.length % tones.length]} />
                </ul>
            </div>
        </main>
    )
}

export default Blog

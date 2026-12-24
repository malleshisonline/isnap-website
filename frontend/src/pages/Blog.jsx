import { Link } from 'react-router-dom'
import BlogImage from '@/components/layouts/BlogImage'
import PageHero from '@/components/layouts/PageHero'
import SectionDivider from '@/components/layouts/SectionDivider'
import { blogPosts } from '@/lib/blog-posts'
import { useBlogPage } from '@/lib/use-blog-page'

const BlogCard = ({ post }) => (
    <li className="group relative flex w-[calc(50%-0.375rem)] flex-col overflow-hidden rounded-2xl border border-lime/60 bg-white shadow-[0_18px_36px_-28px_rgba(96,140,30,0.9)] transition duration-200 focus-within:border-lime hover:-translate-y-1 hover:border-lime hover:shadow-[0_26px_44px_-24px_rgba(96,140,30,1)] motion-reduce:hover:translate-y-0 sm:w-[calc(50%-0.5rem)] md:w-[calc((100%-2.5rem)/3)]">
        <BlogImage post={post} className="border-b border-black/5" imageClassName="transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transform-none" />
        <div className="flex flex-1 flex-col items-start p-3 md:p-5">
            <p className="rounded-full bg-lime/25 px-2.5 py-1 text-[11px] font-semibold leading-tight text-[#0b0b0b]">{post.category}</p>
            <h2 className="mt-2.5 text-sm font-bold leading-snug text-[#0b0b0b] md:text-[17px]">
                {/* The link covers the whole card. */}
                <Link to={`/blog/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
            </h2>
            <span aria-hidden="true" className="mt-auto pt-4 text-xs font-semibold text-[#0b0b0b]/70 decoration-lime decoration-2 underline-offset-4 group-hover:text-[#0b0b0b] group-hover:underline md:text-sm">
                Read article
            </span>
        </div>
    </li>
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
                {/* Flex keeps an incomplete last row centred. */}
                <ul aria-label="All blogs" className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3 sm:gap-4 md:gap-5">
                    {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
                </ul>
            </div>
        </main>
    )
}

export default Blog

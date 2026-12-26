import logo from '@/assets/isnap-logo.webp'

// Light cover for cards without a banner: the soft lime glow and faint grid of the page header.
export const BlogCover = ({ children }) => (
    <div className="relative grid size-full place-items-center overflow-hidden bg-[radial-gradient(ellipse_70%_90%_at_50%_45%,rgba(171,227,89,0.38),rgba(171,227,89,0.08)_75%)]">
        <div aria-hidden="true" className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(11,11,11,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,11,0.05)_1px,transparent_1px)] [background-size:28px_28px]" />
        {children}
    </div>
)

// Card cover, sized by the parent. Posts without an image show the logo on light green.
// Banners are cropped from the right, as their text starts on the left; imagePhoneFocus sets the vertical part.
const BlogImage = ({ post, alt = '', eager = false, className = '', imageClassName = '' }) => (
    <div className={`relative overflow-hidden ${className}`}>
        {post.image ? (
            <img src={post.image} alt={alt} loading={eager ? 'eager' : 'lazy'} style={{ objectPosition: `0% ${post.imagePhoneFocus ?? '0%'}` }} className={`absolute inset-0 size-full object-cover ${imageClassName}`} />
        ) : (
            <BlogCover><img src={logo} alt="" loading="lazy" className="relative w-3/5 max-w-40" /></BlogCover>
        )}
    </div>
)

export default BlogImage

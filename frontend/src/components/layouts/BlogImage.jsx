import logo from '@/assets/isnap logo.png'

// The posters are tall: phones show most of the poster, larger screens a short wide strip.
// imageFocus (larger screens) and imagePhoneFocus (phones) set which part of the poster shows.
const BlogImage = ({ post, alt = '', className = '', imageClassName = '' }) => (
    <div className={`aspect-3/4 overflow-hidden md:aspect-13/6 ${className}`}>
        {post.image ? (
            <img src={post.image} alt={alt} style={{ '--focus': post.imageFocus, '--phone-focus': post.imagePhoneFocus ?? '0%' }} className={`size-full object-cover object-[50%_var(--phone-focus)] md:object-[50%_var(--focus)] ${imageClassName}`} />
        ) : (
            <div className="grid size-full place-items-center bg-linear-to-b from-white to-[#eef8dc]">
                <img src={logo} alt="" className="w-1/2 max-w-36" />
            </div>
        )}
    </div>
)

export default BlogImage

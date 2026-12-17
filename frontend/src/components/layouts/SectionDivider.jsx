/*
 * Divider placed between home-page sections so a new section is easy to spot
 * while every section keeps the same white background: a hairline across the
 * content width with a short lime bar in the centre. Decorative only.
 */
const SectionDivider = () => (
    <div aria-hidden="true" className="bg-white px-5 sm:px-8">
        <div className="relative mx-auto flex max-w-7xl items-center justify-center">
            <span className="h-px w-full bg-black/10" />
            <span className="absolute h-1 w-16 rounded-full bg-lime" />
        </div>
    </div>
)

export default SectionDivider

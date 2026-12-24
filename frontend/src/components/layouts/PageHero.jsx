// Shared header for all blog pages, in the Home hero style: soft lime glow, faint grid and centred headline.
const PageHero = ({ title, text }) => (
    <header className="relative overflow-hidden bg-white px-5 pb-6 pt-8 text-center sm:px-8 lg:pb-8 lg:pt-12">
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_50%_30%,rgba(171,227,89,0.42),transparent_72%)]"
        />
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(11,11,11,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,11,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_35%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-4xl">
            <h1 className="text-balance text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-[#0b0b0b] sm:text-3xl lg:text-[2.125rem]">
                {title}
            </h1>
            <p className="mx-auto mt-2.5 max-w-2xl text-balance text-sm leading-6 text-muted-foreground min-[769px]:text-[15px] min-[769px]:leading-7">
                {text}
            </p>
        </div>
    </header>
)

export default PageHero

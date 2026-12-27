const stats = [
    { value: '200+', label: 'Brands & manufacturers' },
        { value: '20+', label: 'Marketplaces Enabled' },

    { value: '15+', label: 'Categories supported' },
        { value: '10+', label: 'Countries' },

    { value: '6', label: 'Global regions' },
    // Placeholder: replace with the owner-approved SKU count before going live.
]

const NumbersStrip = () => (
    <section
        aria-label="iSnap in numbers"
        className="relative mt-6 mb-10 overflow-hidden border-y sm:mt-8 sm:mb-14 lg:mt-10 lg:mb-20 border-black/5 bg-[linear-gradient(90deg,#ffffff_0%,#f4f5f2_30%,#f4f5f2_70%,#ffffff_100%)] md:border-lime/40 md:bg-[linear-gradient(90deg,#ffffff_0%,#eef8dc_18%,#e4f4c6_50%,#eef8dc_82%,#ffffff_100%)] px-4 text-[#0b0b0b] sm:px-8"
    >
        {/* Soft sheen across the top half for the glossy look. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/70 to-transparent" />
        <ul className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-3 gap-y-5 py-5 sm:py-6 md:grid-cols-5 xl:flex xl:items-center xl:justify-between">
            {stats.map(({ value, label }, index) => (
                <li key={label} className="flex items-center justify-center last:col-span-2 md:last:col-span-1 xl:gap-x-10">
                    {index > 0 && <span aria-hidden="true" className="hidden size-1.5 rounded-full bg-lime xl:block" />}
                    <p className="flex flex-col items-center gap-1 text-center xl:flex-row xl:items-baseline xl:gap-2 xl:text-left">
                        <strong className="text-2xl font-bold leading-none tracking-tight sm:text-3xl">{value}</strong>
                        <span className="text-xs font-semibold leading-snug text-[#0b0b0b]/75 sm:text-sm xl:text-base">{label}</span>
                    </p>
                </li>
            ))}
        </ul>
    </section>
)

export default NumbersStrip

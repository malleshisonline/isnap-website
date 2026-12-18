const stats = [
    { value: '200+', label: 'Brands & manufacturers' },
    { value: '10+', label: 'Countries' },
    { value: '30+', label: 'Categories supported' },
    { value: '6', label: 'Global regions' },
    // Placeholder: replace with the owner-approved SKU count before going live.
    { value: '10,000+', label: 'SKUs managed' },
]

const NumbersStrip = () => (
    <section
        aria-label="iSnap in numbers"
        className="relative mt-8 mb-14 overflow-hidden border-y lg:mt-10 lg:mb-20 border-lime/40 bg-[linear-gradient(90deg,#ffffff_0%,#eef8dc_18%,#e4f4c6_50%,#eef8dc_82%,#ffffff_100%)] px-5 text-[#0b0b0b] sm:px-8"
    >
        {/* Soft sheen across the top half for the glossy look. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/70 to-transparent" />
        <ul className="relative mx-auto grid max-w-7xl grid-cols-2 gap-y-4 py-5 sm:py-6 lg:flex lg:items-center lg:justify-between">
            {stats.map(({ value, label }, index) => (
                <li key={label} className="flex items-center justify-center gap-x-6 last:col-span-2 lg:gap-x-5 xl:gap-x-10">
                    {index > 0 && <span aria-hidden="true" className="hidden size-1.5 rounded-full bg-lime lg:block" />}
                    <p className="flex items-baseline gap-2">
                        <strong className="text-2xl font-bold leading-none tracking-tight sm:text-3xl">{value}</strong>
                        <span className="text-sm font-semibold text-[#0b0b0b]/75 sm:text-base">{label}</span>
                    </p>
                </li>
            ))}
        </ul>
    </section>
)

export default NumbersStrip

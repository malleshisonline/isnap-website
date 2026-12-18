import { useState } from 'react'
import { LAND_ROWS, MAP_LAT_TOP, MAP_STEP } from '@/lib/world-dots'

const CELL = 10
const VIEW_W = LAND_ROWS[0].length * CELL
const VIEW_H = LAND_ROWS.length * CELL

// Equirectangular: latitude/longitude to map coordinates.
const project = (lat, lon) => ({
    x: ((lon + 180) / MAP_STEP) * CELL,
    y: ((MAP_LAT_TOP - lat) / MAP_STEP) * CELL,
})

const dotStyle = {
    1: { fill: '#d4d8cb', r: 3.3 },
    2: { fill: '#abe359', r: 3.9 },
    3: { fill: '#0b0b0b', r: 3.9 },
}

// label: which side of the pin the name sits on, so nearby labels do not overlap.
const countries = [
    { name: 'India', lat: 22, lon: 79, label: 'bottom', home: true },
    { name: 'USA', lat: 39, lon: -98, label: 'bottom' },
    { name: 'Canada', lat: 58, lon: -106, label: 'top' },
    { name: 'UK', lat: 53, lon: -1.5, label: 'top' },
    { name: 'UAE', lat: 24.3, lon: 54.4, label: 'left' },
    { name: 'Singapore', lat: 1.35, lon: 103.8, label: 'right' },
    { name: 'Australia', lat: -25, lon: 134, label: 'bottom' },
].map((country) => ({ ...country, ...project(country.lat, country.lon) }))

const home = countries.find((country) => country.home)

// Small markets such as Singapore fall between 2° grid cells, so the cell under each pin is always coloured.
const pinCells = new Map(countries.map((country) => [
    `${Math.floor(country.y / CELL)}-${Math.floor(country.x / CELL)}`,
    country.home ? '3' : '2',
]))

// Land dots grouped by type: 1 land, 2 key market, 3 India.
const dots = { 1: [], 2: [], 3: [] }
LAND_ROWS.forEach((row, r) => {
    ;[...row].forEach((cell, c) => {
        const type = pinCells.get(`${r}-${c}`) ?? cell
        if (type !== '0') dots[type].push({ x: c * CELL + CELL / 2, y: r * CELL + CELL / 2 })
    })
})

// A curved route from India to a country, bowing upwards.
const route = ({ x, y }) => {
    const lift = Math.min(200, Math.hypot(x - home.x, y - home.y) * 0.35)
    return `M ${home.x} ${home.y} Q ${(x + home.x) / 2} ${Math.min(y, home.y) - lift} ${x} ${y}`
}

const labelPosition = {
    top: 'bottom-full left-1/2 mb-3 -translate-x-1/2',
    bottom: 'top-full left-1/2 mt-3 -translate-x-1/2',
    left: 'right-full top-1/2 mr-3 -translate-y-1/2',
    right: 'left-full top-1/2 ml-3 -translate-y-1/2',
}

const WorldMap = () => {
    const [active, setActive] = useState(null)

    return (
        <section id="world-map" aria-labelledby="world-map-title" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
                    <h2 id="world-map-title" className="text-3xl font-bold leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-4xl lg:text-5xl">
                        From India to the <span className="text-lime">world</span>
                    </h2>
                    <p className="max-w-md text-[15px] leading-7 text-muted-foreground">
                        From our base in Hyderabad, we launch and grow brands in key eCommerce markets abroad.
                    </p>
                </div>

                <div className="mt-8 rounded-[1.5rem] border border-lime/40 sm:mt-10 sm:rounded-[2rem] bg-[linear-gradient(180deg,#f4faea_0%,#ffffff_70%)] p-4 sm:p-8">
                    <ul className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                        {countries.map((country) => (
                            <li key={country.name}>
                                <button
                                    type="button"
                                    onMouseEnter={() => setActive(country.name)}
                                    onMouseLeave={() => setActive(null)}
                                    onFocus={() => setActive(country.name)}
                                    onBlur={() => setActive(null)}
                                    onClick={() => setActive(country.name)}
                                    className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors sm:h-10 sm:gap-2 sm:px-4 sm:text-sm ${
                                        active === country.name
                                            ? 'border-[#0b0b0b] bg-[#0b0b0b] text-white'
                                            : 'border-black/10 bg-white text-[#0b0b0b] hover:border-lime'
                                    }`}
                                >
                                    <span aria-hidden="true" className={`size-2.5 rounded-full ${country.home ? 'bg-[#0b0b0b] ring-2 ring-lime' : 'bg-lime'}`} />
                                    {country.name}
                                    {country.home && <span className="text-xs font-medium opacity-70">Home base</span>}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="relative mt-6 sm:mt-8" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
                        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} aria-hidden="true" className="absolute inset-0 h-full w-full">
                            {Object.entries(dots).map(([type, list]) => (
                                <g key={type} fill={dotStyle[type].fill}>
                                    {list.map(({ x, y }) => (
                                        <circle key={`${x}-${y}`} cx={x} cy={y} r={dotStyle[type].r} />
                                    ))}
                                </g>
                            ))}
                            <g fill="none" strokeLinecap="round">
                                {countries.filter((country) => !country.home).map((country) => {
                                    const on = active === country.name
                                    return (
                                        <g key={country.name}>
                                            <path d={route(country)} stroke="#abe359" strokeOpacity={on ? 0.45 : 0.22} strokeWidth={10} />
                                            <path d={route(country)} stroke={on ? '#0b0b0b' : '#7fb52e'} strokeWidth={3} strokeDasharray="2 10" />
                                        </g>
                                    )
                                })}
                            </g>
                        </svg>

                        {/* Pins are HTML so their labels stay readable at every map size. */}
                        <ul aria-hidden="true">
                            {countries.map((country) => {
                                const on = active === country.name
                                return (
                                    <li
                                        key={country.name}
                                        style={{ left: `${(country.x / VIEW_W) * 100}%`, top: `${(country.y / VIEW_H) * 100}%` }}
                                        className={`absolute size-0 ${on ? 'z-10' : ''}`}
                                    >
                                        <span
                                            className={`absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_4px_12px_-2px_rgba(11,11,11,0.35)] transition-transform ${
                                                country.home
                                                    ? 'size-4 border-4 border-lime bg-[#0b0b0b] sm:size-6'
                                                    : 'size-3.5 border-[3px] border-white bg-lime sm:size-5 sm:border-4'
                                            } ${on ? 'scale-125' : ''}`}
                                        />
                                        <span
                                            className={`absolute hidden whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold shadow-[0_6px_16px_-8px_rgba(11,11,11,0.45)] md:block lg:text-sm ${labelPosition[country.label]} ${
                                                on || country.home ? 'bg-[#0b0b0b] text-white' : 'bg-white text-[#0b0b0b] ring-1 ring-lime/60'
                                            }`}
                                        >
                                            {country.name}
                                        </span>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WorldMap

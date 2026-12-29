// Dotted circuit-board background of the About and How we work pages. The parent needs `relative isolate`.

// Circuit-board traces: [path, end x, end y]. A lime signal runs along each one.
const traces = [
    ['M0 60H150L210 120H330L380 170V250', 380, 250],
    ['M0 100H120L200 180H270L310 220V340', 310, 340],
    ['M0 140H90L170 220V300L230 360H400', 400, 360],
    ['M0 330H70L130 390H250L300 440', 300, 440],
    ['M0 370H50L150 470H360', 360, 470],
]

const Circuit = ({ className }) => (
    <svg viewBox="0 0 420 500" className={`absolute w-[26rem] lg:w-[34rem] ${className}`} fill="none">
        {traces.map(([path, x, y], index) => (
            <g key={path}>
                <path d={path} className="stroke-black/12" strokeWidth="1.25" />
                <path d={path} pathLength="1" className="circuit-signal stroke-lime" strokeWidth="2.5" strokeLinecap="round" style={{ animationDelay: `${index * -1.3}s` }} />
                <circle cx={x} cy={y} r="4.5" className="fill-white stroke-black/25" strokeWidth="1.25" />
            </g>
        ))}
    </svg>
)

// circuitClassName: for example to hide the traces on phones.
const TechBackdrop = ({ circuitClassName = '' }) => (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(11,11,11,0.13)_1px,transparent_1.2px)] bg-size-[22px_22px]" />
        <Circuit className={`-right-24 top-0 -scale-x-100 lg:right-0 ${circuitClassName}`} />
        <Circuit className={`-left-40 top-[34%] lg:left-0 ${circuitClassName}`} />
        <Circuit className={`-right-40 top-[62%] -scale-x-100 lg:right-0 ${circuitClassName}`} />
    </div>
)

export default TechBackdrop

// A few circuit traces at the edges of the Home hero, each with a moving lime signal like on the About page.
// [path, end x, end y]
const leftTraces = [
    ['M0 40H70L120 90V190', 120, 190],
    ['M0 80H40L80 120V250L130 300H250', 250, 300],
    ['M0 130H20L45 155V290L95 340H190', 190, 340],
]
const rightTraces = [
    ['M320 20H190L150 60H40', 40, 60],
    ['M320 60H270L230 100V150', 230, 150],
    ['M320 100H295L270 125V260', 270, 260],
]

const gapTraces = [
    ['M0 10H200L236 46H400', 400, 46],
    ['M0 26H150L190 66H300', 300, 66],
]

const Traces = ({ traces, className, viewBox = '0 0 320 360' }) => (
    <svg viewBox={viewBox} className={`absolute ${className}`} fill="none">
        {traces.map(([path, x, y], index) => (
            <g key={path}>
                <path d={path} className="stroke-black/12" strokeWidth="1.25" />
                <path d={path} pathLength="1" className="circuit-signal stroke-lime" strokeWidth="2.5" strokeLinecap="round" style={{ animationDelay: `${index * -2.1}s` }} />
                <circle cx={x} cy={y} r="4.5" className="fill-white stroke-black/25" strokeWidth="1.25" />
            </g>
        ))}
    </svg>
)

// Laptops and wider only: on phones the traces would run behind the text.
const HeroCircuit = () => (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden max-lg:hidden">
        <Traces traces={rightTraces} className="right-0 top-0 w-80" />
        <Traces traces={leftTraces} className="left-0 top-88 w-80 max-[1699px]:hidden" />
    </div>
)

// Laptops: the left traces would run behind the paragraph, so they use the gap beside the hero button instead.
export const HeroGapCircuit = () => (
    <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-40 h-20 w-105 max-xl:hidden min-[1700px]:hidden">
        <Traces traces={gapTraces} viewBox="0 0 420 80" className="inset-0 size-full" />
    </div>
)

export default HeroCircuit

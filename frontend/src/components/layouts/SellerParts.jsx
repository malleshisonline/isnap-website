import { INK, line, skin } from '@/lib/seller-art'

/*
 * The seller and desk, shared by ChallengeArt and BenefitArt. Same look as the hero's "Before iSnap" and "After iSnap"
 * screens (.hero-screen-before / .hero-screen-after): grey for before, green for after, glossy cards on top.
 */
const looks = {
    before: { panel: 'hero-screen-before border-black/10', disc: '#ffffff', discOpacity: 0.5, ring: '#0b0b0b', ringOpacity: 0.14, torso: '#3b3f38', sleeve: '#565b51', cuff: '#6c7266' },
    after: { panel: 'hero-screen-after border-lime', disc: '#abe359', discOpacity: 0.38, ring: '#7fb52e', ringOpacity: 0.5, torso: '#8cc63c', sleeve: '#abe359', cuff: '#c8f08b' },
}

const SHADE = '#dfe3d8'

export const Scene = ({ look, label, className = '', cards, children }) => {
    const { panel, disc, discOpacity, ring, ringOpacity } = looks[look]
    return (
        <div role="img" aria-label={label} className={`relative isolate overflow-hidden rounded-[1.75rem] border shadow-[0_24px_48px_-28px_rgba(60,90,20,0.45)] ${panel} ${className}`}>
            <svg viewBox="0 0 560 410" aria-hidden="true" className="block h-auto w-full">
                <circle cx="280" cy="206" r="196" fill="none" stroke={ring} strokeOpacity={ringOpacity} strokeDasharray="3 8" strokeLinecap="round" strokeWidth="1.5" />
                <circle cx="280" cy="206" r="150" fill={disc} fillOpacity={discOpacity} />
                {children}
            </svg>
            <div aria-hidden="true">{cards}</div>
        </div>
    )
}

export const Torso = ({ look }) => (
    <>
        <path d="M178 372 C178 292 208 262 256 250 H304 C352 262 382 292 382 372 Z" fill={looks[look].torso} />
        <path d="M246 252 C252 284 308 284 314 252 L300 246 H260 Z" fill={looks[look].cuff} />
        <path d="M262 210 V250 C266 270 294 270 298 250 V210 Z" fill={SHADE} />
    </>
)

export const Arm = ({ look, d, cuff }) => (
    <g className="seller-shadow" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="38">
        <path d={d} stroke={looks[look].sleeve} />
        <path d={cuff} stroke={looks[look].cuff} strokeWidth="40" strokeLinecap="butt" />
    </g>
)

export const Head = ({ messy }) => (
    <>
        <circle cx="230" cy="174" r="10" {...skin} />
        <circle cx="330" cy="174" r="10" {...skin} />
        <path d="M231 150 C231 198 248 233 280 233 C312 233 329 198 329 150 C329 116 308 100 280 100 C252 100 231 116 231 150 Z" {...skin} />
        <path d="M227 168 C216 116 240 84 284 82 C328 82 346 116 333 168 C331 152 326 144 319 137 C297 142 270 136 257 123 C251 138 236 148 227 168 Z" fill={INK} />
        {messy && <path d="M256 92 C250 86 248 82 241 82 M274 86 C271 79 272 75 267 70 M296 86 C300 79 299 76 305 71 M315 95 C321 90 322 86 329 87" {...line} strokeWidth="5" />}
    </>
)

export const Desk = () => (
    <>
        <g className="seller-shadow">
            <rect x="218" y="276" width="124" height="82" rx="10" fill="#f4f5f2" />
            <rect x="218" y="276" width="124" height="82" rx="10" fill="none" stroke="#ffffff" strokeWidth="2" />
            <circle cx="280" cy="316" r="7" fill="#abe359" />
            <rect x="206" y="352" width="148" height="7" rx="3.5" fill="#cfd3c9" />
        </g>
        <rect x="-10" y="358" width="580" height="70" fill="#ffffff" />
        <rect x="-10" y="358" width="580" height="10" fill="#0b0b0b" fillOpacity="0.05" />
    </>
)

/* Glossy card or round badge over the scene; `className` sets its place. */
export const Glass = ({ round, className, style, children }) => (
    <div style={style} className={`hero-glass absolute grid border border-white ${round ? 'aspect-square w-[9.5%] min-w-8 place-items-center rounded-full' : 'w-[22%] gap-1.5 rounded-xl p-2 sm:gap-2.5 sm:rounded-2xl sm:p-3.5'} ${className}`}>{children}</div>
)

export const IconTile = ({ icon: Icon, className }) => (
    <span className={`grid size-6 place-items-center rounded-md text-[#0b0b0b] sm:size-9 sm:rounded-lg ${className}`}><Icon className="size-3.5 sm:size-5" strokeWidth={1.75} /></span>
)

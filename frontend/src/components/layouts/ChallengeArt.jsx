const INK = '#0b0b0b'
const LIME = '#abe359'
const outline = { stroke: INK, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }

const delay = (seconds) => ({ '--stress-delay': `${seconds}s` })

const Arm = ({ d }) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={INK} strokeWidth="40" />
        <path d={d} stroke={LIME} strokeWidth="32" />
    </g>
)

// Drawn for the left side of the head; the right hand is the same shape mirrored.
const Hand = () => (
    <g fill="#fff" {...outline}>
        <path d="M214 166 C206 152 208 136 218 128 L240 108 C246 103 253 110 248 116 L240 125 L256 115 C263 111 268 119 262 124 L249 134 L261 130 C268 128 271 136 264 139 L250 147 C246 160 238 172 228 176 Z" />
    </g>
)

const Question = ({ x, y, size, color = INK, wait }) => (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
        <g className="stress-float" style={delay(wait)} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-14 -16 C-14 -38 18 -38 18 -16 C18 -2 2 -2 2 14" />
            <path d="M2 30 V30.5" strokeWidth="10" />
        </g>
    </g>
)

/* A stressed seller at a desk, shown beside the challenges on the service pages. Motion is in index.css ("Stressed seller"). */
const ChallengeArt = ({ className = '' }) => (
    <div className={`grid place-items-center rounded-[1.75rem] border border-lime/50 bg-[linear-gradient(180deg,#f4faea_0%,#ffffff_100%)] p-4 sm:p-6 ${className}`}>
        <svg viewBox="0 0 560 410" role="img" aria-label="Illustration of a stressed seller at a desk, holding their head" className="h-auto w-full max-w-[35rem]">
            {/* Tangled thoughts */}
            <path className="stress-tangle" fill="none" {...outline} strokeWidth="3.5" d="M238 56 C226 30 262 14 282 30 C304 48 262 72 252 50 C244 28 292 10 310 32 C326 54 286 76 272 56 C260 36 304 22 318 46 C326 64 296 74 282 66" />

            <Question x={150} y={78} size={1.05} wait={0} />
            <Question x={410} y={70} size={1.25} color={LIME} wait={0.7} />
            <Question x={84} y={132} size={0.65} color={LIME} wait={1.3} />
            <Question x={494} y={112} size={0.75} wait={1.8} />

            {/* Falling sales */}
            <g className="stress-alert" style={delay(0.4)}>
                <rect x="36" y="176" width="104" height="76" rx="14" fill="#fff" {...outline} strokeWidth="3" />
                <path d="M54 196 L74 212 L90 204 L118 232" fill="none" stroke={LIME} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M104 233 H119 V218" fill="none" stroke={LIME} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Warning */}
            <g className="stress-alert" style={delay(1.6)}>
                <rect x="420" y="170" width="104" height="76" rx="14" fill="#fff" {...outline} strokeWidth="3" />
                <path d="M472 186 L496 228 H448 Z" fill={LIME} {...outline} strokeWidth="3.5" />
                <path d="M472 201 V212 M472 220 V220.5" fill="none" {...outline} />
            </g>

            {/* Seller */}
            <path d="M186 356 C186 288 212 256 256 248 H304 C348 256 374 288 374 356 Z" fill={LIME} {...outline} />
            <path d="M264 214 V250 C268 264 292 264 296 250 V214 Z" fill="#fff" {...outline} />
            <Arm d="M206 300 L166 334 L220 172" />
            <Arm d="M354 300 L394 334 L340 172" />
            <g className="stress-head">
                <path d="M230 158 C230 200 250 234 280 234 C310 234 330 200 330 158 C330 120 308 106 280 106 C252 106 230 120 230 158 Z" fill="#fff" {...outline} />
                <path d="M228 168 C218 122 242 94 262 98 L258 84 L278 94 L288 80 L296 95 L314 88 L312 102 C336 112 340 138 332 168 C328 152 320 142 310 138 L300 146 L288 136 L274 147 L262 137 L250 142 C238 148 232 156 228 168 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
                <path d="M247 168 L267 159 M313 168 L293 159" fill="none" {...outline} strokeWidth="5" />
                <g className="stress-blink">
                    <circle cx="260" cy="181" r="8.5" fill="#fff" {...outline} strokeWidth="3" />
                    <circle cx="300" cy="181" r="8.5" fill="#fff" {...outline} strokeWidth="3" />
                    <circle cx="261" cy="182" r="3.2" fill={INK} />
                    <circle cx="299" cy="182" r="3.2" fill={INK} />
                </g>
                <path d="M262 213 Q268 204 274 212 T286 212 T298 212" fill="none" {...outline} />
                <Hand />
                <g transform="translate(560 0) scale(-1 1)"><Hand /></g>
            </g>
            <path className="stress-sweat" d="M368 122 C378 136 381 142 381 148 A13 13 0 0 1 355 148 C355 142 358 136 368 122 Z" fill="#fff" {...outline} strokeWidth="3.5" />

            {/* Desk */}
            <g {...outline}>
                <rect x="222" y="274" width="116" height="80" rx="10" fill="#e7e5e4" />
                <circle cx="280" cy="314" r="8" fill="#fff" />
                <rect x="44" y="302" width="76" height="52" rx="5" fill="#fff" />
                <path d="M74 302 V322 H90 V302" fill={LIME} />
                <path d="M424 354 L428 342 H512 L516 354 Z" fill="#fff" />
                <rect x="430" y="328" width="80" height="14" rx="3" fill={LIME} />
                <rect x="424" y="314" width="80" height="14" rx="3" fill="#fff" />
                <rect x="434" y="300" width="80" height="14" rx="3" fill="#e7e5e4" />
            </g>
            <rect x="16" y="354" width="528" height="14" rx="7" fill={INK} />
            <path d="M64 368 V402 M496 368 V402" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        </svg>
    </div>
)

export default ChallengeArt

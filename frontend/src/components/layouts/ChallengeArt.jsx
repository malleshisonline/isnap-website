import { CircleAlert, Package, TrendingDown } from 'lucide-react'
import { Arm, Desk, Glass, Head, IconTile, Scene, Torso } from '@/components/layouts/SellerParts'
import { INK, line, skin } from '@/lib/seller-art'

const look = 'before'
const delay = (seconds) => ({ '--stress-delay': `${seconds}s` })

// Drawn for the left side of the head; the right hand is the same shape mirrored.
const Hand = () => <path d="M214 168 C205 152 207 136 218 127 L241 106 C247 101 254 108 249 114 L241 124 L257 113 C264 109 269 117 263 122 L250 133 L262 129 C269 127 272 135 265 138 L251 146 C247 160 239 173 229 178 Z" {...skin} />

const Question = ({ className, wait }) => (
    <Glass round style={delay(wait)} className={`stress-float ${className}`}><span className="text-sm font-bold leading-none text-[#0b0b0b]/70 sm:text-2xl">?</span></Glass>
)

const cards = (
    <>
        <Question className="left-[24%] top-[9%]" wait={0} />
        <Question className="right-[22%] top-[6%]" wait={0.7} />
        <Question className="right-[7%] top-[22%]" wait={1.3} />
        <Glass className="stress-alert left-[5%] top-[36%]">
            <IconTile icon={TrendingDown} className="bg-black/5" />
            <svg viewBox="0 0 80 30" className="w-full"><path d="M3 5 L24 13 L40 9 L58 21 L77 26" fill="none" stroke="#0b0b0b" strokeOpacity="0.45" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Glass>
        <Glass style={delay(1.6)} className="stress-alert right-[5%] top-[46%]">
            <IconTile icon={CircleAlert} className="bg-black/5" />
            <span className="h-1.5 w-full rounded-full bg-black/10 sm:h-2" />
            <span className="h-1.5 w-2/3 rounded-full bg-black/10 sm:h-2" />
        </Glass>
        <Glass className="bottom-[7%] left-[7%] w-auto!"><IconTile icon={Package} className="border border-dashed border-black/25 text-[#0b0b0b]/45!" /></Glass>
    </>
)

/* A stressed seller at a desk, shown beside the challenges on the service pages. Motion is in index.css ("Stressed seller"). */
const ChallengeArt = ({ className }) => (
    <Scene look={look} label="Illustration of a stressed seller at a desk, holding their head" className={className} cards={cards}>
        <path className="stress-tangle" {...line} strokeWidth="2.5" strokeOpacity="0.6" d="M238 42 C226 18 262 4 282 18 C304 34 262 56 252 36 C244 16 292 0 310 20 C326 40 286 60 272 42 C260 24 304 12 318 34 C326 50 296 58 282 52" />
        <Torso look={look} />
        <Arm look={look} d="M204 306 L166 338 L214 190" cuff="M209 205 L220 170" />
        <Arm look={look} d="M356 306 L394 338 L346 190" cuff="M351 205 L340 170" />
        <g className="stress-head">
            <Head messy />
            <path d="M248 167 L267 159 M312 167 L293 159" {...line} />
            <g className="stress-blink">
                <circle cx="260" cy="179" r="4.5" fill={INK} />
                <circle cx="300" cy="179" r="4.5" fill={INK} />
            </g>
            <path d="M252 190 Q260 194 268 190 M292 190 Q300 194 308 190" {...line} strokeWidth="2" strokeOpacity="0.3" />
            <path d="M264 212 Q270 204 275 211 T286 211 T297 211" {...line} />
            <Hand />
            <g transform="translate(560 0) scale(-1 1)"><Hand /></g>
        </g>
        <path className="stress-sweat" d="M364 128 C372 140 375 145 375 150 A11 11 0 0 1 353 150 C353 145 356 140 364 128 Z" fill="#ffffff" stroke="#9aa192" strokeWidth="1.5" />
        <Desk />
    </Scene>
)

export default ChallengeArt

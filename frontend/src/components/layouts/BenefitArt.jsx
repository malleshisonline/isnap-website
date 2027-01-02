import { Check, Package, Star, TrendingUp } from 'lucide-react'
import { Arm, Desk, Glass, Head, IconTile, Scene, Torso } from '@/components/layouts/SellerParts'
import { INK, line, skin } from '@/lib/seller-art'

const look = 'after'
const delay = (seconds) => ({ '--cheer-delay': `${seconds}s` })

const Hand = () => (
    <g transform="translate(150 140) rotate(-8)">
        <path d="M-12 40 L-15 16 C-20 4 -20 -6 -17 -12 L-24 -27 C-27 -34 -18 -38 -14 -31 L-8 -19 L-10 -39 C-10 -47 -1 -47 0 -39 L2 -20 L7 -38 C9 -45 18 -43 16 -35 L12 -16 L20 -25 C25 -31 32 -25 28 -19 L17 2 C15 10 14 13 13 17 L13 40 Z" {...skin} />
    </g>
)

const Badge = ({ icon: Icon, className, wait }) => (
    <Glass round style={delay(wait)} className={`cheer-float ${className}`}><span className="tech-key grid size-[64%] place-items-center rounded-full text-[#0b0b0b]"><Icon className="size-1/2" strokeWidth={2.75} /></span></Glass>
)

const cards = (
    <>
        <Badge icon={Star} className="left-[45.25%] top-[3%]" wait={0} />
        <Badge icon={Check} className="left-[8%] top-[14%]" wait={0.9} />
        <Badge icon={Check} className="right-[8%] top-[14%]" wait={1.5} />
        {/* No figures, so it promises nothing. */}
        <Glass className="left-[3%] top-[41%] w-[20%]!">
            <IconTile icon={TrendingUp} className="tech-key" />
            <svg viewBox="0 0 80 30" className="w-full"><path className="cheer-chart" pathLength="1" d="M3 26 L24 18 L40 21 L58 9 L77 4" fill="none" stroke="#8cc63c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Glass>
        <Glass className="right-[3%] top-[41%] w-[20%]!">
            {['w-full', 'w-3/4', 'w-full'].map((width, index) => (
                <span key={index} className="flex items-center gap-1.5 sm:gap-2">
                    <span className="grid size-3 shrink-0 place-items-center rounded-full bg-lime sm:size-4.5"><Check className="size-2 sm:size-3" strokeWidth={3.5} /></span>
                    <span className="flex-1"><span className={`block h-1.5 rounded-full bg-lime/50 sm:h-2 ${width}`} /></span>
                </span>
            ))}
        </Glass>
        <Glass className="bottom-[7%] left-[9%] w-auto!"><IconTile icon={Package} className="tech-key" /></Glass>
        <Glass className="bottom-[7%] right-[9%] w-auto!"><IconTile icon={Package} className="tech-key" /></Glass>
    </>
)

/* The seller from ChallengeArt, now happy, shown beside the benefits. Motion is in index.css ("Happy seller"). */
const BenefitArt = ({ className }) => (
    <Scene look={look} label="Illustration of the same seller, now smiling with arms raised" className={className} cards={cards}>
        <Torso look={look} />
        <g className="cheer-arm-left">
            <Hand />
            <Arm look={look} d="M208 304 L164 254 L152 178" cuff="M154.5 190 L150 156" />
        </g>
        <g className="cheer-arm-right">
            <g transform="translate(560 0) scale(-1 1)"><Hand /></g>
            <Arm look={look} d="M352 304 L396 254 L408 178" cuff="M405.5 190 L410 156" />
        </g>
        <g className="cheer-head">
            <Head />
            <path d="M250 163 Q259 156 268 161 M292 161 Q301 156 310 163" {...line} strokeWidth="3" />
            <path d="M251 180 Q260 169 269 180 M291 180 Q300 169 309 180" {...line} />
            <path d="M261 197 H299 C299 211 291 219 280 219 C269 219 261 211 261 197 Z" fill={INK} />
            <path d="M263.5 197 H296.5 C296.5 200 295.5 202.5 294.5 204 H265.5 C264.5 202.5 263.5 200 263.5 197 Z" fill="#ffffff" />
        </g>
        <Desk />
    </Scene>
)

export default BenefitArt

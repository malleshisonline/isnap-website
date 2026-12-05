import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { Rocket, ListChecks, Camera, Megaphone, Headset, Truck, Globe, Store } from 'lucide-react'
import bg from '@/assets/isnap-Hero-(2).png'

import jar from '@/assets/honey-jar.png.png'
import courier from '@/assets/delivery-man.png'
import d2cImg from '@/assets/D2C.png'
import mapImg from '@/assets/map.jpg'

const ease = [0.22, 1, 0.36, 1]
const W = 1000, H = 558          // scene units, matches the 1376x768 photo
const TRAVEL = 7, LOOP = 9       // seconds: dot travels, then extras light up
const JAR = { x: 387, y: 294 }   // jar centre, used as zoom origin
const start = { x: 430, y: 300 }
const R = '1.3cqw'
const lift = '0 .3cqw .6cqw rgba(0,0,0,.14)'
const small = { fontSize: 'max(8px, .78cqw)' }

/* ---------- shared bits ---------- */

// Crops the honey jar out of the wide transparent PNG. h = height in cqw.
const JarPic = ({ h, style }) => (
    <div role="img" aria-label="Honey jar" className="shrink-0"
        style={{
            height: `${h}cqw`, width: `${h * 0.68}cqw`,
            backgroundImage: `url(${jar})`, backgroundSize: 'auto 128%', backgroundPosition: '50% 52%', backgroundRepeat: 'no-repeat',
            filter: 'drop-shadow(0 .3cqw .3cqw rgba(0,0,0,.3))', ...style,
        }} />
)

const Head = ({ Icon, label }) => (
    <>
        <span className="grid place-items-center rounded-full"
            style={{
                marginTop: '.8cqw', width: '3cqw', height: '3cqw',
                background: 'radial-gradient(circle at 30% 25%,#efffb3,#a3e635 62%,#7fbf1a)',
                boxShadow: '0 .35cqw .7cqw rgba(70,110,0,.5), inset 0 .12cqw .2cqw rgba(255,255,255,.9)',
            }}>
            <Icon aria-hidden="true" strokeWidth={2.2} className="text-emerald-950" style={{ width: '1.6cqw', height: '1.6cqw' }} />
        </span>
        <p className="text-center font-bold leading-[1.1] text-emerald-950"
            style={{ marginTop: '.35cqw', fontSize: 'max(10px, 1.05cqw)' }}>{label}</p>
    </>
)

/* ---------- card bodies ---------- */

// 1. Launch: animated tick + "Seller account approved"
const LaunchBody = () => (
    <div className="flex w-[88%] flex-col items-center bg-white/90 text-center"
        style={{ marginTop: '.45cqw', padding: '.45cqw .25cqw', borderRadius: '.8cqw', boxShadow: lift }}>
        <svg viewBox="0 0 40 40" aria-hidden="true" style={{ width: '2cqw', height: '2cqw', overflow: 'visible' }}>
            <motion.circle cx="20" cy="20" r="17" fill="none" stroke="#a3e635" strokeWidth="3"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                animate={{ scale: [1, 1.4], opacity: [0.7, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
            <circle cx="20" cy="20" r="17" fill="#a3e635" />
            <motion.path d="M11.5 20.5 l6 6 l11.5 -13" fill="none" stroke="#052e16" strokeWidth="4.5"
                strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1] }}
                transition={{ duration: 3.2, times: [0, 0.25, 1], repeat: Infinity }} />
        </svg>
        <p className="font-medium leading-[1.15] text-emerald-950/80" style={{ ...small, marginTop: '.25cqw' }}>
            Seller account approved
        </p>
    </div>
)

// 2. Listing: product page with your honey jar
const ListingBody = () => (
    <div className="flex w-[88%] items-center bg-white"
        style={{ height: '5.4cqw', marginTop: '.1cqw', padding: '.4cqw', gap: '.35cqw', borderRadius: '.6cqw', boxShadow: lift }}>
        <JarPic h={4.4} />
        <div className="flex min-w-0 flex-1 flex-col" style={{ gap: '.4cqw' }}>
            {['100%', '70%', '85%'].map((w) => (
                <span key={w} className="rounded-full bg-neutral-300" style={{ height: '.35cqw', width: w }} />
            ))}
            <motion.span className="origin-left rounded-full bg-lime-400" style={{ height: '.5cqw', width: '60%' }}
                animate={{ scaleX: [0, 1, 1, 0] }} transition={{ duration: 3.6, times: [0, 0.3, 0.85, 1], repeat: Infinity }} />
        </div>
    </div>
)

// 3. Photo & Video: studio with softboxes, camera flash and the honey jar
const PhotoBody = () => (
    <div className="relative overflow-hidden bg-white"
        style={{ width: '88%', marginTop: '.1cqw', borderRadius: '.7cqw', boxShadow: `${lift}, inset 0 0 .5cqw rgba(0,0,0,.15)` }}>
        <svg viewBox="0 0 92 100" className="block w-full" aria-hidden="true">
            <defs>
                <linearGradient id="ph-bd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#e4e8dc" />
                </linearGradient>
            </defs>
            <rect width="92" height="100" fill="url(#ph-bd)" />
            <path d="M0 72 H92 V100 H0Z" fill="#d9ddd0" />
            <ellipse cx="46" cy="86" rx="19" ry="3.2" fill="#000" opacity=".22" />

            {/* softbox lights */}
            <path d="M12 60 V94 M5 94 H19 M80 60 V94 M73 94 H87" stroke="#161a16" strokeWidth="2" strokeLinecap="round" />
            <path d="M0 26 L24 20 V56 L0 62Z" fill="#161a16" />
            <path d="M92 26 L68 20 V56 L92 62Z" fill="#161a16" />
            <motion.path d="M2 30 L22 24.5 V52 L2 58Z" fill="#fff" animate={{ opacity: [0.65, 1, 0.65] }} transition={{ duration: 1.6, repeat: Infinity }} />
            <motion.path d="M90 30 L70 24.5 V52 L90 58Z" fill="#fff" animate={{ opacity: [0.65, 1, 0.65] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.4 }} />

            {/* honey jar */}
            <image href={jar} x="-8.6" y="30.3" width="109" height="61" />

            {/* camera focus brackets */}
            <motion.path d="M22 40 V32 H30 M62 32 H70 V40 M70 80 V88 H62 M30 88 H22 V80" fill="none"
                stroke="#84cc16" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.8, repeat: Infinity }} />
            {/* REC dot */}
            <motion.circle cx="83" cy="9" r="2.6" fill="#ef4444" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
            {/* flash */}
            <motion.rect width="92" height="100" fill="#fff" initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0, 0.95, 0] }} transition={{ duration: 3.4, times: [0, 0.7, 0.73, 1], repeat: Infinity }} />
        </svg>
    </div>
)

// 4. Marketing: rising bar graph with arrow
const MarketingBody = () => {
    const bars = [14, 22, 20, 36, 50]
    return (
        <div className="w-[88%]" style={{ marginTop: '.1cqw' }}>
            <svg viewBox="0 0 92 76" className="block w-full" aria-hidden="true">
                <defs>
                    <linearGradient id="mk-bar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#86efac" /><stop offset="1" stopColor="#16a34a" />
                    </linearGradient>
                </defs>
                <rect width="92" height="76" rx="6" fill="rgba(255,255,255,.6)" />
                <path d="M4 70 H88" stroke="#15803d" strokeOpacity=".35" strokeWidth="1.5" />
                {bars.map((h, i) => (
                    <motion.rect key={i} x={6 + i * 17} y={70 - h} width="12" height={h} rx="2.5" fill="url(#mk-bar)"
                        style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}
                        animate={{ scaleY: [0.25, 1, 1, 0.25] }}
                        transition={{ duration: 3.6, times: [0, 0.4, 0.85, 1], delay: i * 0.15, repeat: Infinity }} />
                ))}
                <motion.path d="M6 52 L30 42 L48 46 L80 15" fill="none" stroke="#14532d" strokeWidth="3.2"
                    strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1] }}
                    transition={{ duration: 3.6, times: [0, 0.5, 1], repeat: Infinity }} />
                <motion.path d="M88 8 L73 11 L83 21Z" fill="#14532d"
                    animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 3.6, times: [0, 0.45, 0.5, 1], repeat: Infinity }} />
            </svg>
        </div>
    )
}

// 5. KAM: support person with headset and chat bubble
const KamBody = () => (
    <div className="w-[92%]" style={{ marginTop: '.1cqw' }}>
        <svg viewBox="0 0 92 76" className="block w-full overflow-hidden" style={{ borderRadius: '.6cqw' }} aria-hidden="true">
            <rect width="92" height="76" fill="rgba(255,255,255,.55)" />
            <g>
                <rect x="52" y="4" width="36" height="22" rx="11" fill="#fff" />
                <path d="M57 23 L52 32 L65 25Z" fill="#fff" />
                {[62, 70, 78].map((cx, i) => (
                    <motion.circle key={cx} cx={cx} cy="15" r="2.6" fill="#16a34a"
                        animate={{ y: [0, -3, 0] }} transition={{ duration: 0.9, delay: i * 0.18, repeat: Infinity }} />
                ))}
            </g>
            <motion.g animate={{ y: [0, -1.4, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
                <path d="M4 80 C4 58 20 52 34 52 C48 52 62 58 62 80Z" fill="#1e3a5f" />
                <path d="M27 52 L34 68 L41 52Z" fill="#fff" />
                <path d="M31.5 56 H36.5 L38 68 L34 74 L30 68Z" fill="#16a34a" />
                <rect x="29" y="43" width="10" height="11" fill="#e0a67a" />
                <ellipse cx="34" cy="33" rx="11" ry="13" fill="#e8b48a" />
                <path d="M22.5 31 C22.5 16 45.5 16 45.5 31 C41 24 27 24 22.5 31Z" fill="#2a1a10" />
                <motion.g style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    animate={{ scaleY: [1, 1, 0.1, 1, 1] }} transition={{ duration: 4, times: [0, 0.45, 0.5, 0.55, 1], repeat: Infinity }}>
                    <circle cx="30" cy="34" r="1.4" fill="#1a1a1a" /><circle cx="38" cy="34" r="1.4" fill="#1a1a1a" />
                </motion.g>
                <path d="M30 40 q4 3.2 8 0" fill="none" stroke="#7a2d2d" strokeWidth="1.2" strokeLinecap="round" />
                {/* headset */}
                <path d="M21.5 31 a12.5 14 0 0 1 25 0" fill="none" stroke="#111827" strokeWidth="2.6" />
                <rect x="18.5" y="28" width="4.5" height="10" rx="2.2" fill="#111827" />
                <rect x="45" y="28" width="4.5" height="10" rx="2.2" fill="#111827" />
                <path d="M47 37 q0 9 -9 10" fill="none" stroke="#111827" strokeWidth="1.6" />
                <circle cx="37" cy="47" r="2" fill="#a3e635" />
            </motion.g>
        </svg>
    </div>
)

// 6. Delivery: your courier image
const DeliveryBody = () => (
    <div className="relative flex w-[90%] items-end justify-center" style={{ height: '4.2cqw', marginTop: '.2cqw' }}>
        {[0, 1, 2].map((i) => (
            <motion.span key={i} aria-hidden="true" className="absolute rounded-full bg-lime-400"
                style={{ left: '-4%', bottom: `${0.8 + i * 0.9}cqw`, height: '.22cqw', width: '1cqw' }}
                animate={{ opacity: [0, 1, 0], x: [4, -8] }} transition={{ duration: 0.9, delay: i * 0.18, repeat: Infinity }} />
        ))}
        <motion.img src={courier} alt="" className="max-h-full max-w-full object-contain"
            style={{ filter: 'drop-shadow(0 .3cqw .3cqw rgba(0,0,0,.3))' }}
            animate={{ y: [0, -3, 0], rotate: [-1, 1, -1] }} transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }} />
    </div>
)

// 7. Worldwide: your map image
const MapBody = () => (
    <div className="relative w-[92%]" style={{ marginTop: '.8cqw' }}>
        <div className="relative overflow-hidden bg-white" style={{ height: '7.6cqw', borderRadius: '.8cqw', boxShadow: lift }}>
            <img src={mapImg} alt="World map with delivery regions" className="h-full w-full object-contain mix-blend-multiply" />
            <motion.span aria-hidden="true" className="absolute inset-y-0 w-1/3"
                style={{ background: 'linear-gradient(90deg,transparent,rgba(198,243,91,.55),transparent)' }}
                animate={{ left: ['-35%', '105%'] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }} />
        </div>
        <span className="absolute grid place-items-center rounded-full"
            style={{
                left: '-.7cqw', top: '-.7cqw', width: '2.2cqw', height: '2.2cqw',
                background: 'radial-gradient(circle at 30% 25%,#efffb3,#a3e635 62%,#7fbf1a)',
                boxShadow: '0 .3cqw .6cqw rgba(70,110,0,.5)',
            }}>
            <Globe aria-hidden="true" strokeWidth={2.2} className="text-emerald-950" style={{ width: '1.2cqw', height: '1.2cqw' }} />
        </span>
    </div>
)

// 8. D2C: your store image
const D2CBody = () => (
    <div className="flex w-full flex-col items-center">
        <div className="relative overflow-hidden bg-white" style={{ width: '88%', height: '6cqw', marginTop: '.8cqw', borderRadius: '.8cqw', boxShadow: lift }}>
            <img src={d2cImg} alt="D2C online store" className="h-full w-full object-contain mix-blend-multiply" />
            <motion.span aria-hidden="true" className="absolute rounded-full border-2 border-lime-500"
                style={{ left: '70%', top: '68%', width: '1.2cqw', height: '1.2cqw' }}
                animate={{ scale: [0, 2.4], opacity: [0.8, 0] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2 }} />
        </div>
        <p className="font-bold text-emerald-950" style={{ marginTop: '.4cqw', fontSize: 'max(10px, 1.05cqw)' }}>D2C store</p>
    </div>
)

/* ---------- layout data (positions from your reference, scene units 1000 x 558) ---------- */
// x, y = card centre. w = width in cqw. h = height in scene units (cqw x 10). tilt = resting 3D turn in degrees.
const stages = [
    { id: 'launch', icon: Rocket, label: 'Launch', sub: 'Seller account approved', x: 474, y: 212, w: 6.9, h: 106, tilt: 12, Body: LaunchBody },
    { id: 'listing', icon: ListChecks, label: 'Listing', sub: 'Catalogue live', x: 551, y: 231, w: 6.9, h: 123, tilt: 8, Body: ListingBody },
    { id: 'media', icon: Camera, label: 'Photo & Video', sub: 'Content that converts', x: 630, y: 234, w: 6.8, h: 141, tilt: 4, Body: PhotoBody },
    { id: 'marketing', icon: Megaphone, label: 'Marketing', sub: 'Ads that bring buyers', x: 702, y: 240, w: 6.1, h: 115, tilt: -2, Body: MarketingBody },
    { id: 'kam', icon: Headset, label: 'Your KAM', sub: 'Dedicated manager', x: 769, y: 235, w: 6.0, h: 114, tilt: -6, Body: KamBody },
    { id: 'delivery', icon: Truck, label: 'Delivery', sub: 'Shipped worldwide', x: 834, y: 222, w: 5.4, h: 106, tilt: -9, Body: DeliveryBody },
]
const extras = [
    { id: 'map', icon: Globe, label: 'Worldwide', extra: true, noHead: true, x: 936, y: 158, w: 10.6, h: 93, tilt: -12, Body: MapBody },
    { id: 'd2c', icon: Store, label: 'D2C store', extra: true, noHead: true, x: 936, y: 292, w: 10, h: 99, tilt: -12, Body: D2CBody },
]

const anchor = (s) => ({ x: s.x, y: s.y + s.h / 2 + 6 })
const edge = (s) => ({ x: s.x - s.w * 5, y: s.y })

const curve = (pts) =>
    pts.reduce((d, p, i) => {
        if (i === 0) return `M${p.x} ${p.y}`
        const a = pts[i - 1], mx = (a.x + p.x) / 2
        return `${d} C${mx} ${a.y} ${mx} ${p.y} ${p.x} ${p.y}`
    }, '')

const main = curve([start, ...stages.map(anchor)])
const lastA = anchor(stages[5])
const branches = [curve([lastA, edge(extras[0])]), curve([lastA, edge(extras[1])])]

/* ---------- 3D glass card ---------- */
const Glass3D = ({ s, i, on, show, children }) => {
    const mx = useMotionValue(0), my = useMotionValue(0)
    const rX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 160, damping: 16 })
    const hY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 160, damping: 16 })
    const rY = useTransform(hY, (v) => v + s.tilt)

    const onMove = (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
    }
    const reset = () => { mx.set(0); my.set(0) }

    return (
        <div className="absolute z-10"
            style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%`, width: `${s.w}%`, transform: 'translate(-50%,-50%)' }}>
            <motion.div initial={{ opacity: 0, y: 34, scale: 0.85 }} animate={show ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.3, ease }}>
                <motion.div animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 4 + (i % 3) * 0.6, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}>
                    <div style={{ perspective: 800 }} onPointerMove={onMove} onPointerLeave={reset}>
                        <motion.div style={{ rotateX: rX, rotateY: rY, transformStyle: 'preserve-3d' }}
                            animate={{ scale: on ? 1.07 : 1 }} transition={{ duration: 0.4, ease }}
                            className="relative" >
                            {/* floor shadow */}
                            <div aria-hidden="true" className="absolute inset-x-[8%] rounded-full bg-black"
                                style={{ bottom: '-1.4cqw', height: '1.4cqw', opacity: 0.3, filter: 'blur(.7cqw)', transform: 'translateZ(-14px)' }} />
                            {/* edge thickness */}
                            {[4, 8, 12].map((z, k) => (
                                <div key={z} aria-hidden="true" className="absolute inset-0"
                                    style={{ borderRadius: R, background: ['#c9d8b0', '#a9bf8a', '#869e68'][k], transform: `translateZ(-${z}px)` }} />
                            ))}
                            {/* glass face */}
                            <div style={{
                                position: 'relative', height: `${s.h / 10}cqw`, borderRadius: R,
                                background: 'linear-gradient(145deg,rgba(255,255,255,.82),rgba(255,255,255,.4) 45%,rgba(255,255,255,.62))',
                                border: '.1cqw solid rgba(255,255,255,.9)',
                                backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                                transition: 'box-shadow .5s',
                                boxShadow: on
                                    ? '0 0 3cqw rgba(198,243,91,.95), inset 0 .15cqw .2cqw #fff, inset 0 -.3cqw .6cqw rgba(0,0,0,.08)'
                                    : '0 1.2cqw 2.4cqw rgba(30,50,10,.32), inset 0 .15cqw .2cqw #fff, inset 0 -.3cqw .6cqw rgba(0,0,0,.08)',
                            }} />
                            {/* content floats in front of the glass */}
                            <div className="absolute inset-0 flex flex-col items-center" style={{ transform: 'translateZ(14px)' }}>
                                {children}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    )
}

/* Desktop stage: photo + live journey. Put it inside a parent with aspect-[1376/768]. */
export const HeroStage = () => {
    const reduce = useReducedMotion()
    const ref = useRef(null)
    const pathRef = useRef(null)
    const dotRef = useRef(null)
    const glowRef = useRef(null)
    const marks = useRef([])
    const inView = useInView(ref, { margin: '-10% 0px' })
    const [seen, setSeen] = useState(false)
    const [active, setActive] = useState(-1) // 0-5 stage, 6 = extras

    useEffect(() => { if (inView) setSeen(true) }, [inView])

    useEffect(() => {
        const p = pathRef.current
        if (!p) return
        const len = p.getTotalLength()
        marks.current = stages.map((s) => {
            const a = anchor(s)
            let best = 0, bd = Infinity
            for (let l = 0; l <= len; l += len / 600) {
                const q = p.getPointAtLength(l)
                const d = (q.x - a.x) ** 2 + (q.y - a.y) ** 2
                if (d < bd) { bd = d; best = l }
            }
            return best
        })
    }, [])

    useEffect(() => {
        if (!seen || !inView || reduce) return
        const p = pathRef.current, dot = dotRef.current, glow = glowRef.current
        const len = p.getTotalLength()
        const t0 = performance.now() + 3000
        let raf
        const tick = (now) => {
            raf = requestAnimationFrame(tick)
            if (now < t0) return
            const t = ((now - t0) / 1000) % LOOP
            const l = Math.min(1, t / TRAVEL) * len
            const pt = p.getPointAtLength(l)
            for (const el of [dot, glow]) { el.setAttribute('cx', pt.x); el.setAttribute('cy', pt.y); el.style.opacity = 1 }
            if (t >= TRAVEL) return setActive(stages.length)
            let idx = -1
            marks.current.forEach((m, i) => { if (l >= m - 4) idx = i })
            setActive(idx)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [seen, inView, reduce])

    const draw = (i) => ({ duration: i === 0 ? 2.6 : 1, delay: i === 0 ? 0.4 : 2.8, ease: 'easeInOut' })

    return (
        <MotionConfig reducedMotion="user">
            <div ref={ref} className="absolute inset-0 hidden overflow-hidden lg:block" style={{ containerType: 'inline-size' }}>
                <motion.img
                    src={bg} alt="" aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                        objectPosition: '50% 0%',
                        transformOrigin: `${(JAR.x / W) * 100}% ${(JAR.y / H) * 100}%`,
                        filter: 'brightness(1.1) saturate(1.08) contrast(.95)',
                    }}
                    animate={{ scale: [1.02, 1.07, 1.02] }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div aria-hidden="true" className="absolute inset-0"
                    style={{ background: 'linear-gradient(90deg,#fbf3e4 0%,rgba(251,243,228,.92) 22%,rgba(251,243,228,.5) 38%,rgba(251,243,228,.15) 55%,rgba(251,243,228,.15) 40%)' }} />

                <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 z-[5] h-full w-full" aria-hidden="true">
                    <defs>
                        <filter id="lineglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
                    </defs>
                    {[main, ...branches].map((d, i) => (
                        <g key={i}>
                            <motion.path ref={i === 0 ? pathRef : undefined} d={d} fill="none" stroke="#c6f35b" strokeWidth="9"
                                strokeLinecap="round" filter="url(#lineglow)" opacity=".55"
                                initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : {}} transition={draw(i)} />
                            <motion.path d={d} fill="none" stroke="#a3e635" strokeWidth="3" strokeLinecap="round"
                                initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : {}} transition={draw(i)} />
                            <motion.path d={d} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 18"
                                initial={{ opacity: 0 }}
                                animate={seen ? { opacity: 0.9, strokeDashoffset: [0, -40] } : {}}
                                transition={{ opacity: { delay: 3, duration: 0.5 }, strokeDashoffset: { duration: 1.2, repeat: Infinity, ease: 'linear' } }} />
                        </g>
                    ))}
                    {stages.map((s, i) => (
                        <motion.circle key={s.id} cx={anchor(s).x} cy={anchor(s).y} r="5" fill="#a3e635"
                            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                            initial={{ scale: 0 }} animate={seen ? { scale: [0, 1.4, 1] } : {}}
                            transition={{ delay: 0.9 + i * 0.4, duration: 0.5 }} />
                    ))}
                    <circle ref={glowRef} r="11" fill="#c6f35b" filter="url(#lineglow)" style={{ opacity: 0 }} />
                    <circle ref={dotRef} r="5" fill="#fff" stroke="#a3e635" strokeWidth="2" style={{ opacity: 0 }} />
                </svg>

                {[...stages, ...extras].map((s, i) => (
                    <Glass3D key={s.id} s={s} i={i} show={seen} on={s.extra ? active === stages.length : active === i}>
                        {!s.noHead && <Head Icon={s.icon} label={s.label} />}
                        <s.Body />
                    </Glass3D>
                ))}
            </div>
        </MotionConfig>
    )
}



const useSize = (ref) => {
    const [size, setSize] = useState({ w: 320, h: 400 })
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
        ro.observe(el)
        return () => ro.disconnect()
    }, [ref])
    return size
}

// Draws a desktop card at a smaller scale. Its contents use cqw units, so it renders
// inside a 1376px virtual stage that is then scaled down or up with transform.
const MiniCard = ({ s, k }) => (
    <div className="relative" style={{ width: 13.76 * s.w * k, height: 1.376 * s.h * k }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1376, containerType: 'inline-size', transform: `scale(${k})`, transformOrigin: '0 0' }}>
            <div style={{ position: 'relative', width: `${s.w}%` }}>
                <div style={{
                    height: `${s.h / 10}cqw`, borderRadius: R,
                    background: 'linear-gradient(145deg,rgba(255,255,255,.9),rgba(255,255,255,.55) 45%,rgba(255,255,255,.75))',
                    border: '.1cqw solid rgba(255,255,255,.95)',
                    boxShadow: '0 0 3cqw rgba(198,243,91,.9), 0 1.2cqw 2.4cqw rgba(30,50,10,.3), inset 0 .15cqw .2cqw #fff',
                }} />
                <div className="absolute inset-0 flex flex-col items-center">
                    {!s.noHead && <Head Icon={s.icon} label={s.label} />}
                    <s.Body />
                </div>
            </div>
        </div>
    </div>
)

const items = [...stages, ...extras]
// node positions in % of the photo (x, y), a gentle wave along the lower part
const pts = items.map((_, i) => ({ x: 14 + i * (72 / (items.length - 1)), y: i % 2 ? 79 : 87 }))
const mobilePath = curve(pts)

export const HeroTimeline = () => {
    const reduce = useReducedMotion()
    const ref = useRef(null)
    const inView = useInView(ref, { margin: '-10% 0px' })
    const { w, h } = useSize(ref)
    const [seen, setSeen] = useState(false)
    const [active, setActive] = useState(0)

    useEffect(() => { if (inView) setSeen(true) }, [inView])

    // auto-advance; any tap on a node restarts the timer
    useEffect(() => {
        if (!inView || reduce) return
        const t = setTimeout(() => setActive((i) => (i + 1) % items.length), 3200)
        return () => clearTimeout(t)
    }, [active, inView, reduce])

    const s = items[active]
    const frac = (w < 480 ? 0.42 : 0.3) * (s.extra ? 1.25 : 1)
    const k = Math.min((w * frac) / (13.76 * s.w), (h * 0.56) / (1.376 * s.h))

    return (
        <MotionConfig reducedMotion="user">
            <div className="px-5 pb-8 sm:px-6 lg:hidden">
                <div ref={ref} className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-xl sm:aspect-[16/10]">
                    <motion.img src={bg} alt="" aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '52% 50%' }}
                        animate={{ scale: [1.02, 1.07, 1.02] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
                    <div aria-hidden="true" className="absolute inset-0"
                        style={{ background: 'linear-gradient(to top, rgba(8,40,20,.5), rgba(8,40,20,0) 45%)' }} />

                    {/* Active card */}
                    <div className="absolute left-1/2 top-[5%] z-10 -translate-x-1/2">
                        <AnimatePresence mode="wait">
                            <motion.div key={s.id}
                                initial={{ opacity: 0, y: 18, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }} transition={{ duration: 0.4, ease }}>
                                <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}>
                                    <MiniCard s={s} k={k} />
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Journey line */}
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 z-[5] h-full w-full" aria-hidden="true">
                        <motion.path d={mobilePath} fill="none" stroke="#c6f35b" strokeOpacity=".5" strokeWidth="9" strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : {}} transition={{ duration: 2.2, ease: 'easeInOut' }} />
                        <motion.path d={mobilePath} fill="none" stroke="#a3e635" strokeWidth="3" strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : {}} transition={{ duration: 2.2, ease: 'easeInOut' }} />
                        <motion.path d={mobilePath} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 14"
                            vectorEffect="non-scaling-stroke"
                            initial={{ opacity: 0 }} animate={seen ? { opacity: 0.9, strokeDashoffset: [0, -32] } : {}}
                            transition={{ opacity: { delay: 2.2, duration: 0.5 }, strokeDashoffset: { duration: 1.2, repeat: Infinity, ease: 'linear' } }} />
                    </svg>

                    {/* Travelling dot */}
                    <motion.span aria-hidden="true"
                        className="absolute z-[6] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-lime-500 bg-white shadow-[0_0_14px_rgba(198,243,91,1)]"
                        initial={false} animate={{ left: `${pts[active].x}%`, top: `${pts[active].y}%` }}
                        transition={{ duration: 0.8, ease }} />

                    {/* Stage nodes */}
                    {items.map((it, i) => {
                        const Icon = it.icon
                        const on = i === active
                        return (
                            <motion.button key={it.id} type="button" onClick={() => setActive(i)}
                                aria-label={it.label} aria-current={on}
                                className={`absolute z-10 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-emerald-950 sm:size-10 ${on ? 'border-white bg-lime-400' : i < active ? 'border-lime-300 bg-lime-400/90' : 'border-white/80 bg-white/85'}`}
                                style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%`, boxShadow: on ? '0 0 22px rgba(198,243,91,1)' : '0 3px 8px rgba(0,0,0,.25)' }}
                                initial={{ opacity: 0, scale: 0 }} animate={seen ? { opacity: 1, scale: on ? 1.25 : 1 } : {}}
                                transition={{ duration: 0.4, delay: seen && !on ? 0.4 + i * 0.12 : 0, ease }}>
                                <Icon aria-hidden="true" className="size-4 sm:size-5" strokeWidth={2.2} />
                            </motion.button>
                        )
                    })}
                </div>
            </div>
        </MotionConfig>
    )
}



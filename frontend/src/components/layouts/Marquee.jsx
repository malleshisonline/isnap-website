
import { Store, Pause, Play } from 'lucide-react'
import { Button } from '../ui/button'
import amazon from '@/assets/Marketplace logos/amazon-wordmark.png'
import ajio from '@/assets/Marketplace logos/AJIO_idWOzzLGDr_1.svg'
import allegro from '@/assets/Marketplace logos/Allegro_idkixKdN9I_1.svg'
import blinkit from '@/assets/Marketplace logos/blinkit.png'
import bol from '@/assets/Marketplace logos/Bol_id4obR1vRA_0.svg'
import ebay from '@/assets/Marketplace logos/EBay_idVmW4sAYa_1.svg'
import etsy from '@/assets/Marketplace logos/Etsy_logo.png'
import flipkart from '@/assets/Marketplace logos/flipkart.svg'
import firstcry from '@/assets/Marketplace logos/idk2e__mH1_1796185637538.png'
import instamart from '@/assets/Marketplace logos/instamart-logo-vector_logoshape.com.svg'
import jiomart from '@/assets/Marketplace logos/jiomart.png'
import cdiscount from '@/assets/Marketplace logos/Logo_CDiscount_2024.png'
import meesho from '@/assets/Marketplace logos/meesho-wordmark.png'
import myntra from '@/assets/Marketplace logos/myntra-1.svg'
import nykaa from '@/assets/Marketplace logos/Nykaa_idV8p3xfy8_1.svg'
import otto from '@/assets/Marketplace logos/Otto--Streamline-Simple-Icons.svg'
import tatacliq from '@/assets/Marketplace logos/TataCLiQ_idQYhdsjt2_1.svg'
import walmart from '@/assets/Marketplace logos/Walmart_Logo_0.svg'
import zalando from '@/assets/Marketplace logos/Zalando_logo_PNG_(4).png'
import zepto from '@/assets/Marketplace logos/zepto-wordmark.png'
import { useState } from 'react'




export const logos = [
    { name: "Amazon", asset: amazon },
    { name: "CDiscount", asset: cdiscount },
    { name: "Nykaa", asset: nykaa },
    { name: "Otto", asset: otto },
    { name: "TataCLiQ", asset: tatacliq },
    { name: "Walmart", asset: walmart },
    { name: "Zalando", asset: zalando },
    { name: "Ajio", asset: ajio },
    { name: "Allegro", asset: allegro },
    { name: "Bol", asset: bol },
    { name: "Ebay", asset: ebay },
    { name: "Etsy", asset: etsy },
    { name: "FirstCry", asset: firstcry },
    { name: "Instamart", asset: instamart },
    { name: "Flipkart", asset: flipkart },
    { name: "Meesho", asset: meesho },
    { name: "JioMart", asset: jiomart },
    { name: "Myntra", asset: myntra },
    { name: "Blinkit", asset: blinkit },
    { name: "Zepto", asset: zepto },
];

const Marquee = () => {
    const [paused, setPaused] = useState(false)

    return (
        <section aria-labelledby="marketplace-strip-title" className="marketplace-strip px-5 py-8 sm:px-6 lg:py-10" data-paused={paused}>
            <div className="mx-auto flex max-w-[90rem] flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
                <div className="flex shrink-0 items-center justify-between gap-4 lg:w-48">
                    <h2 id="marketplace-strip-title" className="font-display text-base font-semibold leading-6 text-muted-foreground">
                        Your brand.<br className="hidden lg:block" /> <span className="text-foreground">Every marketplace.</span>
                    </h2>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0 text-muted-foreground motion-reduce:hidden lg:hidden"
                        onClick={() => setPaused((current) => !current)}
                        aria-pressed={paused}
                        aria-label={paused ? "Play marketplace animation" : "Pause marketplace animation"}
                        title={paused ? "Play marketplace animation" : "Pause marketplace animation"}
                    >
                        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                    </Button>
                </div>
                <MarketplaceMarquee paused={paused} />
                <Button
                    variant="ghost"
                    size="icon"
                    className="hidden shrink-0 text-muted-foreground motion-reduce:hidden lg:inline-flex"
                    onClick={() => setPaused((current) => !current)}
                    aria-pressed={paused}
                    aria-label={paused ? "Play marketplace animation" : "Pause marketplace animation"}
                    title={paused ? "Play marketplace animation" : "Pause marketplace animation"}
                >
                    {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                </Button>
            </div>
        </section>

    )
}

export default Marquee


function MarketplaceMarquee({ paused }) {
   return (
        <div role="region" aria-label="Marketplaces we support" className="marketplace-window min-w-0 flex-1 overflow-hidden py-2" tabIndex={0}>
            <div className={`marketplace-track animate-marquee flex w-max${paused ? " is-paused" : ""}`}>
                {[0, 1].map((copy) => (
                    <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center">
                        {logos.map(({ name, asset }) => (
                            <div key={name} className="marketplace-item flex h-10 w-36 shrink-0 items-center justify-center px-7 sm:w-40">
                                <img src={asset} alt={copy === 0 ? name : ""} className="marketplace-logo max-h-7 max-w-full object-contain" width={104} height={28} loading="lazy" />
                            </div>
                        ))}
                        <div className="flex h-10 w-36 shrink-0 items-center justify-center gap-2 px-5 text-sm font-semibold text-muted-foreground sm:w-40"><Store aria-hidden="true" className="size-5" /><span>D2C Store</span></div>
                    </div>
                ))}
            </div>
        </div>
    );
}
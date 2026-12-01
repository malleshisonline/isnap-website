import React from 'react'
import { motion } from "framer-motion";
import { Boxes, Globe2, ShoppingCart } from "lucide-react";
import ComingSoon from './ComingSoon';

const channels = [
  "Amazon · India",
  "Flipkart · India",
  "Blinkit · India",
  "Amazon · USA",
  "noon · UAE",
  "Your D2C store · Global",
];

const heights = [30, 42, 38, 55, 50, 64, 72, 88];

const HeroDashboard = () => {
  return (
    <figure aria-label="iBoss business operating system concept preview" className="hero-dashboard-float rounded-md border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="max-w-56 font-display text-sm sm:text-lg font-semibold leading-snug">iBoss · Business Operating System</p>
        <ComingSoon />
      </div>
      <div className="mt-6 grid grid-cols-3 divide-x divide-border border-y border-border py-4">
        {[{ label: "Orders", icon: ShoppingCart }, { label: "Inventory", icon: Boxes }, { label: "Countries", icon: Globe2 }].map(({ label, icon: Icon }) => (
          <div key={label} className="flex min-w-0 flex-col gap-2 px-3 first:pl-0 last:pr-0">
            <Icon aria-hidden="true" className="size-5 text-link" />
            <span className="text-sm text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 320 110" role="img" aria-label="Illustrative growth chart, not live sales data" className="hero-growth-chart my-5 block h-28 w-full overflow-visible">
        {heights.map((height, index) => (
          <motion.rect key={index} x={index * 40 + 4} y={105 - height} width="28" height={height} rx="3" className={index > 5 ? "fill-lime" : "fill-link/30"} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.9, delay: 2 + index * 0.12 }} style={{ transformOrigin: "center bottom", transformBox: "fill-box" }} />
        ))}
      </svg>
      <div>
        {channels.map((channel) => (
          <div key={channel} className="flex items-center justify-between gap-3 border-t border-border py-2.5 text-sm">
            <span>{channel}</span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground"><span aria-hidden="true" className="size-1.5 rounded-full bg-link" />Preview</span>
          </div>
        ))}
      </div>
      {/* <figcaption className="mt-3 text-xs text-muted-foreground">Product concept — not live customer data.</figcaption> */}
    </figure>
  )
}

export default HeroDashboard

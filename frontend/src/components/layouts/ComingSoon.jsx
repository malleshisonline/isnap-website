import React from 'react'
import { Clock3 } from "lucide-react";

const ComingSoon = () => {
    return (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-lime px-3 py-1.5 text-xs font-semibold text-lime-foreground">
            <Clock3 aria-hidden="true" className="size-3.5" />
            Coming soon
        </span>
    )
}

export default ComingSoon

import { LAND_ROWS } from '@/lib/world-dots'

export const CELL = 10

/*
 * SVG paths for the dotted maps, one per group: groupOf(cell, row, column) returns its name, or a falsy value for no dot.
 * Neighbouring dots share one line, drawn as dots by DOT_LINE. This keeps the page's HTML small.
 */
export const DOT_LINE = { strokeDasharray: `0 ${CELL}`, strokeLinecap: 'round' }

export const dotPaths = (groupOf) => {
    const paths = {}
    LAND_ROWS.forEach((row, r) => {
        const groups = [...row].map((cell, c) => groupOf(cell, r, c))
        for (let start = 0; start < groups.length;) {
            let end = start + 1
            while (groups[end] === groups[start]) end += 1
            // 1 longer than the last gap, so rounding never drops the last dot.
            if (groups[start]) paths[groups[start]] = `${paths[groups[start]] ?? ''}M${start * CELL + CELL / 2} ${r * CELL + CELL / 2}h${(end - start - 1) * CELL + 1}`
            start = end
        }
    })
    return paths
}

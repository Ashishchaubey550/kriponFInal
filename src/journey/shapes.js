// The Kripon mark in its four pieces, and what the same four pieces turn into.
// Order: top of the K, body of the K, ring of the D, triangle inside the D.
// Every shape is drawn in a box from -1 to 1.
const POINTS = 132

const arc = (cx, cy, rx, ry, from, to, steps = 40) => Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]
})

const mark = [
    [[44, 48], [128, 48], [128, 134], [44, 243]],
    [[232, 48], [288, 48], [288, 117], [189, 244], [288, 371], [288, 438], [232, 438], [128, 306], [128, 438], [44, 438], [44, 291]],
    [...arc(317, 243, 171, 195, -90, 90), ...arc(317, 243, 86, 105, 90, -90)],
    [[315, 142], [315, 345], [237, 243]],
].map((piece) => piece.map(([x, y]) => [(x - 266) / 222, (y - 243) / 222]))

// Mark Construction: tall walls whose roof line is the M of their own logo.
const walls = [
    [[-1.28, -0.98], [-0.7, -0.6], [-0.7, 0.86], [-1.28, 0.86]],
    [[-0.62, -0.55], [-0.04, -0.17], [-0.04, 0.86], [-0.62, 0.86]],
    [[0.7, -0.6], [1.28, -0.98], [1.28, 0.86], [0.7, 0.86]],
    [[0.04, -0.17], [0.62, -0.55], [0.62, 0.86], [0.04, 0.86]],
]

// KARW Studio: openings carved into a wall, like the ones on their site.
const arch = (x, y, w, h) => [[x, y + h], ...arc(x + w / 2, y + w / 2, w / 2, w / 2, 180, 360), [x + w, y + h]]
const openings = [
    [...arc(0.17, -0.69, 0.26, 0.26, 180, 360), ...arc(0.17, -0.06, 0.26, 0.26, 0, 180)],
    arch(0.57, -0.4, 0.68, 1.35),
    arch(-1.22, -0.95, 1, 1.9),
    arc(0.17, 0.62, 0.3, 0.33, 0, 351, 39),
]

// ROOP: a row of leaning street posters.
const poster = (x, y) => [[x + 0.2, y], [x + 0.8, y], [x + 0.6, y + 1.5], [x, y + 1.5]]
const posters = [poster(-1.4, -0.86), poster(-0.73, -0.7), poster(0.61, -0.7), poster(-0.06, -0.86)]

// Indian Solar: four panels on a slope.
const panel = (x, y) => [[x + 0.24, y], [x + 1.28, y], [x + 1.04, y + 0.74], [x, y + 0.74]]
const panels = [panel(-1.06, -0.8), panel(-1.32, 0.01), panel(0.05, -0.8), panel(-0.21, 0.01)]

const area = (points) => points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length]
    return sum + x * ny - nx * y
}, 0) / 2

// The same number of points for every shape, in the same direction and from the same corner,
// so any shape can turn into any other. Corners stay sharp.
export function even(points) {
    const list = area(points) < 0 ? [...points].reverse() : [...points]
    let first = 0
    list.forEach(([x, y], i) => { if (x + y < list[first][0] + list[first][1]) first = i })
    const path = [...list.slice(first), ...list.slice(0, first)]
    const ends = path.map((point, i) => Math.hypot(path[(i + 1) % path.length][0] - point[0], path[(i + 1) % path.length][1] - point[1]))
    const total = ends.reduce((a, b) => a + b, 0)
    const out = new Float32Array(POINTS * 2)
    let side = 0
    let passed = 0
    for (let i = 0; i < POINTS; i++) {
        const goal = (i / POINTS) * total
        while (side < path.length - 1 && passed + ends[side] < goal) passed += ends[side++]
        const [a, b] = [path[side], path[(side + 1) % path.length]]
        const t = ends[side] ? Math.min(1, (goal - passed) / ends[side]) : 0
        out[i * 2] = a[0] + (b[0] - a[0]) * t
        out[i * 2 + 1] = a[1] + (b[1] - a[1]) * t
    }
    const taken = new Set()
    let along = 0
    path.forEach(([x, y], k) => {
        const near = Math.round((along / total) * POINTS) % POINTS
        if (!taken.has(near)) {
            taken.add(near)
            out[near * 2] = x
            out[near * 2 + 1] = y
        }
        along += ends[k]
    })
    return out
}

// A picture frame with round corners. cut = where it is sliced, to share one picture between pieces.
export function frame({ x, y, w, h }, r, left = null, right = null) {
    const slant = h * 0.32
    const start = left === null ? [[x, y + h - r], [x, y + r], ...arc(x + r, y + r, r, r, 180, 270, 6)] : [[x + w * left - slant / 2, y + h], [x + w * left + slant / 2, y]]
    const end = right === null ? [...arc(x + w - r, y + r, r, r, 270, 360, 6), ...arc(x + w - r, y + h - r, r, r, 0, 90, 6)] : [[x + w * right + slant / 2, y], [x + w * right - slant / 2, y + h]]
    return [...start, ...end, ...(left === null ? arc(x + r, y + h - r, r, r, 90, 180, 6) : [])]
}

export const icons = { mark: { pieces: mark }, walls: { pieces: walls }, openings: { pieces: openings }, posters: { pieces: posters }, panels: { pieces: panels } }
export { POINTS }

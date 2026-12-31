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

const house = [
    [[0.46, -0.92], [0.7, -0.92], [0.7, -0.42], [0.46, -0.62]],
    [[-0.74, 0.14], [0, -0.46], [0.74, 0.14], [0.74, 0.92], [0.3, 0.92], [0.3, 0.3], [-0.3, 0.3], [-0.3, 0.92], [-0.74, 0.92]],
    [[-1, 0.02], [0, -0.82], [1, 0.02], [1, 0.26], [0, -0.58], [-1, 0.26]],
    [[-0.2, 0.41], [0.2, 0.41], [0.2, 0.92], [-0.2, 0.92]],
]

const arches = [
    [[-1, 0.86], [1, 0.86], [1, 1], [-1, 1]],
    [[-0.58, 0.78], ...arc(0, -0.16, 0.58, 0.58, 180, 360), [0.58, 0.78], [0.36, 0.78], ...arc(0, -0.16, 0.36, 0.36, 360, 180), [-0.36, 0.78]],
    [[-0.88, 0.78], ...arc(0, -0.16, 0.88, 0.88, 180, 360), [0.88, 0.78], [0.66, 0.78], ...arc(0, -0.16, 0.66, 0.66, 360, 180), [-0.66, 0.78]],
    [[-0.28, 0.78], ...arc(0, -0.16, 0.28, 0.28, 180, 360), [0.28, 0.78]],
]

const tee = [
    [[-0.58, -0.7], [-0.58, -0.02], [-0.8, 0.14], [-1.08, -0.26]],
    [[-0.52, -0.74], [-0.36, -0.82], ...arc(0, -0.82, 0.36, 0.36, 180, 0), [0.36, -0.82], [0.52, -0.74], [0.52, 0.94], [-0.52, 0.94]],
    [...arc(0, -0.82, 0.3, 0.3, 180, 0), ...arc(0, -0.82, 0.18, 0.18, 0, 180)],
    [[0.58, -0.7], [1.08, -0.26], [0.8, 0.14], [0.58, -0.02]],
]

const panel = (x) => [[x + 0.2, 0.12], [x + 0.76, 0.12], [x + 0.56, 0.86], [x, 0.86]]
const sun = [
    panel(-1.08),
    panel(-0.44),
    Array.from({ length: 32 }, (_, i) => {
        const a = (i / 32) * Math.PI * 2 - Math.PI / 2
        const r = i % 2 ? 0.36 : 0.52
        return [0.36 + Math.cos(a) * r, -0.46 + Math.sin(a) * r]
    }),
    panel(0.2),
]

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

export const icons = { mark: { pieces: mark }, house: { pieces: house }, arches: { pieces: arches }, tee: { pieces: tee }, sun: { pieces: sun } }
export { POINTS }

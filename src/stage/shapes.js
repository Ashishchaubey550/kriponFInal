// Every shape is a list of blocks: position, size, colour, glow and forward tilt.
// The same blocks are reused for each shape, so one can turn into the next.
export const block = (x, y, z, size, color, glow = 0, tilt = 0) => ({ p: [x, y, z], s: Array.isArray(size) ? size : [size, size, size], c: color, e: glow, r: tilt })

// Repeatable random numbers, so the shapes look the same on every visit.
export function random(seed) {
    let n = seed
    return () => {
        n = (n * 16807) % 2147483647
        return n / 2147483647
    }
}

export function sphere(list, cx, cy, cz, radius, unit, color, glow = 0) {
    const n = Math.ceil(radius / unit)
    for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) for (let z = -n; z <= n; z++) {
        const d = Math.hypot(x, y, z) * unit
        if (d <= radius && d > radius - unit * 1.15) list.push(block(cx + x * unit, cy + y * unit, cz + z * unit, unit * 0.94, typeof color === 'function' ? color(x, y, z) : color, glow))
    }
}

export function house() {
    const list = []
    const rnd = random(7)
    const u = 0.31
    const cream = '#f6ecd6', wood = '#b9793f', dark = '#143d2b', light = '#ffcf7a', grass = ['#3f8a56', '#4a9a62', '#357a4b']
    for (let x = -11; x <= 11; x++) for (let z = -6; z <= 6; z++) {
        const path = Math.abs(x + 5) < 1.5 && z > 2
        list.push(block(x * u, -2.6, z * u, [u * 0.96, u * (0.7 + rnd() * 0.25), u * 0.96], path ? '#e6d9be' : grass[Math.floor(rnd() * 3)]))
    }
    const floor = (x0, x1, z0, z1, y0, rows, paint) => {
        for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
            const edge = x === x0 || x === x1 || z === z0 || z === z1
            if (edge) for (let y = 0; y < rows; y++) {
                const [color, glow] = paint(x, y, z)
                list.push(block(x * u, y0 + y * u, z * u, u * 0.95, color, glow))
            }
        }
    }
    const slab = (x0, x1, z0, z1, y, color) => {
        for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) list.push(block(x * u, y, z * u, [u, u * 0.5, u], color))
    }
    floor(-8, 3, -4, 3, -2.25, 5, (x, y, z) => (z === 3 && y < 4 && x > -3 && x < 3 ? [light, 0.9] : z === 3 && Math.abs(x + 5) < 1.5 && y < 4 ? [wood, 0] : [cream, 0]))
    slab(-9, 5, -5, 4, -0.62, dark)
    floor(-4, 7, -4, 3, -0.35, 5, (x, y, z) => (z === 3 && y > 0 && y < 4 && ((x > -3 && x < 1) || (x > 2 && x < 6)) ? [light, 0.9] : x === 7 && y > 0 && y < 4 && z > -3 && z < 2 ? [light, 0.7] : [wood, 0]))
    slab(-5, 8, -5, 4, 1.28, dark)
    // Posts under the overhang
    for (const z of [-3, 3]) list.push(block(7 * u, -1.6, z * u, [u * 0.5, 1.75, u * 0.5], dark))
    // Crane with the last piece of roof on its hook
    const yellow = '#ffb92e'
    for (let y = 0; y < 21; y++) list.push(block(-9.5 * u, -2.3 + y * 0.27, -4 * u, [y % 2 ? 0.2 : 0.3, 0.25, y % 2 ? 0.2 : 0.3], yellow))
    for (let x = -3; x < 16; x++) list.push(block((-9.5 + x) * u, 3.3, -4 * u, [u * 0.92, x % 2 ? 0.14 : 0.24, 0.2], yellow))
    list.push(block(-12 * u, 3.0, -4 * u, [0.6, 0.5, 0.5], '#e8e2d2'))
    for (let y = 0; y < 4; y++) list.push(block(3.5 * u, 3.05 - y * 0.22, -4 * u, [0.05, 0.22, 0.05], cream))
    for (let x = 0; x < 4; x++) for (let z = 0; z < 2; z++) list.push(block((2 + x) * u, 2.2, (-4.5 + z) * u, [u * 0.95, u * 0.6, u * 0.95], wood))
    for (const [x, z, r] of [[-9, 4.4, 0.62], [9.4, 3.6, 0.7], [9.6, -4, 0.52]]) {
        for (let y = 0; y < 3; y++) list.push(block(x * u, -2.3 + y * 0.25, z * u, [0.15, 0.25, 0.15], '#7a4d2b'))
        sphere(list, x * u, -1.15 + r * 0.3, z * u, r, 0.24, () => grass[Math.floor(rnd() * 3)])
    }
    return list
}

export function arch() {
    const list = []
    const u = 0.27
    const clay = ['#c98a5c', '#c28254', '#d09466'], cream = '#fff4e6', wood = '#6b3d22'
    const rnd = random(11)
    const pick = () => clay[Math.floor(rnd() * 3)]
    const opening = (x, y, r) => (y <= 8 ? Math.abs(x) <= r : Math.hypot(x, y - 8) <= r + 0.3)
    const y0 = -2.6
    for (let x = -10; x <= 10; x++) for (let y = 0; y < 19; y++) if (!opening(x, y, 6)) list.push(block(x * u, y0 + y * u, 0.9, [u * 0.97, u * 0.97, u * 1.6], pick()))
    // Three arches, one inside the other, going back into the room
    for (let k = 0; k < 7; k++) for (let x = -7; x <= 7; x++) for (let y = 0; y < 16; y++) {
        const r = 6 - Math.floor(k / 3)
        if (opening(x, y, r + 1) && !opening(x, y, r)) list.push(block(x * u, y0 + y * u, 0.55 - k * u, u * 0.97, k % 3 === 0 ? cream : '#e8b98f'))
    }
    for (let x = -4; x <= 4; x++) for (let y = 0; y < 13; y++) if (opening(x, y, 4)) list.push(block(x * u, y0 + y * u, -1.4, [u * 0.8, u, u * 0.5], x % 2 ? wood : '#8a5230', 0.1))
    for (let x = -10; x <= 10; x++) for (let z = -5; z <= 8; z++) if (Math.abs(x) < 6 || z > 3) list.push(block(x * u, y0 - u * 0.75, z * u, [u * 0.97, u * 0.45, u * 0.97], (x + z) % 2 ? cream : '#a5623a'))
    // Lamp, table and two chairs
    for (let y = 0; y < 5; y++) list.push(block(0, 1.8 - y * 0.2, 0, [0.05, 0.2, 0.05], '#3a2114'))
    sphere(list, 0, 0.55, 0, 0.42, 0.14, '#ffd27a', 1)
    for (let x = -4; x <= 4; x++) for (let z = -2; z <= 2; z++) if (Math.hypot(x / 1.8, z) < 2.4) list.push(block(x * 0.22, -1.55, z * 0.22 + 0.2, [0.21, 0.1, 0.21], wood))
    for (let y = 0; y < 5; y++) list.push(block(0, -2.5 + y * 0.2, 0.2, [0.3 - y * 0.02, 0.2, 0.3 - y * 0.02], '#3a2114'))
    for (const side of [-1, 1]) {
        for (let y = 0; y < 6; y++) for (let z = 0; z < 3; z++) list.push(block(side * 1.32, -2.15 + y * 0.2, z * 0.2, [0.1, 0.19, 0.19], '#1f5a48'))
        for (let x = 0; x < 2; x++) for (let z = 0; z < 3; z++) list.push(block(side * (1.18 - x * 0.2), -2.1, z * 0.2, [0.19, 0.12, 0.19], '#1f5a48'))
    }
    return list
}

const TEE = [[-5, 17], [-11, 15], [-20, 7], [-15.5, 1], [-11, 4.5], [-11, -17], [11, -17], [11, 4.5], [15.5, 1], [20, 7], [11, 15], [5, 17], [3, 14.6], [0, 13.8], [-3, 14.6]]
function insideTee(x, y) {
    let inside = false
    for (let i = 0, j = TEE.length - 1; i < TEE.length; j = i++) {
        const [xi, yi] = TEE[i]
        const [xj, yj] = TEE[j]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
    }
    return inside
}

export function shirt() {
    const list = []
    const u = 0.158
    for (let x = -20; x <= 20; x++) for (let y = -17; y <= 17; y++) {
        if (!insideTee(x + 0.01, y + 0.01)) continue
        const bulge = Math.sqrt(Math.max(0, 1 - (x / 21) ** 2)) * 1.1 + Math.sin(x * 0.75 + y * 0.1) * 0.09
        // A neon helmet: round shell, dark visor, two horns
        const hx = x, hy = y - 1
        const shell = Math.hypot(hx, hy) < 7.2
        const visor = Math.abs(hx) < 5.2 && Math.abs(hy + 0.6) < 1.9
        const horn = Math.abs(Math.abs(hx) - (5.5 + (hy - 4) * 0.42)) < 0.95 && hy > 4 && hy < 10.5
        const ring = Math.abs(Math.hypot(hx, hy) - 9.2) < 0.65
        const stripe = y < -10.5 && y > -13.5 && Math.abs(x) < 8 && (x + 20) % 3 !== 0
        let color = '#17171c', glow = 0
        if (ring) [color, glow] = ['#ff3fb4', 0.75]
        if (shell) [color, glow] = [(hx + hy) % 4 < 2 ? '#1fe0c0' : '#13b79d', 0.5]
        if (shell && visor) [color, glow] = ['#06060a', 0]
        if (shell && visor && Math.abs(hy + 0.6) < 0.8 && Math.abs(Math.abs(hx) - 2.5) < 1.3) [color, glow] = ['#f6ff52', 1]
        if (horn) [color, glow] = ['#f6ff52', 0.7]
        if (stripe) [color, glow] = ['#ffffff', 0.35]
        list.push(block(x * u, y * u - 0.35, bulge - 0.5, [u * 0.96, u * 0.96, u * 2.6], color, glow))
        if (Math.abs(x) < 11 && (x + y) % 2 === 0) list.push(block(x * u, y * u - 0.35, -bulge * 0.5 - 0.3, [u * 1.9, u * 0.96, u], '#101014'))
    }
    for (let i = -9; i <= 9; i++) list.push(block(i * 0.17, 2.72 - Math.abs(i) * 0.055, 0.1, [0.19, 0.11, 0.11], '#fff6df'))
    for (let i = 0; i < 9; i++) {
        const a = -0.6 + i * 0.5
        list.push(block(Math.cos(a) * 0.24, 3.18 + Math.sin(a) * 0.24, 0.1, 0.1, '#fff6df'))
    }
    return list
}

export function solar() {
    const list = []
    const rnd = random(3)
    const u = 0.32
    const grass = ['#4aa564', '#58b572', '#3e9457']
    for (let x = -11; x <= 11; x++) for (let z = -7; z <= 7; z++) {
        if (Math.hypot(x / 11.5, z / 7.6) > 1) continue
        const h = 0.25 + Math.max(0, Math.sin(x * 0.4 + 1) * Math.cos(z * 0.45)) * 0.35 + rnd() * 0.06
        list.push(block(x * u, -2.75 + h / 2, z * u, [u * 0.97, h, u * 0.97], grass[Math.floor(rnd() * 3)]))
    }
    const tilt = -0.62
    const blues = ['#12336e', '#17418a', '#1c4fa3']
    for (const [cx, cz, cols, rows, lift] of [[-1.75, 0.75, 9, 6, 0], [1.75, 0.75, 9, 6, 0], [0, -1.35, 13, 6, 0.75]]) {
        const cy = -1.45 + lift
        const c = 0.33
        for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
            const px = (i - (cols - 1) / 2) * c
            const v = (j - (rows - 1) / 2) * c
            list.push(block(cx + px, cy + v * Math.cos(tilt), cz + v * Math.sin(tilt), [c * 0.9, c * 0.9, 0.07], blues[(i + j) % 3], 0.12, tilt))
            list.push(block(cx + px, cy + v * Math.cos(tilt) - 0.035, cz + v * Math.sin(tilt) - 0.05, [c * 1.02, c * 1.02, 0.05], '#eef4fa', 0, tilt))
        }
        for (const side of [-1, 1]) list.push(block(cx + side * (cols * c) * 0.32, cy - 0.6, cz - 0.15, [0.12, 1.2 + lift, 0.12], '#dfe7ee'))
    }
    sphere(list, 2.5, 2.35, -1.2, 0.78, 0.2, (x, y) => (y > 0 ? '#ffd23c' : '#ffb21f'), 0.95)
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2
        list.push(block(2.5 + Math.cos(a) * 1.2, 2.35 + Math.sin(a) * 1.2, -1.2, i % 2 ? 0.13 : 0.2, '#ffc62e', 0.95))
    }
    for (const [x, y, z, r] of [[-2.7, 2.1, -0.6, 0.5], [-2.05, 2.0, -0.6, 0.62], [-1.4, 1.95, -0.6, 0.42], [3.2, 1.05, 0.6, 0.36], [2.75, 1.0, 0.6, 0.3]]) sphere(list, x, y, z, r, 0.2, '#ffffff', 0.25)
    return list
}

// The Kripon mark, read from the logo file itself.
export function logo(image) {
    const cols = 52
    const rows = Math.round((cols * image.naturalHeight) / image.naturalWidth)
    const canvas = document.createElement('canvas')
    canvas.width = cols
    canvas.height = rows
    const context = canvas.getContext('2d', { willReadFrequently: true })
    context.drawImage(image, 0, 0, cols, rows)
    const { data } = context.getImageData(0, 0, cols, rows)
    const u = 6 / cols
    const list = []
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        if (data[(y * cols + x) * 4 + 3] < 128) continue
        const shade = (x + y) % 7 === 0 ? '#d9c6ff' : '#ffffff'
        list.push(block((x - cols / 2) * u, (rows / 2 - y) * u, 0, [u * 0.95, u * 0.95, 0.85], shade, 0.08))
    }
    return list
}

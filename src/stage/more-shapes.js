import { block, random, sphere } from './shapes'

// Fill a flat rectangle of blocks, counted from its bottom left corner.
function sheet(list, [cx, cy, z], cols, rows, u, paint, depth = u) {
    for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) {
        const color = paint(x, y)
        if (!color) continue
        const [c, glow = 0, lift = 0] = Array.isArray(color) ? color : [color]
        list.push(block(cx + (x - (cols - 1) / 2) * u, cy + (y - (rows - 1) / 2) * u, z + lift, [u * 0.95, u * 0.95, depth], c, glow))
    }
}

function shell(list, [cx, y0, cz], w, h, d, u, paint) {
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) {
        if (x > 0 && x < w - 1 && y > 0 && y < h - 1 && z > 0 && z < d - 1) continue
        const color = paint(x, y, z)
        if (!color) continue
        const [c, glow = 0] = Array.isArray(color) ? color : [color]
        list.push(block(cx + (x - (w - 1) / 2) * u, y0 + y * u, cz + (z - (d - 1) / 2) * u, u * 0.95, c, glow))
    }
}

const inRound = (x, y, w, h, r) => Math.hypot(Math.max(0, Math.abs(x - (w - 1) / 2) - ((w - 1) / 2 - r)), Math.max(0, Math.abs(y - (h - 1) / 2) - ((h - 1) / 2 - r))) <= r + 0.2

// Everything starts as one block of blocks, in the colours of what it can become.
export function cube() {
    const list = []
    const rnd = random(5)
    const colors = ['#ff7a3d', '#ffd23c', '#ff5fa2', '#2fbf83', '#7a43e8', '#2f6bff', '#ffffff']
    const n = 13, u = 0.31
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) {
        if (x > 0 && x < n - 1 && y > 0 && y < n - 1 && z > 0 && z < n - 1) continue
        const patch = colors[(Math.floor(x / 3.4) * 2 + Math.floor(y / 3.4) * 3 + Math.floor(z / 3.4) * 5) % 7]
        const out = rnd() < 0.05 ? 1 + rnd() * 1.4 : 1
        list.push(block((x - 6) * u * out, (y - 6) * u * out, (z - 6) * u * out, u * 0.95, patch, 0.05))
    }
    return list
}

export function browser() {
    const list = []
    const u = 0.2, w = 32, h = 23
    sheet(list, [0, 0.1, 0], w, h, u, (x, y) => (y > h - 4 ? '#3d1020' : x === 0 || y === 0 || x === w - 1 ? '#3d1020' : '#fff8f1'), 0.3)
    for (const [i, c] of [[0, '#ff5a52'], [1, '#ffc23c'], [2, '#3ccf7c']]) list.push(block(-2.7 + i * 0.38, 2.2, 0.25, 0.24, c, 0.4))
    sheet(list, [0.75, 2.2, 0.22], 17, 1, u, () => '#7a4a58', 0.12)
    // Headline, text, button, picture and three cards, each lifted off the page
    sheet(list, [-1.55, 1.18, 0.35], 14, 2, u, () => '#d3283f', 0.3)
    sheet(list, [-1.95, 0.62, 0.35], 10, 2, u, () => '#d3283f', 0.3)
    sheet(list, [-1.65, 0.14, 0.26], 13, 1, u, (x) => (x % 5 === 4 ? null : '#c9a99c'), 0.12)
    sheet(list, [-2.25, -0.34, 0.6], 7, 2, u, () => ['#2f6bff', 0.25], 0.4)
    sheet(list, [1.65, 0.5, 0.75], 12, 9, u, (x, y) => (Math.hypot(x - 8, y - 5.6) < 1.9 ? ['#fff0a8', 0.9] : y < 2 + Math.sin(x * 0.6) * 1.3 ? '#1f8f6a' : y < 3.6 + Math.cos(x * 0.5) * 1.2 ? '#36b98a' : y < 6 ? '#ff9d5c' : '#ff7a6b'), 0.24)
    ;[['#ffd23c', 0.55], ['#ff8fb3', 0.85], ['#8fd8ff', 0.55]].forEach(([c, z], i) => {
        sheet(list, [-1.98 + i * 1.98, -1.36, z], 8, 5, u, (x, y) => (y === 1 && x > 0 && x < 6 ? '#3d1020' : c), 0.26)
    })
    const arrow = ['x', 'xx', 'xxx', 'xxxx', 'xxxxx', 'xxxxxx', 'xxxxxxx', 'xxxxx', 'xx.xx', 'x..xx', '...xx']
    arrow.forEach((row, y) => [...row].forEach((c, x) => c === 'x' && list.push(block(-1.55 + x * 0.15, -0.35 - y * 0.15, 1.7, [0.145, 0.145, 0.3], '#17171c'))))
    return list
}

export function bag() {
    const list = []
    const u = 0.245
    shell(list, [0, -2.55, 0], 16, 15, 8, u, (x, y, z) => {
        if (y === 14) return x === 0 || x === 15 || z === 0 || z === 7 ? '#ff9cc4' : null
        const smile = z === 7 && Math.abs(Math.hypot(x - 7.5, y - 9) - 4.2) < 0.55 && y < 6.6
        const eye = z === 7 && y > 8 && y < 11 && (x === 5 || x === 10)
        return smile || eye ? ['#ffffff', 0.6] : x === 0 || x === 15 ? '#d62f79' : '#f4468f'
    })
    for (const z of [-0.85, 0.85]) for (let i = 0; i <= 26; i++) {
        const a = (i / 26) * Math.PI
        list.push(block(Math.cos(a) * 0.95, 1.05 + Math.sin(a) * 1.35, z, 0.17, '#3a2c00'))
    }
    // Shopping that sticks out of the top
    shell(list, [-1.15, 0.6, 0], 5, 7, 4, 0.22, (x, y) => (x === 2 || y === 5 ? '#fff6df' : '#2f6bff'))
    shell(list, [1.15, 0.6, 0], 3, 8, 3, 0.2, () => '#1f9f6c')
    shell(list, [1.15, 2.2, 0], 1, 3, 1, 0.2, () => '#fff6df')
    // Price tag
    for (let i = 0; i < 6; i++) list.push(block(1.95 + i * 0.08, 0.75 - i * 0.16, 1.05, 0.07, '#3a2c00'))
    sheet(list, [2.5, -0.75, 1.15], 7, 9, 0.18, (x, y) => (y === 8 && (x === 0 || x === 6) ? null : y === 7 && x === 3 ? '#3a2c00' : (y === 2 || y === 4) && x > 0 && x < 6 ? '#3a2c00' : '#ffffff'), 0.2)
    // Coins on the floor
    for (const [cx, cz, n] of [[-2.9, 0.9, 5], [-2.4, 1.6, 2], [3, 1.7, 3]]) for (let k = 0; k < n; k++) for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) if (Math.hypot(x, z) < 2.3) list.push(block(cx + x * 0.14, -2.62 + k * 0.13, cz + z * 0.14, [0.14, 0.11, 0.14], k % 2 ? '#e89b12' : '#ffb92e', 0.1))
    return list
}

export function phone() {
    const list = []
    const u = 0.2, w = 15, h = 28
    sheet(list, [0, 0, 0], w, h, u, (x, y) => (!inRound(x, y, w, h, 2) ? null : x === 0 || x === w - 1 || y === 0 || y === h - 1 || (y === h - 2 && x > 4 && x < 10) ? '#0c3320' : ['#eafff3', 0.25]), 0.42)
    const icons = ['#ff5a52', '#ffb92e', '#2f6bff', '#7a43e8', '#ff5fa2', '#17b27a', '#ff7a3d', '#17171c', '#13b7c9', '#ffd23c', '#d3283f', '#4a5bff']
    icons.forEach((c, i) => {
        const lift = [0.32, 0.32, 1.5, 0.32, 0.9, 0.32, 0.32, 0.32, 0.6, 1.9, 0.32, 0.32][i]
        sheet(list, [-0.85 + (i % 3) * 0.85, 1.15 - Math.floor(i / 3) * 0.85, lift], 3, 3, u, (x, y) => (x === 1 && y === 1 ? ['#ffffff', 0.5] : [c, 0.12]), 0.26)
    })
    sheet(list, [0, -2.15, 0.35], 11, 2, u, (x) => (x % 3 === 2 ? null : '#0c3320'), 0.2)
    // A message arrives, wider than the phone
    sheet(list, [0.5, 2.05, 1.05], 21, 5, u, (x, y) => (!inRound(x, y, 21, 5, 1) ? null : x > 1 && x < 4 && y > 0 && y < 4 ? ['#17b27a', 0.3] : (y === 3 && x > 5 && x < 13) || (y === 1 && x > 5 && x < 18) ? '#0c3320' : '#ffffff'), 0.24)
    sphere(list, 2.65, 2.6, 1.15, 0.3, 0.15, '#ff3b4e', 0.5)
    return list
}

export function pencil() {
    const list = []
    const u = 0.19
    const dir = [0.56, 0.8, 0.2].map((n, _, all) => n / Math.hypot(...all))
    const start = [-1.5, -1.95, 0.5]
    for (let x = -14; x < 24; x++) for (let y = -14; y < 26; y++) for (let z = -8; z < 14; z++) {
        const p = [x * u, y * u, z * u]
        const along = p[0] * dir[0] + p[1] * dir[1] + p[2] * dir[2]
        if (along < 0 || along > 5.3) continue
        const radius = Math.hypot(p[0] - along * dir[0], p[1] - along * dir[1], p[2] - along * dir[2])
        const limit = along < 1.3 ? 0.08 + along * 0.45 : 0.68
        if (radius > limit || (radius < limit - u * 1.15 && along < 5.1)) continue
        const angle = Math.floor(((Math.atan2(p[2], p[0] - along * dir[0]) + Math.PI) / Math.PI) * 3)
        const color = along < 0.45 ? '#241246' : along < 1.3 ? '#ffd9a8' : along < 4.4 ? (angle % 2 ? '#ffb92e' : '#ffd23c') : along < 4.75 ? '#dfe3ee' : '#ff6f9f'
        list.push(block(start[0] + p[0], start[1] + p[1], start[2] + p[2], u * 0.96, color))
    }
    // The curve it has just drawn, with the handles a designer pulls
    const curve = (t) => {
        const a = 1 - t
        return [a ** 3 * 3.3 + 3 * a * a * t * 2.6 + 3 * a * t * t * -4.6 + t ** 3 * -1.5, a ** 3 * 0.2 + 3 * a * a * t * -3.4 + 3 * a * t * t * 0.6 + t ** 3 * -2.05]
    }
    for (let i = 0; i <= 70; i++) list.push(block(...curve(i / 70), 0.5, 0.17, '#5a22c0', 0.2))
    for (const [x0, y0, x1, y1] of [[3.3, 0.2, 2.75, -1.9], [-1.5, -2.05, -3, -0.7]]) {
        for (let i = 0; i <= 18; i++) list.push(block(x0 + ((x1 - x0) * i) / 18, y0 + ((y1 - y0) * i) / 18, 0.5, 0.06, '#2a0f63'))
        for (let i = 0; i < 9; i++) list.push(block(x0 + ((i % 3) - 1) * 0.13, y0 + (Math.floor(i / 3) - 1) * 0.13, 0.6, 0.13, '#ffffff', 0.4))
        sphere(list, x1, y1, 0.5, 0.2, 0.1, '#ff5fa2', 0.3)
    }
    ;['#ff5a52', '#ffb92e', '#17b27a', '#2f6bff', '#5a22c0'].forEach((c, i) => sheet(list, [-3.1, 2.4 - i * 0.62, -0.3], 4, 4, 0.13, () => [c, 0.15], 0.3))
    return list
}

export function candles() {
    const list = []
    const u = 0.15
    const rows = [[-7, 9], [-3, 7], [-6, 6], [-2, 11], [3, 8], [0, 6], [4, 10], [9, 6], [5, 7], [8, 9], [12, 8]]
    rows.forEach(([low, tall], i) => {
        const x = (i - 5) * 0.62
        const up = [1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1][i]
        const color = up ? '#35e39b' : '#ff5c7c'
        for (let y = 0; y < tall; y++) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== 1 || b !== 1 || y === tall - 1) list.push(block(x + (a - 1) * u, (low + y) * u - 0.55, (b - 1) * u, u * 0.94, color, 0.32))
        for (let y = 1; y <= 4; y++) for (const end of [low - y, low + tall - 1 + y]) list.push(block(x, end * u - 0.55, 0, [0.05, u, 0.05], color, 0.5))
        // Volume at the back
        const volume = 2 + ((i * 5) % 7)
        for (let y = 0; y < volume; y++) for (let a = 0; a < 2; a++) list.push(block(x + (a - 0.5) * 0.2, -2.5 + y * 0.2, -1.25, 0.19, '#3f62d8', 0.15))
    })
    for (let i = 0; i <= 110; i++) {
        const x = -3.5 + (i / 110) * 7
        list.push(block(x, -0.75 + (x + 3.5) * 0.27 + Math.sin(x * 1.5) * 0.24, 0.55, 0.085, '#ffd23c', 0.95))
    }
    for (let x = -12; x <= 12; x++) for (let z = -5; z <= 5; z++) list.push(block(x * 0.31, -2.68, z * 0.31, [0.29, 0.08, 0.29], (x + z) % 2 ? '#22356e' : '#2b4186'))
    return list
}

export function clapper() {
    const list = []
    const u = 0.215, w = 28
    sheet(list, [0, -0.85, 0], w, 16, u, (x, y) => (x === 0 || y === 0 || x === w - 1 || y === 15 ? '#ffffff' : '#1d1416'), 0.55)
    // Play sign
    for (let x = 0; x < 9; x++) for (let y = -8; y <= 8; y++) if (Math.abs(y) <= 8 - x) list.push(block(-0.7 + x * 0.215, -0.85 + y * 0.135, 0.55, [0.2, 0.13, 0.4], '#ffd23c', 0.55))
    const stripe = (i, j) => ((i + j) % 6 < 3 ? '#ffffff' : '#1d1416')
    for (let i = 0; i < w; i++) for (let j = 0; j < 3; j++) list.push(block((i - 13.5) * u, 1.1 + j * u, 0, [u * 0.96, u * 0.96, 0.55], stripe(i, j)))
    // The arm is open, ready to snap shut
    const angle = 0.2
    for (let i = 0; i < w; i++) for (let j = 0; j < 3; j++) {
        const a = i * u, b = j * u + 0.62
        list.push(block(-13.5 * u + a * Math.cos(angle) - b * Math.sin(angle) + 0.2, 1.12 + a * Math.sin(angle) + b * Math.cos(angle), 0, [u * 1.05, u * 1.12, 0.55], stripe(i + 2, j)))
    }
    sphere(list, -2.4, 0.3, 0.45, 0.24, 0.11, '#ff3b4e', 0.9)
    for (const y of [-2.1, -1.75]) sheet(list, [1.9, y, 0.34], 8, 1, u, () => '#8d7d80', 0.14)
    // A strip of film along the floor
    for (let i = 0; i < 34; i++) for (let j = 0; j < 5; j++) list.push(block((i - 16.5) * 0.2, -2.66 + Math.sin(i * 0.5) * 0.06, 1 + j * 0.2, [0.19, 0.07, 0.19], j === 0 || j === 4 ? (i % 2 ? '#ffffff' : '#331000') : i % 6 === 5 ? '#331000' : ['#8fd8ff', '#ffd23c', '#ff8fb3', '#9be8bf', '#d5c4ff', '#ffffff'][Math.floor(i / 6)], 0.1))
    return list
}

// From first call to live website, told with a bakery.
export function talk() {
    const list = []
    const u = 0.2
    const bubble = (cx, cy, z, w, h, color, side, paint) => {
        for (const back of [0, 1]) sheet(list, [cx, cy, z - back * u], w, h, u, (x, y) => (!inRound(x, y, w, h, 2) ? null : (back === 0 && paint(x, y)) || color), u * 0.95)
        for (let k = 0; k < 4; k++) for (let i = 0; i < 4 - k; i++) list.push(block(cx + side * ((w / 2 - 3 - i) * u), cy - (h / 2 + 0.5 + k) * u, z, u * 0.95, color))
    }
    bubble(-0.75, 1.2, 0, 23, 11, '#ffffff', -1, (x, y) => ((y === 7 && x > 2 && x < 19) || (y === 5 && x > 2 && x < 16) || (y === 3 && x > 2 && x < 11) ? '#2a0f63' : null))
    bubble(1, -1.4, 0.9, 19, 9, '#5a22c0', 1, (x, y) => ([4, 9, 14].some((dot) => Math.hypot(x - dot, y - 4) < 1.6) ? ['#ffd23c', 0.6] : null))
    // The cake they want to sell
    cake(list, -2.45, -2.5, 0.8, 0.19)
    return list
}

function cake(list, cx, y0, cz, u) {
    for (let y = 0; y < 6; y++) for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) {
        const d = Math.hypot(x, z)
        if (d > 4.3 || (d < 3.2 && y > 0 && y < 5)) continue
        const drip = y === 3 && (x * 3 + z * 5) % 4 === 0
        list.push(block(cx + x * u, y0 + y * u, cz + z * u, u * 0.96, y === 0 ? '#fff6df' : y > 3 || drip ? '#ff8fb3' : '#7a3b22'))
    }
    for (let i = 0; i < 8; i++) list.push(block(cx + Math.cos(i * 0.785) * u * 3.3, y0 + 6 * u, cz + Math.sin(i * 0.785) * u * 3.3, u, '#d3283f'))
    for (let y = 0; y < 3; y++) list.push(block(cx, y0 + (6 + y) * u, cz, [u * 0.6, u, u * 0.6], y % 2 ? '#ffffff' : '#2f6bff'))
    list.push(block(cx, y0 + 9.2 * u, cz, [u * 0.6, u * 1.2, u * 0.6], '#ffd23c', 1))
}

const TILT = -0.42
export function plan() {
    const list = []
    const u = 0.2, w = 34, h = 25
    const line = (x, y) => {
        const edge = (x0, x1, y0, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1 && (x === x0 || x === x1 || y === y0 || y === y1)
        return edge(6, 27, 4, 16) || edge(8, 13, 4, 11) || edge(16, 25, 6, 11) || (y === 13 && x > 4 && x < 29) || (y === 14 && x > 4 && x < 29 && x % 3 === 0) || edge(11, 22, 17, 20) || x + y === 0
    }
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
        const on = line(x, y)
        const border = x === 0 || y === 0 || x === w - 1 || y === h - 1
        const v = (y - (h - 1) / 2) * u
        const lift = on ? 0.16 : 0
        list.push(block((x - (w - 1) / 2) * u, 0.1 + v * Math.cos(TILT) - lift * Math.sin(TILT), v * Math.sin(TILT) + lift * Math.cos(TILT), [u * 0.95, u * 0.95, 0.16], on || border ? '#ffffff' : x % 4 === 2 || y % 4 === 2 ? '#4f7dff' : '#3a66ee', on ? 0.6 : 0.05, TILT))
    }
    // Ruler
    for (let i = 0; i < 26; i++) for (let j = 0; j < 3; j++) list.push(block((i - 12.5) * 0.2, -2.62, 1.75 + j * 0.2, [0.19, 0.1, 0.19], j === 0 && i % 2 ? '#3a2c00' : '#ffd23c'))
    return list
}

const LETTERS = { C: ['111', '100', '100', '100', '111'], A: ['010', '101', '111', '101', '101'], K: ['101', '101', '110', '101', '101'], E: ['111', '100', '110', '100', '111'], S: ['111', '100', '111', '001', '111'] }

export function shop(done) {
    const list = []
    const rnd = random(9)
    const u = 0.265
    const wall = '#fff0dc', brick = ['#e9785a', '#df6a4c', '#f08768']
    const y0 = -2.45
    for (let x = -13; x <= 13; x++) for (let z = -5; z <= 8; z++) list.push(block(x * u, y0 - 0.2, z * u, [u * 0.96, 0.14, u * 0.96], z > 6 ? '#4a4f63' : z === 6 ? '#ffffff' : (x + z) % 2 ? '#f1e4d2' : '#e2d2bd'))
    const top = (x) => (done ? 11 : 4 + Math.round(2.2 + Math.sin(x * 1.3) * 1.4 + (x < 0 ? 2 : 0)))
    for (let x = -10; x <= 10; x++) for (let z = -4; z <= 3; z++) {
        if (x > -10 && x < 10 && z > -4 && z < 3) continue
        for (let y = 0; y < top(x); y++) {
            const door = z === 3 && x > -8 && x < -3 && y < 7
            const glass = z === 3 && x > -1 && x < 9 && y > 1 && y < 7
            if (!done && (door || glass)) continue
            const color = door ? (x === -4 && y === 3 ? ['#ffd23c', 0.8] : ['#7a3b22', 0]) : glass ? ((x === 4 || y === 6) ? ['#7a3b22', 0] : ['#ffe39a', 0.85]) : [y < 2 ? brick[Math.floor(rnd() * 3)] : wall, 0]
            list.push(block(x * u, y0 + y * u, z * u, u * 0.96, ...color))
        }
    }
    if (done) {
        for (let x = -10; x <= 10; x++) for (let z = -4; z <= 3; z++) list.push(block(x * u, y0 + 11 * u, z * u, [u, u * 0.5, u], '#b8492f'))
        for (let x = -10; x <= 10; x++) for (let k = 0; k < 4; k++) list.push(block(x * u, y0 + (8.6 - k * 0.45) * u, (4 + k) * u, [u * 0.98, u * 0.55, u], Math.floor((x + 10) / 2) % 2 ? '#ffffff' : '#f4468f'))
        // Sign with a word on it
        for (let x = 0; x < 23; x++) for (let y = 0; y < 7; y++) {
            const letter = Math.floor((x - 2) / 4), column = (x - 2) % 4
            const lit = x > 1 && letter < 5 && column < 3 && y > 0 && y < 6 && LETTERS['CAKES'[letter]][5 - y][column] === '1'
            list.push(block((x - 11) * 0.2, y0 + 12.3 * u + y * 0.2, 0.75, [0.19, 0.19, 0.25], lit ? '#fff3b0' : '#5a22c0', lit ? 1 : 0.05))
        }
        cake(list, 1.45, y0 + 12.3 * u + 1.32, 0.55, 0.14)
        // Customers
        for (const [x, z, coat, hair] of [[-2.9, 1.55, '#2f6bff', '#241246'], [1.3, 1.7, '#17b27a', '#7a3b22'], [2, 1.75, '#ff7a3d', '#17171c']]) {
            for (const leg of [-0.09, 0.09]) list.push(block(x + leg, y0 + 0.1, z, [0.14, 0.4, 0.16], '#2b3350'))
            list.push(block(x, y0 + 0.55, z, [0.38, 0.52, 0.24], coat), block(x, y0 + 0.98, z, 0.28, '#d99a6c'), block(x, y0 + 1.14, z - 0.02, [0.31, 0.12, 0.31], hair))
        }
    } else {
        // Scaffold, a crane and bricks waiting their turn
        const yellow = '#ffb92e'
        for (const x of [-11.2, -4, 4, 11.2]) for (let y = 0; y < 15; y++) list.push(block(x * u, y0 + y * u, 4.4 * u, [0.09, u, 0.09], '#6c7288'))
        for (const y of [5, 10]) for (let x = -11; x <= 11; x++) list.push(block(x * u, y0 + y * u, 4.4 * u, [u, 0.08, 0.36], '#c98a4c'))
        for (let y = 0; y < 26; y++) list.push(block(11.5 * u, y0 + y * 0.21, -4 * u, [y % 2 ? 0.2 : 0.3, 0.2, y % 2 ? 0.2 : 0.3], yellow))
        for (let x = -13; x < 2; x++) list.push(block((11.5 + x) * u, y0 + 5.4, -4 * u, [u * 0.94, x % 2 ? 0.14 : 0.24, 0.2], yellow))
        for (let y = 0; y < 5; y++) list.push(block(2.5 * u, y0 + 5.2 - y * 0.2, -4 * u, [0.05, 0.2, 0.05], '#2b3350'))
        for (let x = 0; x < 5; x++) for (let y = 0; y < 2; y++) list.push(block((0.5 + x) * u, y0 + 4 + y * u * 0.8, -4 * u, [u * 0.94, u * 0.7, u], '#f4468f'))
        for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 2; z++) list.push(block(-2.9 + x * 0.24, y0 + y * 0.18, 1.45 + z * 0.24, [0.23, 0.17, 0.23], brick[Math.floor(rnd() * 3)]))
    }
    return list
}

// Any word, in any script the visitor's phone can write. It uses one line or two, whichever comes out bigger.
export function word(text, limit, [maxWidth, maxHeight]) {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d', { willReadFrequently: true })
    const font = (size) => `800 ${size}px "Anek Latin Variable", "Noto Sans Devanagari", system-ui, sans-serif`
    context.font = font(100)
    const layouts = [[text], splitInTwo(text)].map((lines) => {
        const width = Math.max(60, ...lines.map((line) => context.measureText(line).width)) / 100
        return { lines, width, size: Math.min(maxWidth / width, maxHeight / (lines.length * 0.95)) }
    })
    const { lines, width, size } = layouts[1].size > layouts[0].size * 1.15 ? layouts[1] : layouts[0]
    // Use the smallest blocks that the scene has enough of.
    for (let pixels = 44; pixels > 5; pixels -= 1) {
        const cols = Math.ceil(width * pixels) + 2
        const rows = Math.ceil((lines.length * 0.95 + 0.35) * pixels)
        canvas.width = cols
        canvas.height = rows
        context.font = font(pixels)
        context.textAlign = 'center'
        context.textBaseline = 'middle'
        lines.forEach((line, i) => context.fillText(line, cols / 2, (0.68 + i * 0.95) * pixels))
        const { data } = context.getImageData(0, 0, cols, rows)
        const cells = []
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (data[(y * cols + x) * 4 + 3] > 120) cells.push([x, y])
        if (cells.length > limit) continue
        if (!cells.length) return null
        const u = size / pixels
        const colors = ['#ffffff', '#ffd23c', '#ff8fb3', '#8fe3c0']
        return cells.map(([x, y]) => block((x - (cols - 1) / 2) * u, ((rows - 1) / 2 - y) * u, 0, [u * 0.95, u * 0.95, Math.min(0.9, size * 0.32)], colors[(x + y) % 9 === 0 ? 1 + ((x + y) / 9) % 3 : 0], 0.1))
    }
    return null
}

function splitInTwo(text) {
    const words = text.split(' ')
    let best = [text]
    let least = Infinity
    for (let i = 1; i < words.length; i++) {
        const pair = [words.slice(0, i).join(' '), words.slice(i).join(' ')]
        const longest = Math.max(...pair.map((part) => part.length))
        if (longest < least) [best, least] = [pair, longest]
    }
    return best
}

export const sets = {
    services: () => [
        { list: cube(), yaw: -0.6, pitch: 0.42 },
        { list: browser(), yaw: -0.42, pitch: 0.1, ground: 0.6 },
        { list: bag(), yaw: -0.5, pitch: 0.2, ground: 1 },
        { list: phone(), yaw: -0.5, pitch: 0.1, ground: 0.6 },
        { list: pencil(), yaw: -0.2, pitch: 0.08, ground: 0.6 },
        { list: candles(), yaw: -0.5, pitch: 0.26, ground: 1, bob: 1 },
        { list: clapper().map((b) => ({ ...b, p: [b.p[0] * 0.9, b.p[1] * 0.9 - 0.27, b.p[2] * 0.9], s: b.s.map((n) => n * 0.9) })), yaw: -0.4, pitch: 0.14, ground: 1 },
    ],
    process: () => [
        { list: talk(), yaw: -0.32, pitch: 0.08, ground: 1 },
        { list: plan(), yaw: -0.38, pitch: 0.2, ground: 1 },
        { list: shop(false), yaw: -0.5, pitch: 0.24, ground: 1 },
        { list: shop(true), yaw: -0.42, pitch: 0.22, ground: 1 },
    ],
    name: () => [{ list: cube(), yaw: -0.2, pitch: 0.06 }, { list: cube(), yaw: -0.2, pitch: 0.06 }],
}

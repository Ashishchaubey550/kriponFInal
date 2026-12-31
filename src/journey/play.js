import { even, frame, icons, POINTS } from './shapes'

const PIECES = 4
const clamp = (n, low = 0, high = 1) => Math.min(high, Math.max(low, n))
const ease = (n) => n * n * (3 - 2 * n)
const mix = (a, b, t) => a + (b - a) * t
const edges = (pieces) => {
    const xs = pieces.flatMap((piece) => Array.from(piece).filter((_, i) => i % 2 === 0))
    const ys = pieces.flatMap((piece) => Array.from(piece).filter((_, i) => i % 2))
    const [x, y] = [Math.min(...xs), Math.min(...ys)]
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }
}
const centre = (piece) => {
    let x = 0
    let y = 0
    for (let i = 0; i < POINTS; i++) {
        x += piece[i * 2]
        y += piece[i * 2 + 1]
    }
    return [x / POINTS, y / POINTS]
}
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

// Times are in screen heights of scrolling.
const FIRST = 0.95
const EACH = 2
const start = (i) => FIRST + i * EACH
export function schedule(projects, more) {
    const gallery = start(projects) + 0.05
    const picture = 0.5
    const end = gallery + more * picture
    return { start, gallery, picture, end, total: end + 1, open: (i) => start(i) + 1.15 }
}

export function createJourney(canvas, { projects, more }) {
    const context = canvas.getContext('2d')
    const times = schedule(projects.length, more.length)
    const images = new Map()
    const load = (src) => {
        if (!images.has(src)) {
            const image = new Image()
            image.decoding = 'async'
            image.src = src
            images.set(src, image)
        }
        const image = images.get(src)
        return image.complete && image.naturalWidth ? image : null
    }

    let w = 0
    let h = 0
    let frames = []
    function layout() {
        w = canvas.clientWidth
        h = canvas.clientHeight
        const ratio = Math.min(devicePixelRatio, w < 900 ? 2 : 1.75)
        canvas.width = Math.round(w * ratio)
        canvas.height = Math.round(h * ratio)
        context.setTransform(ratio, 0, 0, ratio, 0, 0)

        const wide = w >= 900
        const short = !wide && h < 700
        const inner = Math.min(w, 1408)
        const gap = Math.max(20, (w - inner) / 2 + Math.min(72, inner * 0.045))
        const place = (name, x, y, size) => icons[name].pieces.map((piece) => even(piece.map(([px, py]) => [x + px * size, y + py * size])))
        const size = wide ? Math.min(w * 0.19, h * 0.31) : Math.min(w * 0.325, h * (short ? 0.165 : 0.2))
        const low = h * (short ? 0.735 : 0.645)
        const violet = Array(4).fill(rgb('#5a22c0'))
        const home = place('mark', wide ? w - gap - size * 1.05 : w * 0.5, wide ? h * 0.52 : h * (short ? 0.77 : 0.68), size)
        frames = [
            { t: 0, pieces: home, colors: violet },
            { t: 0.25, pieces: home, colors: violet },
        ]
        projects.forEach((project, i) => {
            const right = i % 2 === 0
            const space = wide ? inner * 0.6 : w
            const desktop = { w: wide ? Math.min(space * 0.88, (h - 190) * 1.5) : w - gap * 2 }
            desktop.h = desktop.w / project.wide
            desktop.x = wide ? (right ? w - gap - desktop.w - space * 0.07 : gap + space * 0.07) : gap
            desktop.y = (wide ? h * 0.49 : low - h * 0.02) - desktop.h / 2
            const phone = { h: wide ? desktop.h * 0.82 : desktop.h * 1.18 }
            phone.w = phone.h * project.tall
            phone.x = wide ? (right ? desktop.x + desktop.w - phone.w * 0.62 : desktop.x - phone.w * 0.38) : gap * 0.6
            phone.y = desktop.y + desktop.h - phone.h * (wide ? 0.96 : 0.72)
            const x = wide ? desktop.x + desktop.w / 2 : w / 2
            const colors = project.pieces.map(rgb)
            const icon = place(project.icon, x, wide ? h * 0.5 : low, size)
            // One photo runs behind all four pieces, or every piece has its own.
            const together = edges(icon)
            const photos = icon.map((piece, n) => ({ src: project[project.photos[n % project.photos.length][0]], crop: project.photos[n % project.photos.length].slice(1), box: project.photos.length === 1 ? together : edges([piece]), centre: centre(piece) }))
            const r = wide ? 12 : 7
            const site = [frame(desktop, r, null, 0.3), frame(desktop, r, 0.3, 0.72), frame(phone, phone.w * 0.11), frame(desktop, r, 0.72, null)].map(even)
            const T = start(i)
            const open = { pieces: site, colors, desktop, phone, project, ink: project.ink }
            frames.push({ t: T, pieces: icon, colors, project, photos }, { t: T + 0.34, pieces: icon, colors, project, photos }, { t: T + 0.82, ...open }, { t: T + 1.4, ...open })
        })
        // The mark returns as a window on the rest of the work.
        const big = wide ? Math.min(w * 0.235, h * 0.4) : Math.min(w * 0.42, h * (short ? 0.165 : 0.21))
        const spot = [wide ? w - gap - big * 1.05 : w * 0.5, wide ? h * 0.5 : h * (short ? 0.78 : 0.7)]
        const last = place('mark', ...spot, big)
        const box = { x: spot[0] - big, y: spot[1] - big * 0.9, w: big * 2, h: big * 1.8 }
        const view = { pieces: last, colors: violet, window: box }
        frames.push({ t: times.gallery, ...view }, { t: times.end, ...view })
        // Then it grows until the whole screen is violet, which is where the next section begins.
        const grow = (Math.hypot(w, h) / big) * 7
        const heart = [spot[0] - big * 0.8, spot[1] + big * 0.62]
        frames.push({ t: times.end + 0.95, colors: violet, pieces: last.map((piece) => piece.map((n, i) => heart[i % 2] + (n - heart[i % 2]) * grow)), grow: true })
    }

    const shape = new Float32Array(POINTS * 2)
    let clock = 0
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    function between(time) {
        let i = 0
        while (i < frames.length - 2 && time >= frames[i + 1].t) i++
        const [a, b] = [frames[i], frames[i + 1]]
        return [a, b, clamp((time - a.t) / (b.t - a.t))]
    }

    // Puts one piece, as it looks at this moment, into `shape`.
    function pose(a, b, t, piece) {
        const late = (piece * 7) % PIECES
        const own = b.grow ? t ** 3 : ease(clamp(t * 1.3 - late * 0.1))
        const [from, to] = [a.pieces[piece], b.pieces[piece]]
        const flying = a.pieces !== b.pieces && !b.grow
        const fly = flying ? Math.sin(own * Math.PI) : 0
        const [ax, ay] = centre(from)
        const [bx, by] = centre(to)
        const cx = mix(ax, bx, own)
        const cy = mix(ay, by, own)
        const travel = Math.hypot(bx - ax, by - ay)
        const angle = fly * [0.9, -0.55, 0.75, -1.3][piece] * Math.min(1, travel / 260)
        const [sin, cos] = [Math.sin(angle), Math.cos(angle)]
        // Pieces fly in a curve, and drift a little when they rest.
        const rest = (b.desktop && own === 1) || (a.desktop && own === 0) ? 0 : 1
        const still = b.grow || a.window || b.window ? 0 : 1
        const float = still * rest * (1 - (b.desktop ? own : 0)) * (1 - (a.desktop ? 1 - own : 0))
        const dx = float * (mouse.x * (6 + piece * 7)) + fly * [30, -40, 50, -20][piece] * (w / 1440)
        const dy = float * (mouse.y * (5 + piece * 5) + Math.sin(clock * 1.2 + piece * 1.7) * 5) + fly * [-90, 60, -50, 110][piece] * (h / 810)
        for (let i = 0; i < POINTS * 2; i += 2) {
            const x = mix(from[i], to[i], own) - cx
            const y = mix(from[i + 1], to[i + 1], own) - cy
            shape[i] = cx + x * cos - y * sin + dx
            shape[i + 1] = cy + x * sin + y * cos + dy
        }
        return own
    }
    function trace() {
        context.beginPath()
        context.moveTo(shape[0], shape[1])
        for (let i = 2; i < POINTS * 2; i += 2) context.lineTo(shape[i], shape[i + 1])
        context.closePath()
    }
    function paint(src, box, fit = 'cover', slide = 0) {
        const image = load(src)
        if (!image) return
        const scale = Math.max(box.w / image.naturalWidth, box.h / image.naturalHeight)
        const iw = image.naturalWidth * scale
        context.drawImage(image, box.x + (box.w - iw) / 2, box.y + (fit === 'cover' ? (box.h - image.naturalHeight * scale) / 2 : 0) + slide, iw, image.naturalHeight * scale)
    }

    // A piece of a client's photo, which moves with its shape and slowly comes closer.
    function paintPhoto({ src, crop: [sx, sy, sw, sh], box, centre: from }, close) {
        const image = load(src)
        if (!image) return
        const [x, y] = centre(shape)
        const scale = Math.max(box.w / sw, box.h / sh) * (1.02 + close * 0.1)
        context.drawImage(image, sx, sy, sw, sh, box.x + x - from[0] + (box.w - sw * scale) / 2, box.y + y - from[1] + (box.h - sh * scale) / 2, sw * scale, sh * scale)
    }

    let target = 0
    let position = 0
    function draw() {
        context.clearRect(0, 0, w, h)
        const [a, b, t] = between(position)
        // Thin outlines follow the pieces while they fly.
        const flying = a.pieces !== b.pieces && !a.desktop !== !!b.desktop && !b.grow
        if (flying) {
            for (let echo = 3; echo > 0; echo--) {
                const back = position - echo * 0.045
                if (back < a.t) continue
                const [ea, eb, et] = between(back)
                context.lineWidth = 1.5
                for (let piece = 0; piece < PIECES; piece++) {
                    pose(ea, eb, et, piece)
                    trace()
                    context.globalAlpha = 0.42 - echo * 0.1
                    context.strokeStyle = `rgb(${b.colors[piece].join()})`
                    context.stroke()
                }
            }
            context.globalAlpha = 1
        }
        const order = a.desktop || b.desktop ? [0, 1, 3, 2] : [0, 1, 2, 3]
        const whole = a.desktop && b.desktop
        for (const piece of whole ? [] : order) {
            const own = pose(a, b, t, piece)
            trace()
            context.fillStyle = `rgb(${a.colors[piece].map((n, i) => Math.round(mix(n, b.colors[piece][i], own))).join()})`
            context.fill()
            const photos = (b.photos || a.photos)?.[piece]
            const seen = !photos ? 0 : a.photos && b.photos ? 1 : b.photos ? clamp((own - 0.4) / 0.45) : 1 - clamp((own - 0.15) / 0.5)
            if (seen > 0) {
                context.save()
                context.clip()
                context.globalAlpha = seen
                paintPhoto(photos, clamp((position - (b.photos ? b.t : a.t) + 0.6) / 1.2))
                context.restore()
            }
            const site = b.desktop ? b : a.desktop ? a : null
            if (site) {
                const shown = b.desktop ? clamp((own - 0.12) / 0.4) : 1 - clamp((own - 0.2) / 0.35)
                if (shown > 0) {
                    context.save()
                    context.clip()
                    context.globalAlpha = shown
                    paint(piece === 2 ? site.project.phone : site.project.desktop, piece === 2 ? site.phone : site.desktop, 'width')
                    context.restore()
                }
                if (piece === 2) {
                    context.lineWidth = Math.max(4, site.phone.w * 0.045)
                    context.globalAlpha = shown
                    context.strokeStyle = site.ink
                    trace()
                    context.stroke()
                    context.globalAlpha = 1
                }
            } else if (a.window || b.window) {
                const box = (b.window || a.window)
                const shown = a.window && b.window ? 1 : b.window ? clamp((own - 0.7) / 0.3) : 1 - clamp(t / 0.25)
                if (shown <= 0) continue
                // Each piece changes its picture a moment after the last one.
                const turn = clamp((position - times.gallery) / times.picture - 0.1 - piece * 0.07, 0, more.length - 1)
                const index = Math.floor(turn)
                const move = ease(clamp((turn - index - 0.55) / 0.35))
                context.save()
                context.clip()
                context.globalAlpha = shown
                const way = piece % 2 ? 1 : -1
                paint(more[index].image, box, 'cover', move * way * box.h)
                if (move > 0 && more[index + 1]) paint(more[index + 1].image, box, 'cover', (move - 1) * way * box.h)
                context.restore()
                // An edge keeps the logo readable over pale pictures.
                context.globalAlpha = shown
                context.lineWidth = 3
                context.strokeStyle = '#5a22c0'
                context.stroke()
                context.globalAlpha = 1
            }
        }
        // Once the website is whole, one clean picture hides the joints.
        if (whole) {
            context.save()
            context.beginPath()
            context.roundRect(a.desktop.x, a.desktop.y, a.desktop.w, a.desktop.h, w >= 900 ? 12 : 7)
            context.clip()
            paint(a.project.desktop, a.desktop, 'width')
            context.restore()
            pose(a, b, t, 2)
            trace()
            context.save()
            context.clip()
            paint(a.project.phone, a.phone, 'width')
            context.restore()
            context.lineWidth = Math.max(4, a.phone.w * 0.045)
            context.strokeStyle = a.ink
            context.stroke()
        }
    }

    // Fetch each website's pictures shortly before they are needed.
    function prepare() {
        projects.forEach((project, i) => {
            if (Math.abs(target - start(i) - 0.5) > 2.6) return
            project.photos.forEach(([name]) => load(project[name]))
            load(project.desktop)
            load(project.phone)
        })
        if (target > times.gallery - 2.2) more.forEach((project) => load(project.image))
    }

    let frameId = 0
    let last = 0
    let running = false
    function tick(now) {
        if (!running) return
        frameId = requestAnimationFrame(tick)
        const delta = Math.min(0.05, (now - last) / 1000)
        last = now
        clock += delta
        const follow = 1 - Math.exp(-delta * 9)
        position = Math.abs(target - position) > 1.5 ? target - Math.sign(target - position) * 1.5 : mix(position, target, follow)
        mouse.x = mix(mouse.x, mouse.tx, follow * 0.6)
        mouse.y = mix(mouse.y, mouse.ty, follow * 0.6)
        draw()
    }
    const onMove = (event) => {
        if (event.pointerType !== 'mouse') return
        mouse.tx = (event.clientX / innerWidth) * 2 - 1
        mouse.ty = (event.clientY / innerHeight) * 2 - 1
    }
    addEventListener('pointermove', onMove, { passive: true })
    layout()
    const observer = new ResizeObserver(() => {
        if (canvas.clientWidth === w && canvas.clientHeight === h) return
        layout()
        draw()
    })
    observer.observe(canvas)

    return {
        setPosition(value) {
            target = value
            prepare()
        },
        setRunning(value) {
            if (value === running) return
            running = value
            last = performance.now()
            if (value) frameId = requestAnimationFrame(tick)
            else cancelAnimationFrame(frameId)
        },
        destroy() {
            running = false
            cancelAnimationFrame(frameId)
            observer.disconnect()
            removeEventListener('pointermove', onMove)
        },
    }
}

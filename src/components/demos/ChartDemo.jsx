import { useEffect, useRef, useState } from 'react'

const SHOWN = 34
function nextCandle(open) {
    const close = Math.max(60, open + (Math.random() - 0.48) * 9)
    return { open, close, high: Math.max(open, close) + Math.random() * 4, low: Math.min(open, close) - Math.random() * 4 }
}
function firstCandles() {
    const list = [nextCandle(180)]
    while (list.length < SHOWN) list.push(nextCandle(list.at(-1).close))
    return list
}
const rupees = (n) => `₹${n.toFixed(2)}`

export default function ChartDemo() {
    const canvas = useRef(null)
    const readout = useRef(null)
    const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
    const candles = useRef(null)

    useEffect(() => {
        candles.current ??= firstCandles()
        const node = canvas.current
        const context = node.getContext('2d')
        let pointer = null
        let timer
        let low = Math.min(...candles.current.map((c) => c.low))
        let high = Math.max(...candles.current.map((c) => c.high))

        const draw = () => {
            const { clientWidth: w, clientHeight: h } = node
            const ratio = Math.min(2, devicePixelRatio)
            if (node.width !== Math.round(w * ratio)) {
                node.width = Math.round(w * ratio)
                node.height = Math.round(h * ratio)
            }
            context.setTransform(ratio, 0, 0, ratio, 0, 0)
            context.clearRect(0, 0, w, h)
            const list = candles.current
            low += (Math.min(...list.map((c) => c.low)) - 4 - low) * 0.3
            high += (Math.max(...list.map((c) => c.high)) + 4 - high) * 0.3
            const y = (value) => h - ((value - low) / (high - low)) * h
            const step = w / SHOWN
            context.strokeStyle = 'rgb(255 255 255 / .12)'
            for (let i = 1; i < 5; i++) {
                context.beginPath()
                context.moveTo(0, (h / 5) * i)
                context.lineTo(w, (h / 5) * i)
                context.stroke()
            }
            list.forEach((c, i) => {
                const x = i * step + step / 2
                context.fillStyle = context.strokeStyle = c.close >= c.open ? '#4be3a4' : '#ff7a90'
                context.beginPath()
                context.moveTo(x, y(c.high))
                context.lineTo(x, y(c.low))
                context.stroke()
                context.fillRect(x - step * 0.32, Math.min(y(c.open), y(c.close)), step * 0.64, Math.max(2, Math.abs(y(c.open) - y(c.close))))
            })
            const held = pointer === null ? list.length - 1 : Math.min(list.length - 1, Math.max(0, Math.floor(pointer / step)))
            const c = list[held]
            context.strokeStyle = '#fff'
            context.setLineDash([4, 4])
            context.beginPath()
            context.moveTo(0, y(c.close))
            context.lineTo(w, y(c.close))
            if (pointer !== null) {
                context.moveTo(held * step + step / 2, 0)
                context.lineTo(held * step + step / 2, h)
            }
            context.stroke()
            context.setLineDash([])
            readout.current.textContent = `${pointer === null ? 'Now' : 'Close'} ${rupees(c.close)}`
        }
        const tick = () => {
            const list = candles.current
            const last = list.at(-1)
            if (Math.random() < 0.28) {
                list.push(nextCandle(last.close))
                if (list.length > SHOWN) list.shift()
            } else {
                last.close = Math.max(60, last.close + (Math.random() - 0.48) * 3)
                last.high = Math.max(last.high, last.close)
                last.low = Math.min(last.low, last.close)
            }
            draw()
        }
        const move = (event) => {
            pointer = event.clientX - node.getBoundingClientRect().left
            draw()
        }
        const leave = () => {
            pointer = null
            draw()
        }
        const watch = new IntersectionObserver(([entry]) => {
            clearInterval(timer)
            if (entry.isIntersecting && playing) timer = setInterval(tick, 220)
        })
        watch.observe(node)
        node.addEventListener('pointermove', move)
        node.addEventListener('pointerleave', leave)
        const size = new ResizeObserver(draw)
        size.observe(node)
        return () => {
            clearInterval(timer)
            watch.disconnect()
            size.disconnect()
            node.removeEventListener('pointermove', move)
            node.removeEventListener('pointerleave', leave)
        }
    }, [playing])

    return (
        <div className="demo chart">
            <div className="chart-top">
                <p><b ref={readout} /> <span>Demo data</span></p>
                <button type="button" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
            </div>
            <canvas ref={canvas} role="img" aria-label="Live price chart with demo data" />
            <p className="demo-hint">Move over the chart to read any price</p>
        </div>
    )
}

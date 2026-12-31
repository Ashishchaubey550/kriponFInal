import { useEffect, useRef } from 'react'

// Letters grow wide and heavy near the pointer. On a phone, scrolling moves the wave.
export default function StretchText({ lines }) {
    const box = useRef(null)
    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
        const letters = [...box.current.querySelectorAll('i')]
        const mouse = matchMedia('(hover: hover)').matches
        const values = letters.map(() => 0)
        let point = null
        let frame = 0
        const run = () => {
            frame = 0
            const spots = letters.map((letter) => letter.getBoundingClientRect())
            let moving = false
            letters.forEach((letter, i) => {
                const spot = spots[i]
                const distance = point ? Math.hypot(point.x - spot.left - spot.width / 2, (point.y - spot.top - spot.height / 2) * 1.2) : Infinity
                const goal = Math.exp(-((distance / (innerWidth * 0.13)) ** 2))
                values[i] += (goal - values[i]) * 0.16
                if (Math.abs(goal - values[i]) > 0.004) moving = true
                letter.style.fontVariationSettings = `"wdth" ${75 + values[i] * 50}, "wght" ${300 + values[i] * 500}`
            })
            if (moving) frame = requestAnimationFrame(run)
        }
        const wake = () => { frame ||= requestAnimationFrame(run) }
        const onMove = (event) => {
            point = { x: event.clientX, y: event.clientY }
            wake()
        }
        const onScroll = () => {
            const spot = box.current.getBoundingClientRect()
            if (spot.bottom < 0 || spot.top > innerHeight) return
            const along = 1 - spot.top / innerHeight
            point = { x: innerWidth * ((along * 1.6) % 1), y: spot.top + spot.height * Math.min(1, along) }
            wake()
        }
        const area = box.current.closest('footer')
        if (mouse) area.addEventListener('pointermove', onMove)
        else addEventListener('scroll', onScroll, { passive: true })
        point = { x: innerWidth * 0.2, y: box.current.getBoundingClientRect().top + 50 }
        wake()
        return () => {
            cancelAnimationFrame(frame)
            area.removeEventListener('pointermove', onMove)
            removeEventListener('scroll', onScroll)
        }
    }, [])
    return (
        <h2 className="stretch" ref={box}>
            <span className="sr-only">{lines.join(' ')}</span>
            {lines.map((line) => <span key={line} className="stretch-line" aria-hidden="true">{[...line].map((letter, i) => <i key={i}>{letter === ' ' ? '\u00a0' : letter}</i>)}</span>)}
        </h2>
    )
}

import { useEffect, useRef } from 'react'
import { prefersStill } from '../ui/useProgress'

const promises = [
    ['Your business first', 'We ask who your customers are and what they need to know before we choose a colour.', '#ebe4fa', '#2a0f63'],
    ['Plain words', 'You will always know what we are doing, what it costs and when it will be ready.', '#ffe27a', '#3a2c00'],
    ['Real pages early', 'You see the design before we build it, so there are no surprises at the end.', '#ffb8a3', '#47101a'],
    ['Here after launch', 'We look after the website and change it as your business changes.', '#17795a', '#f1fff8'],
]

// Each promise starts thin and narrow, and fills the whole screen width as it reaches the middle.
export default function BigPromises() {
    const box = useRef(null)
    useEffect(() => {
        const rows = [...box.current.children]
        const titles = rows.map((row) => row.querySelector('h3'))
        const set = (i, k) => {
            titles[i].style.fontVariationSettings = `"wdth" ${75 + k * 50}, "wght" ${250 + k * 530}`
            rows[i].style.setProperty('--k', k)
        }
        // Find the letter size at which the widest form exactly fits.
        const fit = () => titles.forEach((title, i) => {
            const before = Number(rows[i].style.getPropertyValue('--k')) || 0
            set(i, 1)
            title.style.fontSize = '100px'
            const size = ((title.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(title.parentElement).paddingLeft)) / title.offsetWidth) * 98
            title.style.fontSize = `${Math.min(size, innerHeight * 0.34)}px`
            set(i, before)
        })
        const still = prefersStill()
        let frame = 0
        const draw = () => {
            frame = 0
            rows.forEach((row, i) => {
                const spot = row.getBoundingClientRect()
                if (spot.bottom < 0 || spot.top > innerHeight) return
                const away = Math.max(0, (spot.top + spot.height / 2 - innerHeight * 0.55) / (innerHeight * 0.55))
                set(i, still ? 1 : 1 - Math.min(1, away) ** 1.4)
            })
        }
        const wake = () => { frame ||= requestAnimationFrame(draw) }
        const resize = () => { fit(); wake() }
        document.fonts.ready.then(resize)
        resize()
        if (still) rows.forEach((_, i) => set(i, 1))
        addEventListener('scroll', wake, { passive: true })
        addEventListener('resize', resize)
        return () => {
            cancelAnimationFrame(frame)
            removeEventListener('scroll', wake)
            removeEventListener('resize', resize)
        }
    }, [])
    return (
        <div ref={box} className="promises">
            {promises.map(([name, text, bg, ink]) => (
                <div key={name} className="promise" style={{ background: bg, color: ink }}>
                    <div className="promise-in">
                        <h3>{name}</h3>
                        <p className="lead">{text}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

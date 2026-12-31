import { useRef, useState } from 'react'
import { featuredProjects } from '../../data/projects'

// A stack of screens you can throw away with a finger or a mouse.
export default function AppDemo() {
    const [top, setTop] = useState(0)
    const [drag, setDrag] = useState(null)
    const [leaving, setLeaving] = useState(0)
    const start = useRef(null)
    const count = featuredProjects.length

    const throwCard = (direction) => {
        if (leaving) return
        setDrag(null)
        setLeaving(direction)
        setTimeout(() => {
            setTop((n) => (n + 1) % count)
            setLeaving(0)
        }, 320)
    }
    const release = () => {
        if (!start.current) return
        const moved = drag || 0
        start.current = null
        if (Math.abs(moved) > 70) throwCard(Math.sign(moved))
        else setDrag(null)
    }

    return (
        <div className="demo app-demo">
            <div className="app-phone">
                <div className="app-title"><b>Saved</b><span>{top + 1} of {count}</span></div>
                <div
                    className="app-cards"
                    onPointerDown={(event) => {
                        if (leaving) return
                        start.current = event.clientX
                        event.currentTarget.setPointerCapture(event.pointerId)
                    }}
                    onPointerMove={(event) => start.current && setDrag(event.clientX - start.current)}
                    onPointerUp={release}
                    onPointerCancel={release}
                >
                    {featuredProjects.map((project, i) => {
                        const place = (i - top + count) % count
                        const x = place === 0 ? (leaving ? leaving * 420 : drag || 0) : 0
                        return (
                            <div key={project.id} className="app-card" data-held={place === 0 && drag !== null} style={{ zIndex: count - place, opacity: place > 2 ? 0 : 1, transform: `translate(${x}px, ${place * 12}px) rotate(${x / 16}deg) scale(${1 - place * 0.05})`, background: project.bg, color: project.ink }}>
                                <img src={project.phone} alt="" draggable="false" />
                                <b>{project.title}</b>
                            </div>
                        )
                    })}
                </div>
                <div className="app-actions">
                    <button type="button" onClick={() => throwCard(-1)}>Skip</button>
                    <button type="button" onClick={() => throwCard(1)}>Keep</button>
                </div>
            </div>
            <p className="demo-hint">Swipe the card</p>
        </div>
    )
}

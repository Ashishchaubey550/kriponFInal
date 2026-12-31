import { useState } from 'react'
import { useHeaderInk } from '../ui/useHeaderInk'
import { services } from '../../data/site'

const colours = {
    websites: ['#ffb8a3', '#47101a'],
    'online-stores': ['#ffe27a', '#3a2c00'],
    apps: ['#b9e4c9', '#0c3320'],
    design: ['#d5c4ff', '#2a0f63'],
    dashboards: ['#14224a', '#eef3ff'],
    video: ['#ff7a3d', '#331000'],
}

// The page opens as a list of what we make. Pointing at one fills the screen with its colour.
export default function ServiceIndex() {
    const [on, setOn] = useState(null)
    const [bg, ink] = colours[on] || ['#ffffff', '#20123b']
    useHeaderInk(ink)
    return (
        <div className="service-index" style={{ '--bg': bg, '--ink': ink }} data-on={Boolean(on)}>
            <div className="wrap">
                <div className="service-index-top">
                    <h1 className="heading">Everything your business needs online</h1>
                    <p className="lead">Start with one thing or have us do all of it. We tell you honestly if you don’t need something yet.</p>
                </div>
                <ul onPointerLeave={() => setOn(null)}>
                    {services.map(({ id, name }) => (
                        <li key={id} data-on={on === id}>
                            <a href={`#${id}`} onPointerEnter={(event) => event.pointerType === 'mouse' && setOn(id)} onFocus={() => setOn(id)} onBlur={() => setOn(null)} style={{ '--dot': colours[id][0] }}>{name}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

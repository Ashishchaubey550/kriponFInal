import { useState } from 'react'
import { whatsApp } from '../../data/site'

const looks = [
    { name: 'Red', bg: '#ffe9df', ink: '#7a1626', accent: '#d8324a' },
    { name: 'Blue', bg: '#dcecff', ink: '#0d2a5c', accent: '#1f62e0' },
    { name: 'Black and gold', bg: '#19171f', ink: '#fdf6e6', accent: '#f0b429' },
]

export default function WebsiteDemo() {
    const [name, setName] = useState('')
    const [look, setLook] = useState(0)
    const [width, setWidth] = useState(100)
    const { bg, ink, accent } = looks[look]
    const shown = name.trim() || 'Your business'

    return (
        <div className="demo">
            <div className="demo-tools">
                <label className="demo-name">Your business name
                    <input type="text" maxLength={24} value={name} placeholder="Type it here" onChange={(event) => setName(event.target.value)} />
                </label>
                <fieldset className="swatches">
                    <legend>Colour</legend>
                    {looks.map((item, i) => <button key={item.name} type="button" aria-label={item.name} aria-pressed={i === look} style={{ background: item.accent, borderColor: item.bg }} onClick={() => setLook(i)} />)}
                </fieldset>
            </div>
            <div className="mini-room">
                <div className="mini" style={{ width: `${width}%`, '--mini-bg': bg, '--mini-ink': ink, '--mini-accent': accent }}>
                    <div className="mini-page">
                        <div className="mini-bar"><b>{shown}</b><span>Services</span><span>Reviews</span><span className="mini-call">Call</span></div>
                        <div className="mini-hero">
                            <p>{shown}, open today</p>
                            <span className="mini-call">Book now</span>
                        </div>
                        <div className="mini-cards"><i /><i /><i /></div>
                    </div>
                </div>
            </div>
            <label className="demo-range">Drag to see it on a phone
                <input type="range" min="0" max="66" value={100 - width} aria-valuetext={width < 55 ? 'Phone size' : 'Computer size'} onChange={(event) => setWidth(100 - Number(event.target.value))} />
            </label>
            {name.trim() && <a className="text-link" href={whatsApp(`Hi Kripon Digital! I want a website for ${name.trim()}.`)} target="_blank" rel="noopener noreferrer">Build this for {name.trim()}</a>}
        </div>
    )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../../data/site'
import BlockStory from './BlockStory'
import { canAnimate } from './canAnimate'
import ServicePanels from './ServicePanels'

const looks = {
    websites: { bg: '#ffb8a3', ink: '#47101a', tab: 'Websites', action: 'Design one now' },
    'online-stores': { bg: '#ffe27a', ink: '#3a2c00', tab: 'Stores', action: 'Try a small store' },
    apps: { bg: '#a9e2c0', ink: '#0c3320', tab: 'Apps', action: 'Swipe through an app' },
    design: { bg: '#d5c4ff', ink: '#2a0f63', tab: 'Design', action: 'Compare before and after' },
    dashboards: { bg: '#14224a', ink: '#eef3ff', tab: 'Dashboards', action: 'Read a live chart' },
    video: { bg: '#ff7a3d', ink: '#331000', tab: 'Video', action: 'Play an edit' },
}

export default function ServiceStory() {
    const [animated, setAnimated] = useState(canAnimate)
    if (!animated) {
        return (
            <section aria-labelledby="services-title">
                <div className="wrap services-title"><h2 id="services-title" className="display">What we make. Try it.</h2></div>
                <ServicePanels />
            </section>
        )
    }
    const items = [
        {
            key: 'start', bg: '#ffffff', ink: '#2a0f63',
            content: (goTo) => (
                <>
                    <h2 className="display">Same blocks. What should they become?</h2>
                    <p className="lead">Six things we make for businesses. Scroll to build each one, or tap the blocks to knock them apart.</p>
                    <div className="actions"><button type="button" className="button" onClick={() => goTo(1)}>Build the first one</button></div>
                </>
            ),
        },
        ...services.map((service) => ({
            key: service.id,
            ...looks[service.id],
            content: () => (
                <>
                    <h3 className="display">{service.name}</h3>
                    <p className="lead">{service.text}</p>
                    <div className="actions">
                        <Link className="button" to={`/services#${service.id}`}>{looks[service.id].action}</Link>
                        <Link className="button button-line" to={service.to}>{service.link}</Link>
                    </div>
                </>
            ),
        })),
    ]
    return <BlockStory set="services" label="What we make" items={items} onFail={() => setAnimated(false)} />
}

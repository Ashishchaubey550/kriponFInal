import { useEffect, useMemo, useRef, useState } from 'react'
import { featuredProjects, moreProjects } from '../../data/projects'
import { createJourney, schedule } from '../../journey/play'

// What the four pieces of the logo become for each client, in which colours, and the shape of its two pictures.
const looks = {
    mark: { icon: 'house', pieces: ['#d8a35b', '#fbf3e2', '#e9b872', '#d8a35b'], wide: 1.6000, tall: 0.4621 },
    karw: { icon: 'arches', pieces: ['#5a2c14', '#b5652f', '#7d3f1c', '#33180b'], wide: 1.6000, tall: 0.4621 },
    roop: { icon: 'tee', pieces: ['#17171c', '#17171c', '#ff3fa8', '#17171c'], wide: 1.6000, tall: 0.4621 },
    solar: { icon: 'sun', pieces: ['#1c4fa3', '#17418a', '#ffc21f', '#12336e'], wide: 1.8980, tall: 0.5335 },
}
const projects = featuredProjects.map((project) => ({ ...project, ...looks[project.id] }))
const times = schedule(projects.length, moreProjects.length)

// One logo travels down the page and turns into every client's website.
export default function WorkJourney() {
    const section = useRef(null)
    const canvas = useRef(null)
    const [at, setAt] = useState(0)

    useEffect(() => {
        const journey = createJourney(canvas.current, { projects, more: moreProjects })
        const update = () => {
            const position = Math.min(times.total, Math.max(0, -section.current.getBoundingClientRect().top / innerHeight))
            journey.setPosition(position)
            // Text changes in steps, so only pass on the step.
            setAt(Math.round(position * 20) / 20)
        }
        const visible = new IntersectionObserver(([entry]) => journey.setRunning(entry.isIntersecting))
        visible.observe(section.current)
        update()
        addEventListener('scroll', update, { passive: true })
        addEventListener('resize', update)
        return () => {
            removeEventListener('scroll', update)
            removeEventListener('resize', update)
            visible.disconnect()
            journey.destroy()
        }
    }, [])

    const project = projects.findIndex((_, i) => at >= times.start(i) - 0.2 && at < times.start(i) + 1.3)
    const inGallery = at >= times.gallery - 0.2
    const shown = useMemo(() => Math.min(moreProjects.length - 1, Math.max(0, Math.floor((at - times.gallery) / times.picture + 0.15))), [at])
    const colour = projects.findIndex((_, i) => at >= times.start(i) - 0.42 && at < times.start(i) + 1.38)
    const look = colour >= 0 ? projects[colour] : at >= times.gallery - 0.5 ? { bg: '#ebe4fa', ink: '#2a0f63' } : { bg: '#ffffff', ink: '#20123b' }
    const leaving = at > times.end + 0.1

    const goTo = (position) => scrollTo({ top: section.current.getBoundingClientRect().top + scrollY + position * innerHeight, behavior: 'smooth' })

    return (
        <section ref={section} className="journey" aria-label="Our work" style={{ '--bg': look.bg, '--ink': look.ink, '--screens': times.total + 1 }}>
            <div className="journey-pin">
                <canvas ref={canvas} aria-hidden="true" />
                <div className="wrap journey-text">
                    <div className="journey-panel journey-start" data-on={at < 0.5} inert={at >= 0.5}>
                        <h1 className="display">One logo. Watch what it builds.</h1>
                        <p className="lead">Four pieces, and every client gets a website that looks like them and nobody else.</p>
                    </div>
                    {projects.map((item, i) => (
                        <div key={item.id} className="journey-panel" data-side={i % 2 ? 'right' : 'left'} data-on={i === project} inert={i !== project}>
                            <h2 className="display">{item.title}</h2>
                            <p className="journey-kind">{item.kind}</p>
                            <p className="lead">{item.text}</p>
                            <a className="button" href={item.link} target="_blank" rel="noopener noreferrer">Open the website</a>
                        </div>
                    ))}
                    <div className="journey-panel journey-more" data-on={inGallery && !leaving} inert={!inGallery || leaving}>
                        <h2 className="heading">More of our work</h2>
                        <ul>
                            {moreProjects.map((item, i) => (
                                <li key={item.id} data-on={i === shown}>
                                    <button type="button" className="journey-name" onClick={() => goTo(times.gallery + i * times.picture + 0.08)}>{item.title}</button>
                                    <div><p>{item.kind}{item.link && <> <a href={item.link} target="_blank" rel="noopener noreferrer" tabIndex={i === shown ? 0 : -1}>Open the website</a></>}</p></div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                {!leaving && (
                    <nav className="wrap journey-nav" aria-label="Go to a project">
                        {projects.map((item, i) => <button key={item.id} type="button" aria-current={i === project ? 'true' : undefined} onClick={() => goTo(times.open(i))}>{item.tab}</button>)}
                        <button type="button" aria-current={inGallery ? 'true' : undefined} onClick={() => goTo(times.gallery + 0.08)}>More</button>
                    </nav>
                )}
            </div>
        </section>
    )
}

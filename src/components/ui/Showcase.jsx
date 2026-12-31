import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { featuredProjects } from '../../data/projects'
import { whatsApp } from '../../data/site'

// The home page opens in the colours of a client's business. Picking a tab changes both.
export default function Showcase() {
    const [active, setActive] = useState(0)
    const tabs = useRef([])
    const project = featuredProjects[active]

    useEffect(() => {
        document.documentElement.style.setProperty('--header-ink', project.ink)
        document.documentElement.style.setProperty('--header-bg', project.bg)
        return () => {
            document.documentElement.style.removeProperty('--header-ink')
            document.documentElement.style.removeProperty('--header-bg')
        }
    }, [project])

    const onKeyDown = (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (!step) return
        event.preventDefault()
        const next = (active + step + featuredProjects.length) % featuredProjects.length
        setActive(next)
        tabs.current[next].focus()
    }

    return (
        <section className="showcase" style={{ '--bg': project.bg, '--ink': project.ink }}>
            <div className="wrap">
                <h1 className="display">Your website should look like your business.</h1>
                <div className="showcase-intro">
                    <p>Kripon Digital designs and builds websites, online stores and apps for businesses in India, Nepal and Bhutan.</p>
                    <div className="actions">
                        <a className="button" href={whatsApp()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                        <Link className="button button-line" to="/projects">See our work</Link>
                    </div>
                </div>

                <div className="browser">
                    <div className="tabs" role="tablist" aria-label="See a website we made for" onKeyDown={onKeyDown}>
                        {featuredProjects.map((item, index) => (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                id={`tab-${item.id}`}
                                aria-selected={index === active}
                                aria-controls="showcase-panel"
                                tabIndex={index === active ? 0 : -1}
                                ref={(node) => { tabs.current[index] = node }}
                                onClick={() => setActive(index)}
                            >
                                {item.tab}
                            </button>
                        ))}
                    </div>
                    <div className="screen" id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${project.id}`}>
                        {featuredProjects.map((item, index) => (
                            <picture key={item.id} className={index === active ? 'is-active' : ''} aria-hidden={index !== active}>
                                <source media="(max-width: 700px)" srcSet={item.phone} />
                                <img
                                    src={item.desktop}
                                    alt={`${item.title} website: ${item.kind}`}
                                    width="1600"
                                    height="1000"
                                    fetchPriority={index === 0 ? 'high' : 'low'}
                                    decoding="async"
                                />
                            </picture>
                        ))}
                    </div>
                </div>
                <p className="showcase-caption">
                    <span>{project.title}. {project.kind}.</span>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">Open the website</a>
                </p>
            </div>
        </section>
    )
}

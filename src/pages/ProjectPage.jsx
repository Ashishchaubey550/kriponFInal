import { useState } from 'react'
import SeoMeta from '../components/ui/SeoMeta'
import Footer from '../components/layout/Footer'
import WorkJourney from '../components/ui/WorkJourney'
import { featuredProjects, moreProjects } from '../data/projects'

export default function ProjectPage() {
    // People who ask for less motion get the same work as a plain page.
    const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
    return (
        <>
            <SeoMeta path="/projects" />
            {still ? <StillWork /> : <WorkJourney />}
            <Footer />
        </>
    )
}

function StillWork() {
    return (
        <>
            <div className="wrap page-top">
                <h1 className="display">Websites that look like the people who own them</h1>
            </div>

            <div className="cases">
                {featuredProjects.map((project) => (
                    <section key={project.id} className="case" style={{ '--bg': project.bg, '--ink': project.ink }}>
                        <div className="wrap">
                            <div className="case-text">
                                <h2 className="heading">{project.title}</h2>
                                <div>
                                    <p className="case-kind">{project.kind}</p>
                                    <p className="lead">{project.text}</p>
                                    <a className="button" href={project.link} target="_blank" rel="noopener noreferrer">Open the website</a>
                                </div>
                            </div>
                            <div className="case-images">
                                <img src={project.desktop} alt={`${project.title} website on a computer`} width="1600" height="1000" loading="lazy" decoding="async" />
                                <img className="case-phone" src={project.phone} alt={`${project.title} website on a phone`} width="780" height="1688" loading="lazy" decoding="async" />
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            <section className="wrap section">
                <h2 className="heading">More work</h2>
                <ul className="more-work">
                    {moreProjects.map((project) => (
                        <li key={project.id}>
                            <img src={project.image} alt={`${project.title} website`} loading="lazy" decoding="async" />
                            <h3>{project.link ? <a href={project.link} target="_blank" rel="noopener noreferrer">{project.title}</a> : project.title}</h3>
                            <p>{project.kind}</p>
                        </li>
                    ))}
                </ul>
            </section>
        </>
    )
}

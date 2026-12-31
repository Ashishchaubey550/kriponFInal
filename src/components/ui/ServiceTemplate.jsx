import { Link } from 'react-router-dom'
import SeoMeta from './SeoMeta'
import Questions from './Questions'
import StageStory from './StageStory'
import Steps from './Steps'
import { useHeaderInk } from './useHeaderInk'
import Footer from '../layout/Footer'
import { whatsApp } from '../../data/site'

export default function ServiceTemplate({ path, title, intro, service, message, includedTitle, included, project, tone, tones, stage, extra, steps, stepsTitle, faqs }) {
    useHeaderInk(tone[1])
    return (
        <>
            <SeoMeta path={path} />
            <div className="service-hero" style={{ '--bg': tone[0], '--ink': tone[1] }}>
            <div className="wrap page-top">
                <h1 className="display">{title}</h1>
                <p className="lead">{intro}</p>
                <div className="actions">
                    <a className="button" href={whatsApp(message)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                    <Link className="button button-line" to={`/contact?service=${service}`}>Send a message</Link>
                </div>
            </div>
            </div>
            {extra}
            {stage ? <StageStory title={includedTitle} items={included} tones={tones}>{stage}</StageStory> : (
                <section className="wrap section split">
                    <h2 className="heading">{includedTitle}</h2>
                    <dl className="included">
                        {included.map(([name, text]) => (
                            <div key={name}>
                                <dt>{name}</dt>
                                <dd>{text}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            )}
            {project && (
                <p className="wrap stage-credit">The website shown here is {project.title}, one of our projects. <a href={project.link} target="_blank" rel="noopener noreferrer">Open the website</a></p>
            )}
            <Steps items={steps} title={stepsTitle} />
            {faqs && <Questions items={faqs} />}
            <Footer />
        </>
    )
}

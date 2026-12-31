import { Link } from 'react-router-dom'
import SeoMeta from './SeoMeta'
import Questions from './Questions'
import Steps from './Steps'
import Footer from '../layout/Footer'
import { whatsApp } from '../../data/site'

export default function ServiceTemplate({ path, title, intro, service, message, includedTitle, included, project, steps, stepsTitle, faqs }) {
    return (
        <>
            <SeoMeta path={path} />
            <div className="wrap page-top">
                <h1 className="display">{title}</h1>
                <p className="lead">{intro}</p>
                <div className="actions">
                    <a className="button" href={whatsApp(message)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                    <Link className="button button-line" to={`/contact?service=${service}`}>Send a message</Link>
                </div>
            </div>
            {project && (
                <figure className="wrap example">
                    <img src={project.desktop} alt={`${project.title} website`} width="1600" height="1000" />
                    <figcaption>{project.title}. {project.text} <a href={project.link} target="_blank" rel="noopener noreferrer">Open the website</a></figcaption>
                </figure>
            )}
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
            <Steps items={steps} title={stepsTitle} />
            {faqs && <Questions items={faqs} />}
            <Footer />
        </>
    )
}

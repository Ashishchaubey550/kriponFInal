import { Link } from 'react-router-dom'
import SeoMeta from '../components/ui/SeoMeta'
import Showcase from '../components/ui/Showcase'
import Steps from '../components/ui/Steps'
import Questions from '../components/ui/Questions'
import Footer from '../components/layout/Footer'
import { featuredProjects } from '../data/projects'
import { homeFaqs, services } from '../data/site'

export default function HomePage() {
    return (
        <>
            <SeoMeta path="/" />
            <Showcase />

            <section className="wrap section split">
                <h2 className="heading">What we make</h2>
                <ul className="service-list">
                    {services.map((service) => (
                        <li key={service.id}>
                            <h3><Link to={`/services#${service.id}`}>{service.name}</Link></h3>
                            <p>{service.text}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="wrap section">
                <div className="section-top">
                    <h2 className="heading">Built around what their customers need to see</h2>
                    <Link to="/projects" className="text-link">See all our work</Link>
                </div>
                <div className="work-grid">
                    {featuredProjects.map((project) => (
                        <a key={project.id} className={`work work-${project.id}`} href={project.link} target="_blank" rel="noopener noreferrer">
                            <span className="work-image" style={{ '--bg': project.bg }}>
                                <img src={project.detail} alt={`A page from the ${project.title} website`} loading="lazy" decoding="async" />
                            </span>
                            <h3>{project.title}</h3>
                            <p>{project.text}</p>
                        </a>
                    ))}
                </div>
            </section>

            <section className="price">
                <div className="wrap section">
                    <p className="display">Websites start at ₹40,000. Most are live in 2&nbsp;to&nbsp;4&nbsp;weeks.</p>
                    <p className="lead">You get the price before we start. Online stores and apps cost more and take longer, and we will tell you how much on the first call.</p>
                </div>
            </section>

            <Steps />

            <section className="wrap section split">
                <h2 className="heading">You work with Ashish</h2>
                <div className="founder">
                    <p className="lead">Ashish Chaubey founded Kripon Digital in 2024 and leads every project, from the first call to launch. You always know who to call.</p>
                    <a className="text-link" href="https://portfolio-final-amber.vercel.app/" target="_blank" rel="noopener noreferrer">See Ashish’s portfolio</a>
                </div>
            </section>

            <Questions items={homeFaqs} />
            <Footer />
        </>
    )
}

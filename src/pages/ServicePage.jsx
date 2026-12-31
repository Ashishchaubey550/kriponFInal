import { Link } from 'react-router-dom'
import SeoMeta from '../components/ui/SeoMeta'
import Steps from '../components/ui/Steps'
import Footer from '../components/layout/Footer'
import { services } from '../data/site'

export default function ServicePage() {
    return (
        <>
            <SeoMeta path="/services" />
            <div className="wrap page-top">
                <h1 className="display">Everything your business needs online</h1>
                <p className="lead">Start with one thing or have us do all of it. We tell you honestly if you don’t need something yet.</p>
            </div>
            <div className="wrap service-details">
                {services.map((service) => (
                    <section key={service.id} id={service.id}>
                        <h2 className="heading">{service.name}</h2>
                        <div>
                            <p className="lead">{service.text}</p>
                            <ul className="points">{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
                            <Link className="text-link" to={service.to}>{service.link}</Link>
                        </div>
                    </section>
                ))}
            </div>
            <Steps />
            <Footer />
        </>
    )
}

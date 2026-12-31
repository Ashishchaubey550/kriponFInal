import { Link } from 'react-router-dom'
import Demo from '../demos'
import { services } from '../../data/site'

// Each service comes with a small working example of itself.
export default function ServicePanels({ details = false }) {
    return (
        <div className="panels">
            {services.map((service) => (
                <section key={service.id} id={service.id} className={`panel panel-${service.id}`}>
                    <div className="wrap">
                        <div className="panel-text">
                            <h3 className="display">{service.name}</h3>
                            <p className="lead">{service.text}</p>
                            {details && <ul className="points">{service.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                            <Link className="text-link" to={service.to}>{service.link}</Link>
                        </div>
                        <Demo id={service.id} />
                    </div>
                </section>
            ))}
        </div>
    )
}

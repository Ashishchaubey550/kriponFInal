import { Link } from 'react-router-dom'
import SeoMeta from '../components/ui/SeoMeta'
import Footer from '../components/layout/Footer'

export default function NotFoundPage() {
    return (
        <>
            <SeoMeta path="/404" />
            <div className="wrap page-top not-found">
                <h1 className="display">This page does not exist</h1>
                <p className="lead">The link may be old or mistyped. Try our work or go back to the home page.</p>
                <div className="actions">
                    <Link className="button" to="/">Go to the home page</Link>
                    <Link className="button button-line" to="/projects">See our work</Link>
                </div>
            </div>
            <Footer invite={false} />
        </>
    )
}

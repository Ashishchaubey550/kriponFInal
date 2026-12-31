import SeoMeta from '../components/ui/SeoMeta'
import ServicePanels from '../components/ui/ServicePanels'
import Steps from '../components/ui/Steps'
import Footer from '../components/layout/Footer'

export default function ServicePage() {
    return (
        <>
            <SeoMeta path="/services" />
            <div className="wrap page-top">
                <h1 className="display">Everything your business needs online</h1>
                <p className="lead">Start with one thing or have us do all of it. We tell you honestly if you don’t need something yet.</p>
            </div>
            <ServicePanels details />
            <Steps />
            <Footer />
        </>
    )
}

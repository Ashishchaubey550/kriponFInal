import SeoMeta from '../components/ui/SeoMeta'
import ServicePanels from '../components/ui/ServicePanels'
import ServiceIndex from '../components/pages/ServiceIndex'
import Steps from '../components/ui/Steps'
import Footer from '../components/layout/Footer'

export default function ServicePage() {
    return (
        <>
            <SeoMeta path="/services" />
            <ServiceIndex />
            <ServicePanels details />
            <Steps />
            <Footer />
        </>
    )
}

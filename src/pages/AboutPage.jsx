import SeoMeta from '../components/ui/SeoMeta'
import BigPromises from '../components/pages/BigPromises'
import { useHeaderInk } from '../components/ui/useHeaderInk'
import Footer from '../components/layout/Footer'

export default function AboutPage() {
    useHeaderInk('#ffe27a')
    return (
        <>
            <SeoMeta path="/about" />
            <div className="service-hero about-top">
            <div className="wrap page-top">
                <h1 className="display">A small studio that builds things people use</h1>
                <p className="lead">Kripon Digital started in 2024. We design and build websites, online stores and apps for growing businesses in India, Nepal and Bhutan.</p>
            </div>
            <h2 className="wrap heading">How we like to work</h2>
            </div>
            <section>
                <BigPromises />
            </section>
            <section className="founder-band">
                <div className="wrap section">
                    <h2 className="display">Ashish Chaubey, founder</h2>
                    <div>
                        <p className="lead">Ashish is a web and app developer based in Raipur. He leads every project at Kripon Digital from the first call to launch.</p>
                        <a className="text-link" href="https://portfolio-final-amber.vercel.app/" target="_blank" rel="noopener noreferrer">See Ashish’s portfolio</a>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

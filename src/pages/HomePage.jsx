import SeoMeta from '../components/ui/SeoMeta'
import Hero from '../components/ui/Hero'
import ServicePanels from '../components/ui/ServicePanels'
import Process from '../components/ui/Process'
import Questions from '../components/ui/Questions'
import Footer from '../components/layout/Footer'
import { homeFaqs } from '../data/site'

export default function HomePage() {
    return (
        <>
            <SeoMeta path="/" />
            <Hero />

            <section aria-labelledby="services-title">
                <div className="wrap services-title">
                    <h2 id="services-title" className="display">What we make. Try it.</h2>
                </div>
                <ServicePanels />
            </section>

            <section className="price">
                <div className="wrap section">
                    <p className="display">Websites start at ₹40,000. Most are live in 2&nbsp;to&nbsp;4&nbsp;weeks.</p>
                    <p className="lead">You get the price before we start. Online stores and apps cost more and take longer, and we will tell you how much on the first call.</p>
                </div>
            </section>

            <Process />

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

import SeoMeta from '../components/ui/SeoMeta'
import Footer from '../components/layout/Footer'

export default function AboutPage() {
    return (
        <>
            <SeoMeta path="/about" />
            <div className="wrap page-top">
                <h1 className="display">A small studio that builds things people use</h1>
                <p className="lead">Kripon Digital started in 2024. We design and build websites, online stores and apps for growing businesses in India, Nepal and Bhutan.</p>
            </div>
            <section className="wrap section split">
                <h2 className="heading">Ashish Chaubey, founder</h2>
                <div className="founder">
                    <p className="lead">Ashish is a web and app developer based in Raipur. He leads every project at Kripon Digital from the first call to launch.</p>
                    <a className="text-link" href="https://portfolio-final-amber.vercel.app/" target="_blank" rel="noopener noreferrer">See Ashish’s portfolio</a>
                </div>
            </section>
            <section className="wrap section split">
                <h2 className="heading">How we like to work</h2>
                <dl className="included">
                    <div><dt>Your business first</dt><dd>We ask who your customers are and what they need to know before we choose a colour.</dd></div>
                    <div><dt>Plain words</dt><dd>You will always know what we are doing, what it costs and when it will be ready.</dd></div>
                    <div><dt>Real pages early</dt><dd>You see the design before we build it, so there are no surprises at the end.</dd></div>
                    <div><dt>Here after launch</dt><dd>We look after the website and change it as your business changes.</dd></div>
                </dl>
            </section>
            <Footer />
        </>
    )
}

import { useState } from 'react'
import SeoMeta from '../components/ui/SeoMeta'
import Hero from '../components/ui/Hero'
import ServiceStory from '../components/ui/ServiceStory'
import LaunchCalendar from '../components/ui/LaunchCalendar'
import ProcessStory from '../components/ui/ProcessStory'
import NameBuilder from '../components/ui/NameBuilder'
import Questions from '../components/ui/Questions'
import Footer from '../components/layout/Footer'
import { canAnimate } from '../components/ui/canAnimate'
import { homeFaqs } from '../data/site'

export default function HomePage() {
    const [animated, setAnimated] = useState(canAnimate)
    return (
        <>
            <SeoMeta path="/" />
            <Hero />
            <ServiceStory />
            <LaunchCalendar />
            <ProcessStory />

            <section className="founder-band">
                <div className="wrap section">
                    <h2 className="display">You work with Ashish, from the first call to launch.</h2>
                    <div>
                        <p className="lead">Ashish Chaubey founded Kripon Digital in 2024 and leads every project. You always know who to call.</p>
                        <a className="text-link" href="https://portfolio-final-amber.vercel.app/" target="_blank" rel="noopener noreferrer">See Ashish’s portfolio</a>
                    </div>
                </div>
            </section>

            <Questions items={homeFaqs} />
            {animated && <NameBuilder onFail={() => setAnimated(false)} />}
            <Footer invite={!animated} />
        </>
    )
}

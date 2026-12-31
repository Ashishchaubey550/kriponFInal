import ServiceTemplate from '../../components/ui/ServiceTemplate'
import AppStage from '../../components/pages/AppStage'

export default function AppServicePage() {
    return (
        <ServiceTemplate
            path="/services/app-development"
            title="Mobile app development for iPhone and Android"
            intro="We build one app that works on both, using React Native or Flutter. You pay for one build instead of two."
            service="app-dev"
            message="Hi Kripon Digital! I want to discuss an app idea."
            tone={['#b9e4c9', '#0c3320']}
            tones={[['#ffe27a', '#3a2c00'], ['#1f3fd1', '#ffffff'], ['#b9e4c9', '#0c3320'], ['#d5c4ff', '#2a0f63']]}
            stage={<AppStage />}
            stepsTitle="From first call to the app stores"
            steps={[
                { name: 'Talk', text: 'You tell us about the idea and who will use it. We reply with a clear plan and a price.' },
                { name: 'Design', text: 'You see the screens before we build them, and tell us what to change.' },
                { name: 'Build', text: 'We build the app and test it on real phones.' },
                { name: 'Launch', text: 'We help you publish it and stay available for changes afterwards.' },
            ]}
            includedTitle="What you get"
            included={[
                ['A plan first', 'We agree what the first version must do, and leave the rest for later.'],
                ['Screens before code', 'You click through a prototype and change it while changes are cheap.'],
                ['One app, two stores', 'We build it, test it and help you publish on the App Store and Google Play.'],
                ['Updates', 'Fixes and new features after real people start using it.'],
            ]}
            faqs={[
                { q: 'How much does a mobile app cost?', a: 'Apps start at around ₹1,00,000. The price depends on the number of screens, logins, payments and what the app connects to.' },
                { q: 'How long does it take to build an app?', a: 'A first version usually takes 6 to 12 weeks.' },
                { q: 'Do I need an app or a website?', a: 'If people will use it often, an app makes sense. If they need to find you and contact you, start with a website. We will tell you which one we would choose.' },
            ]}
        />
    )
}

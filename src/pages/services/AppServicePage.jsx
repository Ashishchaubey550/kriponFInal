import ServiceTemplate from '../../components/ui/ServiceTemplate'

export default function AppServicePage() {
    return (
        <ServiceTemplate
            path="/services/app-development"
            title="Mobile app development for iPhone and Android"
            intro="We build one app that works on both, using React Native or Flutter. You pay for one build instead of two."
            service="app-dev"
            message="Hi Kripon Digital! I want to discuss an app idea."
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

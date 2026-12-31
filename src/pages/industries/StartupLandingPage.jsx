import ServiceTemplate from '../../components/ui/ServiceTemplate'
import CutDown from '../../components/pages/CutDown'

export default function StartupLandingPage() {
    return (
        <ServiceTemplate
            path="/for-startups"
            title="MVP development for startups"
            intro="You have the idea. We plan, design and build the first version, so you can put it in front of real users before hiring a tech team."
            service="web-dev"
            message="Hi Kripon Digital! I have a startup idea and need a first version."
            tone={['#ff7a3d', '#331000']}
            extra={<CutDown />}
            includedTitle="How we help"
            included={[
                ['The smallest useful version', 'We help you cut the idea down to what you need to test first.'],
                ['A fixed price', 'Agreed before we start, for a list of features you have seen.'],
                ['Weekly updates', 'You see progress every week and can change direction early.'],
                ['Code you can grow', 'Built with React, Next.js and Node, so other developers can take over later.'],
            ]}
            stepsTitle="From idea to first users"
            steps={[
                { name: 'Plan', text: 'We map out the users, the screens and the technology.' },
                { name: 'Build', text: 'We build in weekly steps and show you each one.' },
                { name: 'Launch', text: 'We put it live, watch how people use it and improve it from there.' },
            ]}
        />
    )
}

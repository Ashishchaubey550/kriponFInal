import ServiceTemplate from '../../components/ui/ServiceTemplate'
import WebsiteStage from '../../components/pages/WebsiteStage'
import { featuredProjects } from '../../data/projects'

export default function WebsiteServicePage() {
    return (
        <ServiceTemplate
            path="/services/website-development"
            title="Website development that starts with your customers"
            intro="We design and build custom websites with React and Next.js for businesses in India, Nepal and Bhutan. They open fast, read well on a phone and make it easy to contact you."
            service="web-dev"
            message="Hi Kripon Digital! I need a website for my business."
            project={featuredProjects[0]}
            tone={['#ffb8a3', '#47101a']}
            tones={[['#fbf3e2', '#123c2a'], ['#1d5a40', '#fbf3e2'], ['#ebe4fa', '#2a0f63'], ['#ffe27a', '#3a2c00'], ['#ffb8a3', '#47101a']]}
            stage={<WebsiteStage />}
            includedTitle="What you get"
            included={[
                ['Design made for you', 'No templates. Colours, type and layout come from your business.'],
                ['Easy to contact', 'Call and WhatsApp buttons, plus a form that sends enquiries to your email.'],
                ['Ready for Google', 'Clear page titles, a sitemap and business details that search engines can read.'],
                ['Fast on phones', 'Light pages and properly sized images, so people don’t wait.'],
                ['Help after launch', 'Maintenance and changes when you need them.'],
            ]}
            faqs={[
                { q: 'How much does a custom website cost?', a: 'Most custom websites cost between ₹40,000 and ₹1,50,000. It depends on the number of pages, the design and any special features.' },
                { q: 'How long does it take to build a website?', a: 'A standard website takes 2 to 4 weeks. Web apps with dashboards and online stores take 6 to 12 weeks.' },
                { q: 'Do you do SEO?', a: 'Every website includes the technical side of SEO: speed, page structure, search details and mobile layout. Nobody can promise a position on Google, but this gives you a proper start.' },
            ]}
        />
    )
}

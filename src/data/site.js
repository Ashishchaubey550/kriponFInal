export const PHONE = '+918823850908'
export const PHONE_LABEL = '+91 88238 50908'
export const EMAIL = 'digital@kripon.in'

export function whatsApp(text = "Hi Kripon Digital! I'd like to talk about a website.") {
    return `https://wa.me/917024306915?text=${encodeURIComponent(text)}`
}

export const services = [
    {
        id: 'websites',
        name: 'Websites',
        text: 'A site designed around your business that loads fast on a phone and makes it easy to call you.',
        points: ['Custom design, no templates', 'Contact form, call and WhatsApp buttons', 'Set up for Google from day one'],
        to: '/services/website-development',
        link: 'More about websites',
    },
    {
        id: 'online-stores',
        name: 'Online stores',
        text: 'A shop people can browse, search and order from, with products you can update yourself.',
        points: ['Product pages, search and wishlist', 'Cart, checkout and customer accounts', 'Your products and orders in one place'],
        to: '/contact?service=web-dev',
        link: 'Ask about a store',
    },
    {
        id: 'apps',
        name: 'Mobile apps',
        text: 'One app for iPhone and Android, built with React Native or Flutter.',
        points: ['A first version you can test with real users', 'Launch on the App Store and Google Play', 'Updates after launch'],
        to: '/services/app-development',
        link: 'More about apps',
    },
    {
        id: 'design',
        name: 'UI/UX design',
        text: 'Screens that are easy to understand, for a new product or one that people find confusing today.',
        points: ['Layouts for phone and desktop', 'Clickable prototype before any code', 'Files your developers can use'],
        to: '/contact?service=design',
        link: 'Ask about design',
    },
    {
        id: 'dashboards',
        name: 'Dashboards and trading tools',
        text: 'Live charts and data for stock market and forex platforms, or the numbers you run your business on.',
        points: ['Real-time charts and tables', 'Connected to your data', 'Clear on a phone as well as a big screen'],
        to: '/contact?service=other',
        link: 'Ask about a dashboard',
    },
    {
        id: 'video',
        name: 'Video editing',
        text: 'Short, clean edits for your website, Instagram and YouTube.',
        points: ['Reels and product videos', 'Captions and sound', 'The right size for each platform'],
        to: '/contact?service=other',
        link: 'Ask about video',
    },
]

export const steps = [
    { name: 'Talk', text: 'You tell us about your business and what you need. We reply with a clear plan and a price.' },
    { name: 'Design', text: 'You see the real pages before we build them, and tell us what to change.' },
    { name: 'Build', text: 'We build it, connect your forms and test it on phones and computers.' },
    { name: 'Launch', text: 'We put it live on your domain and stay available for changes afterwards.' },
]

export const homeFaqs = [
    { q: 'How much does a website cost?', a: 'Custom websites start at around ₹40,000. The final price depends on the number of pages and what the site has to do. You get the price before we start.' },
    { q: 'How long does it take?', a: 'Most websites take 2 to 4 weeks. Online stores and larger web apps take 6 to 12 weeks.' },
    { q: 'Will it work well on phones?', a: 'Yes. We design for phones first, because that is where most of your customers will open it.' },
    { q: 'Do you work with businesses outside India?', a: 'Yes. We are based in India and work with businesses in Nepal and Bhutan too.' },
    { q: 'What happens after launch?', a: 'We offer maintenance to keep your website secure and up to date, and we can make changes when your business changes.' },
]

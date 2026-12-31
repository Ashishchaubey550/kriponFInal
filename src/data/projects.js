import markDesktop from '../assets/work/mark-desktop.webp'
import markPhone from '../assets/work/mark-phone.webp'
import markDetail from '../assets/work/mark-detail.webp'
import karwDesktop from '../assets/work/karw-desktop.webp'
import karwPhone from '../assets/work/karw-phone.webp'
import karwDetail from '../assets/work/karw-detail.webp'
import roopDesktop from '../assets/work/roop-desktop.webp'
import roopPhone from '../assets/work/roop-phone.webp'
import roopDetail from '../assets/work/roop-detail.webp'
import solarDesktop from '../assets/work/solar-desktop.webp'
import solarPhone from '../assets/work/solar-phone.webp'
import solarDetail from '../assets/work/solar-detail-phone.webp'
import teethwhite from '../assets/projects/teethwhite.webp'
import spark from '../assets/sparkluminarius.webp'
import dpEnterprises from '../assets/dpEnter.webp'
import numaira from '../assets/spaa.webp'
import resume from '../assets/resume.webp'

// Each project lends its colours to the page: bg = background, ink = text.
export const featuredProjects = [
    {
        id: 'mark',
        tab: 'Builder',
        title: 'Mark Construction',
        need: 'A builder has to show they can build.',
        kind: 'Construction and interiors, Hyderabad',
        text: 'A floor plan draws itself as you scroll, then you walk through the finished home room by room.',
        link: 'https://mark-construction-v2.vercel.app',
        bg: '#1d5a40',
        ink: '#fbf3e2',
        desktop: markDesktop,
        phone: markPhone,
        detail: markDetail,
    },
    {
        id: 'karw',
        tab: 'Interior studio',
        title: 'KARW Studio',
        need: 'An interior studio sells a feeling.',
        kind: 'Interior and architecture studio, Bengaluru',
        text: 'Carved arches frame the studio’s own photos, so the site feels like the rooms they design.',
        link: 'https://karw-demo.vercel.app',
        bg: '#e9c3a0',
        ink: '#33180b',
        desktop: karwDesktop,
        phone: karwPhone,
        detail: karwDetail,
    },
    {
        id: 'roop',
        tab: 'Clothing brand',
        title: 'ROOP',
        need: 'A clothing brand has to be loud.',
        kind: 'Online store for a streetwear brand',
        text: 'A full store with search, wishlist, cart and customer accounts, as loud as the T-shirts it sells.',
        link: 'https://roop-alpha.vercel.app',
        bg: '#62cdb9',
        ink: '#06231d',
        desktop: roopDesktop,
        phone: roopPhone,
        detail: roopDetail,
    },
    {
        id: 'solar',
        tab: 'Solar company',
        title: 'Indian Solar Green Energy',
        need: 'A solar company has to make savings simple.',
        kind: 'Solar installation, Gorakhpur',
        text: 'Visitors enter their electricity bill and see the system size, roof area and savings.',
        link: 'https://indian-solar-energy.vercel.app',
        bg: '#a9d4f1',
        ink: '#0a2a1e',
        desktop: solarDesktop,
        phone: solarPhone,
        detail: solarDetail,
    },
]

export const moreProjects = [
    { id: 'spark', title: 'Spark Luminaires', kind: 'Decorative LED lighting company', image: spark, link: 'https://www.thesparkluminaires.com/' },
    { id: 'dp', title: 'DP Enterprises', kind: 'Industrial pumps and flow control', image: dpEnterprises },
    { id: 'teethwhite', title: 'TeethWhite', kind: 'Dental clinic website with online booking', image: teethwhite, link: 'https://dentist-product-seven.vercel.app' },
    { id: 'numaira', title: 'Numaira Spa', kind: 'Spa and wellness centre', image: numaira },
    { id: 'resume', title: 'AI Resume Builder', kind: 'Web app that improves resumes with AI', image: resume },
]

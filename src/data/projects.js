import karw from '../assets/projects/karw-studio.webp'
import mark from '../assets/projects/mark-construction.webp'
import roop from '../assets/projects/roop.webp'
import solar from '../assets/projects/indian-solar.webp'
import teethwhite from '../assets/projects/teethwhite.webp'
import spark from '../assets/sparkluminarius.webp'
import dpEnterprises from '../assets/dpEnter.webp'
import numaira from '../assets/spaa.webp'
import resume from '../assets/resume.webp'

// Large cards on the home page and at the top of the projects page.
export const featuredProjects = [
    {
        id: 'mark-construction',
        title: 'Mark Construction',
        description: 'Construction and interiors website with a 3D house, Hyderabad',
        image: mark,
        link: 'https://mark-construction-v2.vercel.app',
    },
    {
        id: 'karw-studio',
        title: 'KARW Studio',
        description: 'Interior and architecture studio website, Bengaluru',
        image: karw,
        link: 'https://karw-demo.vercel.app',
    },
    {
        id: 'roop',
        title: 'ROOP',
        description: 'Online store for a streetwear brand',
        image: roop,
        link: 'https://roop-alpha.vercel.app',
    },
    {
        id: 'indian-solar',
        title: 'Indian Solar Green Energy',
        description: 'Solar company website with a savings calculator, Gorakhpur',
        image: solar,
        link: 'https://indian-solar-energy.vercel.app',
    },
    {
        id: 'spark-luminaires',
        title: 'Spark Luminaires',
        description: 'Website for a decorative LED lighting company',
        image: spark,
        mockup: true,
        link: 'https://www.thesparkluminaires.com/',
    },
]

// Smaller cards, shown on the projects page only.
export const moreProjects = [
    {
        id: 'teethwhite',
        title: 'TeethWhite',
        description: 'Dental clinic website with online appointment booking',
        image: teethwhite,
        link: 'https://dentist-product-seven.vercel.app',
    },
    {
        id: 'dp-enterprises',
        title: 'DP Enterprises',
        description: 'Website for an industrial pumps and flow control supplier',
        image: dpEnterprises,
        mockup: true,
    },
    {
        id: 'numaira-spa',
        title: 'Numaira Spa',
        description: 'Spa and wellness centre website',
        image: numaira,
        mockup: true,
    },
    {
        id: 'resume-builder',
        title: 'AI Resume Builder',
        description: 'Web app that improves resumes with AI',
        image: resume,
        mockup: true,
    },
]

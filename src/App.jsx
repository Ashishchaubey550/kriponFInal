import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Header from './components/layout/Header'
import WhatsAppButton from './components/ui/WhatsAppButton'

const HomePage = lazy(() => import('./pages/HomePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServicePage = lazy(() => import('./pages/ServicePage'))
const ProjectPage = lazy(() => import('./pages/ProjectPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const BlogList = lazy(() => import('./pages/BlogList'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const WebsiteServicePage = lazy(() => import('./pages/services/WebsiteServicePage'))
const AppServicePage = lazy(() => import('./pages/services/AppServicePage'))
const StartupLandingPage = lazy(() => import('./pages/industries/StartupLandingPage'))

// New pages open at the top, and links such as /services#apps open at that part.
function ScrollToPlace() {
    const { pathname, hash } = useLocation()
    useEffect(() => {
        const target = hash && document.getElementById(hash.slice(1))
        if (target) target.scrollIntoView()
        else window.scrollTo(0, 0)
    }, [pathname, hash])
    return null
}

export default function App() {
    return (
        <BrowserRouter>
            <a className="skip-link" href="#main">Skip to content</a>
            <Header />
            <main id="main">
                <Suspense fallback={<div className="page-loading" />}>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/projects" element={<ProjectPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/services" element={<ServicePage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/blog" element={<BlogList />} />
                        <Route path="/blog/:slug" element={<BlogPost />} />
                        <Route path="/services/website-development" element={<WebsiteServicePage />} />
                        <Route path="/services/app-development" element={<AppServicePage />} />
                        <Route path="/for-startups" element={<StartupLandingPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                    <ScrollToPlace />
                </Suspense>
            </main>
            <WhatsAppButton />
            <Analytics />
        </BrowserRouter>
    )
}

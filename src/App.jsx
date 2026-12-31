import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Header from './components/layout/Header'
import Chat from './components/chat/Chat'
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

// A slanted violet sheet slides away whenever a new page opens.
function PageWipe() {
    const { pathname } = useLocation()
    const [first] = useState(pathname)
    const [moved, setMoved] = useState(false)
    if (!moved && pathname !== first) setMoved(true)
    return moved ? <div key={pathname} className="page-wipe" aria-hidden="true" /> : null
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
            <PageWipe />
            <WhatsAppButton />
            <Chat />
            <Analytics />
        </BrowserRouter>
    )
}

import React from 'react'
import ProjectsList from '../components/ui/ProjectsList'
import CustomCursor from '../components/ui/CustomCursor'


import CallToAction from '../components/ui/CallToAction'
import Footer from '../components/layout/Footer'
import BenefitsSection from '../components/ui/BenefitsSection'
import SeoMeta from '../components/ui/SeoMeta'

function ProjectPage() {
    return (
        <div className='w-full bg-black min-h-screen pt-32.5 lg:pt-37.5'>
            <SeoMeta path="/projects" />
            <CustomCursor />
            <ProjectsList heading="h1" showAll />

            <BenefitsSection />
            <CallToAction />
            <Footer />
        </div>
    )
}

export default ProjectPage
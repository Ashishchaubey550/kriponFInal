import React, { useRef } from 'react'
import StackingCards from './StackingCards'

import { featuredProjects, moreProjects } from '../../data/projects'

function TiltProjectCard({ project, index, compact = false }) {
    const cardRef = useRef(null)

    const handleMouseMove = (e) => {
        const card = cardRef.current
        if (!card) return
        const { left, top, width, height } = card.getBoundingClientRect()
        const x = e.clientX - left
        const y = e.clientY - top
        // subtle 3D tilt
        const rx = ((y - height / 2) / (height / 2)) * -3
        const ry = ((x - width / 2) / (width / 2)) * 3
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.01)`
    }

    const handleMouseLeave = () => {
        if (cardRef.current) {
            cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'
        }
    }

    const isClickable = !!project.link;
    const Component = isClickable ? 'a' : 'div';

    return (
        <Component
            href={isClickable ? project.link : undefined}
            target={isClickable ? "_blank" : undefined}
            rel={isClickable ? "noopener noreferrer" : undefined}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: 'preserve-3d',
                willChange: 'transform',
                transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
            }}
            className={`w-full ${compact ? 'aspect-[4/3]' : 'max-w-5xl h-[52vh] lg:h-[74vh]'} bg-neutral-900 rounded-[20px] lg:rounded-[30px] overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] hover:shadow-[0_40px_80px_-15px_rgba(138,56,245,0.2)] relative border border-white/10 group ${isClickable ? 'block cursor-pointer' : ''}`}
        >
            <div className="relative w-full h-full">
                <img
                    src={project.image}
                    alt={`${project.title}: ${project.description}`}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${project.mockup ? 'object-center' : 'object-left-top'}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'low'}
                    decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black from-10% via-black/75 via-35% to-transparent to-70% flex flex-col justify-end p-6 lg:p-12 transition-colors duration-500 group-hover:from-[#340B73]/90">
                    <h3
                        className={`text-white text-2xl sm:text-3xl ${compact ? '' : 'lg:text-5xl'} font-bold mb-2 transform transition-transform duration-500 group-hover:translate-x-2`}
                        style={{ transform: 'translateZ(30px)' }}
                    >
                        {project.title}
                    </h3>
                    <p
                        className="text-gray-300 text-base lg:text-xl transform transition-transform duration-500 delay-75 group-hover:translate-x-2"
                        style={{ transform: 'translateZ(20px)' }}
                    >
                        {project.description}
                    </p>
                    {isClickable && (
                        <p
                            className="text-white/80 text-sm mt-4 font-medium lg:opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2"
                            style={{ transform: 'translateZ(10px)' }}
                        >
                            View website &rarr;
                        </p>
                    )}
                </div>
                {/* Gloss overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
        </Component>
    )
}

export default function ProjectsList({ heading = 'h2', showAll = false }) {
    const Heading = heading
    return (
        <>
            <StackingCards
                items={featuredProjects}
                headerContent={
                    <div className="px-4 text-center md:text-left">
                        <Heading className='text-white text-4xl sm:text-5xl lg:text-7xl font-bold mb-4 lg:mb-6'>Our Projects</Heading>
                        <p className='text-gray-400 text-lg lg:text-xl max-w-2xl mx-auto md:mx-0'>
                            Websites, online stores and apps we have designed and built.
                        </p>
                    </div>
                }
                renderItem={(project, index) => (
                    <TiltProjectCard project={project} index={index} key={project.id} />
                )}
            />

            {showAll && (
                <section className='w-full max-w-6xl mx-auto px-4 md:px-10 pt-16 lg:pt-24'>
                    <h2 className='text-white text-3xl lg:text-5xl font-bold mb-8 lg:mb-10'>More projects</h2>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {moreProjects.map((project) => (
                            <TiltProjectCard project={project} index={1} compact key={project.id} />
                        ))}
                    </div>
                </section>
            )}

            <div className='h-[20vh] w-full bg-black'></div>
        </>
    )
}

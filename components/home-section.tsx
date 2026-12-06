'use client'

import { useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import DesignSection, { type DesignProject } from '@/components/design-section'

function HeroCarousel({ projects }: { projects: DesignProject[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeSlide = projects[activeIndex]
  const showSlide = (index: number) => setActiveIndex((index + projects.length) % projects.length)

  if (!activeSlide) return null

  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      aria-label="Humbar creative work"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLElement && event.target.closest('button')) return
        if (event.key === 'ArrowRight') showSlide(activeIndex + 1)
        if (event.key === 'ArrowLeft') showSlide(activeIndex - 1)
      }}
    >
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> Independent creative studio · Est. 2018</p>
        <h1 id="hero-title">We make<br />brands<br /><span>matter.</span></h1>
        <div className="hero-bottom">
          <p>Strategy, design &amp; culture-making<br />for a world that won&apos;t sit still.</p>
          <a className="round-link" href="#about" aria-label="Discover Humbar"><ArrowDown aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-visual">
        <img src={activeSlide.image} alt={activeSlide.alt} />
        <div className="image-stamp"><span>HUMBAR</span><span>STUDIO</span></div>
        <div className="carousel-controls" aria-label="Carousel controls">
          <button type="button" className="carousel-control" aria-label="Previous image" onClick={() => showSlide(activeIndex - 1)}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" className="carousel-control" aria-label="Next image" onClick={() => showSlide(activeIndex + 1)}><ArrowRight aria-hidden="true" /></button>
        </div>
        <div className="image-caption" aria-live="polite">
          <span><span className="carousel-label">{activeSlide.category} · </span>{activeSlide.title}</span>
          <span>{String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
        </div>
        <div className="carousel-dots" role="group" aria-label="Choose a featured image">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              className={`carousel-dot${index === activeIndex ? ' is-active' : ''}`}
              aria-label={`Show image ${index + 1}: ${project.title}`}
              aria-pressed={index === activeIndex}
              onClick={() => showSlide(index)}
            />
          ))}
        </div>
      </div>
      <div className="hero-side-note" aria-hidden="true">Good stories travel.</div>
    </section>
  )
}

export function StudioIntro() {
  return (
    <section className="intro-section" id="about">
      <div className="section-kicker"><span>01</span><span>Who we are</span></div>
      <div className="intro-content">
        <h2>We find the <em>interesting</em><br className="desktop-break" /> in the in-between.</h2>
        <div className="intro-meta">
          <p>Humbar is an independent creative studio building thoughtful brands and the worlds around them. We bring strategy, design and public relations together to make work that moves beyond the scroll.</p>
          <a className="text-link" href="/about">Meet the studio <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

function StudioRibbon({ projects }: { projects: DesignProject[] }) {
  const labels = projects.map((project) => project.category).filter(Boolean)
  const ribbon = labels.length ? labels : ['Strategy', 'Design', 'Culture', 'Stories']
  const items = [...ribbon, ...ribbon]

  return (
    <section className="studio-ribbon" aria-label="Studio disciplines">
      <div className="studio-ribbon-track" aria-hidden="true">
        {items.map((label, index) => <span className="studio-ribbon-item" key={`${label}-${index}`}>{label}<i /></span>)}
      </div>
    </section>
  )
}

export default function HomeSection({ projects }: { projects: DesignProject[] }) {
  return (
    <>
      <HeroCarousel projects={projects} />
      <StudioRibbon projects={projects} />
      <StudioIntro />
      <DesignSection projects={projects} />
      <section className="home-closer">
        <p>Good things happen when we make room for a new point of view.</p>
        <a href="/contact">Have a project in mind? <ArrowUpRight aria-hidden="true" /></a>
      </section>
    </>
  )
}

import { ArrowUpRight } from 'lucide-react'

export type DesignProject = {
  title: string
  category: string
  image: string
  alt: string
  description: string
}

export default function DesignSection({ projects }: { projects: DesignProject[] }) {
  return (
    <section className="work-section" id="design" aria-labelledby="design-title">
      <div className="section-heading">
        <div className="section-kicker"><span>02</span><span>Selected work</span></div>
        <h2 id="design-title">Made with<br /><em>meaning.</em></h2>
        <p>Different worlds, one shared feeling: work that stays with you.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <a className="project-card" href="/contact" key={project.title}>
            <div className="project-image">
              <img src={project.image} alt={project.alt} loading={index === 0 ? 'eager' : 'lazy'} />
              <span className="project-arrow"><ArrowUpRight aria-hidden="true" /></span>
              <span className="project-index">0{index + 1}</span>
            </div>
            <div className="project-details"><div><h3>{project.title}</h3><p>{project.description}</p></div><span>{project.category}</span></div>
          </a>
        ))}
      </div>
    </section>
  )
}

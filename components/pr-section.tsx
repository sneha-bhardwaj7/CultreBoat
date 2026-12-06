import { ArrowUpRight } from 'lucide-react'

const services = [
  {
    name: 'Public relations',
    description: 'Earned attention, cultural relevance and relationships that open the right doors.',
    tags: 'Press office · Partnerships · Launches',
  },
  {
    name: 'Brand & design',
    description: 'Clear strategy and distinctive identities built to look, sound and feel like you.',
    tags: 'Identity · Digital · Art direction',
  },
  {
    name: 'Culture & content',
    description: "Stories, experiences and campaigns with a reason to exist in people's lives.",
    tags: 'Campaigns · Social · Experiences',
  },
]

export default function PRSection() {
  return (
    <section className="services-section" id="pr" aria-labelledby="pr-title">
      <div className="section-kicker"><span>03</span><span>What we bring</span></div>
      <div className="services-heading"><h2 id="pr-title">Good work<br />gets <em>around.</em></h2><p>From the first big idea to the conversations that carry it further, we make brands impossible to ignore.</p></div>
      <div className="service-list">
        {services.map((service, index) => (
          <a className="service-row" href="mailto:hello@humbar.com?subject=Let%27s%20talk" key={service.name}>
            <span className="service-number">0{index + 1}</span>
            <div><h3>{service.name}</h3><p>{service.description}</p></div>
            <span className="service-tags">{service.tags}</span>
            <ArrowUpRight className="service-arrow" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  )
}

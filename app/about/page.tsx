import { ArrowUpRight } from 'lucide-react'
import { StudioIntro } from '@/components/home-section'
import { SiteShell } from '@/components/humbar-site'

export default function AboutPage() {
  return <SiteShell>
    <div className="interior-page about-page">
      <div className="page-eyebrow">Independent by nature · Mumbai, everywhere</div>
      <h1>Curious minds.<br /><em>Considered</em> work.</h1>
      <div className="about-image-grid">
        <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85" alt="Sunlit creative studio workspace with a shared table" />
        <img src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85" alt="Immersive art installation filling a room with colour" />
      </div>
      <StudioIntro />
      <div className="about-closer"><p>Small team, wide-open thinking. We work with people who want their next chapter to mean something.</p><a className="text-link" href="/contact">Meet us in the middle <ArrowUpRight aria-hidden="true" /></a></div>
    </div>
  </SiteShell>
}

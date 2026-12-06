import PRSection from '@/components/pr-section'
import { SiteShell } from '@/components/humbar-site'

export default function PRCulturePage() {
  return <SiteShell>
    <section className="culture-hero interior-page">
      <div className="page-eyebrow">PR, people & the things that move us</div>
      <h1>Make a little<br /><em>noise.</em> Mean it.</h1>
      <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1800&q=85" alt="Friends sharing a meal and conversation around a table" />
      <p className="culture-intro">The right story, in the right room, can shift how a whole world sees you. We bring brands into culture with purpose and personality.</p>
    </section>
    <PRSection />
  </SiteShell>
}

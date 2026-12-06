import { ArrowUpRight } from 'lucide-react'
import { SiteShell } from '@/components/humbar-site'

export default function ContactPage() {
  return <SiteShell>
    <section className="contact-page interior-page">
      <div className="page-eyebrow">The good stuff starts here</div>
      <h1>Have a good one<br />in <em>mind?</em></h1>
      <div className="contact-image-wrap"><img src="/images/contact-note.png" alt="A folded note marked with a red prohibition symbol" /></div>
      <div className="contact-bottom"><p>Tell us what you&apos;re dreaming up, what needs a fresh point of view, or simply say hello.</p><a className="contact-email" href="mailto:hello@humbar.com">hello@humbar.com <ArrowUpRight aria-hidden="true" /></a></div>
    </section>
  </SiteShell>
}

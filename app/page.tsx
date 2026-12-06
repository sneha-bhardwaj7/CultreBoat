import HomeSection from '@/components/home-section'
import { SiteShell } from '@/components/humbar-site'
import { cms } from '@/lib/cms'
import type { DesignProject } from '@/components/design-section'

export default async function Page() {
  const entries = await cms.getEntries('projects')
  const projects: DesignProject[] = entries
    .filter((entry) => entry.data.status === 'published' && entry.data.image)
    .sort((a, b) => new Date(b.data.date ?? '').getTime() - new Date(a.data.date ?? '').getTime())
    .map((entry) => ({
      title: entry.title,
      description: entry.data.description ?? '',
      category: entry.data.category,
      image: entry.data.image ?? '',
      alt: entry.data.alt,
    }))

  return <SiteShell><HomeSection projects={projects} /></SiteShell>
}

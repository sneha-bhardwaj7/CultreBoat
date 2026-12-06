import DesignSection, { type DesignProject } from '@/components/design-section'
import { SiteShell } from '@/components/humbar-site'
import { cms } from '@/lib/cms'

export default async function DesignPage() {
  const entries = await cms.getEntries('projects')
  const projects: DesignProject[] = entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({
      title: entry.title,
      description: entry.data.description ?? '',
      category: entry.data.category,
      image: entry.data.image ?? '',
      alt: entry.data.alt,
    }))

  return <SiteShell><DesignSection projects={projects} /></SiteShell>
}

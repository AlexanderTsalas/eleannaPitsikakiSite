import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'
  return {
    title: 'Projects | Eleanna Pitsikaki',
    description: 'Musical projects by Eleanna Pitsikaki including Trickster Orchestra and OMOPO Orchestra.',
    alternates: {
      canonical: locale === 'de' ? `${base}/projects` : `${base}/${locale}/projects`,
      languages: {
        en: `${base}/en/projects`,
        de: `${base}/projects`,
        el: `${base}/el/projects`,
      },
    },
    openGraph: {
      title: 'Projects | Eleanna Pitsikaki',
      description: 'Musical projects by Eleanna Pitsikaki.',
      images: [{ url: '/og/projects.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projects' })

  const projects = [
    {
      number: '01',
      name: t('tricksterOrchestra.name'),
      description: t('tricksterOrchestra.description'),
      role: 'Member',
      tag: 'ECM Records',
      href: 'https://www.ecmrecords.com',
      details:
        'The Trickster Orchestra is an internationally renowned ensemble led by composer and improviser Wanja Slavin, released on ECM Records. Eleanna is the qanun voice of the ensemble, contributing her unique transcultural perspective to the group\'s distinctive sound.',
    },
    {
      number: '02',
      name: t('omopo.name'),
      description: t('omopo.description'),
      role: 'Artistic Director',
      tag: 'OMOPO',
      href: null,
      details:
        'OMOPO — Orchestra for Music of Polycultural Origin — is a Frankfurt-based intercultural orchestra founded and directed by Eleanna Pitsikaki. The ensemble brings together musicians from diverse cultural backgrounds to explore the sonic intersections between Middle Eastern, Mediterranean, and European musical traditions.',
    },
    {
      number: '03',
      name: 'PhD Research',
      description: 'Academic research at the University of Music Mainz on transcultural music practices and the qanun in contemporary improvised music.',
      role: 'PhD Candidate',
      tag: 'University of Music Mainz',
      href: null,
      details:
        'Eleanna\'s doctoral research examines the role of the qanun as a transcultural instrument in contemporary European improvised music, exploring questions of identity, cultural translation, and the negotiation of musical traditions in transnational contexts.',
    },
  ]

  return (
    <>
      <div className="pt-32 pb-8 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">04</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream">{t('title')}</h1>
        </div>
      </div>

      <div className="bg-ink pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="space-y-px">
            {projects.map((project) => (
              <div
                key={project.number}
                className="border border-border bg-surface p-8 lg:p-12 group hover:border-gold/30 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div>
                    <p className="font-mono text-6xl text-border font-bold leading-none mb-4">
                      {project.number}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="gold">{project.tag}</Badge>
                      <Badge variant="muted">{project.role}</Badge>
                    </div>
                  </div>
                  <div className="lg:col-span-2">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h2 className="font-display text-3xl text-cream group-hover:text-gold transition-colors">
                        {project.name}
                      </h2>
                      {project.href && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted hover:text-gold transition-colors shrink-0 mt-1"
                          aria-label={`Visit ${project.name}`}
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                    <p className="font-body text-sm text-muted leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <p className="font-body text-sm text-muted/70 leading-relaxed">
                      {project.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { ExternalLink } from 'lucide-react'

export function ProjectsSection() {
  const t = useTranslations('projects')
  const locale = useLocale()

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  const projects = [
    {
      key: 'tricksterOrchestra',
      name: t('tricksterOrchestra.name'),
      description: t('tricksterOrchestra.description'),
      tag: 'ECM Records',
      role: 'Member',
      href: 'https://www.ecmrecords.com',
    },
    {
      key: 'omopo',
      name: t('omopo.name'),
      description: t('omopo.description'),
      tag: 'OMOPO',
      role: 'Artistic Director',
      href: null,
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-xs text-muted tracking-widest uppercase">04</span>
          <div className="h-px flex-1 bg-border max-w-[60px]" />
          <span className="font-mono text-xs text-gold tracking-widest uppercase">
            {t('title')}
          </span>
        </div>

        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-4xl lg:text-5xl text-cream">{t('title')}</h2>
          <Link
            href={localePath('/projects')}
            className="hidden sm:inline-flex items-center gap-2 font-mono text-xs text-gold tracking-widest uppercase hover:gap-3 transition-all"
          >
            View All <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <div
              key={project.key}
              className="border border-border bg-ink p-8 group hover:border-gold/40 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-mono text-4xl text-border font-bold leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-gold transition-colors"
                    aria-label={`Visit ${project.name}`}
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>

              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-xs text-gold tracking-widest uppercase">
                  {project.tag}
                </span>
                <span className="font-mono text-xs text-muted tracking-widest">
                  · {project.role}
                </span>
              </div>

              <h3 className="font-display text-2xl text-cream mb-3 group-hover:text-gold transition-colors">
                {project.name}
              </h3>
              <p className="font-body text-sm text-muted leading-relaxed">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

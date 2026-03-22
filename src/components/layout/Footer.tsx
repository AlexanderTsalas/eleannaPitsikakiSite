'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { Instagram, Youtube } from 'lucide-react'

export function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')
  const locale = useLocale()
  const year = new Date().getFullYear()

  const localePath = (href: string) => {
    if (locale === 'de') return href
    return `/${locale}${href}`
  }

  const navKeys = [
    'biography',
    'discography',
    'tours',
    'projects',
    'teaching',
    'press',
    'shop',
    'contact',
  ] as const

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Identity */}
          <div>
            <p className="font-display text-xl text-cream mb-2">Eleanna Pitsikaki</p>
            <p className="font-mono text-xs text-muted tracking-widest uppercase leading-relaxed">
              {t('tagline')}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2">
              {navKeys.map((key) => (
                <Link
                  key={key}
                  href={localePath(`/${key}`)}
                  className="font-body text-xs text-muted hover:text-gold transition-colors tracking-wide capitalize"
                >
                  {tNav(key)}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">Social</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/eleanna.pitsikaki/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-gold transition-colors font-body text-xs"
              >
                <Instagram size={14} />
                @eleanna.pitsikaki
              </a>
              <a
                href="https://www.youtube.com/@eleannapitsikaki"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-gold transition-colors font-body text-xs"
              >
                <Youtube size={14} />
                YouTube
              </a>
              <a
                href="https://eleannapitsikaki.bandcamp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-gold transition-colors font-body text-xs"
              >
                <span className="w-3.5 h-3.5 inline-flex items-center justify-center text-xs font-bold leading-none">
                  bc
                </span>
                Bandcamp
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-border mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">
            {t('copyright', { year })}
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://distarter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-muted hover:text-gold transition-colors tracking-wide"
            >
              Made by Distarter
            </a>
            <Link
              href={localePath('/imprint')}
              className="font-mono text-xs text-muted hover:text-gold transition-colors tracking-wide"
            >
              {t('links.imprint')}
            </Link>
            <Link
              href={localePath('/privacy')}
              className="font-mono text-xs text-muted hover:text-gold transition-colors tracking-wide"
            >
              {t('links.privacy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

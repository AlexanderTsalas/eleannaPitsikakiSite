'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { LocaleSwitcher } from './LocaleSwitcher'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/biography', key: 'biography' },
  { href: '/discography', key: 'discography' },
  { href: '/tours', key: 'tours' },
  { href: '/projects', key: 'projects' },
  { href: '/teaching', key: 'teaching' },
  { href: '/press', key: 'press' },
  { href: '/shop', key: 'shop' },
  { href: '/contact', key: 'contact' },
] as const

export function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const localePath = (href: string) => {
    if (locale === 'de') return href
    return `/${locale}${href}`
  }

  const isActive = (href: string) => {
    const path = localePath(href)
    return pathname === path || pathname.startsWith(path + '/')
  }

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled ? 'bg-ink/95 backdrop-blur-sm border-b border-border' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href={locale === 'de' ? '/' : `/${locale}`}
            className="font-display text-lg text-cream hover:text-gold transition-colors tracking-wide"
          >
            Eleanna Pitsikaki
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={localePath(link.href)}
                className={cn(
                  'font-body text-xs tracking-widest uppercase transition-colors hover:text-gold',
                  isActive(link.href) ? 'text-gold' : 'text-muted'
                )}
              >
                {t(link.key)}
              </Link>
            ))}
            <LocaleSwitcher />
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-4">
            <LocaleSwitcher />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-cream hover:text-gold transition-colors"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-ink/98 border-t border-border">
          <div className="px-6 py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={localePath(link.href)}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'font-body text-sm tracking-widest uppercase transition-colors py-3 border-b border-border/40',
                  isActive(link.href) ? 'text-gold' : 'text-muted hover:text-cream'
                )}
              >
                {t(link.key)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

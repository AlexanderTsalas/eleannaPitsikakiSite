'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const locales = [
  { code: 'en', label: 'EN' },
  { code: 'de', label: 'DE' },
  { code: 'el', label: 'ΕΛ' },
] as const

type LocaleCode = 'en' | 'de' | 'el'

export function LocaleSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const switchLocale = (newLocale: LocaleCode) => {
    setIsOpen(false)
    const segments = pathname.split('/')
    const hasLocalePrefix = ['en', 'de', 'el'].includes(segments[1])
    const pathWithoutLocale = hasLocalePrefix
      ? '/' + segments.slice(2).join('/')
      : pathname

    if (newLocale === 'de') {
      router.push(pathWithoutLocale || '/')
    } else {
      router.push(`/${newLocale}${pathWithoutLocale || '/'}`)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="font-mono text-xs tracking-widest text-muted hover:text-gold transition-colors uppercase"
        aria-label="Switch language"
      >
        {locale === 'el' ? 'ΕΛ' : locale.toUpperCase()}
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-8 z-50 bg-surface border border-border py-1 min-w-[60px]">
            {locales.map((l) => (
              <button
                key={l.code}
                onClick={() => switchLocale(l.code)}
                className={cn(
                  'block w-full px-4 py-2 text-left font-mono text-xs tracking-widest uppercase transition-colors hover:text-gold',
                  locale === l.code ? 'text-gold' : 'text-muted'
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

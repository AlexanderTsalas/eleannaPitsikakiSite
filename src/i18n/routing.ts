import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'de', 'el'],
  defaultLocale: 'de',
  localePrefix: 'as-needed',
})

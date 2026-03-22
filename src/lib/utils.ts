import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges Tailwind CSS class names with clsx and tailwind-merge.
 * Handles conditional classes and deduplication.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Formats a date string into a localized display format.
 * @param dateString - ISO date string
 * @param locale - BCP 47 locale tag
 */
export function formatDate(dateString: string, locale = 'de-DE'): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

/**
 * Formats only the day and month from a date string.
 */
export function formatDateShort(dateString: string, locale = 'de-DE'): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
  }).format(date)
}

/**
 * Truncates a string to a maximum length, appending ellipsis if needed.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength - 3) + '...'
}

/**
 * Returns a country flag emoji from a 2-letter ISO country code.
 */
export function getFlagEmoji(countryCode: string): string {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0))
  return String.fromCodePoint(...codePoints)
}

/**
 * Checks if a date string is in the future (upcoming event).
 */
export function isUpcoming(dateString: string): boolean {
  return new Date(dateString) >= new Date()
}

/**
 * Generates an absolute URL for the given path.
 */
export function absoluteUrl(path: string): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eleannapitsikaki.de'
  return `${siteUrl}${path}`
}

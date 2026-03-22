export interface NavItem {
  key: string
  href: string
  labelKey: string
}

export interface LocaleOption {
  code: 'en' | 'de' | 'el'
  label: string
  flag: string
}

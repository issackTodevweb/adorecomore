// File: i18n.config.ts

export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: 'en',
  globalInjection: true,
  messageFormat: 'named',
  warnHtmlMessage: false
}))
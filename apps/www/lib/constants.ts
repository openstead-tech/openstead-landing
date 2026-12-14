export const APP_NAME = 'Openstead'
export const DEFAULT_META_DESCRIPTION =
  'Openstead gives developers a managed Postgres platform and the tools to build and ship applications.'
export const IS_PROD = process.env.NODE_ENV === 'production'
export const IS_PREVIEW = process.env.NODE_ENV !== 'production'
export const API_URL = process.env.NEXT_PUBLIC_API_URL!

// Products

export enum PRODUCT_NAMES {
  DATABASE = 'Database',
  AUTH = 'Authentication',
  STORAGE = 'Storage',
  FUNCTIONS = 'Edge Functions',
  REALTIME = 'Realtime',
  VECTOR = 'Vector',
}

export enum PRODUCT_SHORTNAMES {
  DATABASE = 'database',
  AUTH = 'auth',
  STORAGE = 'storage',
  FUNCTIONS = 'functions',
  REALTIME = 'realtime',
  VECTOR = 'vector',
}

export const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://openstead.tech'

export const LW_URL = `${SITE_ORIGIN}/launch-week`

export const LW12_DATE = 'August 12-16 / 7am PT'
export const LW12_TITLE = 'Launch Week 12'
export const LW13_DATE = '2 — 6 December / 7am PT'
export const LW13_TITLE = 'Launch Week 13'
export const TWEET_TEXT = ''
export const TWEET_TEXT_PLATINUM = ''
export const TWEET_TEXT_SECRET = ''

export const LW14_DATE = '31 March — 4 April / 7am PT'
export const LW14_TITLE = 'Launch Week 14'
export const LW14_URL = `${SITE_ORIGIN}/launch-week`

export const LW15_DATE = '14 — 18 Jul / 8am PT'
export const LW15_TITLE = 'Launch Week 15'
export const LW15_TWEET_TEXT = ''
export const LW15_URL = `${SITE_ORIGIN}/launch-week`

export const SITE_NAME = 'Openstead'

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

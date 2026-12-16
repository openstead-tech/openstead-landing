export const REGION_GROUPS = ['Europe'] as const
export type RegionGroup = (typeof REGION_GROUPS)[number]

export interface RegionDetails {
  key: string
  code: string
  displayName: string
  group: RegionGroup
  jurisdiction?: string
}

export interface MappedRegion extends RegionDetails {
  coordinates: [number, number]
}

export const REGIONS: RegionDetails[] = [
  { key: 'HELSINKI', code: 'fi-hel1', displayName: 'Helsinki, Finland', group: 'Europe', jurisdiction: 'EU' },
]
export const REGION_COUNT = REGIONS.length
export const REGION_CODES = REGIONS.map((region) => region.code)
export const GROUPED_REGIONS = REGION_GROUPS.map((group) => ({ group, regions: REGIONS.filter((region) => region.group === group) }))
export const MAPPED_REGIONS: MappedRegion[] = [
  { ...REGIONS[0], coordinates: [24.94, 60.17] },
]

export const RESIDENCY_ROWS: { component: string; status: 'In region' | 'Separate'; detail: string }[] = [
  { component: 'Project runtime', status: 'In region', detail: 'Hosted project runtime runs in Helsinki.' },
  { component: 'Project database', status: 'In region', detail: 'The project database runs with its Helsinki runtime.' },
  { component: 'Studio dashboard', status: 'Separate', detail: 'The management dashboard is hosted separately from the project runtime.' },
]

export const DOCUMENTS = [
  { href: '/privacy', label: 'Privacy Policy', description: 'How Openstead handles personal data.' },
  { href: '/security', label: 'Security', description: 'Report a vulnerability or security concern.' },
]

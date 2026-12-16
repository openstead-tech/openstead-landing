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

export const REGIONS: RegionDetails[] = []
export const REGION_COUNT = REGIONS.length
export const REGION_CODES = REGIONS.map((region) => region.code)
export const GROUPED_REGIONS = REGION_GROUPS.map((group) => ({ group, regions: REGIONS.filter((region) => region.group === group) }))
export const MAPPED_REGIONS: MappedRegion[] = []

export const RESIDENCY_ROWS: { component: string; status: 'In region' | 'Your choice' | 'Global'; detail: string }[] = []

export const DOCUMENTS = [
  { href: '/privacy', label: 'Privacy Policy', description: 'How Openstead handles personal data.' },
  { href: '/security', label: 'Security', description: 'Report a vulnerability or security concern.' },
]

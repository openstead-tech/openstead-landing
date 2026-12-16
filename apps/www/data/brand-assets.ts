export interface BrandAsset {
  id: string
  name: string
  canvas: 'light' | 'dark' | 'any'
  svg: string
  png: string
  pngWidth: number
  pngHeight: number
  group: 'icon' | 'logo' | 'one-color'
}

export const BRAND_ASSETS: BrandAsset[] = [
  {
    id: 'openstead-mark',
    group: 'icon',
    name: 'Openstead mark',
    canvas: 'light',
    svg: '/brand-assets/openstead-mark.svg',
    png: '/brand-assets/openstead-mark.svg',
    pngWidth: 96,
    pngHeight: 96,
  },
  {
    id: 'openstead-mark-transparent',
    group: 'icon',
    name: 'Openstead transparent mark',
    canvas: 'light',
    svg: '/brand-assets/openstead-mark-transparent.svg',
    png: '/brand-assets/openstead-mark-transparent.svg',
    pngWidth: 96,
    pngHeight: 96,
  },
]

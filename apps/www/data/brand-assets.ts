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
    id: 'openstead-icon-light', group: 'icon', name: 'Openstead icon for light backgrounds',
    canvas: 'light', svg: '/brand-assets/openstead-icon-black.svg',
    png: '/brand-assets/openstead-icon-black.png', pngWidth: 512, pngHeight: 512,
  },
  {
    id: 'openstead-icon-dark', group: 'icon', name: 'Openstead icon for dark backgrounds',
    canvas: 'dark', svg: '/brand-assets/openstead-icon-white.svg',
    png: '/brand-assets/openstead-icon-white.png', pngWidth: 512, pngHeight: 512,
  },
  {
    id: 'openstead-wordmark-light', group: 'logo', name: 'Openstead wordmark for light backgrounds',
    canvas: 'light', svg: '/brand-assets/openstead-wordmark-black.svg',
    png: '/brand-assets/openstead-wordmark-black.png', pngWidth: 1856, pngHeight: 320,
  },
  {
    id: 'openstead-wordmark-dark', group: 'logo', name: 'Openstead wordmark for dark backgrounds',
    canvas: 'dark', svg: '/brand-assets/openstead-wordmark-white.svg',
    png: '/brand-assets/openstead-wordmark-white.png', pngWidth: 1856, pngHeight: 320,
  },
  {
    id: 'openstead-one-color-light', group: 'one-color', name: 'One-color Openstead wordmark, black',
    canvas: 'light', svg: '/brand-assets/openstead-wordmark-black.svg',
    png: '/brand-assets/openstead-wordmark-black.png', pngWidth: 1856, pngHeight: 320,
  },
  {
    id: 'openstead-one-color-dark', group: 'one-color', name: 'One-color Openstead wordmark, white',
    canvas: 'dark', svg: '/brand-assets/openstead-wordmark-white.svg',
    png: '/brand-assets/openstead-wordmark-white.png', pngWidth: 1856, pngHeight: 320,
  },
]

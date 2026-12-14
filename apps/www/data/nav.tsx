export type Menu = ReturnType<typeof getMenu>

export const getMenu = () => ({
  primaryNav: [
    { title: 'Platform' as const, url: '/#products' },
    { title: 'Pricing' as const, url: 'https://v3.dashboard.openstead.tech/settings/billing' },
  ],
})

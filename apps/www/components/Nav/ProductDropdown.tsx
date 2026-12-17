'use client'

import { Sparkles } from 'lucide-react'
import Link from 'next/link'
import {
  TopNavMenuGroup,
  TopNavMenuGroupLink,
  TopNavMenuPanel,
} from 'ui-patterns/TopNav/TopNavMenu'

import { MenuAside } from './MenuAside'
import { getLinkComponent, MenuItemContent } from './MenuItem'
import ComparisonsData from '@/data/Comparisons'
import MainProductsData from '@/data/MainProducts'
import ProductModulesData from '@/data/ProductModules'

export const ProductDropdown = () => {
  return (
    <TopNavMenuPanel
      className="section-container"
      aside={
        <>
          <MenuAside>
            <TopNavMenuGroup label={ComparisonsData.label}>
              {ComparisonsData.comparisons.map(({ icon: Icon, ...link }) => (
                <TopNavMenuGroupLink
                  key={link.name}
                  linkAs={getLinkComponent(link.url)}
                  href={link.url}
                >
                  <span>vs</span>
                  {Icon ? <Icon className="size-4" /> : null}
                  <span>{link.name}</span>
                </TopNavMenuGroupLink>
              ))}
            </TopNavMenuGroup>
          </MenuAside>
        </>
      }
    >
      <TopNavMenuGroup label="Features">
        {Object.values(MainProductsData)
          .filter((product) => product.name !== 'Vector')
          .map((product) => (
            <TopNavMenuGroupLink
              key={product.name}
              linkAs={getLinkComponent(product.url)}
              href={product.url}
              className="group/menu-item gap-3"
            >
              <MenuItemContent
                title={product.name}
                description={product.description_short}
                icon={product.icon}
                hasChevron
                badge={
                  product.name === 'Compute'
                    ? { label: 'Private Alpha', variant: 'default' }
                    : undefined
                }
              />
            </TopNavMenuGroupLink>
          ))}
      </TopNavMenuGroup>
      <TopNavMenuGroup label="Modules">
        {Object.values(ProductModulesData).map((productModule) => (
          <TopNavMenuGroupLink
            key={productModule.name}
            linkAs={getLinkComponent(productModule.url)}
            href={productModule.url}
            className="group/menu-item gap-3"
          >
            <MenuItemContent
              title={productModule.name}
              description={productModule.description_short}
              icon={productModule.icon}
              hasChevron
            />
          </TopNavMenuGroupLink>
        ))}
        <TopNavMenuGroupLink linkAs={Link} href="/features" className="group/menu-item gap-3">
          <MenuItemContent
            title="Features"
            description="Explore what you can build with Openstead."
            icon={<Sparkles size={20} strokeWidth={1.5} />}
            hasChevron
          />
        </TopNavMenuGroupLink>
      </TopNavMenuGroup>
    </TopNavMenuPanel>
  )
}

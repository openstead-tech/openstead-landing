import Link from 'next/link'
import { Button } from 'ui'

import OpensteadWordmark from './OpensteadWordmark'

interface Props { hideNavbar: boolean }

const Nav = ({ hideNavbar }: Props) => {
  if (hideNavbar) return null

  return (
    <div className="sticky top-0 z-40 border-b border-border bg-background">
      <nav aria-label="Main navigation" className="section-container flex h-(--header-height) items-center justify-between">
        <Link href="/" aria-label="Openstead home"><OpensteadWordmark /></Link>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-6 md:flex">
            <Link href="/#products" className="text-sm text-foreground-lighter hover:text-foreground">Platform</Link>
            <a href="https://v3.dashboard.openstead.tech/settings/billing" className="text-sm text-foreground-lighter hover:text-foreground">Pricing</a>
            <a href="https://github.com/openstead-tech" className="text-sm text-foreground-lighter hover:text-foreground">GitHub</a>
          </div>
          <Button asChild size="small"><a href="https://v3.dashboard.openstead.tech/login">Sign in</a></Button>
          <Button variant="primary" asChild size="small"><a href="https://v3.dashboard.openstead.tech/register">Get started</a></Button>
        </div>
      </nav>
    </div>
  )
}

export default Nav

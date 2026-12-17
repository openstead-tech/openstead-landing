'use client'

import { useTheme } from 'next-themes'
import { DropdownMenuSeparator } from 'ui'
import {
  TopNavAccountItems,
  TopNavDropdown,
  TopNavSignOutItem,
  TopNavThemeGroup,
} from 'ui-patterns/TopNav/TopNavDropdown'

export const AccountMenu = ({ email }: { email: string | null }) => {
  const { theme, setTheme } = useTheme()
  const handleSignOut = () => {
    window.location.assign('https://app.openstead.tech/logout')
  }

  return (
    <TopNavDropdown signedIn>
      <TopNavAccountItems email={email ?? undefined} />
      <DropdownMenuSeparator />
      <TopNavThemeGroup value={theme} onValueChange={setTheme} />
      <DropdownMenuSeparator />
      <TopNavSignOutItem onSelect={handleSignOut} />
    </TopNavDropdown>
  )
}

import {
  CommandHeader,
  CommandMenu,
  CommandMenuInput,
  CommandMenuList,
  useRegisterCommands,
  type ICommand,
} from 'ui-patterns/CommandMenu'
import { useThemeSwitcherCommands } from 'ui-patterns/CommandMenu/prepackaged/ThemeSwitcher'
import { BookOpen, FileText, LifeBuoy, MessageSquare, ShieldCheck } from 'lucide-react'

const helpCommands: ICommand[] = [
  { id: 'openstead-kb', name: 'Browse the Knowledge Base', route: '/kb', icon: () => <BookOpen /> },
  { id: 'openstead-faqs', name: 'Read frequently asked questions', route: '/kb/topics/faqs', icon: () => <MessageSquare /> },
  { id: 'openstead-support', name: 'Open a support ticket', route: '/support/new', icon: () => <LifeBuoy /> },
  { id: 'openstead-security', name: 'Report a security issue', route: '/security', icon: () => <ShieldCheck /> },
]

const updateCommands: ICommand[] = [
  { id: 'openstead-changelog', name: 'View Openstead changelog', route: '/changelog', icon: () => <FileText /> },
]

export default function WwwCommandMenuEager() {
  useRegisterCommands('Help', helpCommands)
  useRegisterCommands('Updates', updateCommands)
  useThemeSwitcherCommands()

  return (
    <CommandMenu>
      <CommandHeader>
        <CommandMenuInput />
      </CommandHeader>
      <CommandMenuList />
    </CommandMenu>
  )
}

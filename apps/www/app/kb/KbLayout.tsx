import Link from 'next/link'

export default function KbLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background px-6">
        <a href="/kb" className="font-semibold tracking-tight">Openstead <span className="text-foreground-light">KB</span></a>
        <nav className="flex items-center gap-6 text-sm text-foreground-light">
          <a href="/kb/topics/faqs" className="hover:text-foreground">FAQs</a>
          <Link href="/support" className="hover:text-foreground">Support</Link>
          <a href="https://openstead-studio.onrender.com/" className="hover:text-foreground">Sign in</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="border-t px-6 py-10 text-sm text-foreground-light">
        <div className="mx-auto flex max-w-6xl justify-between gap-6">
          <Link href="/">Openstead</Link><Link href="/support">Support</Link>
        </div>
      </footer>
    </div>
  )
}

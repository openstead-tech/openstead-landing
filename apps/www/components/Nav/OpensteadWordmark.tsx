import Image from 'next/image'

const OpensteadWordmark = ({ className }: { className?: string }) => (
  <span className={`inline-flex items-center gap-2 ${className ?? ''}`} aria-label="Openstead">
    <Image src="/brand-assets/openstead-mark-transparent.svg" alt="" width={28} height={28} className="dark:invert" />
    <span className="text-current text-xl font-semibold tracking-tight">Openstead</span>
  </span>
)

export default OpensteadWordmark

'use client'

import Link from 'next/link'
import OpensteadWordmark from './OpensteadWordmark'

const RightClickBrandLogo = () => (
  <Link href="/" aria-label="Openstead home" className="relative isolate block w-auto h-6 box-content -mx-2 -my-3 px-2 py-3 rounded-md">
    <OpensteadWordmark />
  </Link>
)

export default RightClickBrandLogo

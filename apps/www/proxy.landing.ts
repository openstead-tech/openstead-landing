import { NextResponse, type NextRequest } from 'next/server'

const PUBLIC_PREFIXES = ['/images/', '/brand-assets/', '/_next/']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isLandingAsset =
    pathname === '/' ||
    pathname === '/site.webmanifest' ||
    pathname === '/rss.xml' ||
    pathname === '/changelog' ||
    pathname.startsWith('/changelog/') ||
    pathname === '/changelog-rss.xml' ||
    pathname.startsWith('/changelog-rss/') ||
    pathname === '/changelog.md' ||
    PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))

  // Product, docs, pricing, and legal pages in the source template are not yet
  // Openstead pages. Keep this deployment focused on the reviewed landing page.
  if (!isLandingAsset) return NextResponse.redirect(new URL('/', request.url))

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|_next/data|favicon.ico|__nextjs).*)'],
}

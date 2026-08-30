import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
const locales = ['ar', 'en']
const defaultLocale = 'ar'
 
export function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const pathname = request.nextUrl.pathname
  
  // Exclude static files, API routes, and Next.js internal files
  if (
    pathname.startsWith('/_next') || 
    pathname.startsWith('/api') ||
    pathname.includes('.') || 
    pathname.startsWith('/images')
  ) {
    return NextResponse.next()
  }

  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  )
 
  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    const url = new URL(`/${defaultLocale}${pathname === '/' ? '' : pathname}`, request.url)
    return NextResponse.redirect(url)
  }
}
 
export const config = {
  // Matcher ignoring `/_next/` and `/api/`
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}

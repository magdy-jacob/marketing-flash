import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
 
const locales = ['ar', 'en']
const defaultLocale = 'ar'
 
export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // ── Admin route protection (defense-in-depth) ─────────────────────────────
  // The dashboard layout also enforces this, but middleware is the earliest
  // intercept point before any rendering occurs.
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    // Build a lightweight Supabase client to check session from cookies
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() { return request.cookies.getAll() },
          setAll() { /* read-only check; session refresh handled by updateSession */ },
        },
      }
    )
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      const loginUrl = new URL('/admin/login', request.url)
      return NextResponse.redirect(loginUrl)
    }
  }
  // ─────────────────────────────────────────────────────────────────────────

  // Exclude static files, API routes, Next.js internals, and /admin paths
  // (admin session refresh is handled above; skip locale logic for them)
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/admin')
  ) {
    return await updateSession(request, NextResponse.next())
  }

  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  )
 
  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    const url = new URL(`/${defaultLocale}${pathname === '/' ? '' : pathname}`, request.url)
    return await updateSession(request, NextResponse.redirect(url))
  }
  
  return await updateSession(request, NextResponse.next())
}
 
export const config = {
  // Matcher ignoring `/_next/` and `/api/`
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}

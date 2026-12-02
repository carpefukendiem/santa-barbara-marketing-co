import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { canonicalRedirectUrl } from '@/lib/redirects'
import { HP_INTERNAL_PREFIX, HP_VARIANT_COOKIE } from '@/lib/ab/constants'

function cookieSecure(request: NextRequest): boolean {
  const proto = request.headers.get('x-forwarded-proto')
  return (
    proto === 'https' ||
    (!proto && request.nextUrl.protocol === 'https:')
  )
}

/**
 * The homepage split is over. Every request for `/` is rewritten to variant B.
 * Do not assign or refresh `sbmc_hp_variant`. Drop a leftover cookie so client
 * funnel code cannot keep recording the retired arm.
 */
function rewriteHomeToB(request: NextRequest) {
  const url = request.nextUrl.clone()
  url.pathname = `${HP_INTERNAL_PREFIX}/b`
  url.searchParams.delete('variant')
  const response = NextResponse.rewrite(url)
  if (request.cookies.has(HP_VARIANT_COOKIE)) {
    response.cookies.set(HP_VARIANT_COOKIE, '', {
      path: '/',
      maxAge: 0,
      sameSite: 'lax',
      secure: cookieSecure(request),
      httpOnly: false,
    })
  }
  return response
}

export function proxy(request: NextRequest) {
  const destination = canonicalRedirectUrl({
    forwardedHost: request.headers.get('x-forwarded-host'),
    host: request.headers.get('host'),
    pathname: request.nextUrl.pathname,
    search: request.nextUrl.search,
    method: request.method,
    origin: request.nextUrl.origin,
  })
  if (destination) {
    return NextResponse.redirect(destination, 301)
  }

  const { pathname } = request.nextUrl
  const method = request.method.toUpperCase()

  // Internal variant URLs are not linkable: send browsers back to `/`.
  if (
    (method === 'GET' || method === 'HEAD') &&
    (pathname === HP_INTERNAL_PREFIX ||
      pathname.startsWith(`${HP_INTERNAL_PREFIX}/`))
  ) {
    const target = request.nextUrl.clone()
    target.pathname = '/'
    target.searchParams.delete('variant')
    return NextResponse.redirect(target)
  }

  if ((method === 'GET' || method === 'HEAD') && pathname === '/') {
    return rewriteHomeToB(request)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Run on pages that need host redirects or the homepage rewrite.
     * Skip static assets and Next internals.
     */
    '/((?!_next/static|_next/image|favicon.ico|images/|.*\\..*).*)',
  ],
}

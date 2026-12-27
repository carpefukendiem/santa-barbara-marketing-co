/**
 * Paths that must stay out of the sitemap and IndexNow submissions.
 * Prospect demos are noindex previews, including the static HTML copies.
 */
export function isSearchExcludedPath(pathname: string): boolean {
  return (
    pathname === '/demos' ||
    pathname.startsWith('/demos/') ||
    pathname === '/demos-static' ||
    pathname.startsWith('/demos-static/') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/')
  )
}

export function isSearchExcludedUrl(url: string): boolean {
  try {
    return isSearchExcludedPath(new URL(url).pathname)
  } catch {
    return false
  }
}

/** Public homepage and the internal A/B rewrite targets. */
export function isHomepagePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  return pathname === '/' || pathname === '/hp' || pathname.startsWith('/hp/')
}

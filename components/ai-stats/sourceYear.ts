export function sourceYearSuffix(name: string, year: string): string {
  if (year.startsWith('(')) return `, ${year}`
  if (name.includes(year)) return ''
  return `, ${year}`
}

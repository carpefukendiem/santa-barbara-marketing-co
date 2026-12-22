import Link from 'next/link'
import { intentNotesFor } from '@/data/searchIntent'

function joinLinks(count: number, index: number): string | null {
  if (index === 0) return null
  if (count === 2) return ' and '
  if (index === count - 1) return ', and '
  return ', '
}

/** Contextual links from a competing URL to the page that should own the query. */
export function IntentNotes({ path }: { path: string }) {
  const notes = intentNotesFor(path)
  if (notes.length === 0) return null

  return (
    <section aria-label="Related pages" className="bg-white">
      <div className="site-container py-8">
        {notes.map((note) => (
          <p
            key={note.lead}
            className="mt-4 max-w-3xl text-lg leading-[1.6] text-ink first:mt-0"
          >
            {note.lead}{' '}
            {note.links.map((link, index) => (
              <span key={`${link.href}-${link.anchor}`}>
                {joinLinks(note.links.length, index)}
                <Link
                  href={link.href}
                  className="font-medium text-ocean underline underline-offset-4 hover:text-navy"
                >
                  {link.anchor}
                </Link>
              </span>
            ))}
            .
          </p>
        ))}
      </div>
    </section>
  )
}

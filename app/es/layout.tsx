import { SpanishLang } from '@/components/es/SpanishLang'

export default function SpanishLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div lang="es">
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.lang='es'",
        }}
      />
      <SpanishLang />
      {children}
    </div>
  )
}

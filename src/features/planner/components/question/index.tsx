export function Question({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <header>
      <h1 className="tracking-tight leading-tight font-medium text-2xl text-neutral-900">
        {title}
      </h1>
      <div className="h-2" />

      {subtitle && (
        <p className="text-sm text-neutral-700 leading-relaxed line-clamp-8">
          {subtitle}
        </p>
      )}
    </header>
  )
}

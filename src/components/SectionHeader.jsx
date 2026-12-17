const SectionHeader = ({
  number,
  label,
  title,
  description,
  large = false,
  className = '',
}) => (
  <div className={className}>
    <div className="flex items-center gap-4">
      <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {number} / {label}
      </p>
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
    </div>
    <h2
      className={`mt-4 font-bold tracking-tight text-balance ${
        large ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl md:text-4xl'
      }`}
    >
      {title}
    </h2>
    {description && <p className="mt-4 max-w-2xl text-pretty text-muted">{description}</p>}
  </div>
)

export default SectionHeader

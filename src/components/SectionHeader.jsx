const SectionHeader = ({ number, label, title, description, className = '' }) => (
  <div className={className}>
    <div className="flex items-center gap-4">
      <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {number} / {label}
      </p>
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
    </div>
    <h2 className="display-section mt-5 max-w-5xl text-balance text-text">{title}</h2>
    {description && (
      <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted md:text-lg">
        {description}
      </p>
    )}
  </div>
)

export default SectionHeader

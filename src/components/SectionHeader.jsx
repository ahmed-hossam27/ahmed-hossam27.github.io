const SectionHeader = ({ number, label, title, description, className = '' }) => (
  <div className={className}>
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
      {number} / {label}
    </p>
    <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance md:text-4xl">{title}</h2>
    {description && <p className="mt-4 max-w-2xl text-muted">{description}</p>}
  </div>
)

export default SectionHeader

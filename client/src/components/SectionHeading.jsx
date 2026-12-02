export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  light = false,
}) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        action ? 'md:flex-row md:items-end md:justify-between' : ''
      }`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p
            className={`text-xs font-extrabold uppercase tracking-[0.25em] ${
              light ? 'text-amber-400' : 'text-amber-500'
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl ${
            light ? 'text-white' : 'text-blue-950'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-sm leading-relaxed md:text-base ${
              light ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  )
}

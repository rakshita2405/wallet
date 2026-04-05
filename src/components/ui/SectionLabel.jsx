/**
 * Section chrome: mono kicker + Outfit display title with violet chip + Plus Jakarta body.
 */
export function SectionLabel({ eyebrow, title, description, className = '' }) {
  return (
    <div className={className}>
      {eyebrow && <p className="kicker">{eyebrow}</p>}
      {title && (
        <h2 className="mt-2 max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          <span className="heading-mark">{title}</span>
        </h2>
      )}
      {description && (
        <p className="mt-3 max-w-2xl text-pretty font-sans text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[0.9375rem]">
          {description}
        </p>
      )}
    </div>
  );
}

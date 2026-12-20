export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className = '',
}) {
  const centered = align === 'center'
  return (
    <div
      className={`flex flex-col gap-5 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className="eyebrow mb-3 flex items-center gap-3">
            {centered && <span className="h-px w-8 bg-terracotta/60" />}
            {eyebrow}
            {centered && <span className="h-px w-8 bg-terracotta/60" />}
          </p>
        )}
        <h2 id={id} className="display text-balance text-[34px] sm:text-[42px] lg:text-[48px]">{title}</h2>
        {description && (
          <p className={`mt-4 text-[15px] leading-relaxed text-brown/85 ${centered ? 'mx-auto' : ''}`}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

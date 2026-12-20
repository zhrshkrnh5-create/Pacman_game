const variants = {
  primary:
    'bg-terracotta text-ivory hover:bg-rust shadow-[0_10px_24px_-14px_rgba(169,86,56,0.9)]',
  secondary:
    'bg-ivory text-charcoal border border-charcoal/15 hover:border-terracotta hover:text-terracotta',
  outline:
    'bg-transparent text-charcoal border border-charcoal/25 hover:bg-charcoal hover:text-ivory',
  light: 'bg-ivory text-charcoal hover:bg-cream',
  ghost: 'bg-transparent text-charcoal hover:text-terracotta px-0',
}

const sizes = {
  sm: 'px-4 py-2 text-[11px] tracking-[0.14em]',
  md: 'px-6 py-3 text-[12px] tracking-[0.15em]',
  lg: 'px-7 py-3.5 text-[12px] tracking-[0.16em]',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  as: Comp = 'button',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-pill font-medium uppercase transition-all duration-300 ease-silk disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]'
  const sizing = variant === 'ghost' ? '' : sizes[size]

  return (
    <Comp className={`${base} ${variants[variant]} ${sizing} ${className}`} {...props}>
      {children}
    </Comp>
  )
}

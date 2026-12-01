const VARIANT_CLASSES = {
  default: 'bg-surface text-content border border-border',
  accent: 'bg-accent-soft text-accent border border-accent/25',
  success: 'bg-surface text-success border border-success/30',
  muted: 'bg-transparent text-muted border border-border',
};

export default function Badge({
  children,
  variant = 'default',
  mono = true,
  className = '',
  ...props
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
        mono ? 'font-mono tracking-tight' : 'font-body'
      } ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.default} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

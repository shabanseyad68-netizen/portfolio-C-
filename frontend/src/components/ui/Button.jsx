import Spinner from './Spinner';

const VARIANT_CLASSES = {
  primary:
    'bg-accent text-accent-contrast border border-accent hover:bg-accent-hover hover:border-accent-hover',
  secondary:
    'bg-surface text-content border border-border hover:border-content/35',
  ghost:
    'bg-transparent text-content border border-transparent hover:bg-surface hover:border-border',
  danger:
    'bg-danger text-accent-contrast border border-danger hover:opacity-90',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-sm gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  type = 'button',
  href,
  className = '',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-md font-medium tracking-tight transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none select-none';

  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={classes}
      {...props}
    >
      {isLoading && <Spinner size="sm" className="text-current" />}
      {children}
    </button>
  );
}

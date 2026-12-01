const SIZE_MAP = {
  sm: 'h-4 w-4 border-[1.5px]',
  md: 'h-5 w-5 border-2',
  lg: 'h-8 w-8 border-2',
};

export default function Spinner({ size = 'md', label, className = '' }) {
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2.5 text-muted ${className}`}
    >
      <span
        className={`inline-block rounded-full border-border border-t-accent animate-spin ${sizeClass}`}
        aria-hidden="true"
      />
      {label ? (
        <span className="text-sm font-body text-muted">{label}</span>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </div>
  );
}

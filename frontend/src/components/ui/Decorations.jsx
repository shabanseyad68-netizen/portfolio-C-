/** Crisp 1px line ending with a hollow circle on the left, right, or both ends. */
export function EndpointLine({ ends = 'right', className = '' }) {
  const circle = 'h-2 w-2 shrink-0 rounded-full border border-white/75 bg-transparent';
  return (
    <div className={`flex w-full items-center ${className}`} aria-hidden="true">
      {(ends === 'left' || ends === 'both') && <span className={circle} />}
      <span className="h-px flex-1 bg-white/75" />
      {(ends === 'right' || ends === 'both') && <span className={circle} />}
    </div>
  );
}

/** 5 x 6 grid of tiny sky-blue dots. */
export function DotMatrix({ className = '' }) {
  return (
    <div
      className={`grid grid-cols-6 gap-x-4 gap-y-3.5 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: 30 }, (_, i) => (
        <span key={i} className="h-1 w-1 rounded-full bg-[#38B6FF]" />
      ))}
    </div>
  );
}

/** Bold uppercase title with a solid sky-blue accent bar. */
export function SectionHeading({ children, as: Tag = 'h2', className = '' }) {
  return (
    <div className={className}>
      <Tag className="font-heading text-3xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl">
        {children}
      </Tag>
      <div className="mt-5 h-1.5 w-32 bg-[#38B6FF]" />
    </div>
  );
}

/** Bold sky-blue double chevron (>>). */
export function DoubleChevron({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="#38B6FF"
      strokeWidth="6"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 7 L19 20 L5 33" />
      <path d="M21 7 L35 20 L21 33" />
    </svg>
  );
}

/** Pill-shaped hollow capsule for skills. */
export function SkillCapsule({ children, className = '' }) {
  return (
    <span
      className={`inline-flex cursor-default items-center rounded-full border border-white/45 px-5 py-2 font-mono text-xs uppercase tracking-widest text-white transition-colors duration-200 hover:border-[#38B6FF] hover:text-[#38B6FF] ${className}`}
    >
      {children}
    </span>
  );
}

/** Soft, diffused ambient glow. Never captures pointer events. */
export function Glow({ color = 'cyan', className = '' }) {
  const colors = {
    cyan: 'bg-[#06B6D4]',
    blue: 'bg-[#2563EB]',
    purple: 'bg-[#7C3AED]',
  };
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-[120px] ${colors[color] || colors.cyan} ${className}`}
    />
  );
}

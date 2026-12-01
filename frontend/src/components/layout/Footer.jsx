import { EndpointLine } from '../ui/Decorations';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-6 sm:px-8">
      <EndpointLine ends="both" />

      <p
        className="text-outline my-6 select-none whitespace-nowrap text-center font-heading font-extrabold uppercase leading-none tracking-tight sm:my-8"
        style={{ fontSize: 'clamp(1.6rem, 8.4vw, 8rem)' }}
        aria-label="Shaban Sayed"
      >
        SHABAN SAYED
      </p>

      <div className="flex items-center gap-4 sm:gap-6">
        <EndpointLine ends="left" />
        <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-white sm:text-sm">
          PORTFOLIO {YEAR}
        </span>
        <EndpointLine ends="right" />
      </div>
    </footer>
  );
}

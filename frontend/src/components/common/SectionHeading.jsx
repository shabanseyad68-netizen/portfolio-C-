import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal className="mb-14 border-t border-border pt-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </Reveal>
  );
}

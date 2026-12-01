const YEAR = new Date().getFullYear();

export default function Footer({ name }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between">
        <span>© {YEAR} {name}</span>
        <span>Built with .NET 8 &amp; React</span>
      </div>
    </footer>
  );
}

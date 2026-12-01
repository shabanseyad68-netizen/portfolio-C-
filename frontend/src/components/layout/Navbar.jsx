import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getCvDownloadUrl } from '../../utils/assetUrl';
import Button from '../ui/Button';

const NAV_LINKS = [
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Certificates', hash: '#certificates' },
  { label: 'Contact', hash: '#contact' },
];

function MonogramLogo() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="7"
        className="stroke-border fill-surface transition-colors"
        strokeWidth="1.25"
      />
      {/* Minimalist geometric SS monogram */}
      <path
        d="M16.2 12.2H11.6C10.4 12.2 9.6 13 9.6 14.1C9.6 15.2 10.4 15.9 11.6 16.2L14.5 16.9C15.9 17.2 16.8 18.1 16.8 19.6C16.8 21.3 15.5 22.4 13.7 22.4H9.4"
        className="stroke-content"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
      <path
        d="M26.2 12.2H21.6C20.4 12.2 19.6 13 19.6 14.1C19.6 15.2 20.4 15.9 21.6 16.2L24.5 16.9C25.9 17.2 26.8 18.1 26.8 19.6C26.8 21.3 25.5 22.4 23.7 22.4H19.4"
        className="stroke-accent"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorClick = (event, hash) => {
    event.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }

    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.history.replaceState(null, '', hash);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="Shaban Sayed — Home"
          className="group inline-flex items-center gap-3 focus:outline-none"
        >
          <MonogramLogo />
          <span className="hidden font-heading text-sm font-semibold tracking-tight text-content sm:inline">
            Shaban Sayed
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.hash}
              href={item.hash}
              onClick={(event) => handleAnchorClick(event, item.hash)}
              className="text-sm font-medium text-muted transition-colors hover:text-content"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-content transition-colors hover:border-content/35"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Button
            href={getCvDownloadUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-content transition-colors hover:border-content/35 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.hash}
                  href={item.hash}
                  onClick={(event) => handleAnchorClick(event, item.hash)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-bg hover:text-content"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 border-t border-border pt-3">
                <Button
                  href={getCvDownloadUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  className="w-full"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download CV
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

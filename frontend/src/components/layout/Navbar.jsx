import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EndpointLine } from '../ui/Decorations';

const NAV_LINKS = [
  { label: 'ABOUT ME', id: 'about' },
  { label: 'EDUCATION', id: 'education' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'PROJECTS', id: 'projects' },
  { label: 'CONTACT', id: 'contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';

  // Transparent at scrollY === 0 so the Hero's top glow isn't cut off; frosted obsidian on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy (home page only)
  useEffect(() => {
    if (!isHome) return undefined;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const current = NAV_LINKS.find((link) => visible.get(link.id));
        setActive(current ? current.id : '');
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    const observed = new Set();
    const attach = () => {
      NAV_LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && !observed.has(id)) {
          observed.add(id);
          observer.observe(el);
        }
      });
      return observed.size === NAV_LINKS.length;
    };
    let timer;
    if (!attach()) {
      timer = window.setInterval(() => {
        if (attach()) window.clearInterval(timer);
      }, 300);
    }

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [isHome]);

  const goTo = (id) => {
    setOpen(false);
    if (isHome) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${id}`);
      }
    } else {
      navigate({ pathname: '/', hash: `#${id}` });
    }
  };

  const goTop = () => {
    setOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
    } else {
      navigate('/');
    }
  };

  const isElevated = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isElevated
          ? 'border-b border-white/5 bg-[#07090D]/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
        aria-label="Primary"
      >
        <button
          type="button"
          onClick={goTop}
          className="shrink-0 bg-[#38B6FF] px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#07090D] transition-colors hover:bg-[#6CCBFF] sm:text-xs"
        >
          SHABAN SAYED
        </button>

        <ul className="hidden items-center gap-8 lg:flex xl:gap-12">
          {NAV_LINKS.map(({ label, id }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => goTo(id)}
                aria-current={active === id ? 'true' : undefined}
                className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                  active === id ? 'text-[#38B6FF]' : 'text-white hover:text-[#38B6FF]'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden w-24 lg:block xl:w-40">
          <EndpointLine ends="right" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="p-2 text-white transition-colors hover:text-[#38B6FF] lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#07090D]/95 lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => goTo(id)}
                    className={`w-full py-3 text-left font-mono text-sm uppercase tracking-widest transition-colors ${
                      active === id ? 'text-[#38B6FF]' : 'text-white hover:text-[#38B6FF]'
                    }`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="px-5 pb-5 sm:px-8">
              <EndpointLine ends="right" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

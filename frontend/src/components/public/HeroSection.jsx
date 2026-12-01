import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { EndpointLine, Glow } from '../ui/Decorations';
import { getCvDownloadUrl } from '../../utils/assetUrl';

const YEAR = new Date().getFullYear();
const FALLBACK_HERO_BIO =
  'Computer Science student and Full-Stack .NET Developer crafting scalable ASP.NET Core APIs, SQL Server architectures, and responsive React interfaces.';

function isPlaceholderBio(bio) {
  const trimmed = (bio || '').trim();
  return !trimmed || trimmed.length < 40 || /^welcome to my portfolio\.?$/i.test(trimmed);
}

function scrollTo(hash) {
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function HeroSection({ profile }) {
  const name = profile.fullName?.trim() || 'Shaban Sayed';
  const headline = profile.jobTitle?.trim() || 'Full-Stack .NET Developer';
  const firstParagraph = (profile.bio || '').split(/\n+/).find(Boolean);
  const bio = isPlaceholderBio(firstParagraph) ? FALLBACK_HERO_BIO : firstParagraph;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col overflow-hidden pt-20 lg:h-screen lg:min-h-[680px] lg:max-h-[960px]"
    >
      {/* Subtle top atmospheric wash extending cleanly behind the transparent navbar */}
      <Glow color="purple" className="left-[16%] top-[-12%] h-[260px] w-[260px] opacity-35 sm:h-[340px] sm:w-[340px]" />
      <Glow color="cyan" className="bottom-[12%] left-[-10%] h-[260px] w-[260px] opacity-25 sm:h-[340px] sm:w-[340px]" />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-stretch gap-4 px-5 sm:px-8 md:grid-cols-12 md:gap-0">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col justify-center py-8 md:col-span-6 md:py-10 lg:pr-6"
        >
          <p className="font-mono text-sm italic text-[#38B6FF]">Hello !!!</p>

          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            I&apos;m {name}
          </h1>

          <p className="mt-5 inline-block w-fit max-w-full bg-[#38B6FF] px-3.5 py-1.5 font-mono text-xs font-bold uppercase italic tracking-wider text-[#07090D] sm:text-sm">
            {headline}
          </p>

          <p className="mt-6 line-clamp-3 max-w-lg text-base leading-relaxed text-[#B8C0CC]">
            {bio}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => scrollTo('#projects')}
              className="inline-flex h-12 items-center justify-center bg-[#38B6FF] px-7 text-sm font-bold text-[#07090D] transition-colors hover:bg-[#6CCBFF]"
            >
              View Projects
            </button>
            <a
              href={getCvDownloadUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 border border-white/40 px-7 text-sm font-medium text-white transition-colors hover:border-[#38B6FF] hover:text-[#38B6FF]"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right column: commanding B&W cutout portrait pulled toward center-right, backlit by cyan + purple glows */}
        <div className="relative flex min-h-[400px] items-end justify-center md:col-span-6 md:min-h-0 md:justify-center lg:-ml-8">
          <Glow
            color="cyan"
            className="bottom-[10%] left-[4%] h-[320px] w-[320px] opacity-55 sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px]"
          />
          <Glow
            color="purple"
            className="right-[-2%] top-[2%] h-[340px] w-[340px] opacity-65 sm:h-[440px] sm:w-[440px] lg:h-[480px] lg:w-[480px]"
          />
          <Glow
            color="blue"
            className="bottom-[28%] left-[26%] h-[240px] w-[240px] opacity-40"
          />
          <motion.img
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            src="/images/hero-cutout.png"
            alt={`${name} portrait`}
            fetchPriority="high"
            className="relative z-[1] h-[420px] w-auto max-w-full object-contain object-bottom contrast-110 sm:h-[500px] md:h-[74vh] lg:h-[82vh] lg:max-h-[760px]"
          />
        </div>
      </div>

      {/* Bottom divider anchored cleanly inside the initial 100vh viewport */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center gap-5 px-5 pb-6 pt-2 sm:px-8">
        <EndpointLine ends="left" />
        <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-white sm:text-sm">
          PORTFOLIO {YEAR}
        </span>
      </div>
    </section>
  );
}

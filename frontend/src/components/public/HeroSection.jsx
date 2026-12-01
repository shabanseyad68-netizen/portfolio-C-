import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import Button from '../ui/Button';
import { getAssetUrl, getCvDownloadUrl } from '../../utils/assetUrl';

function scrollTo(hash) {
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Portrait({ src, name }) {
  const fade = 'linear-gradient(to bottom, #000 62%, transparent 100%)';

  return (
    <div className="relative mx-auto w-full max-w-md md:max-w-none">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {src ? (
          <img
            src={src}
            alt={`${name} portrait`}
            className="h-full w-full object-contain object-bottom grayscale contrast-110"
            style={{ WebkitMaskImage: fade, maskImage: fade }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center border border-border bg-surface">
            <span className="font-heading text-8xl font-extrabold tracking-tighter text-border">SS</span>
          </div>
        )}
        {/* Soft edge blending into the page canvas */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-bg to-transparent" />
      </div>
    </div>
  );
}

export default function HeroSection({ profile }) {
  const nameParts = (profile.fullName || '').trim().split(' ');
  const firstName = nameParts[0] || '';
  const rest = nameParts.slice(1).join(' ');

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-24">
      <div className="grid items-end gap-14 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 md:pb-10"
        >
          {profile.isAvailable && (
            <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Available for work
            </p>
          )}

          <h1 className="mt-7 font-heading text-5xl font-extrabold leading-[1.02] tracking-tighter sm:text-6xl lg:text-7xl">
            {firstName}
            {rest && (
              <>
                <br />
                <span className="text-accent">{rest}</span>
              </>
            )}
          </h1>

          <p className="mt-6 font-mono text-sm tracking-tight text-muted sm:text-base">{profile.jobTitle}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => scrollTo('#projects')}>
              View Projects
              <ArrowDown className="h-4 w-4" />
            </Button>
            {profile.hasCv ? (
              <Button
                size="lg"
                variant="secondary"
                href={getCvDownloadUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="h-4 w-4" />
                Download CV
              </Button>
            ) : (
              <Button size="lg" variant="secondary" onClick={() => scrollTo('#contact')}>
                Get in touch
              </Button>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="md:col-span-5"
        >
          <Portrait src={getAssetUrl(profile.heroImageUrl)} name={profile.fullName} />
        </motion.div>
      </div>
    </section>
  );
}

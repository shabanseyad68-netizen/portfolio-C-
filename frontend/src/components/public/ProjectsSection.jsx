import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import Reveal from '../common/Reveal';
import { DotMatrix, Glow, SectionHeading } from '../ui/Decorations';
import { getAssetUrl } from '../../utils/assetUrl';

const PROJECTS_RANGE = '2026';
const MAX_BADGES = 4;

function ProjectCard({ project }) {
  const cover = getAssetUrl(project.coverImageUrl);
  const extra = project.techStack.length - MAX_BADGES;
  const iconLink = 'text-[#B8C0CC] transition-colors hover:text-[#38B6FF]';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="group flex h-full min-w-0 flex-col"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-video overflow-hidden border border-white/10 bg-[#0D1117]"
        aria-label={`View ${project.title}`}
      >
        {cover ? (
          <img
            src={cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-heading text-5xl font-extrabold text-white/15">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </Link>

      <h3 className="mt-5 font-heading text-lg font-bold text-white sm:text-xl">
        {project.title} | {project.year}
      </h3>

      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#B8C0CC]">{project.shortSummary}</p>

      {project.techStack.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.techStack.slice(0, MAX_BADGES).map((tech) => (
            <li
              key={tech}
              className="border border-white/20 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#B8C0CC]"
            >
              {tech}
            </li>
          ))}
          {extra > 0 && (
            <li className="border border-[#38B6FF]/50 px-2 py-0.5 font-mono text-[11px] tracking-wider text-[#38B6FF]">
              +{extra}
            </li>
          )}
        </ul>
      )}

      <div className="mt-auto flex items-center gap-4 pt-6">
        {project.gitHubUrl && (
          <a
            href={project.gitHubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className={iconLink}
          >
            <GithubIcon className="h-5 w-5" />
          </a>
        )}
        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className={iconLink}
          >
            <ExternalLink className="h-5 w-5" />
          </a>
        )}
        <Link
          to={`/projects/${project.slug}`}
          className="ml-auto font-mono text-xs uppercase tracking-widest text-[#38B6FF] transition-all hover:tracking-[0.2em]"
        >
          Case Study →
        </Link>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection({ projects }) {
  const [active, setActive] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
    [projects]
  );

  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <Glow color="blue" className="right-[8%] top-[2%] h-[280px] w-[280px] opacity-40 sm:h-[400px] sm:w-[400px]" />
      <Glow color="cyan" className="bottom-[4%] left-[-6%] h-[300px] w-[300px] opacity-30" />
      <Glow color="purple" className="bottom-[-6%] right-[-6%] h-[300px] w-[300px] opacity-40 sm:h-[420px] sm:w-[420px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Background DotMatrix accent positioned cleanly without pushing the year down */}
        <DotMatrix className="pointer-events-none absolute -top-6 right-[36%] hidden opacity-70 lg:grid" />

        <Reveal className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <SectionHeading>Selected Projects</SectionHeading>
            {projects.length > 0 && categories.length > 2 && (
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2" role="tablist" aria-label="Filter projects">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active === category}
                    onClick={() => setActive(category)}
                    className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                      active === category ? 'text-[#38B6FF]' : 'text-[#B8C0CC]/70 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="text-outline block shrink-0 text-5xl leading-none sm:text-6xl lg:text-8xl">
            {PROJECTS_RANGE}
          </span>
        </Reveal>

        <div className="mt-12">
          {projects.length ? (
            <div className="grid items-stretch gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <p className="text-sm text-[#B8C0CC]">Selected projects will appear here once published.</p>
          )}
        </div>
      </div>
    </section>
  );
}

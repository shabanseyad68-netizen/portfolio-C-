import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';
import Badge from '../ui/Badge';
import { getAssetUrl } from '../../utils/assetUrl';

function ProjectCard({ project }) {
  const cover = getAssetUrl(project.coverImageUrl);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="group flex flex-col"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border border-border bg-surface"
        aria-label={`View ${project.title}`}
      >
        {cover ? (
          <img
            src={cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-heading text-5xl font-extrabold tracking-tighter text-border">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </Link>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            {project.category} · {project.year}
          </p>
          <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight">
            <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
              {project.title}
            </Link>
          </h3>
        </div>
        <div className="flex items-center gap-3 pt-1 text-muted">
          {project.gitHubUrl && (
            <a href={project.gitHubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`} className="transition-colors hover:text-accent">
              <GithubIcon className="h-5 w-5" />
            </a>
          )}
          {project.liveDemoUrl && (
            <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} className="transition-colors hover:text-accent">
              <ExternalLink className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>

      <p className="mt-3 leading-relaxed text-muted">{project.shortSummary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <Badge key={tech} variant="muted">
            {tech}
          </Badge>
        ))}
      </div>

      <Link
        to={`/projects/${project.slug}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent transition-all hover:gap-2"
      >
        View project <ArrowUpRight className="h-4 w-4" />
      </Link>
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
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <SectionHeading eyebrow="Projects" title="Selected work" />

      {projects.length ? (
        <>
          <Reveal className="mb-12 flex flex-wrap gap-x-7 gap-y-3 border-b border-border" as="div">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${
                  active === category
                    ? 'border-accent text-content'
                    : 'border-transparent text-muted hover:text-content'
                }`}
              >
                {category}
              </button>
            ))}
          </Reveal>

          <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </div>
        </>
      ) : (
        <p className="text-sm text-muted">Selected projects will appear here once published.</p>
      )}
    </section>
  );
}

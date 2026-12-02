import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { fetchProject } from '../api/portfolioApi';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Skeleton from '../components/common/Skeleton';
import Reveal from '../components/common/Reveal';
import { DotMatrix, Glow } from '../components/ui/Decorations';
import { GithubIcon } from '../components/common/BrandIcons';
import { getAssetUrl } from '../utils/assetUrl';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [state, setState] = useState({ slug: null, project: null, status: 'loading' });
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    window.scrollTo(0, 0);
    fetchProject(slug, controller.signal)
      .then((project) => {
        setState({ slug, project, status: 'ready' });
        const cover = project.images.find((i) => i.isCover) || project.images[0];
        setActiveId(cover?.id ?? null);
        document.title = `${project.title} | Shaban Sayed`;
      })
      .catch((err) => {
        if (err.code !== 'ERR_CANCELED') {
          setState({ slug, project: null, status: err.response?.status === 404 ? 'notfound' : 'error' });
        }
      });
    return () => {
      controller.abort();
      document.title = 'Shaban Sayed | Full-Stack .NET Developer';
    };
  }, [slug]);

  const loading = state.slug !== slug || state.status === 'loading';
  const { project, status } = state;
  const activeImage = project?.images.find((i) => i.id === activeId);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-bg text-content">
      <Navbar />

      <div className="relative overflow-hidden">
        <Glow color="cyan" className="left-[-8%] top-[-6%] h-[320px] w-[320px] opacity-35 sm:h-[460px] sm:w-[460px]" />
        <Glow color="purple" className="right-[-8%] top-[10%] h-[320px] w-[320px] opacity-40 sm:h-[460px] sm:w-[460px]" />

        <main className="relative mx-auto max-w-5xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#B8C0CC] transition-colors hover:text-[#38B6FF]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>

          {loading ? (
            <div className="mt-10 space-y-6" role="status" aria-label="Loading project">
              <Skeleton className="h-12 w-2/3" />
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="aspect-video w-full" />
            </div>
          ) : status !== 'ready' ? (
            <div className="py-24 text-center">
              <h1 className="font-heading text-3xl font-extrabold text-white">
                {status === 'notfound' ? 'Project not found' : 'Could not load project'}
              </h1>
              <Link
                to="/"
                className="mt-6 inline-flex h-11 items-center border border-white/40 px-6 text-sm font-medium text-white transition-colors hover:border-[#38B6FF] hover:text-[#38B6FF]"
              >
                Back to home
              </Link>
            </div>
          ) : (
            <article>
              <header className="mt-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#38B6FF]">
                    {project.category} · {project.year}
                  </p>
                  <h1 className="mt-4 font-heading text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-5xl">
                    {project.title}
                  </h1>
                  <div className="mt-5 h-1.5 w-32 bg-[#38B6FF]" />
                  <p className="mt-6 text-lg leading-relaxed text-[#B8C0CC]">{project.shortSummary}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 bg-[#38B6FF] px-6 text-sm font-bold text-[#07090D] transition-colors hover:bg-[#6CCBFF]"
                    >
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  )}
                  {project.gitHubUrl && (
                    <a
                      href={project.gitHubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 border border-white/40 px-6 text-sm font-medium text-white transition-colors hover:border-[#38B6FF] hover:text-[#38B6FF]"
                    >
                      <GithubIcon className="h-4 w-4" /> GitHub
                    </a>
                  )}
                </div>
              </header>

              {project.images.length > 0 && (
                <Reveal className="mt-12">
                  <div className="aspect-video w-full overflow-hidden border border-white/10 bg-[#0D1117]">
                    {activeImage && (
                      <img
                        src={getAssetUrl(activeImage.imageUrl)}
                        alt={project.title}
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </div>
                  {project.images.length > 1 && (
                    <ul className="mt-3 flex gap-3 overflow-x-auto pb-1">
                      {project.images.map((image) => (
                        <li key={image.id} className="shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveId(image.id)}
                            aria-label="Show image"
                            aria-pressed={image.id === activeId}
                            className={`block h-16 w-24 overflow-hidden border-2 transition-colors ${
                              image.id === activeId
                                ? 'border-[#38B6FF]'
                                : 'border-white/15 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img src={getAssetUrl(image.imageUrl)} alt="" className="h-full w-full object-cover object-top" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              )}

              <Reveal className="mt-16 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h2 className="font-heading text-xl font-bold text-white">Key Highlights</h2>
                  <ul className="mt-6 space-y-4">
                    {project.keyHighlights.map((point, i) => (
                      <li key={i} className="flex gap-4 leading-relaxed text-[#B8C0CC]">
                        <span className="mt-3 h-px w-5 shrink-0 bg-[#38B6FF]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-5">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-heading text-xl font-bold text-white">Tech Stack</h2>
                    <DotMatrix className="hidden opacity-70 sm:grid" />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/45 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:border-[#38B6FF] hover:text-[#38B6FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="mt-8 font-mono text-sm text-[#B8C0CC]">Year · {project.year}</p>
                </div>
              </Reveal>
            </article>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

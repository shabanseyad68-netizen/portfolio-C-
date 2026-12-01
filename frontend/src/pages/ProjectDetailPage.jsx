import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { fetchProject } from '../api/portfolioApi';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Skeleton from '../components/common/Skeleton';
import Reveal from '../components/common/Reveal';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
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
    <div className="min-h-screen bg-bg text-content">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>

        {loading ? (
          <div className="mt-10 space-y-6" role="status" aria-label="Loading project">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="aspect-[16/9] w-full" />
          </div>
        ) : status !== 'ready' ? (
          <div className="py-24 text-center">
            <h1 className="font-heading text-3xl font-bold">
              {status === 'notfound' ? 'Project not found' : 'Could not load project'}
            </h1>
            <Link to="/" className="mt-6 inline-block">
              <Button variant="secondary">Back to home</Button>
            </Link>
          </div>
        ) : (
          <article>
            <header className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {project.category} · {project.year}
                </p>
                <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tighter sm:text-5xl">{project.title}</h1>
                <p className="mt-4 text-lg leading-relaxed text-muted">{project.shortSummary}</p>
              </div>
              <div className="flex shrink-0 gap-3">
                {project.liveDemoUrl && (
                  <Button href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </Button>
                )}
                {project.gitHubUrl && (
                  <Button variant="secondary" href={project.gitHubUrl} target="_blank" rel="noopener noreferrer">
                    <GithubIcon className="h-4 w-4" /> GitHub
                  </Button>
                )}
              </div>
            </header>

            {project.images.length > 0 && (
              <Reveal className="mt-10">
                <div className="aspect-[16/9] w-full overflow-hidden border border-border bg-surface">
                  {activeImage && (
                    <img src={getAssetUrl(activeImage.imageUrl)} alt={project.title} className="h-full w-full object-contain" />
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
                            image.id === activeId ? 'border-accent' : 'border-border opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={getAssetUrl(image.imageUrl)} alt="" className="h-full w-full object-cover" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            )}

            <Reveal className="mt-14 grid gap-12 border-t border-border pt-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Key Highlights</h2>
                <ul className="mt-5 space-y-3">
                  {project.keyHighlights.map((point, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Tech Stack</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="muted">{tech}</Badge>
                  ))}
                </div>
                <p className="mt-6 font-mono text-sm text-muted">Year · {project.year}</p>
              </div>
            </Reveal>
          </article>
        )}
      </main>
      <Footer name="Shaban Sayed" />
    </div>
  );
}

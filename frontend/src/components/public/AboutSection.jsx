import { Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function AboutSection({ profile }) {
  const paragraphs = (profile.bio || '').split(/\n+/).filter(Boolean);

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <SectionHeading eyebrow="About" title="A little about me" />

      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="space-y-5 text-lg leading-relaxed text-content/90 md:col-span-8">
          {paragraphs.length ? paragraphs.map((p, i) => <p key={i}>{p}</p>) : <p className="text-muted">Bio coming soon.</p>}
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-4">
          <ul className="space-y-4 text-sm">
            {profile.location && (
              <li className="flex items-center gap-3 text-muted">
                <MapPin className="h-4 w-4 text-accent" />
                {profile.location}
              </li>
            )}
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-muted transition-colors hover:text-content">
                  <Mail className="h-4 w-4 text-accent" />
                  {profile.email}
                </a>
              </li>
            )}
            {profile.gitHubUrl && (
              <li>
                <a href={profile.gitHubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted transition-colors hover:text-content">
                  <GithubIcon className="h-4 w-4 text-accent" />
                  GitHub
                </a>
              </li>
            )}
            {profile.linkedInUrl && (
              <li>
                <a href={profile.linkedInUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted transition-colors hover:text-content">
                  <LinkedinIcon className="h-4 w-4 text-accent" />
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

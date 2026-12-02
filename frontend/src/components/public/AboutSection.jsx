import Reveal from '../common/Reveal';
import { DotMatrix, Glow, SectionHeading, SkillCapsule } from '../ui/Decorations';

const FALLBACK_BIO_PARAGRAPHS = [
  'I am a 3rd-year Computer Science student and Full-Stack .NET Developer currently completing the intensive DEPI Full-Stack .NET track. I specialize in building clean, scalable web applications with C#, ASP.NET Core (MVC & Web API), Entity Framework Core, LINQ, and SQL Server, applying SOLID principles, Repository, and Dependency Injection patterns.',
  'On the frontend, I craft modern, responsive interfaces using React, JavaScript (ES6+), and Tailwind CSS. I enjoy owning features end to end—from normalized database schemas and well-structured APIs to polished user experiences ready for production.',
];

function isPlaceholderBio(bio) {
  const trimmed = (bio || '').trim();
  return !trimmed || trimmed.length < 40 || /^welcome to my portfolio\.?$/i.test(trimmed);
}

export default function AboutSection({ profile, skills = [] }) {
  const apiParagraphs = (profile.bio || '').split(/\n+/).filter(Boolean);
  const paragraphs = isPlaceholderBio(profile.bio) ? FALLBACK_BIO_PARAGRAPHS : apiParagraphs;

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <Glow color="blue" className="left-[12%] top-[8%] h-[320px] w-[320px] opacity-45 sm:h-[440px] sm:w-[440px]" />
      <Glow color="purple" className="right-[22%] top-[-4%] h-[260px] w-[260px] opacity-40" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 md:grid-cols-12 lg:gap-16">
        {/* Portrait with overlapping DotMatrix above (z-20) and bottom-left Cyan glow */}
        <Reveal className="md:col-span-5">
          <div className="relative mx-auto w-full max-w-md pt-6 sm:pt-8">
            <Glow
              color="cyan"
              className="-bottom-12 -left-12 z-0 h-[240px] w-[240px] opacity-50 sm:h-[300px] sm:w-[300px]"
            />

            <div className="relative z-10 overflow-hidden border border-white/10 bg-[#0D1117]">
              <img
                src="/images/bio-portrait.jpg"
                alt={`${profile.fullName || 'Shaban Sayed'} biography portrait`}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top contrast-110"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#06B6D4]/25 to-transparent" />
            </div>

            <DotMatrix className="pointer-events-none absolute -right-4 top-0 z-20 sm:-right-8 sm:top-0" />
          </div>
        </Reveal>

        {/* Bio + skills */}
        <Reveal delay={0.1} className="md:col-span-7">
          <SectionHeading>My Biography</SectionHeading>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-[#B8C0CC]">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <h3 className="mt-10 font-heading text-xl font-bold text-white">Tech Stack &amp; Skills</h3>
          {skills.length ? (
            <ul className="mt-5 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <li key={skill.id}>
                  <SkillCapsule>{skill.name}</SkillCapsule>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-[#B8C0CC]">
              Skills will appear here once added from the dashboard.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

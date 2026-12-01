import Reveal from '../common/Reveal';
import { Glow, SectionHeading } from '../ui/Decorations';
import CertificatesGrid from './CertificatesSection';
import {
  EDUCATION_ITEMS,
  EDUCATION_NARRATIVE,
  EDUCATION_RANGE,
} from '../../data/resumeHighlights';

export default function EducationSection({ certificates = [] }) {
  return (
    <section id="education" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <Glow color="cyan" className="right-[-6%] top-[-6%] h-[300px] w-[300px] opacity-35 sm:h-[440px] sm:w-[440px]" />
      <Glow color="purple" className="bottom-[-8%] left-[-8%] h-[300px] w-[300px] opacity-40 sm:h-[420px] sm:w-[420px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <SectionHeading>Education</SectionHeading>
          <span className="text-outline text-5xl leading-none sm:text-6xl lg:text-8xl">
            {EDUCATION_RANGE}
          </span>
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="max-w-md text-base leading-relaxed text-[#B8C0CC]">{EDUCATION_NARRATIVE}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="space-y-7">
              {EDUCATION_ITEMS.map((item) => (
                <li key={item.title}>
                  <h3 className="font-heading text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-base text-[#B8C0CC]">{item.subtitle}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Full-width Certificates block underneath the 2-column Education grid */}
        <div className="mt-16 border-t border-white/10 pt-12">
          <CertificatesGrid certificates={certificates} />
        </div>
      </div>
    </section>
  );
}

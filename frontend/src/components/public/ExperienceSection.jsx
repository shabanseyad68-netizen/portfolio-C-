import Reveal from '../common/Reveal';
import { DoubleChevron, Glow, SectionHeading } from '../ui/Decorations';
import { EXPERIENCE_ITEMS, EXPERIENCE_RANGE } from '../../data/resumeHighlights';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <Glow color="cyan" className="bottom-[-6%] left-[10%] h-[300px] w-[300px] opacity-40 sm:h-[420px] sm:w-[420px]" />
      <Glow color="purple" className="bottom-[-10%] right-[-6%] h-[300px] w-[300px] opacity-45 sm:h-[440px] sm:w-[440px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <SectionHeading>Experience</SectionHeading>
          <span className="text-outline font-heading text-5xl font-extrabold leading-none sm:text-6xl lg:text-8xl">
            {EXPERIENCE_RANGE}
          </span>
        </Reveal>

        <ul className="mt-14 space-y-10 sm:space-y-12">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <Reveal
              key={item.organization}
              as="li"
              delay={index * 0.06}
              className="grid items-start gap-4 md:grid-cols-12 md:gap-8"
            >
              <div className="flex items-start gap-5 md:col-span-5">
                <DoubleChevron className="mt-1 h-9 w-9 shrink-0" />
                <div>
                  <h3 className="font-heading text-lg font-bold text-white sm:text-xl">{item.organization}</h3>
                  <p className="mt-1 text-base text-[#B8C0CC]">
                    {item.role} | {item.years}
                  </p>
                </div>
              </div>
              <p className="max-w-xl pl-14 text-base leading-relaxed text-[#B8C0CC] md:col-span-7 md:pl-0">
                {item.description}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

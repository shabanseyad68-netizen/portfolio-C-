import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

const CATEGORIES = ['Backend', 'Frontend', 'Database', 'Tools'];

export default function SkillsSection({ skills }) {
  const groups = CATEGORIES.map((category) => ({
    category,
    items: skills.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0);

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <SectionHeading eyebrow="Skills" title="Tools I work with" />

      {groups.length ? (
        <div className="divide-y divide-border border-y border-border">
          {groups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.05} className="grid gap-4 py-7 md:grid-cols-12">
              <h3 className="font-heading text-lg font-semibold md:col-span-3">{group.category}</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-9">
                {group.items.map((skill) => (
                  <li key={skill.id} className="font-mono text-sm text-muted">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">Skills will appear here once added from the dashboard.</p>
      )}
    </section>
  );
}

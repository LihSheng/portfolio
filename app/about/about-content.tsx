import publicProfile from '@/content/data/profile.public.json';
import { AvatarEgg } from '@/components/easter-eggs/AvatarEgg';
import { siteConfig } from '@/lib/site-config';
import type { ExperienceData, SkillCategory } from '@/types';

import skillsData from '@/content/data/skills.json';
import experienceData from '@/content/data/experience.json';

function yearOf(date: string): string {
  return date.split('-')[0];
}

function formatDateRange(startDate: string, endDate: string | null): string {
  const start = yearOf(startDate);
  const end = endDate ? yearOf(endDate) : 'now';
  return `${start} to ${end}`;
}

// Display label for each top-level group key in skills.json, in the order
// they should render. Groups are rendered directly from the JSON — no
// name-based routing of individual skills.
const SKILL_GROUP_LABELS: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend and data',
  cloud: 'Cloud and DevOps',
  testing: 'Testing and quality',
  ai: 'AI and agents',
  tools: 'Tools',
};

const SKILL_GROUP_ORDER = ['frontend', 'backend', 'cloud', 'testing', 'ai', 'tools'];

function names(items: { name: string }[]): string {
  return items.map((item) => item.name).join(', ');
}

export default function AboutContent() {
  const skills = skillsData as SkillCategory;
  const experience = experienceData as ExperienceData;

  const toolGroups: Array<{ label: string; value: string }> = SKILL_GROUP_ORDER.filter(
    (key) => (skills[key] || []).length > 0
  ).map((key) => ({
    label: SKILL_GROUP_LABELS[key] ?? key,
    value: names(skills[key] || []),
  }));

  return (
    <div className="flex flex-col">
      <section className="grid grid-cols-1 gap-6 py-20 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-8">
        <AvatarEgg size={96} priority />
        <div className="flex flex-col gap-5">
          <h1 className="font-serif text-4xl leading-[1.1]">About</h1>
          <p className="m-0 text-lg leading-relaxed text-ink">
            {publicProfile.bio}
          </p>
          <p className="m-0 text-lg leading-relaxed text-body-secondary">
            I enjoy turning business processes into reliable software: shipping product features,
            improving delivery, and removing repetitive operational work. Lately I have been treating
            agents as software systems: give them clear tools and context, then verify what they do.
          </p>
        </div>
      </section>

      <section className="flex flex-col">
        <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          Experience
        </h2>
        {experience.work.map((work, index) => (
          <div
            key={work.id}
            className={`grid grid-cols-1 gap-2 border-t border-hairline py-5 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-6 ${
              index === experience.work.length - 1 ? 'border-b' : ''
            }`}
          >
            <span className="font-mono text-[13px] text-muted sm:pt-0.5">
              {formatDateRange(work.startDate, work.endDate)}
            </span>
            <div className="flex flex-col gap-1.5">
              <span className="text-[17px] font-medium">
                {work.title}, {work.company}
              </span>
              <span className="text-sm text-muted">
                {work.location} · {work.type.replace('-', ' ')}
              </span>
              <span className="pt-1 text-[15px] leading-relaxed text-body-secondary">
                {work.description}
              </span>
              {work.workstreams?.map((stream) => (
                <div key={stream.name} className="flex flex-col gap-1.5 pt-3">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                    {stream.name}
                  </span>
                  <span className="text-[15px] leading-relaxed text-muted">
                    {stream.description}
                  </span>
                  <ul className="m-0 flex list-disc flex-col gap-1 pl-5 text-[15px] leading-relaxed text-body-secondary">
                    {stream.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col pt-[72px]">
        <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          Education
        </h2>
        {experience.education.map((edu, index) => (
          <div
            key={edu.id}
            className={`grid grid-cols-1 gap-2 border-t border-hairline py-[18px] sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-6 ${
              index === experience.education.length - 1 ? 'border-b' : ''
            }`}
          >
            <span className="font-mono text-[13px] text-muted sm:pt-0.5">
              {formatDateRange(edu.startDate, edu.endDate)}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-base font-medium">
                {edu.degree}, {edu.institution}
              </span>
              {edu.gpa && (
                <span className="text-sm text-muted">
                  {edu.achievements[0] ?? `CGPA ${edu.gpa}`}
                </span>
              )}
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col pt-[72px]">
        <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          Tools I use
        </h2>
        {toolGroups.map((group, index) => (
          <div
            key={group.label}
            className={`grid grid-cols-1 gap-1.5 border-t border-hairline py-3.5 text-[15px] leading-relaxed sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-6 ${
              index === toolGroups.length - 1 ? 'border-b' : ''
            }`}
          >
            <span className="text-muted">{group.label}</span>
            <span>{group.value}</span>
          </div>
        ))}
      </section>

      <section className="pt-[72px]">
        <p className="m-0 text-lg leading-relaxed text-body-secondary">
          If any of this is useful to you,{' '}
          <a href="/contact">write to me</a>,{' '}
          <a href="/Ng-Lih-Sheng-Resume.pdf">download my CV</a>, or find me on{' '}
          <a href={siteConfig.author.social.github}>GitHub</a> and{' '}
          <a href={siteConfig.author.social.linkedin}>LinkedIn</a>.
        </p>
      </section>
    </div>
  );
}

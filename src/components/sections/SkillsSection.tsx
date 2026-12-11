import { motion } from 'framer-motion';
import { Award, Cpu, Database, Layers, Wrench } from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS_INTRO,
  TECH_STACK_GROUPS,
} from '@/data/portfolioData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';

const techGroupIcons: Record<string, typeof Cpu> = {
  backend: Cpu,
  'frontend-mobile': Layers,
  databases: Database,
  'devops-design': Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-white/[0.06] bg-canvas-elevated/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities & Stack"
          title="Skills & Technical Mastery"
          description={SKILLS_INTRO}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Proficiency Categories */}
          <div className="space-y-6 lg:col-span-7">
            {SKILL_CATEGORIES.map((category, catIdx) => (
              <Reveal key={category.id} delay={0.05 * catIdx}>
                <div className="glass-panel rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col gap-1 border-b border-white/10 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {category.title}
                    </h3>
                    <p className="text-xs text-ink-muted">{category.subtitle}</p>
                  </div>

                  <div className="mt-5 space-y-5">
                    {category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="font-medium text-ink-secondary">
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                            {skill.level}%
                          </span>
                        </div>
                        <div
                          className="h-2 w-full overflow-hidden rounded-full bg-white/[0.07]"
                          role="progressbar"
                          aria-label={skill.name}
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-accent"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right: Experience Highlight + Categorized Primary Technologies */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/12 via-canvas-elevated to-canvas-elevated p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                      Hands-On Production Track Record
                    </p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-5xl font-extrabold tracking-tight text-ink">
                        6+
                      </span>
                      <span className="font-display text-xl font-semibold text-ink-secondary">
                        Years
                      </span>
                    </div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/15 text-accent">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>
                {/* Original copy with freelance wording:
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  Dedicated to mastering digital innovation, relational database design,
                  fintech integrations, and strategic problem-solving across enterprise
                  and freelance engagements.
                </p>
                */}
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  Dedicated to mastering digital innovation, relational database design,
                  fintech integrations, and strategic problem-solving across enterprise
                  software systems.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="glass-panel rounded-2xl p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold text-ink">
                  Primary Technologies
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Production stack across backend, frontend, mobile, databases, and DevOps
                </p>

                <div className="mt-6 space-y-5">
                  {TECH_STACK_GROUPS.map((group) => {
                    const Icon = techGroupIcons[group.id] ?? Cpu;
                    return (
                      <div key={group.id}>
                        <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                          <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          <span>{group.label}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-accent/35 hover:bg-accent/10 hover:text-ink"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Award, GraduationCap, Terminal } from 'lucide-react';
import { EDUCATION, SKILL_GROUPS } from '../data/portfolio';

export function EducationSkillsSection() {
  return (
    <section id="education" className="border-b border-ink/10 bg-parchment/55 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Education & Academic Record */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-pine">
              04 · Academic Foundation
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink">
              Education & Honors
            </h2>

            <div className="mt-7 rounded-2xl border border-ink/12 bg-paper p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-pine-soft text-pine">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-ink/15 bg-parchment px-3 py-1 font-mono text-xs font-medium text-ink">
                  GPA {EDUCATION.gpa}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-medium leading-snug text-ink">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1 text-sm font-medium text-stone">
                {EDUCATION.degree}
              </p>
              <p className="mt-1 font-mono text-xs text-stone">
                {EDUCATION.period} · {EDUCATION.location}
              </p>

              <div className="mt-6 border-t border-ink/10 pt-5">
                <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-pine">
                  <Award className="h-3.5 w-3.5" />
                  Achievements
                </p>
                <ul className="mt-3 space-y-2.5">
                  {EDUCATION.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pine" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Skills Matrix */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-pine">
              05 · Technical Toolkit
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink">
              Languages, Frameworks & Cloud
            </h2>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-ink/12 bg-paper p-5"
                >
                  <div className="flex items-center gap-2 border-b border-ink/10 pb-3">
                    <Terminal className="h-3.5 w-3.5 text-pine" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-ink/10 bg-parchment/70 px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

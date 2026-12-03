import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-ink/10 bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-pine">
              01 · Engineering Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Production systems & AI automation
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-stone">
            From intern to full-time Software Development Engineer at LetsTransport, shipping cost-saving messaging infrastructure, Gemini Vision verification, and logistics workflows.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {EXPERIENCES.map((exp, index) => (
            <article
              key={`${exp.role}-${exp.period}`}
              className="rounded-2xl border border-ink/12 bg-parchment/55 p-6 transition-colors hover:border-pine/30 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-pine-soft text-pine">
                      <Briefcase className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-pine">
                      {exp.company} · {exp.location}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-medium text-ink">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm text-stone">{exp.summary}</p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <span className="rounded-full border border-ink/15 bg-paper px-3.5 py-1 font-mono text-xs font-medium text-ink">
                    {exp.period}
                  </span>
                  {index === 0 && (
                    <span className="font-mono text-[11px] uppercase tracking-wider text-pine">
                      ● Current Role
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-md bg-pine-soft px-2.5 py-1 font-mono text-xs font-medium text-pine"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-3">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-pine" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-ink/10 pt-4">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ink/12 bg-paper px-3 py-1 font-mono text-[11px] text-stone"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

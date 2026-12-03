import { ArrowUpRight, Layers, Server } from 'lucide-react';
import { useState } from 'react';
import { FEATURED_PROJECT } from '../data/portfolio';

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const visiblePillars =
    activeTab === 'all'
      ? FEATURED_PROJECT.pillars
      : FEATURED_PROJECT.pillars.filter((pillar) => pillar.id === activeTab);

  return (
    <section id="projects" className="border-b border-ink/10 bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-pine">
              03 · Featured Engineering Project
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              {FEATURED_PROJECT.title}
            </h2>
          </div>

          <a
            href={FEATURED_PROJECT.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-parchment px-5 py-2.5 font-mono text-xs font-medium text-ink transition-colors hover:border-pine hover:bg-pine hover:text-paper"
          >
            View on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone sm:text-base">
          {FEATURED_PROJECT.subtitle}
        </p>

        {/* Architecture Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
              activeTab === 'all'
                ? 'bg-ink text-paper'
                : 'border border-ink/15 bg-parchment/70 text-stone hover:text-ink'
            }`}
          >
            All Layers
          </button>
          {FEATURED_PROJECT.pillars.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActiveTab(pillar.id)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                activeTab === pillar.id
                  ? 'bg-pine text-paper'
                  : 'border border-ink/15 bg-parchment/70 text-stone hover:text-ink'
              }`}
            >
              {pillar.label}
            </button>
          ))}
        </div>

        {/* Architecture Pillars Grid */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {visiblePillars.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col justify-between rounded-2xl border border-ink/12 bg-parchment/50 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-pine">
                    <Server className="h-3.5 w-3.5" />
                    {pillar.label}
                  </span>
                  <span className="rounded-md bg-pine-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-pine">
                    {pillar.metric}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-medium text-ink">
                  {pillar.title}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-stone"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pine" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Full Stack Chips */}
        <div className="mt-8 rounded-2xl border border-ink/10 bg-parchment/40 p-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-stone">
            <Layers className="h-3.5 w-3.5 text-pine" />
            System Stack & Tooling
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {FEATURED_PROJECT.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-ink/12 bg-paper px-3 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowDownRight, ArrowUpRight, BookOpen, Code2, Feather, MapPin } from 'lucide-react';
import { BOOK, HERO_METRICS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenReader: () => void;
}

export function Hero({ onOpenReader }: HeroProps) {
  return (
    <section id="top" className="paper-grid relative overflow-hidden border-b border-ink/10">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Narrative & Dual Identity */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pine/25 bg-pine-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-pine">
                <Code2 className="h-3 w-3" />
                Software Engineer · LetsTransport
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-crimson/25 bg-crimson-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-crimson">
                <Feather className="h-3 w-3" />
                Author · {BOOK.title}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-stone">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.55rem]">
              Building resilient systems{' '}
              <span className="italic text-pine">by day.</span>{' '}
              <span className="block sm:inline">
                Writing human thrillers{' '}
                <span className="italic text-crimson">by night.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone sm:text-lg">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 hover:bg-pine"
              >
                Explore Engineering Work
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenReader}
                className="inline-flex items-center gap-2 rounded-full border border-crimson/35 bg-paper px-6 py-3 text-sm font-semibold text-crimson transition-all hover:-translate-y-0.5 hover:border-crimson hover:bg-crimson-soft"
              >
                <BookOpen className="h-4 w-4" />
                Read Chapter 1
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs font-medium text-stone underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink"
              >
                github.com/shrey-007
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Dual-Life Showcase Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-ink/12 bg-parchment/90 p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-ink/10 pb-3.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                  Two Crafts · One City Thread
                </span>
                <span className="rounded-full bg-paper px-2.5 py-0.5 font-mono text-[11px] text-ink">
                  IIIT Jabalpur → Bengaluru
                </span>
              </div>

              <div className="mt-5 grid grid-cols-12 items-center gap-4">
                <a
                  href="#book"
                  className="group col-span-5 block overflow-hidden rounded-lg transition-transform hover:-translate-y-1"
                >
                  <img
                    src={BOOK.coverImage}
                    alt={`${BOOK.title} book cover`}
                    className="book-shadow aspect-[2/3] w-full rounded-lg object-cover"
                  />
                </a>

                <div className="col-span-7 space-y-3.5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson">
                      Debut Novel
                    </p>
                    <h2 className="mt-0.5 font-display text-xl font-semibold leading-snug text-ink">
                      {BOOK.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-stone">
                      {BOOK.hook}
                    </p>
                  </div>

                  <div className="rounded-xl border border-ink/10 bg-paper/80 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-pine">
                      Currently at LetsTransport
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink">
                      AI WhatsApp insurance bots with Gemini Vision & cloud messaging pipelines.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-ink/10 pt-8 lg:grid-cols-4">
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-ink/10 bg-paper/85 p-4 transition-colors hover:border-ink/20"
            >
              <div
                className={`font-display text-2xl font-semibold sm:text-3xl ${
                  item.accent === 'pine' ? 'text-pine' : 'text-crimson'
                }`}
              >
                {item.value}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-stone sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

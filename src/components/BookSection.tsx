import { BookOpen, ChevronDown, ChevronUp, Feather, MapPin, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { BOOK } from '../data/portfolio';

interface BookSectionProps {
  onOpenReader: () => void;
}

export function BookSection({ onOpenReader }: BookSectionProps) {
  const [showChapters, setShowChapters] = useState(false);

  return (
    <section
      id="book"
      className="relative overflow-hidden border-b border-ink/10 bg-parchment py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson">
              02 · Creative Writing & Literature
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              {BOOK.title}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-stone">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-crimson/25 bg-paper px-3 py-1 text-crimson">
              <Feather className="h-3 w-3" />
              {BOOK.wordCount}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-paper px-3 py-1">
              <MapPin className="h-3 w-3" />
              {BOOK.setting}
            </span>
          </div>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Book Cover Spread */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm rounded-2xl border border-ink/10 bg-paper p-5 sm:p-6">
              <img
                src={BOOK.coverImage}
                alt={`Cover of ${BOOK.title} by ${BOOK.author}`}
                className="book-shadow w-full rounded-lg object-cover"
              />
              <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
                <div>
                  <p className="font-display text-lg font-medium text-ink">
                    {BOOK.title}
                  </p>
                  <p className="font-mono text-xs text-stone">
                    By {BOOK.author} · {BOOK.genre}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Literary Synopsis & Interactive Reader */}
          <div className="space-y-6 lg:col-span-7">
            <blockquote className="border-l-2 border-crimson pl-5 font-display text-xl italic leading-relaxed text-ink sm:text-2xl">
              “{BOOK.hook}”
            </blockquote>

            <div className="space-y-4 text-[15px] leading-relaxed text-stone sm:text-base">
              {BOOK.synopsis.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="rounded-2xl border border-crimson/20 bg-paper p-5 sm:p-6">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-crimson">
                <Sparkles className="h-3.5 w-3.5" />
                Inside the Story
              </p>
              <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {BOOK.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-snug text-ink/90"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-ink/10 pt-3.5 font-display text-base italic text-stone">
                {BOOK.logline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenReader}
                className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 hover:bg-ink"
              >
                <BookOpen className="h-4 w-4" />
                Read Opening Excerpt (Chapter 1)
              </button>

              <button
                type="button"
                onClick={() => setShowChapters((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/35"
              >
                {showChapters ? 'Hide Chapter Index' : 'View Chapter Index'}
                {showChapters ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            {showChapters && (
              <div className="rounded-2xl border border-ink/12 bg-paper p-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone">
                  Manuscript Structure
                </p>
                <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                  {BOOK.chapters.map((chapter) => (
                    <li
                      key={chapter}
                      className="rounded-lg bg-parchment/70 px-3 py-2 text-xs font-medium text-ink"
                    >
                      {chapter}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BOOK } from '../data/portfolio';

interface BookReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookReaderModal({ isOpen, onClose }: BookReaderModalProps) {
  const [darkPaper, setDarkPaper] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-title"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl transition-colors ${
          darkPaper
            ? 'border-white/15 bg-[#1B1917] text-[#EDE7DC]'
            : 'border-ink/15 bg-paper text-ink'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div
          className={`flex items-center justify-between border-b px-5 py-4 sm:px-8 ${
            darkPaper ? 'border-white/10' : 'border-ink/10'
          }`}
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson">
              {BOOK.title} · Opening Excerpt
            </p>
            <h3 id="reader-title" className="font-display text-lg font-medium sm:text-xl">
              {BOOK.excerptTitle}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkPaper((prev) => !prev)}
              aria-label="Toggle reading theme"
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 font-mono text-xs transition-colors ${
                darkPaper
                  ? 'border-white/15 bg-white/5 text-[#EDE7DC] hover:bg-white/10'
                  : 'border-ink/15 bg-parchment text-ink hover:bg-vellum'
              }`}
            >
              {darkPaper ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{darkPaper ? 'Paper' : 'Night'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close excerpt reader"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                darkPaper
                  ? 'border-white/15 hover:bg-white/10'
                  : 'border-ink/15 hover:bg-parchment'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Prose Container */}
        <div className="overflow-y-auto px-6 py-7 sm:px-12 sm:py-10">
          <div className="mx-auto max-w-xl space-y-5 font-display text-[1.08rem] leading-[1.82] sm:text-[1.15rem]">
            {BOOK.excerptParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.88] first-letter:text-crimson'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div
            className={`mx-auto mt-10 max-w-xl rounded-xl border p-4 text-center font-mono text-xs ${
              darkPaper
                ? 'border-white/10 bg-white/5 text-[#B9B0A2]'
                : 'border-ink/10 bg-parchment text-stone'
            }`}
          >
            End of preview excerpt · Full manuscript spans {BOOK.wordCount} across 13 chapters.
          </div>
        </div>
      </div>
    </div>
  );
}

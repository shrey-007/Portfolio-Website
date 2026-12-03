import { BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onOpenReader: () => void;
}

const NAV_LINKS = [
  { href: '#experience', label: 'Work' },
  { href: '#book', label: 'The Book' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education & Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onOpenReader }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="group flex items-baseline gap-2.5">
          <span className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Shrey Saxena
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-stone sm:inline">
            SDE · Author
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenReader}
            className="inline-flex items-center gap-2 rounded-full border border-crimson/30 bg-crimson-soft/70 px-4 py-1.5 text-xs font-semibold text-crimson transition-all hover:border-crimson hover:bg-crimson hover:text-paper"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Read Chapter 1
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink/15 text-ink md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-ink/10 bg-paper px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-sm font-medium text-ink"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenReader();
              }}
              className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-crimson/30 bg-crimson-soft px-4 py-2 text-xs font-semibold text-crimson"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Read Chapter 1 Excerpt
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

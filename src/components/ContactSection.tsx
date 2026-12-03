import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="bg-ink py-16 text-paper sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D8A89D]">
              06 · Get In Touch
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-paper sm:text-5xl">
              Let’s build reliable software—or talk books and stories.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/75 sm:text-base">
              Open to engineering conversations, backend & AI architecture discussions, and reader notes or literary inquiries for{' '}
              <span className="italic text-paper">Am I a Good Mother?</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-3 font-mono text-xs font-medium text-paper transition-colors hover:border-paper hover:bg-paper/10"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#88D4B7]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-paper/15 bg-white/5 px-5 py-4 transition-colors hover:border-paper/35 hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#88D4B7]" />
                  <div>
                    <p className="text-sm font-medium text-paper">LinkedIn</p>
                    <p className="font-mono text-xs text-paper/65">shrey-saxena-a5aaa926b</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-paper/65" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-paper/15 bg-white/5 px-5 py-4 transition-colors hover:border-paper/35 hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#88D4B7]" />
                  <div>
                    <p className="text-sm font-medium text-paper">GitHub</p>
                    <p className="font-mono text-xs text-paper/65">github.com/shrey-007</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-paper/65" />
              </a>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center justify-between rounded-xl border border-paper/15 bg-white/5 px-5 py-4 transition-colors hover:border-paper/35 hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#D8A89D]" />
                  <div>
                    <p className="text-sm font-medium text-paper">Phone</p>
                    <p className="font-mono text-xs text-paper/65">{PROFILE.phone}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-paper/65" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-paper/15 pt-6 font-mono text-xs text-paper/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Shrey Saxena · Software Engineer & Author</p>
          <p>IIIT Jabalpur ’26 · Bengaluru, India</p>
        </div>
      </div>
    </section>
  );
}

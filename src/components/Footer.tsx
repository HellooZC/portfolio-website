import { profile } from '../data/profile'
import { Reveal } from './Reveal'

export function Footer() {
  const links = [
    { label: 'LinkedIn ↗', href: profile.linkedin, external: true },
    { label: 'GitHub ↗', href: profile.github, external: true },
    { label: 'Resume (PDF) ↓', href: profile.resumePdf, external: false },
  ]
  return (
    <footer id="contact" className="no-print">
      <div className="container-page py-[clamp(52px,5vw+32px,88px)]">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <h2 className="max-w-[18ch] font-mono text-[clamp(24px,2.4vw+14px,36px)] leading-tight font-bold text-balance">
              Hiring a frontend developer? Let’s talk.
            </h2>
            <div className="flex flex-col gap-3">
              <a
                href={profile.phoneHref}
                className="font-mono text-[clamp(18px,1vw+14px,22px)] text-ink transition-colors hover:text-accent-ink active:opacity-70"
              >
                {profile.phone}
              </a>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    {...(l.external ? { target: '_blank', rel: 'noopener' } : { download: '' })}
                    className="inline-flex min-h-10 items-center border-b border-transparent text-muted transition-colors duration-200 hover:border-accent hover:text-accent-ink active:opacity-70"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-14 font-mono text-xs text-muted">
          {profile.location} · © 2026 {profile.name} · Built with React, TypeScript and Tailwind CSS
        </p>
      </div>
    </footer>
  )
}

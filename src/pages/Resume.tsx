import type { ReactNode } from 'react'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

/** The printable resume. scripts/resume-pdf.mjs prints this page to the PDF the site links to. */
export function Resume() {
  useDocumentTitle('Resume')
  const contacts = [
    { label: profile.location },
    { label: profile.phone, href: profile.phoneHref },
    { label: 'helloozc.github.io/portfolio-website', href: profile.site },
    { label: 'linkedin.com/in/zong-chun-ho-797648284', href: profile.linkedin },
    { label: 'github.com/HellooZC', href: profile.github },
  ]

  return (
    <div className="resume-page section print:p-0!">
      <div className="container-page print:max-w-none print:p-0!">
        <Reveal className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Resume</p>
            <h1 className="h-section mt-1.5">The one-page version, give or take</h1>
          </div>
          <div className="flex gap-3">
            <a href={profile.resumePdf} download className="btn btn-solid">
              Download PDF ↓
            </a>
            <button type="button" onClick={() => window.print()} className="btn btn-line cursor-pointer">
              Print
            </button>
          </div>
        </Reveal>

        <Reveal index={1}>
          <div className="paper rounded-lg bg-white px-[clamp(20px,5vw,56px)] py-[clamp(24px,4vw,52px)] text-[13.5px] leading-normal text-[#1f2328] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] print:rounded-none print:p-0 print:shadow-none">
            <header className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3 border-b-2 border-[#1f2328] pb-4">
              <div>
                <h2 className="font-mono text-[26px] leading-tight font-bold tracking-tight">{profile.name}</h2>
                <p className="mt-0.5 font-semibold text-[#965616]">{profile.title}</p>
              </div>
              <ul className="text-[12.5px] leading-relaxed sm:text-right">
                {contacts.map((c) => (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className="underline decoration-[#1f2328]/25 underline-offset-2 hover:decoration-[#965616]">
                        {c.label}
                      </a>
                    ) : (
                      c.label
                    )}
                  </li>
                ))}
              </ul>
            </header>

            <Part title="Summary">
              <p>{profile.summary}</p>
            </Part>

            <Part title="Skills">
              <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-[150px_1fr]">
                {profile.skills.map((s) => (
                  <div key={s.group} className="contents">
                    <dt className="font-semibold">{s.group}</dt>
                    <dd className="mb-1 sm:mb-0">{s.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </Part>

            <Part title="Experience">
              <div className="space-y-4 print:space-y-3">
                {profile.experience.map((job) => (
                  <div key={job.org + job.period}>
                    <div className="flex break-after-avoid flex-wrap items-baseline justify-between gap-x-4">
                      <h4 className="font-bold">
                        {job.role} · <span className="font-semibold">{job.org}</span>
                      </h4>
                      <span className="text-[12px] text-[#5c6570]">{job.period}</span>
                    </div>
                    {job.groups.map((g) => (
                      <div key={g.title} className="mt-1.5">
                        <p className="break-after-avoid text-[12.5px] font-semibold text-[#965616]">
                          {g.title} · <span className="font-normal">{g.stack}</span>
                        </p>
                        <Bullets items={g.bullets} />
                      </div>
                    ))}
                    {job.bullets.length > 0 && <Bullets items={job.bullets} />}
                  </div>
                ))}
              </div>
            </Part>

            <Part title="Personal projects">
              <ul className="space-y-1.5">
                <li>
                  <span className="font-semibold">Volleyball tactics board</span> · Scoring with automatic rotation, formations for every
                  rotation and drawn movement lines, synced across devices. React 19, TypeScript, Tailwind CSS v4, Firebase.
                </li>
                {profile.sideProjects.map((p) => (
                  <li key={p.title}>
                    <span className="font-semibold">{p.title}</span> · {p.text}
                  </li>
                ))}
              </ul>
            </Part>

            <Part title="Education">
              <ul className="space-y-1">
                {profile.education.map((e) => (
                  <li key={e.school} className="flex flex-wrap justify-between gap-x-4">
                    <span>
                      <span className="font-semibold">{e.school}</span> · {e.detail}
                    </span>
                    <span className="text-[12px] text-[#5c6570]">{e.period}</span>
                  </li>
                ))}
              </ul>
            </Part>

            <Part title="Activities">
              <Bullets items={profile.activities} />
            </Part>
          </div>
        </Reveal>
      </div>
    </div>
  )
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-5 print:mt-4">
      <h3 className="mb-2 break-after-avoid font-mono text-[11.5px] font-bold tracking-[0.14em] text-[#965616] uppercase">{title}</h3>
      {children}
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-4.5 marker:text-[#965616]">
      {items.map((b) => (
        <li key={b} className="break-inside-avoid">{b}</li>
      ))}
    </ul>
  )
}

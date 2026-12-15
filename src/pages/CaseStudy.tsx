import { Link, useParams } from 'react-router'
import { BrowserFrame, PhoneFrame } from '../components/Frames'
import { ProjectVisual } from '../components/ProjectVisual'
import { Reveal } from '../components/Reveal'
import { Stack } from '../components/Stack'
import { findProject, projects } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { NotFound } from './NotFound'

export function CaseStudy() {
  const { slug } = useParams()
  const project = findProject(slug)
  useDocumentTitle(project?.title ?? 'Not found')
  if (!project) return <NotFound />

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Team', value: project.team },
    { label: 'When', value: project.period },
    { label: 'Platforms', value: project.platforms },
  ]

  return (
    <article>
      <header className="section pb-0!">
        <div className="container-page">
          <Reveal>
            <Link to={{ pathname: '/', hash: 'work' }} viewTransition className="link-arrow">
              ← All work
            </Link>
          </Reveal>
          <Reveal index={1}>
            <p className="eyebrow mt-8">
              Case study · {project.kicker}
            </p>
            <h1 className="mt-3 font-mono text-[clamp(30px,3vw+18px,52px)] leading-[1.08] font-bold text-balance">{project.title}</h1>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-5 max-w-[60ch] text-[clamp(16px,0.4vw+14px,19px)] text-muted">{project.tagline}</p>
          </Reveal>
          <Reveal index={3}>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-hair py-6 md:grid-cols-4">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[11.5px] tracking-[0.08em] text-muted uppercase">{m.label}</dt>
                  <dd className="mt-1 text-[14.5px]">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal index={4} className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Stack items={project.stack} label="Stack" />
            {project.links.length > 0 && (
              <div className="flex gap-3">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="btn btn-line">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </Reveal>
          <Reveal index={4} className="mt-12 rounded-t-xl border border-b-0 border-hair bg-surface-2 px-[6%] pt-[5%]">
            <ProjectVisual project={project} eager size="hero" />
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="container-page grid gap-12 md:grid-cols-[220px_1fr]">
          <Reveal>
            <h2 className="h-section">What I built</h2>
          </Reveal>
          <ul className="space-y-4">
            {project.built.map((item, i) => (
              <li key={item}>
                <Reveal index={i} className="flex max-w-[68ch] gap-3.5 text-[15.5px]">
                  <span className="mt-[0.6em] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                  <span>{item}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {project.story && (
        <section className="section">
          <div className="container-page grid gap-12 md:grid-cols-[220px_1fr]">
            <Reveal>
              <p className="eyebrow">The interesting part</p>
            </Reveal>
            <div className="max-w-[68ch]">
              <Reveal>
                <h2 className="h-section">{project.story.title}</h2>
              </Reveal>
              {project.story.paragraphs.map((p, i) => (
                <Reveal key={p} index={i}>
                  <p className="mt-5 text-[15.5px] text-muted">{p}</p>
                </Reveal>
              ))}
              {project.story.steps && (
                <ol className="mt-7 space-y-3">
                  {project.story.steps.map((step, i) => (
                    <li key={step}>
                      <Reveal index={i} className="flex gap-4 rounded-lg border border-hair bg-surface p-4 text-[15px]">
                        <span className="font-mono text-sm font-bold text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                        <span>{step}</span>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              )}
              {project.story.outro && (
                <Reveal>
                  <p className="mt-7 text-[15.5px]">{project.story.outro}</p>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {project.gallery.length > 0 && (
        <section className="section">
          <div className="container-page space-y-10">
            {project.gallery.map(({ shot, caption }) => (
              <Reveal key={shot.src}>
                {shot.kind === 'desktop' ? (
                  <BrowserFrame shot={shot} />
                ) : (
                  <div className="mx-auto w-[min(60%,280px)]">
                    <PhoneFrame shot={shot} />
                  </div>
                )}
                <p className="mt-3 text-center text-sm text-muted">{caption}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {next && (
        <section className="section">
          <div className="container-page">
            <Reveal>
              <Link
                to={`/work/${next.slug}`}
                viewTransition
                className="group flex flex-wrap items-baseline justify-between gap-4 rounded-lg border border-hair p-[clamp(20px,2vw+10px,32px)] transition-colors duration-300 hover:border-accent/50 hover:bg-surface active:scale-[0.99]"
              >
                <span className="eyebrow">Next case study</span>
                <span className="font-mono text-[clamp(18px,1vw+14px,24px)] font-bold transition-colors group-hover:text-accent-ink">
                  {next.title} →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>
      )}
    </article>
  )
}

import { Link } from 'react-router'
import { ChatIllustration } from '../components/ChatIllustration'
import { PhoneFrame } from '../components/Frames'
import { ProjectVisual } from '../components/ProjectVisual'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { Stack } from '../components/Stack'
import { profile } from '../data/profile'
import { findProject, projects } from '../data/projects'
import { useTypewriter } from '../hooks/motion'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Work />
      <About />
      <ExperienceSection />
      <Skills />
    </>
  )
}

function Hero() {
  const typed = useTypewriter(profile.typed)
  const trading = findProject('trading-platform')?.cover.find((s) => s.kind === 'mobile')
  const market = findProject('web3-marketplace')?.cover[0]

  return (
    <header className="section overflow-hidden">
      <div className="container-page grid items-center gap-x-10 gap-y-12 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="eyebrow">
              {profile.title} · {profile.location}
            </p>
          </Reveal>
          <Reveal index={1}>
            <h1 className="mt-4 font-mono text-[clamp(36px,4vw+20px,64px)] leading-[1.05] font-bold tracking-tight">{profile.name}</h1>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-5 min-h-[1.6em] font-mono text-[clamp(15px,0.6vw+13px,19px)] text-muted">
              <span className="sr-only">I build {profile.typed.join(', ')}</span>
              <span aria-hidden="true">
                I build {typed}
                <span className="caret ml-0.5 inline-block h-[1.1em] w-px translate-y-[0.2em] bg-accent" />
              </span>
            </p>
          </Reveal>
          <Reveal index={3}>
            <p className="mt-6 max-w-[58ch] text-[clamp(15px,0.3vw+14px,17px)] text-muted">{profile.lede}</p>
          </Reveal>
          <Reveal index={4}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-solid">
                View work
              </a>
              <a href={profile.resumePdf} download className="btn btn-line">
                Resume (PDF) ↓
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener" className="btn btn-line">
                LinkedIn ↗
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal index={2} className="mx-auto w-full max-w-[460px]">
          <div className="relative flex items-center justify-center py-4" aria-hidden="true">
            {trading && (
              <div className="w-[33%] -rotate-6 translate-x-[14%] translate-y-[6%] opacity-90">
                <PhoneFrame shot={trading} eager />
              </div>
            )}
            <div className="relative z-10 w-[38%]">
              <PhoneFrame>
                <ChatIllustration />
              </PhoneFrame>
            </div>
            {market && (
              <div className="w-[33%] rotate-6 -translate-x-[14%] translate-y-[6%] opacity-90">
                <PhoneFrame shot={market} eager />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </header>
  )
}

function Work() {
  return (
    <section id="work" className="section">
      <div className="container-page">
        <SectionHead index="01" label="Work" title="Selected work" path="/work" />
        <ul className="grid gap-[clamp(16px,1.5vw+8px,24px)] md:grid-cols-2">
          {projects.map((project, i) => {
            // An odd last card spans both columns instead of leaving a hole.
            const wide = i === projects.length - 1 && projects.length % 2 === 1
            return (
            <li key={project.slug} className={wide ? 'md:col-span-2' : ''}>
              <Reveal index={i % 2} className="h-full">
                <Link
                  to={`/work/${project.slug}`}
                  aria-label={`${project.title}: read the case study`}
                  viewTransition
                  className={`group flex h-full flex-col overflow-hidden rounded-lg border border-hair bg-surface transition-[transform,background-color,border-color] duration-300 hover:border-accent/50 hover:bg-surface-2 active:scale-[0.99] ${wide ? 'md:grid md:grid-cols-[1.15fr_1fr]' : ''}`}
                >
                  <div className={`flex aspect-[16/11] items-center justify-center overflow-hidden bg-surface-2 px-[7%] pt-[6%] ${wide ? 'md:aspect-auto md:h-full md:min-h-[320px]' : ''}`}>
                    <div className="w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <ProjectVisual project={project} />
                    </div>
                  </div>
                  <div className={`flex flex-1 flex-col gap-3 p-[clamp(18px,1.5vw+10px,26px)] ${wide ? 'md:justify-center' : ''}`}>
                    <div className="flex items-center justify-between gap-3 font-mono text-[11.5px] text-muted">
                      <span>{project.period}</span>
                      <span className={project.personal ? 'text-accent-ink' : 'text-cool'}>{project.kicker}</span>
                    </div>
                    <h3 className="text-lg leading-snug font-bold transition-colors duration-300 group-hover:text-accent-ink">{project.title}</h3>
                    <p className={`text-[14.5px] text-muted ${wide ? '' : 'flex-1'}`}>{project.tagline}</p>
                    <Stack items={project.stack.slice(0, 4)} label={`${project.title} stack`} />
                    <span className="link-arrow mt-1 self-start">Read case study →</span>
                  </div>
                </Link>
              </Reveal>
            </li>
            )
          })}
        </ul>

        <Reveal className="mt-12">
          <h3 className="font-mono text-xs tracking-[0.08em] text-muted uppercase">Also built</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {profile.sideProjects.map((p) => (
              <li key={p.title} className="rounded-lg border border-hair p-5">
                <p className="font-semibold">{p.title}</p>
                <p className="mt-1.5 text-sm text-muted">{p.text}</p>
                <p className="mt-3 font-mono text-[11.5px] text-muted">{p.stack}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <SectionHead index="02" label="About" title="From Figma to the real device" path="/about" />
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <Reveal className="space-y-4 text-[15.5px] text-muted">
            {profile.about.map((p) => (
              <p key={p} className="max-w-[60ch]">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal index={1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hair bg-hair">
              {profile.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse bg-surface p-[clamp(16px,1vw+10px,22px)]">
                  <dt className="mt-1 text-xs text-muted">{s.label}</dt>
                  <dd className="font-mono text-[clamp(24px,1vw+18px,30px)] font-bold text-accent-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container-page">
        <SectionHead index="03" label="Experience" title="Where I’ve worked" path="/experience" />
        <ol>
          {profile.experience.map((job, i) => (
            <li key={job.org + job.period}>
              <Reveal index={i} className="grid gap-x-6 gap-y-1.5 border-t border-hair py-6 sm:grid-cols-[170px_1fr]">
                <p className="pt-0.5 font-mono text-xs text-muted">{job.period}</p>
                <div>
                  <h3 className="font-bold">{job.role}</h3>
                  <p className="text-sm text-accent-ink">{job.org}</p>
                  <p className="mt-2.5 max-w-[64ch] text-[14.5px] text-muted">{job.summary}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-4">
          <Link to="/resume" viewTransition className="link-arrow">
            Full resume →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <SectionHead index="04" label="Skills" title="What I work with" path="/skills" />
        <div className="grid gap-8 md:grid-cols-3">
          {profile.skills.map((group, i) => (
            <Reveal key={group.group} index={i}>
              <h3 className="mb-3.5 font-mono text-xs tracking-[0.08em] text-muted uppercase">{group.group}</h3>
              <Stack items={group.items} label={group.group} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

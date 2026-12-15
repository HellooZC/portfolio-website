import { Link, useLocation } from 'react-router'
import { useActiveSection } from '../hooks/motion'

const sections = [
  { id: 'work', label: 'Work', compact: true },
  { id: 'about', label: 'About', compact: false },
  { id: 'experience', label: 'Experience', compact: false },
]
const sectionIds = [...sections.map((s) => s.id), 'contact']

const linkBase =
  'relative py-2 text-muted transition-colors duration-200 hover:text-ink active:opacity-70 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300'
const linkActive = 'text-ink after:scale-x-100'

export function Nav() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const activeSection = useActiveSection(sectionIds, onHome)

  const current = (id: string) => {
    if (id === 'work' && pathname.startsWith('/work/')) return true
    return onHome && activeSection === id
  }

  const sectionLink = (id: string, label: string, className: string) => {
    const isCurrent = current(id)
    const cls = `${linkBase} ${isCurrent ? linkActive : ''} ${className}`
    const aria = isCurrent ? (onHome ? 'location' : 'page') : undefined
    return onHome ? (
      <a key={id} href={`#${id}`} className={cls} aria-current={aria}>
        {label}
      </a>
    ) : (
      <Link key={id} to={{ pathname: '/', hash: id }} className={cls} aria-current={aria} viewTransition>
        {label}
      </Link>
    )
  }

  const onResume = pathname === '/resume'

  return (
    <nav className="site-nav no-print sticky top-0 z-30 border-b border-hair bg-bg/80 backdrop-blur-md" aria-label="Main">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="Ho Zong Chun, home" className="font-mono text-sm font-semibold tracking-wide transition-opacity hover:opacity-80 active:opacity-60" viewTransition>
          zc<span className="text-accent">_</span>chun
        </Link>
        <div className="flex items-center gap-[clamp(14px,2.4vw,28px)] text-[13.5px]">
          {sections.map((s) => sectionLink(s.id, s.label, s.compact ? '' : 'max-sm:hidden'))}
          <Link
            to="/resume"
            className={`${linkBase} ${onResume ? linkActive : ''}`}
            aria-current={onResume ? 'page' : undefined}
            viewTransition
          >
            Resume
          </Link>
          <a href="#contact" className={`${linkBase} ${onHome && activeSection === 'contact' ? linkActive : ''}`}>
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}

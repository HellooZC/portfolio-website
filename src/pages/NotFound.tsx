import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Not found')
  return (
    <section className="section">
      <div className="container-page">
        <p className="eyebrow">404</p>
        <h1 className="h-section mt-3">This page doesn’t exist.</h1>
        <p className="mt-4 text-muted">The link may be old. The work and the resume are a click away.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" viewTransition className="btn btn-solid">
            Go to the home page
          </Link>
          <Link to="/resume" viewTransition className="btn btn-line">
            Resume
          </Link>
        </div>
      </div>
    </section>
  )
}

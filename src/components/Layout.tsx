import { Outlet, ScrollRestoration } from 'react-router'
import { Footer } from './Footer'
import { Nav } from './Nav'

export function Layout() {
  return (
    <>
      <a
        href="#main"
        className="no-print sr-only z-50 rounded bg-accent px-4 py-2 font-semibold text-[#171308] focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}

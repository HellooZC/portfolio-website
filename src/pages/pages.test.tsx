import { render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { projects } from '../data/projects'
import { routes } from '../router'

const renderAt = (path: string) => render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)

describe('pages', () => {
  it('home links to every case study', () => {
    renderAt('/')
    const work = screen.getByRole('heading', { name: 'Selected work' }).closest('section')
    expect(work).not.toBeNull()
    for (const p of projects) {
      expect(within(work as HTMLElement).getByRole('link', { name: new RegExp(p.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) })).toHaveProperty(
        'href',
        expect.stringContaining(`/work/${p.slug}`),
      )
    }
  })

  it.each(projects.map((p) => [p.slug, p.title]))('case study %s renders its title', (slug, title) => {
    renderAt(`/work/${slug}`)
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'What I built' })).toBeTruthy()
  })

  it('unknown case study shows the 404 page', () => {
    renderAt('/work/nope')
    expect(screen.getByRole('heading', { name: 'This page doesn’t exist.' })).toBeTruthy()
  })

  it('resume lists every job', () => {
    renderAt('/resume')
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeTruthy()
    expect(screen.getAllByText(/Core System Technologies/).length).toBeGreaterThan(0)
  })
})

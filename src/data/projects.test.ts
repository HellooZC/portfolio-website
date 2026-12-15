import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { projects } from './projects'

// Vitest runs from the project root.
const publicDir = resolve(process.cwd(), 'public')

describe('projects', () => {
  it('have unique slugs', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('only point at screenshots that exist in public/', () => {
    const shots = projects.flatMap((p) => [...p.cover, ...p.gallery.map((g) => g.shot)])
    for (const shot of shots) {
      const file = shot.src.replace(import.meta.env.BASE_URL, '')
      expect(existsSync(resolve(publicDir, file)), file).toBe(true)
      expect(shot.alt.length).toBeGreaterThan(10)
    }
  })
})

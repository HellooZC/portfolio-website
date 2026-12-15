import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom has no scrolling; React Router's ScrollRestoration calls it on every render.
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo

afterEach(cleanup)

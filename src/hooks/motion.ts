import { useEffect, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Types each word out and deletes it again; shows the last word at once when motion is reduced. */
export function useTypewriter(words: string[]) {
  const [reduced] = useState(prefersReducedMotion)
  const [text, setText] = useState(() => (reduced ? (words.at(-1) ?? '') : ''))

  useEffect(() => {
    if (reduced || words.length === 0) return
    let word = 0
    let chars = 0
    let deleting = false
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const current = words[word % words.length] ?? ''
      if (!deleting && chars === current.length) {
        deleting = true
        timer = setTimeout(tick, 1400)
        return
      }
      if (deleting && chars === 0) {
        deleting = false
        word += 1
        timer = setTimeout(tick, 300)
        return
      }
      chars += deleting ? -1 : 1
      setText(current.slice(0, chars))
      timer = setTimeout(tick, deleting ? 35 : 65)
    }

    timer = setTimeout(tick, 400)
    return () => clearTimeout(timer)
  }, [reduced, words])

  return text
}

/** The id of the section nearest the top of the viewport, for the nav's current-section marker. */
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled || !('IntersectionObserver' in window)) return
    const visible = new Map<string, boolean>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting)
        setActive(ids.find((id) => visible.get(id)) ?? null)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids, enabled])

  return enabled ? active : null
}

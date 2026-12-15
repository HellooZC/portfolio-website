import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { prefersReducedMotion } from '../hooks/motion'

const canAnimate = () => typeof window !== 'undefined' && 'IntersectionObserver' in window && !prefersReducedMotion()

type Props = {
  children: ReactNode
  /** position in its group; each step waits another 0.1s */
  index?: number
  className?: string
}

/** Fades its children up once 5% of them is on screen. */
export function Reveal({ children, index = 0, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(() => !canAnimate())

  useEffect(() => {
    const el = ref.current
    if (shown || !el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shown])

  const style = { '--reveal-delay': `${Math.min(index, 6) * 0.1}s` } as CSSProperties
  return (
    <div ref={ref} className={`reveal ${shown ? 'is-in' : ''} ${className}`} style={style}>
      {children}
    </div>
  )
}

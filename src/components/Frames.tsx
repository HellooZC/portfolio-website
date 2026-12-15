import type { ReactNode } from 'react'
import type { Shot } from '../data/types'

type ImgProps = { shot: Shot; eager?: boolean }

function ShotImg({ shot, eager }: ImgProps) {
  return (
    <img
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className="block h-full w-full object-cover object-top"
    />
  )
}

/** A browser window around a 16:10 desktop capture, or around any children (a coded illustration). */
export function BrowserFrame({ shot, eager, children }: Partial<ImgProps> & { children?: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-hair bg-surface shadow-[0_20px_50px_-20px_rgb(0_0_0/0.55)]">
      <div className="flex h-6 items-center gap-1.5 border-b border-hair px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-muted/40" />
        <span className="size-2 rounded-full bg-muted/40" />
        <span className="size-2 rounded-full bg-muted/40" />
      </div>
      <div className="aspect-[16/10]">{shot ? <ShotImg shot={shot} eager={eager} /> : children}</div>
    </figure>
  )
}

/** A phone bezel around a 390pt-wide capture, or around any children (the coded illustration). */
export function PhoneFrame({ shot, eager, children, className = '' }: Partial<ImgProps> & { children?: ReactNode; className?: string }) {
  return (
    <figure
      className={`aspect-[780/1688] overflow-hidden rounded-[22px] border-[5px] border-bezel bg-bezel shadow-[0_24px_50px_-18px_rgb(0_0_0/0.6)] ${className}`}
    >
      <div className="h-full overflow-hidden rounded-[17px] bg-surface">{shot ? <ShotImg shot={shot} eager={eager} /> : children}</div>
    </figure>
  )
}

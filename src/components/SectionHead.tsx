import { Reveal } from './Reveal'

type Props = { index: string; label: string; title: string; path: string }

export function SectionHead({ index, label, title, path }: Props) {
  return (
    <Reveal className="mb-[clamp(28px,2vw+16px,40px)] flex items-baseline justify-between gap-4">
      <div>
        <p className="eyebrow">
          {index} · {label}
        </p>
        <h2 className="h-section mt-1.5">{title}</h2>
      </div>
      <span className="font-mono text-xs text-muted max-sm:hidden" aria-hidden="true">
        {path}
      </span>
    </Reveal>
  )
}

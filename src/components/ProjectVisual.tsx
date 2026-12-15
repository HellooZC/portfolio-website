import type { Project } from '../data/types'
import { ChatIllustration } from './ChatIllustration'
import { BrowserFrame, PhoneFrame } from './Frames'
import { GanttIllustration } from './GanttIllustration'

type Props = { project: Project; eager?: boolean; size?: 'card' | 'hero' }

/** Lays out a project's cover shots: a browser window, phones, or both overlapping. */
export function ProjectVisual({ project, eager, size = 'card' }: Props) {
  const desktop = project.cover.find((s) => s.kind === 'desktop')
  const phones = project.cover.filter((s) => s.kind === 'mobile')
  const phoneWidth = size === 'hero' ? 'w-[clamp(120px,22%,220px)]' : 'w-[24%]'

  if (!desktop && phones.length === 0 && project.illustration === 'gantt') {
    return (
      <div className="pb-[6%]">
        <BrowserFrame>
          <GanttIllustration />
        </BrowserFrame>
      </div>
    )
  }

  if (desktop) {
    return (
      <div className="relative pr-[8%] pb-[6%]">
        <BrowserFrame shot={desktop} eager={eager} />
        {phones[0] && (
          <div className={`absolute right-0 bottom-0 ${phoneWidth}`}>
            <PhoneFrame shot={phones[0]} eager={eager} />
          </div>
        )}
      </div>
    )
  }

  const phoneClass = size === 'hero' ? 'w-[min(42%,240px)]' : 'w-[34%]'
  return (
    <div className="flex items-center justify-center gap-[5%] py-[3%]">
      {phones.length > 0 ? (
        phones.map((shot) => (
          <div key={shot.src} className={phoneClass}>
            <PhoneFrame shot={shot} eager={eager} />
          </div>
        ))
      ) : (
        <div className={phoneClass}>
          <PhoneFrame>
            <ChatIllustration />
          </PhoneFrame>
        </div>
      )}
    </div>
  )
}

/**
 * A generic one-year audit schedule drawn in HTML, standing in for the Audit
 * module, whose screens run on a private API. It is not a copy of that screen.
 *
 * Sizes are in em with the root font size tied to the frame's width
 * (1.25cqw = 10px on an 800px-wide window), so it scales like a picture.
 */
const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']

const tones = {
  done: 'bg-[#3f8f6b]',
  progress: 'bg-[#e3a15a]',
  review: 'bg-[#7fa1bd]',
  planned: 'bg-[#c9ced6]',
} as const

type Bar = { start: number; length: number; tone: keyof typeof tones }

const areas: { name: string; bars: Bar[] }[] = [
  { name: 'Flight operations', bars: [{ start: 0.5, length: 1.5, tone: 'done' }, { start: 6, length: 1.2, tone: 'done' }] },
  { name: 'Maintenance', bars: [{ start: 2, length: 2, tone: 'done' }, { start: 9, length: 1.5, tone: 'planned' }] },
  { name: 'Ground handling', bars: [{ start: 4, length: 1, tone: 'done' }, { start: 10.5, length: 1, tone: 'review' }] },
  { name: 'Training', bars: [{ start: 3, length: 1.3, tone: 'done' }, { start: 8.2, length: 1.8, tone: 'progress' }] },
  { name: 'Quality system', bars: [{ start: 5, length: 2.5, tone: 'done' }] },
  { name: 'Suppliers', bars: [{ start: 7.5, length: 1, tone: 'review' }, { start: 11, length: 0.8, tone: 'planned' }] },
  { name: 'Safety management', bars: [{ start: 1, length: 1, tone: 'done' }, { start: 9.8, length: 1.4, tone: 'progress' }] },
]

export function GanttIllustration() {
  return (
    <div className="h-full [container-type:inline-size]">
      <div
        className="flex h-full flex-col bg-[#f6f7f9] text-[1.25cqw] leading-snug text-[#1d2025]"
        role="img"
        aria-label="Illustration of a one-year audit schedule as a Gantt chart, with audits grouped by area and coloured by status"
      >
        <div className="flex items-center justify-between border-b border-black/5 bg-white px-[2.4em] py-[1.4em]">
          <div className="text-[1.5em] font-semibold">Audit schedule</div>
          <div className="flex items-center gap-[1em] text-[1.1em] text-black/55">
            <span className="rounded-[0.4em] border border-black/10 px-[0.6em]">‹</span>
            <span className="font-semibold text-[#1d2025]">2026</span>
            <span className="rounded-[0.4em] border border-black/10 px-[0.6em]">›</span>
          </div>
        </div>

        <div className="m-[2em] flex flex-1 flex-col rounded-[0.8em] border border-black/5 bg-white">
          <div className="grid grid-cols-[18em_1fr] border-b border-black/5 text-[1em] font-semibold text-black/45">
            <div className="px-[1.4em] py-[0.9em]">Audit area</div>
            <div className="grid grid-cols-12">
              {months.map((m, i) => (
                <div key={i} className="border-l border-black/5 py-[0.9em] text-center">
                  {m}
                </div>
              ))}
            </div>
          </div>

          {areas.map((area) => (
            <div key={area.name} className="grid flex-1 grid-cols-[18em_1fr] border-b border-black/5 last:border-b-0">
              <div className="flex items-center px-[1.4em] text-[1.1em]">{area.name}</div>
              <div className="relative grid grid-cols-12">
                {months.map((_, i) => (
                  <div key={i} className="border-l border-black/5" />
                ))}
                {area.bars.map((bar, i) => (
                  <span
                    key={i}
                    className={`absolute top-1/2 h-[1.6em] -translate-y-1/2 rounded-[0.5em] ${tones[bar.tone]}`}
                    style={{ left: `${(bar.start / 12) * 100}%`, width: `${(bar.length / 12) * 100}%` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-[2em] px-[2.4em] pb-[1.6em] text-[1em] text-black/55" aria-hidden="true">
          {(
            [
              ['done', 'Completed'],
              ['progress', 'In progress'],
              ['review', 'Reviewing'],
              ['planned', 'Planned'],
            ] as const
          ).map(([tone, label]) => (
            <span key={tone} className="flex items-center gap-[0.5em]">
              <span className={`size-[0.9em] rounded-[0.25em] ${tones[tone]}`} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

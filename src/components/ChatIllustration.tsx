/**
 * A generic messaging screen drawn in HTML, standing in for the messaging app,
 * whose screens aren't public. It is not a copy of that app's design.
 *
 * Every size is in em, and the root font size follows the frame's width
 * (5cqw = 10px on a 200px-wide phone), so the screen scales like a picture
 * instead of reflowing and clipping when the phone is small.
 */
export function ChatIllustration() {
  const bars = [6, 12, 18, 10, 16, 8, 14, 20, 9, 13, 7, 15]
  return (
    <div className="h-full [container-type:inline-size]">
      <div
        className="flex h-full flex-col bg-[#f3f1ec] text-[5cqw] leading-snug text-[#1d2025]"
        role="img"
        aria-label="Illustration of a messaging screen with a group voice call banner"
      >
        <div className="flex items-center gap-[0.8em] border-b border-black/5 bg-white px-[1.2em] pt-[2.4em] pb-[1em]">
          <div className="size-[2.8em] shrink-0 rounded-full bg-[#e3a15a]" />
          <div className="min-w-0">
            <div className="truncate text-[1.1em] font-semibold">Design review</div>
            <div className="text-[0.9em] text-black/45">4 members</div>
          </div>
        </div>

        <div className="mx-[1.2em] mt-[1.2em] flex items-center gap-[0.8em] rounded-[1.2em] bg-[#1d2025] px-[1.2em] py-[0.8em] text-white">
          <div className="flex h-[1.6em] shrink-0 items-end gap-[0.2em]" aria-hidden="true">
            {bars.map((h, i) => (
              <span key={i} className="w-[0.2em] rounded-full bg-[#e3a15a]" style={{ height: `${h * 0.08}em` }} />
            ))}
          </div>
          <div className="min-w-0 text-[0.95em] leading-tight">
            Voice chat
            <span className="block truncate text-white/55">Screen shared</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-end gap-[0.6em] px-[1.2em] pb-[0.8em]">
          <p className="max-w-[78%] rounded-[1.6em] rounded-bl-[0.3em] bg-white px-[1em] py-[0.6em] shadow-sm">The new call screen is in staging.</p>
          <p className="max-w-[78%] rounded-[1.6em] rounded-bl-[0.3em] bg-white px-[1em] py-[0.6em] shadow-sm">Can you share your screen?</p>
          <p className="ml-auto max-w-[78%] rounded-[1.6em] rounded-br-[0.3em] bg-[#e3a15a] px-[1em] py-[0.6em] text-[#1d1408]">Sharing now. Pinch to zoom in.</p>
          <div className="max-w-[78%] rounded-[1.6em] rounded-bl-[0.3em] bg-white p-[0.8em] shadow-sm">
            <div className="text-[0.95em] font-semibold">Poll · Ship on Friday?</div>
            <div className="mt-[0.4em] h-[0.6em] rounded-full bg-black/10">
              <div className="h-full w-3/4 rounded-full bg-[#e3a15a]" />
            </div>
            <div className="mt-[0.2em] text-[0.85em] text-black/45">Yes · 3 of 4 votes</div>
          </div>
        </div>

        <div className="mx-[1.2em] mb-[1.6em] rounded-full bg-white px-[1.2em] py-[0.6em] text-[0.95em] text-black/35">Message</div>
      </div>
    </div>
  )
}

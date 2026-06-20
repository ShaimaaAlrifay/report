/** An internal team message / reflection — chat-bubble feel on glass. */
export default function MessageMemory({
  from,
  time,
  text,
  reply,
  tilt,
}: {
  from: string
  time?: string
  text: string
  reply?: string
  tilt: number
}) {
  return (
    <div className="w-[320px] sm:w-[420px]" style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="mb-2 flex items-baseline justify-between px-2">
        <span className="text-sm font-medium text-teal-300">{from}</span>
        {time && <span className="text-xs font-light text-mist-400/70" dir="rtl">{time}</span>}
      </div>
      <div className="glass grain rounded-2xl rounded-tr-sm p-6 shadow-[0_25px_50px_-20px_rgba(0,0,0,0.7)]">
        <p className="text-base font-light leading-loose text-mist-100 sm:text-lg">{text}</p>
      </div>
      {reply && (
        <div className="mt-3 mr-8 rounded-2xl rounded-tl-sm border border-teal-500/15 bg-teal-500/8 p-4">
          <p className="text-sm font-light leading-relaxed text-teal-300/90">{reply}</p>
        </div>
      )}
    </div>
  )
}

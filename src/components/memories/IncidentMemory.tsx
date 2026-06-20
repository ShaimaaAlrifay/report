/** A real field situation — stressful or funny — that ended well. Ticket-stub style. */
export default function IncidentMemory({
  title,
  text,
  emoji,
  tilt,
}: {
  title: string
  text: string
  emoji: string
  tilt: number
}) {
  return (
    <div
      className="glass grain relative w-[330px] rounded-2xl p-7 sm:w-[440px]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {/* perforated edge */}
      <div className="absolute inset-y-4 right-0 w-px border-r border-dashed border-teal-400/30" />
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-teal-500/15 text-2xl">
          {emoji}
        </span>
        <div>
          <span className="block text-[11px] font-light tracking-widest text-teal-400/80">
            من كواليس الموسم
          </span>
          <h3 className="font-display text-2xl text-mist-100">{title}</h3>
        </div>
      </div>
      <p className="text-[15px] font-light leading-loose text-mist-200/90 sm:text-base">{text}</p>
    </div>
  )
}

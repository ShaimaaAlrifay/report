/** A short handwritten note from the field, on lined paper with tape. */
export default function NoteMemory({ text, tilt }: { text: string; tilt: number }) {
  return (
    <div
      className="paper paper-lines grain relative w-[300px] rounded-sm px-8 pt-12 pb-10 shadow-[0_30px_60px_-22px_rgba(0,0,0,0.8)] sm:w-[380px]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <span className="tape -top-3 right-1/2 translate-x-1/2 -rotate-3" />
      <p className="font-hand text-2xl leading-[35px] text-navy-800 sm:text-[26px]">{text}</p>
      <span className="mt-6 block text-left font-hand text-sm text-navy-700/60">— رسائل لن تصل</span>
    </div>
  )
}

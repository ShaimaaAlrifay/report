/**
 * The wooden memory box. Animated externally via GSAP using the
 * .mb-lid / .mb-glow / .mb-rays / .mb-box class hooks (scoped by parent refs).
 */
export default function MemoryBox({ float = false }: { float?: boolean }) {
  return (
    <div className="mb-scene">
      <div className={`mb-box ${float ? 'mb-float' : ''}`}>
        <div className="mb-rays" />
        <div className="mb-glow" />
        <div className="mb-lid grain" />
        <div className="mb-body grain">
          <div className="mb-latch" />
          <div className="mb-sadu" />
          <div className="mb-engrave">
            <span className="text-2xl sm:text-3xl">صندوق اللحظات</span>
            <span className="text-sm tracking-widest opacity-70">موسم حج ١٤٤٧هـ</span>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import MemoryBox from './MemoryBox'

// scattered mini-memories that fly back into the box
const flyers = [
  { label: '📸', x: -260, y: -160, r: -14 },
  { label: '📝', x: 240, y: -190, r: 10 },
  { label: '✉️', x: -310, y: 40, r: 8 },
  { label: '📍', x: 300, y: 10, r: -9 },
  { label: '😂', x: -150, y: -260, r: 5 },
  { label: '🫖', x: 170, y: -280, r: -6 },
]

/** Final scene: memories return, the box closes gently, light fades warm. */
export default function Closing() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // box starts open with glow on
      gsap.set('.mb-lid', { rotationX: -112 })
      gsap.set('.mb-glow', { opacity: 1, scale: 1.4 })
      gsap.set('.mb-rays', { opacity: 0.8, scaleY: 1 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=3000',
          scrub: 1,
          pin: true,
        },
      })

      tl.fromTo(
        '.closing-lead',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
      )
        .to('.closing-lead', { opacity: 0, duration: 0.8 }, '+=0.6')

        // memories drift home
        .to('.fly-item', {
          x: 0,
          y: 40,
          rotation: 0,
          scale: 0.15,
          opacity: 0,
          duration: 2.2,
          stagger: 0.18,
          ease: 'power2.in',
        })

        // the lid closes gently
        .to('.mb-lid', { rotationX: 0, duration: 2, ease: 'power2.inOut' }, '-=0.4')
        .to('.mb-rays', { opacity: 0, scaleY: 0.4, duration: 1.4 }, '<')
        .to('.mb-glow', { opacity: 0, scale: 0.8, duration: 1.4 }, '<+=0.3')

        // light fades — slightly warm
        .to('.closing-dim', { opacity: 0.72, duration: 1.6 })
        .to('.closing-box-wrap', { scale: 0.85, y: 40, duration: 1.6 }, '<')

        // final words
        .fromTo('.final-1', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2 })
        .fromTo('.final-2', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2 }, '+=0.4')
        .fromTo('.final-3', { opacity: 0 }, { opacity: 1, duration: 1.4 }, '+=0.6')
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative h-screen overflow-hidden">
      {/* warm dimming layer */}
      <div className="closing-dim pointer-events-none absolute inset-0 z-20 bg-[#02040c] opacity-0" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        <p className="closing-lead absolute top-[16%] text-center font-display text-2xl text-mist-300/85 sm:text-3xl">
          وجات لحظة نرجّع كل شي مكانه…
        </p>

        <div className="closing-box-wrap relative mt-10">
          {/* flying mini-memories */}
          {flyers.map((f, i) => (
            <div
              key={i}
              className="fly-item paper grain absolute left-1/2 top-1/2 z-10 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-md text-2xl shadow-xl"
              style={{ transform: `translate(${f.x}px, ${f.y}px) rotate(${f.r}deg)` }}
            >
              {f.label}
            </div>
          ))}
          <MemoryBox />
        </div>

        {/* final text */}
        <div className="absolute bottom-[12%] z-30 text-center">
          <p className="final-1 font-display text-3xl text-mist-100 opacity-0 sm:text-4xl">
            انتهى الموسم…
          </p>
          <p className="final-2 mt-3 font-display text-2xl text-mist-300/90 opacity-0 sm:text-3xl">
            لكن القصص اللي صنعناها… لا تزال فينا.
          </p>
          <p className="final-3 mt-8 text-base font-light text-teal-300/90 opacity-0 sm:text-lg">
            شكراً لكل من كان جزءاً من هذه اللحظة 🤍
          </p>
        </div>
      </div>
    </section>
  )
}

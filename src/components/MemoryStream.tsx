import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { stream } from '../data/content'
import PhotoMemory from './memories/PhotoMemory'
import NoteMemory from './memories/NoteMemory'
import IncidentMemory from './memories/IncidentMemory'
import MapMemory from './memories/MapMemory'
import MessageMemory from './memories/MessageMemory'

/** Memories surface one by one — discovered, not presented. */
export default function MemoryStream() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.memory-item').forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: 110, opacity: 0, rotation: i % 2 ? 3 : -3 },
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })

      // gentle parallax depth on alternating items
      gsap.utils.toArray<HTMLElement>('.parallax-deep').forEach((el) => {
        gsap.to(el, {
          y: -50,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.4 },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  let tiltSeed = 0

  return (
    <section ref={root} className="relative z-10 mx-auto max-w-5xl px-6 pb-32">
      <div className="flex flex-col items-center gap-36 sm:gap-44">
        {stream.map((item, i) => {
          const side = i % 2 === 0 ? 'sm:self-start sm:ms-8' : 'sm:self-end sm:me-8'
          tiltSeed += 1
          const tilt = (tiltSeed % 2 === 0 ? 1 : -1) * (1.2 + (tiltSeed % 3) * 0.6)

          if (item.kind === 'interlude') {
            return (
              <p
                key={i}
                className="memory-item self-center px-6 text-center font-display text-2xl leading-relaxed text-mist-300/80 sm:text-3xl"
              >
                {item.text}
              </p>
            )
          }

          const card =
            item.kind === 'photo' ? (
              <PhotoMemory scene={item.scene} caption={item.caption} text={item.text} tilt={tilt} src={item.src} alt={item.alt} />
            ) : item.kind === 'note' ? (
              <NoteMemory text={item.text} tilt={tilt} />
            ) : item.kind === 'incident' ? (
              <IncidentMemory title={item.title} text={item.text} emoji={item.emoji} tilt={tilt} />
            ) : item.kind === 'message' ? (
              <MessageMemory from={item.from} time={item.time} text={item.text} reply={item.reply} tilt={tilt} />
            ) : (
              <MapMemory />
            )

          return (
            <div
              key={i}
              className={`memory-item ${item.kind === 'map' ? 'self-center' : side} ${i % 3 === 1 ? 'parallax-deep' : ''}`}
            >
              {card}
            </div>
          )
        })}
      </div>
    </section>
  )
}

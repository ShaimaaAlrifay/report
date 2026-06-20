import { motion } from 'framer-motion'
import { voices } from '../data/content'

/** «وش يقول الميدان؟» — raw, unpolished, real. */
export default function Voices() {
  return (
    <section className="relative z-10 mx-auto max-w-4xl px-6 py-32">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-20%' }}
        transition={{ duration: 1 }}
        className="mb-20 text-center font-hand text-4xl text-mist-100 sm:text-5xl"
      >
ايش رأي المستخدمين؟
      </motion.h2>

      <div className="flex flex-col gap-14">
        {voices.map((v, i) => {
          const tilt = (i % 2 === 0 ? -1 : 1) * (1 + (i % 3) * 0.7)
          return (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? 60 : -60, rotate: tilt * 2 }}
              whileInView={{ opacity: 1, x: 0, rotate: tilt }}
              viewport={{ once: true, margin: '-12%' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className={`paper grain relative w-fit max-w-[85%] rounded-sm px-9 py-7 shadow-[0_25px_50px_-20px_rgba(0,0,0,0.75)] ${
                i % 2 === 0 ? 'self-start' : 'self-end'
              }`}
              style={{
                clipPath:
                  'polygon(1% 6%, 99% 0, 100% 94%, 96% 100%, 2% 98%, 0 90%)',
              }}
            >
              <span className="absolute -top-5 right-6 font-display text-6xl text-teal-500/50">”</span>
              <p className="font-hand text-2xl leading-relaxed text-navy-800 sm:text-[27px]">
                {v.quote}
              </p>
              <footer className="mt-3 text-sm font-light text-navy-700/70">— {v.who}</footer>
            </motion.blockquote>
          )
        })}
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { stats, pulse } from '../data/content'

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  useEffect(() => {
    if (!inView || !ref.current) return
    const controls = animate(0, value, {
      duration: 2.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toLocaleString('en-US')
      },
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      0
    </span>
  )
}

/** Late-stage only: numbers as emotional reflections, never a dashboard. */
export default function Stats() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 py-40">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20%' }}
        transition={{ duration: 1 }}
        className="mb-20 text-center"
      >
        <p className="font-display text-2xl leading-relaxed text-mist-300/85 sm:text-3xl">
          وبعد ما هدأ كل شي… جلسنا نتذكر.
          <br />
          <span className="text-mist-300/60">مو عشان الأرقام — عشان نفهم حجم اللي صار.</span>
        </p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2">
        {stats.map((s, i) => (
          <motion.div
            key={s.unit}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, delay: i * 0.12 }}
            className="glow-card grain rounded-3xl p-9 text-center"
          >
            <div className="font-display text-5xl text-teal-300 sm:text-6xl">
              <CountUp value={s.value} />
            </div>
            <div className="mt-1 text-sm font-light tracking-widest text-teal-400/70">{s.unit}</div>
            <p className="mt-4 text-lg font-medium text-mist-100">{s.line}</p>
            <p className="mt-1 text-sm font-light text-mist-300/70">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* نبض الموسم — the only chart, soft and minimal */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 1, delay: 0.2 }}
        className="glow-card grain mt-6 rounded-3xl p-9"
      >
        <p className="mb-1 text-center text-lg font-medium text-mist-100">نبض الموسم</p>
        <p className="mb-6 text-center text-sm font-light text-mist-300/70">
          كذا كان إيقاع أيامنا… يوم وراء يوم
        </p>
        <div className="h-44" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={pulse} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="pulseFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#20c8bd" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#20c8bd" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'rgba(210,213,219,0.55)', fontSize: 12 }}
              />
              <Tooltip cursor={false} content={() => null} />
              <Area
                type="monotone"
                dataKey="v"
                stroke="#20c8bd"
                strokeWidth={2}
                fill="url(#pulseFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-center text-xs font-light text-mist-400/60">
          أيام ذي الحجة — الذروة يوم العيد وأيام التشريق
        </p>
      </motion.div>
    </section>
  )
}

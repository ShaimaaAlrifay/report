import { motion } from 'framer-motion'

// Deterministic pseudo-random placement (no Math.random → stable renders)
const particles = Array.from({ length: 16 }, (_, i) => {
  const a = (i * 137.508) % 360
  return {
    left: `${(i * 61) % 97 + 2}%`,
    top: `${(i * 37) % 88 + 5}%`,
    size: 2 + (i % 3) * 1.5,
    delay: (i % 7) * 0.9,
    duration: 7 + (i % 5) * 2,
    drift: Math.sin((a * Math.PI) / 180) * 24,
  }
})

/** Warm floating dust, fixed behind content — the museum air. */
export default function Dust() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-teal-300"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 8px 2px rgba(79,227,217,0.35)',
          }}
          animate={{
            y: [0, -60, 0],
            x: [0, p.drift, 0],
            opacity: [0, 0.55, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

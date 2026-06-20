import { motion } from "framer-motion";

// 58 deterministic glowing points — the spread of operations, framed emotionally.
const points = Array.from({ length: 58 }, (_, i) => {
  const gx = i % 10;
  const gy = Math.floor(i / 10);
  const jx = ((i * 73) % 17) - 8;
  const jy = ((i * 41) % 15) - 7;
  return {
    x: 36 + gx * 36 + jx,
    y: 42 + gy * 36 + jy,
    delay: ((i * 37) % 20) / 8,
  };
});

/** Map fragment: "we were everywhere at once" — 58 pulsing lights on torn paper. */
export default function MapMemory() {
  return (
    <div className="relative w-[340px] sm:w-[480px]">
      <div
        className="glass grain relative overflow-hidden rounded-3xl p-8"
        style={{
          clipPath:
            "polygon(0 4%, 6% 0, 96% 2%, 100% 10%, 98% 92%, 92% 100%, 5% 98%, 0 90%)",
        }}
      >
        <svg viewBox="0 0 400 270" className="w-full">
          {/* faint connections */}
          {points.slice(0, 30).map((p, i) => {
            const q = points[(i * 7 + 11) % points.length];
            return (
              <line
                key={`l${i}`}
                x1={p.x}
                y1={p.y}
                x2={q.x}
                y2={q.y}
                stroke="rgba(79,227,217,0.08)"
                strokeWidth="1"
              />
            );
          })}
          {points.map((p, i) => (
            <motion.circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={3}
              fill="#4fe3d9"
              initial={{ opacity: 0.15 }}
              animate={{ opacity: [0.15, 0.9, 0.15], scale: [1, 1.5, 1] }}
              transition={{
                duration: 3.2,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ filter: "drop-shadow(0 0 5px rgba(79,227,217,0.8))" }}
            />
          ))}
        </svg>
      </div>
      <div className="mt-7 text-center">
        <span className="font-display text-5xl text-teal-300 sm:text-6xl">
          ٥٨ مركز
        </span>
        <p className="mt-3 text-base font-light leading-relaxed text-mist-300">
          مراكز متفرقه بس ماغابت عن عيننا
        </p>
      </div>
    </div>
  );
}

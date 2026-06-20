/** Polaroid-style card with an illustrated scene in brand duotone (indigo/teal). */

function DawnScene() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000309" />
          <stop offset="55%" stopColor="#15143e" />
          <stop offset="100%" stopColor="#1cb0a6" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#dawnSky)" />
      <circle cx="200" cy="205" r="38" fill="#9ff5ee" opacity="0.9" />
      <circle cx="200" cy="205" r="60" fill="#4fe3d9" opacity="0.22" />
      {/* mountains */}
      <path d="M0 215 L70 165 L140 215 Z" fill="#0a0f22" opacity="0.9" />
      <path d="M250 218 L330 158 L400 218 Z" fill="#0a0f22" opacity="0.9" />
      {/* tents of the camp */}
      <path d="M60 240 L95 200 L130 240 Z" fill="#070b1a" />
      <path d="M150 244 L180 210 L210 244 Z" fill="#070b1a" />
      <path d="M270 242 L305 204 L340 242 Z" fill="#070b1a" />
      {/* one tent glowing from inside — the team is already awake */}
      <path d="M150 244 L180 210 L210 244 Z" fill="#4fe3d9" opacity="0.18" />
      <rect y="238" width="400" height="22" fill="#04060f" />
    </svg>
  )
}

function PeakScene() {
  // the ops room at peak hour — screens alive, team watching the season's pulse
  const bars = [22, 38, 30, 52, 44, 60, 50]
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="opsWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d1429" />
          <stop offset="100%" stopColor="#000309" />
        </linearGradient>
        <linearGradient id="screenGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16213f" />
          <stop offset="100%" stopColor="#101831" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#opsWall)" />

      {/* big dashboard screen */}
      <rect x="40" y="36" width="200" height="120" rx="8" fill="url(#screenGlow)" stroke="#4fe3d9" strokeOpacity="0.45" />
      <polyline
        points="56,130 86,108 116,118 146,82 176,94 206,60 224,68"
        fill="none" stroke="#4fe3d9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx="224" cy="68" r="5" fill="#4fe3d9" />

      {/* side screen with bars */}
      <rect x="258" y="56" width="104" height="100" rx="8" fill="url(#screenGlow)" stroke="#20c8bd" strokeOpacity="0.35" />
      {bars.map((h, i) => (
        <rect key={i} x={270 + i * 13} y={146 - h} width="8" height={h} rx="2" fill="#20c8bd" opacity={0.5 + (i % 3) * 0.18} />
      ))}

      {/* glow spilling from the screens */}
      <ellipse cx="200" cy="160" rx="190" ry="60" fill="#20c8bd" opacity="0.07" />

      {/* the team in front — silhouettes with laptops */}
      <g fill="#04060f">
        <circle cx="110" cy="196" r="13" />
        <rect x="92" y="206" width="36" height="40" rx="10" />
        <circle cx="205" cy="202" r="13" />
        <rect x="187" y="212" width="36" height="36" rx="10" />
        <circle cx="300" cy="198" r="13" />
        <rect x="282" y="208" width="36" height="40" rx="10" />
      </g>
      {/* open laptops, lit by teal */}
      <rect x="130" y="224" width="44" height="6" rx="2" fill="#0e5853" />
      <rect x="132" y="204" width="40" height="22" rx="3" fill="#123c4a" stroke="#4fe3d9" strokeOpacity="0.5" />
      <rect x="318" y="226" width="44" height="6" rx="2" fill="#0e5853" />
      <rect x="320" y="206" width="40" height="22" rx="3" fill="#123c4a" stroke="#4fe3d9" strokeOpacity="0.5" />
      <rect y="248" width="400" height="12" fill="#000309" />
    </svg>
  )
}

function SunsetScene() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="setSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000309" />
          <stop offset="50%" stopColor="#1b1d4a" />
          <stop offset="100%" stopColor="#20c8bd" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#setSky)" />
      <circle cx="200" cy="218" r="52" fill="#bdfbf4" opacity="0.95" />
      <rect y="218" width="400" height="42" fill="#04060f" />
      {/* mountains of Mina */}
      <path d="M0 218 L90 150 L180 218 Z" fill="#0a0f22" />
      <path d="M210 218 L310 140 L400 218 Z" fill="#0a0f22" />
      {/* two of us, laptops finally closed */}
      <g fill="#02040c">
        <circle cx="150" cy="186" r="8" />
        <rect x="142" y="192" width="16" height="28" rx="7" />
        <circle cx="178" cy="188" r="8" />
        <rect x="170" y="194" width="16" height="26" rx="7" />
      </g>
      <rect x="138" y="214" width="22" height="4" rx="2" fill="#0e5853" />
    </svg>
  )
}

const scenes = { dawn: DawnScene, peak: PeakScene, sunset: SunsetScene }

export default function PhotoMemory({
  scene,
  caption,
  text,
  tilt,
  src,
  alt,
}: {
  scene: 'dawn' | 'peak' | 'sunset'
  caption: string
  text: string
  tilt: number
  src?: string
  alt?: string
}) {
  const Scene = scenes[scene]
  return (
    <figure
      className="relative w-[330px] bg-[#fcfefe] p-3 pb-5 shadow-[0_35px_70px_-25px_rgba(0,0,0,0.85)] sm:w-[420px]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <span className="tape -top-3 right-10 rotate-6" />
      <div className="grain h-[210px] overflow-hidden bg-ink-900 sm:h-[260px]">
        {src ? (
          <img
            src={src}
            alt={alt ?? caption}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <Scene />
        )}
      </div>
      <figcaption className="mt-4 px-1 text-center">
        <span className="font-hand text-xl text-navy-800 sm:text-2xl">{caption}</span>
      </figcaption>
      <p className="mt-2 px-2 text-center text-sm leading-relaxed text-navy-700/90 sm:text-base">
        {text}
      </p>
    </figure>
  )
}

import { useSmoothScroll } from './lib/useSmoothScroll'
import Dust from './components/Dust'
import Hero from './components/Hero'
import MemoryStream from './components/MemoryStream'
import Stats from './components/Stats'
import Voices from './components/Voices'
import Closing from './components/Closing'

export default function App() {
  useSmoothScroll()

  return (
    <main className="relative bg-ink-950">
      {/* warm ambient gradient behind everything */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#131927_0%,transparent_60%)]" />
      <Dust />

      <Hero />
      <MemoryStream />
      <Stats />
      <Voices />
      <Closing />

      <footer className="relative z-10 py-10 text-center text-xs font-light text-mist-400/40">
        صُنع بكل حب — الفريق التقني والعمليات · موسم حج ١٤٤٧هـ
      </footer>
    </main>
  )
}

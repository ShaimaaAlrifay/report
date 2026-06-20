import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import MemoryBox from "./MemoryBox";

/**
 * Hero + opening sequence in one pinned scroll timeline:
 * closed box → shake → lid opens → light pours out → first memory floats up.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=3200",
          scrub: 1,
          pin: true,
        },
      });

      // hint fades, title holds
      tl.to(".hero-hint", { opacity: 0, duration: 0.5 })

        // the box wakes up — subtle shake
        .to(".mb-box", {
          keyframes: [
            { x: -5, rotation: -0.8, duration: 0.12 },
            { x: 5, rotation: 0.8, duration: 0.12 },
            { x: -4, rotation: -0.5, duration: 0.1 },
            { x: 4, rotation: 0.5, duration: 0.1 },
            { x: 0, rotation: 0, duration: 0.12 },
          ],
        })

        // lid opens slowly, light pours out
        .to(".mb-lid", { rotationX: -112, duration: 2.2, ease: "power2.inOut" })
        .to(".mb-glow", { opacity: 1, scale: 1.5, duration: 1.6 }, "<+=0.5")
        .to(".mb-rays", { opacity: 1, scaleY: 1, duration: 1.6 }, "<")
        .to(".hero-title-wrap", { opacity: 0, y: -70, duration: 1.2 }, "<")

        // the whispered line
        .fromTo(
          ".hero-whisper",
          { opacity: 0, y: 30, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.6 },
        )
        .to(".hero-whisper", { opacity: 0, y: -40, duration: 1.2 }, "+=0.8")

        // first memory emerges — no data, only emotion
        .fromTo(
          ".first-memory",
          { y: 230, opacity: 0, scale: 0.5, rotation: -8 },
          {
            y: -30,
            opacity: 1,
            scale: 1,
            rotation: 2.5,
            duration: 2.4,
            ease: "power2.out",
          },
        )
        .to(".first-memory", { y: -60, duration: 1 }, "+=1")

        // fade the whole stage into the stream
        .to(".hero-stage", { opacity: 0, duration: 1.2 }, "<");
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-screen overflow-hidden vignette">
      {/* cinematic backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_62%,#15143e66_0%,transparent_70%)]" />

      <div className="hero-stage relative z-10 flex h-full flex-col items-center justify-center px-6">
        {/* the box */}
        <MemoryBox float />

        {/* whispered background line */}
        <p className="hero-whisper pointer-events-none absolute top-[22%] px-8 text-center font-display text-2xl text-mist-300/90 sm:text-4xl">
          يا مرحبابكم في صندوق الذكريات لموسم حج ١٤٤٧هـ، <br />
          هذي بعض من لحظات موسمنا اللي مضى.
        </p>

        {/* first memory that floats out of the box */}
        <div className="first-memory pointer-events-none absolute top-[14%] w-[320px] opacity-0 sm:w-[400px]">
          <div className="paper grain relative rounded-sm p-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
            <span className="tape -top-3 right-1/2 translate-x-1/2 -rotate-2" />
            <p className="font-hand text-xl leading-relaxed sm:text-2xl">
              فهذا التقرير حاولت اني اوصلّكم لحظاتنا الحلوة والعشوائية اللي صارت
              في الموسم اللي فات
            </p>
          </div>
        </div>

        {/* scroll hint */}
        <div className="hero-hint absolute bottom-10 flex flex-col items-center gap-2 text-mist-400/80">
          <span className="text-sm font-light">اسحب للأسفل لو سمحت</span>
          <svg className="hint-anim h-6 w-6" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 4v14m0 0l-6-6m6 6l6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

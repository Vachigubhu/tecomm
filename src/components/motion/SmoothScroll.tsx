import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!motion) return;
    let lenis: Lenis | undefined;
    const tick = (time: number) => lenis?.raf(time * 1000);
    const stop = () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = undefined;
    };
    function sync() {
      stop();
      if (motion?.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      lenis = new Lenis({ smoothWheel: true, wheelMultiplier: .9, anchors: { offset: -100 } });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
    }
    sync();
    motion.addEventListener("change", sync);
    return () => { motion.removeEventListener("change", sync); stop(); };
  }, []);

  return null;
}

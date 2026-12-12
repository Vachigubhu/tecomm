import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Container, ISourceOptions } from "@tsparticles/engine";

export default function ParticleMesh({ tint }: { tint: string }) {
  const [reduced, setReduced] = useState(true);
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<Container>();
  const visible = useRef(true);

  useEffect(() => {
    if (!window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!host.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (visible.current) instance.current?.play();
      else instance.current?.pause();
    });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  const options = useMemo<ISourceOptions>(() => ({
    fullScreen: { enable: false }, fpsLimit: 60, detectRetina: false,
    interactivity: {
      detectsOn: "window",
      events: { onHover: { enable: true, mode: "grab" } },
      modes: { grab: { distance: 135, links: { opacity: .24 } } },
    },
    particles: {
      number: { value: window.matchMedia?.("(max-width: 700px)").matches ? 22 : 56 },
      color: { value: [tint, tint, "#FF2A85", "#CFACFF", "#00E5FF", "#FFB800"] },
      links: { enable: true, distance: 92, color: tint, opacity: .12 },
      move: { enable: true, speed: .36, outModes: { default: "out" } },
      opacity: { value: { min: .15, max: .55 } }, size: { value: { min: 1, max: 2.25 } },
    },
  }), [tint]);

  const loaded = useCallback(async (container?: Container) => {
    instance.current = container;
    if (!visible.current) container?.pause();
  }, []);

  return <div className="studio-particles" ref={host} aria-hidden="true">
    {!reduced && <ParticlesProvider init={loadSlim}>
      <Particles id="prismatic-particles" options={options} particlesLoaded={loaded} />
    </ParticlesProvider>}
  </div>;
}
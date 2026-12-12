import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { watchCanvas } from "./PrismCanvas";

const locations: [number, number][] = [[-17.83, 31.05], [17.39, 78.49], [51.51, -.12], [40.71, -74], [1.35, 103.82]];

export default function Globe({ speed }: { speed: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ start: number; base: number }>();
  const offset = useRef(0);
  const rate = useRef(speed);
  const refresh = useRef<() => void>();
  rate.current = speed;
  useEffect(() => {
    const target = canvas.current;
    if (!target || !window.WebGLRenderingContext) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const markers = locations.map((location) => ({ location, size: .044 }));
    const arcs = locations.slice(1).map((to) => ({ from: locations[0], to }));
    let globe: ReturnType<typeof createGlobe>;
    try {
      globe = createGlobe(target, {
        width: Math.max(target.clientWidth, 1) * dpr, height: Math.max(target.clientWidth, 1) * dpr, devicePixelRatio: dpr,
        phi: .6, theta: .23, dark: 1, diffuse: 1.35, mapSamples: 14000, mapBrightness: 4,
        baseColor: [.21, .55, .79], markerColor: [.29, 1, .94], glowColor: [.34, .76, .99], markers,
        arcs, arcColor: [.51, .68, 1], arcHeight: .17, arcWidth: .72,
      });
    } catch { return; }
    let previous = 0;
    let phase = .6;
    const animation = watchCanvas(target, (time) => {
      if (!drag.current) phase += Math.min((time - previous) / 1000, .035) * .25 * rate.current;
      previous = time;
      globe.update({ width: target.clientWidth * dpr, height: target.clientWidth * dpr, phi: phase + offset.current,
        markers: markers.map((marker, i) => ({ ...marker, size: .04 + .015 * Math.sin(phase * 9 + i) })) });
      target.dataset.rendered = "true";
    });
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(animation.refresh);
    resize?.observe(target);
    refresh.current = animation.refresh;
    return () => { refresh.current = undefined; delete target.dataset.rendered; resize?.disconnect(); animation.dispose(); globe.destroy(); };
  }, []);

  return <div className="globe-frame">
    <canvas ref={canvas} tabIndex={0} aria-label="Edge network globe. Drag or use the left and right arrow keys to rotate."
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault(); offset.current += e.key === "ArrowRight" ? .22 : -.22; refresh.current?.();
      }}
      onPointerDown={(e) => { drag.current = { start: e.clientX, base: offset.current }; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { if (drag.current) { offset.current = drag.current.base + (e.clientX - drag.current.start) / 95; refresh.current?.(); } }}
      onLostPointerCapture={() => { drag.current = undefined; }} />
    <span className="globe-fallback" aria-hidden="true" />
  </div>;
}

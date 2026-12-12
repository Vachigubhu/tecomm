import { useEffect, useRef } from "react";
import * as THREE from "three";

export function watchCanvas(canvas: HTMLCanvasElement, draw: (time: number) => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true;
  let frame = 0;
  const tick = (time: number) => {
    draw(time);
    if (visible && !motion.matches) frame = requestAnimationFrame(tick);
  };
  const restart = () => {
    cancelAnimationFrame(frame);
    if (visible) frame = requestAnimationFrame(tick);
  };
  const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    restart();
  });
  observer?.observe(canvas);
  motion.addEventListener("change", restart);
  restart();
  return {
    refresh() { if (visible && motion.matches) restart(); },
    dispose() {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      motion.removeEventListener("change", restart);
    },
  };
}

export default function PrismCanvas({ tint, speed, cad = false }: { tint: string; speed: number; cad?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ tint, speed });
  const refresh = useRef<() => void>();
  useEffect(() => {
    settings.current = { tint, speed };
    refresh.current?.();
  }, [tint, speed]);

  useEffect(() => {
    const target = canvas.current;
    if (!target || !window.WebGL2RenderingContext) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: target, alpha: true, antialias: true }); }
    catch { return; }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.z = 9;
    const rig = new THREE.Group();
    const core = new THREE.Group();
    rig.add(core);
    scene.add(rig);
    const geometry = cad ? new THREE.BoxGeometry(1.9, 1.1, 1.45, 4, 3, 4) : new THREE.IcosahedronGeometry(1.55, 0);
    const uniforms = { tint: { value: new THREE.Color(settings.current.tint) }, phase: { value: 0 } };
    const glass = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec3 vPoint;
        varying vec3 vLocal;
        void main() {
          vLocal = position;
          vec4 point = modelViewMatrix * vec4(position, 1.);
          vPoint = point.xyz;
          gl_Position = projectionMatrix * point;
        }`,
      fragmentShader: `
        uniform vec3 tint;
        uniform float phase;
        varying vec3 vPoint;
        varying vec3 vLocal;
        void main() {
          vec3 n = normalize(cross(dFdx(vPoint), dFdy(vPoint)));
          vec3 view = normalize(-vPoint);
          float rim = pow(1. - abs(dot(n, view)), 2.);
          float angle = dot(n, vec3(1.8, 2.4, .9)) + vLocal.y * .63 + phase;
          vec3 prism = .55 + .45 * cos(angle + vec3(.3, 2.4, 4.9));
          float reflection = pow(max(0., dot(reflect(-view, n), normalize(vec3(-.55, .65, 1.)))), 7.);
          float bands = pow(.5 + .5 * sin(vLocal.x*7. + vLocal.y*11. + n.x*6.), 9.);
          vec3 lit = mix(prism, sqrt(tint), .29) * (.34 + .9 * rim + .27 * bands);
          lit += vec3(.81, .84, 1.) * reflection * .7 + vec3(.045, .026, .08);
          gl_FragColor = vec4(lit, 1.);
        }`,
    });
    const edges = cad ? new THREE.WireframeGeometry(geometry) : new THREE.EdgesGeometry(geometry);
    const line = new THREE.LineBasicMaterial({ color: "#e9caff", transparent: true, opacity: cad ? .71 : .56 });
    if (!cad) core.add(new THREE.Mesh(geometry, glass));
    const outlines = new THREE.LineSegments(edges, line);
    outlines.scale.setScalar(1.004);
    core.add(outlines);

    const cageGeometry = new THREE.IcosahedronGeometry(1.91, 0);
    const cageEdges = new THREE.EdgesGeometry(cageGeometry);
    const cage = new THREE.LineSegments(cageEdges, new THREE.LineBasicMaterial({ color: "#b99dff", transparent: true, opacity: .19 }));
    rig.add(cage);
    const orbit = new THREE.Group();
    const rings = [1.95, 2.22, 2.48].map((radius, index) => {
      const curve = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 121 }, (_, i) => {
        const angle = i / 120 * Math.PI * 2;
        return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      }));
      const ring = new THREE.LineLoop(curve, new THREE.LineBasicMaterial({ color: index === 1 ? "#6fefff" : "#c6a1ff", transparent: true, opacity: .38 }));
      ring.rotation.set(.95 + index * .3, index * .62, index);
      orbit.add(ring);
      return ring;
    });
    rig.add(orbit);
    const pointer = new THREE.Vector2();
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.set(event.clientX / innerWidth - .5, event.clientY / innerHeight - .5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let width = 0;
    let height = 0;
    let previous = 0;
    let phase = 0;
    let lastTint = "";
    const animation = watchCanvas(target, (time) => {
      if (width !== target.clientWidth || height !== target.clientHeight) {
        width = target.clientWidth;
        height = target.clientHeight;
        if (!width || !height) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.position.z = camera.aspect < 1 ? 9 / camera.aspect : 9;
        camera.updateProjectionMatrix();
      }
      phase += Math.min((time - previous) / 1000, .035) * settings.current.speed;
      previous = time;
      if (lastTint !== settings.current.tint) {
        lastTint = settings.current.tint;
        uniforms.tint.value.set(lastTint);
        if (cad) line.color.set(lastTint);
      }
      uniforms.phase.value = phase * .45;
      core.rotation.set(.27 + Math.sin(phase * .29) * .4, phase * .37 + .37, phase * .16);
      cage.rotation.y = -phase * .23;
      orbit.rotation.set(.35, -.36, phase * .16);
      rig.rotation.y += (pointer.x * .66 - rig.rotation.y) * .06;
      rig.rotation.x += (pointer.y * .46 - rig.rotation.x) * .06;
      core.scale.setScalar(1 + .035 * Math.sin(phase * 2));
      renderer.render(scene, camera);
      target.dataset.rendered = "true";
    });
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(animation.refresh);
    resize?.observe(target);
    refresh.current = animation.refresh;
    return () => {
      refresh.current = undefined;
      delete target.dataset.rendered;
      resize?.disconnect();
      animation.dispose();
      window.removeEventListener("pointermove", onMove);
      geometry.dispose();
      glass.dispose();
      edges.dispose();
      line.dispose();
      cageGeometry.dispose();
      cageEdges.dispose();
      cage.material.dispose();
      rings.forEach((ring) => { ring.geometry.dispose(); ring.material.dispose(); });
      renderer.dispose();
    };
  }, [cad]);

  return <div className={cad ? "prism-canvas cad-canvas" : "prism-canvas"} aria-hidden="true"><canvas ref={canvas} /><span className="prism-fallback" /></div>;
}

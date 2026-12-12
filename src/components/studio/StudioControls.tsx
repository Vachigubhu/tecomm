import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { motion, type MotionStyle } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Grid2X2, RotateCw, Send } from "lucide-react";
import { toast } from "sonner";
import { catalog, pillars } from "./catalog";

export const spectrum = ["#FF2A85", "#FF4D29", "#FFB800", "#00E676", "#00E5FF", "#2563EB", "#8B5CF6"];

export function Lab({ active, select, grid, setGrid, speed, setSpeed, reduced }: {
  active: number; select: (index: number) => void; grid: boolean; setGrid: (value: boolean) => void;
  speed: number; setSpeed: (value: number) => void; reduced: boolean;
}) {
  const [angle, setAngle] = useState(0);
  const controls = useRef<HTMLDivElement>(null);
  function spin() {
    const next = (active + 1) % pillars.length;
    setAngle((value) => value + 450);
    select(next);
    toast(`${pillars[next].short} spectrum active`);
  }
  return <section className="studio-section studio-lab" id="lab">
    <div className="studio-container">
      <div className="studio-kicker"><span /> THE INTERACTION LAB</div>
      <h2>Make light <em>move.</em></h2>
      <div className="lab-grid" data-grid={grid} style={{ "--breath": `${8 / (speed || 1)}s` } as CSSProperties}>
        <div className="lab-wheel">
          <motion.div className="harmony-ring" animate={{ rotate: reduced ? 0 : angle }} transition={{ type: "spring", stiffness: 48, damping: 16 }} />
          <button className="wheel-button" type="button" aria-label="Spin color harmony wheel" onClick={spin}><RotateCw size={24} /></button>
        </div>
        <div className="lab-controls" ref={controls}>
          <p>Spin the harmony wheel, tune the motion or drag a card to explore its spectrum.</p>
          <button type="button" className="studio-button studio-secondary" aria-pressed={grid} onClick={() => { setGrid(!grid); toast(grid ? "CAD grid hidden" : "CAD grid enabled"); }}><Grid2X2 size={16} /> CAD grid <span>{grid ? "On" : "Off"}</span></button>
          <label className="speed-control"><span>Rotation & breathing <output>{speed.toFixed(1)}×</output></span><input type="range" min=".2" max="2.5" step=".1" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} /></label>
          <div className="lab-cards">{pillars.map((pillar, index) => <motion.button type="button" key={pillar.short}
            drag={!reduced} dragConstraints={controls} dragSnapToOrigin dragMomentum={false} whileDrag={{ scale: 1.06, zIndex: 2 }}
            onDragEnd={() => { select(index); toast(`${pillar.short} spectrum active`); }}
            onClick={() => { select(index); toast(`${pillar.short} spectrum active`); }}
            aria-pressed={active === index}><pillar.icon size={16} />{pillar.short}</motion.button>)}</div>
        </div>
      </div>
    </div>
  </section>;
}

export function Brief({ reduced }: { reduced: boolean }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [sent, setSent] = useState<{ name: string; services: string[] }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false);
  const colors = catalog.filter((item) => selected.includes(item.name)).flatMap((item, index) => {
    const { color, secondary } = pillars[item.pillar];
    return [color, `color-mix(in srgb, ${secondary} ${76 - index * 3}%, white)`];
  });
  const border = colors.length ? [...colors, colors[0]].join(", ") : undefined;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const contact = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    const website = String(fields.get("website") ?? "");
    if (!name || !contact || message.length < 10) { setError("Add your name, a way to reach you and a short note about your project."); return; }
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone = /^\+?[\d\s().-]{7,20}$/.test(contact);
    if (!isEmail && !isPhone) { setError("Enter a valid email address or phone number."); return; }
    const services = [...selected];
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/.netlify/functions/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: isEmail ? contact : `contact-${Date.now()}@tecommarchitects.co.zw`, company: isEmail ? "" : `WhatsApp: ${contact}`, website, message: services.length ? `Services requested:\n${services.join("\n")}\n\nProject brief:\n${message}` : message }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.message) throw new Error(result?.message || "Brief delivery is unavailable. Please try again or reach us via Contact.");
      setSent({ name, services });
      toast.success("Project brief sent");
      if (!reduced) void import("canvas-confetti").then(({ default: confetti }) => {
        void confetti({ particleCount: 110, spread: 93, origin: { y: .69 }, colors: spectrum, disableForReducedMotion: true });
      }).catch(() => {});
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Brief delivery failed. Please try again.";
      setError(message);
      toast.error("Project brief could not be sent");
    } finally {
      setBusy(false);
      inFlight.current = false;
    }
  }

  return <section className="studio-section studio-brief" id="brief"><div className="studio-container brief-layout">
    <div><div className="studio-kicker"><span /> START A PROJECT</div><h2>Have a system<br />worth <em>building?</em></h2><p>Tell us what you’re trying to build. We’ll help turn the idea into an engineered product.</p></div>
    <div className="brief-shell prism-border" style={{ "--border-spectrum": border } as CSSProperties}>
      {sent ? <motion.div className="brief-confirm" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <CheckCircle2 size={35} /><h3>Request received</h3><p>Thanks, {sent.name}. We’ll be in touch soon.</p>
        {sent.services.length > 0 && <ul>{sent.services.map((service) => <li key={service}>{service}</li>)}</ul>}
        <button type="button" className="studio-button studio-secondary" onClick={() => { setSent(undefined); setSelected([]); }}>New brief <ArrowUpRight size={16} /></button>
      </motion.div> : <form onSubmit={submit}>
        <fieldset disabled={busy}><legend>What would you like to create?</legend><div className="brief-pills">{catalog.map((item) => (
          <motion.button whileTap={{ scale: .97 }} type="button" key={item.name} aria-pressed={selected.includes(item.name)}
            style={{ "--pill": pillars[item.pillar].color } as MotionStyle} onClick={() => setSelected((current) => current.includes(item.name) ? current.filter((name) => name !== item.name) : [...current, item.name])}>
            <i />{item.name}
          </motion.button>
        ))}</div><div className="brief-fields">
          <label>Your name<input name="name" required maxLength={120} autoComplete="name" /></label>
          <label>Email or WhatsApp<input name="email" type="text" required maxLength={254} autoComplete="email" placeholder="Email address or phone number" /></label>
          <label className="brief-message">Project goals<textarea name="message" required rows={4} minLength={10} maxLength={4400} /></label>
          <div className="brief-trap" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        </div></fieldset>
        {error && <p role="alert" className="brief-error">{error}</p>}
        <button type="submit" className="studio-button studio-primary" disabled={busy}>{busy ? "Sending request…" : "Send request"} <Send size={16} /></button>
      </form>}
    </div>
  </div></section>;
}

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Boxes, Code2, Database, Layers3, ShieldCheck, Smartphone, X } from "lucide-react";
import { LayoutGroup, motion, type MotionStyle } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as Tabs from "@radix-ui/react-tabs";
import * as Dialog from "@radix-ui/react-dialog";
import Marquee from "react-fast-marquee";
import Tilt from "react-parallax-tilt";
import { catalog, pillars } from "./catalog";
import { Brief } from "./StudioControls";
import DevOrbit from "./DevOrbit";



const steps = [
  ["Discover", "We learn about your goals, customers and day-to-day needs."],
  ["Architect", "We plan a dependable system and agree on a clear way forward."],
  ["Build", "We create your product in thoughtful, manageable steps."],
  ["Validate", "We check that everything works well and feels right to use."],
  ["Deploy", "We launch your product with care."],
  ["Evolve", "We help it grow as your business changes."],
];
const concepts = [
  { name: "Online shop experience", service: 3, type: "Commerce · Concept", story: "A sample shopping experience designed to make browsing and placing an order feel straightforward." },
  { name: "A business at hand", service: 5, type: "Mobile app · Concept", story: "A sample mobile experience that brings everyday business services closer to customers." },
  { name: "Connected business tools", service: 6, type: "Business software · Concept", story: "A sample view of connected sales and business information in one simple place." },
  { name: "A reliable online home", service: 7, type: "Cloud · Concept", story: "A concept for a dependable online service that can support a growing audience." },
  { name: "Helpful AI, thoughtfully built", service: 11, type: "AI · Concept", story: "A concept for practical AI that assists people with repetitive everyday tasks." },
];

function usePreference(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia?.(query).matches ?? false);
  useEffect(() => {
    const media = window.matchMedia?.(query);
    if (!media) return;
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [query]);
  return matches;
}

export default function StudioHome() {
  const [pillar, setPillar] = useState(0);
  const [filter, setFilter] = useState("all");
  const reduced = usePreference("(prefers-reduced-motion: reduce)");
  const touch = usePreference("(hover: none), (pointer: coarse)");
  const page = useRef<HTMLDivElement>(null);

  function selectPillar(index: number) { setPillar(index); }

  useEffect(() => {
    if (reduced || !window.matchMedia || !page.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from(".reveal-section", { opacity: 0, y: 18, duration: .5, stagger: .08, clearProps: "all",
        scrollTrigger: { trigger: ".studio-capabilities", start: "top 82%" } });
      gsap.fromTo(".process-fill", { scaleX: 0 }, { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: ".studio-process", start: "top 78%", end: "bottom 58%", scrub: .45 } });
    }, page);
    return () => context.revert();
  }, [reduced]);

  return <div ref={page} className="studio">
    <section className="studio-hero">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="studio-container hero-layout">
        <div className="studio-hero-copy">
          <div className="studio-kicker"><span /> SOFTWARE ENGINEERING · DIGITAL SYSTEMS · PRODUCT DEVELOPMENT</div>
          <h1><span className="headline-line"><span>We architect software</span></span><span className="headline-line hero-ink"><span>that moves business forward.</span></span></h1>
          <div className="hero-intro">
            <p>We design and build dependable web platforms, mobile apps and digital systems for real business needs.</p>
            <div className="studio-actions"><a href="#brief" className="studio-button studio-primary">Start a project <ArrowUpRight size={17} /></a><a href="#work" className="studio-text-link">Explore our work <ArrowRight size={16} /></a></div>
          </div>
        </div>
        <div className="hero-visual">
          <DevOrbit />
        </div>
        <a className="hero-down" href="#capabilities">Explore engineering capabilities <ArrowRight size={15} /></a>
      </div>
    </section>
    <div className="technology-strip" aria-label="Engineering across the modern stack"><div className="studio-container">
      <span>Engineering across the modern stack</span><Ribbon reduced={reduced}>
        {"React · Next.js · TypeScript · Node.js · Python · Django · .NET · PostgreSQL · Docker · AWS · Azure · Android · REST APIs".split(" · ").map((name) => <span className="ribbon-item" key={name}>{name}</span>)}
      </Ribbon>
    </div></div>
    <section className="studio-section studio-capabilities" id="capabilities"><div className="studio-container">
      <div className="studio-kicker"><span /> WHAT WE DO</div>
      <div className="studio-section-heading"><h2>Engineering<br /><em>capabilities.</em></h2><p>From the first product idea to the systems behind it, we build software for real work.</p></div>
      <Tabs.Root value={String(pillar)} onValueChange={(value) => selectPillar(Number(value))}>
        <Tabs.List className="pillar-tabs" aria-label="Engineering capabilities">{pillars.map((item, index) => <Tabs.Trigger key={item.name} value={String(index)} style={{ "--pillar": item.color } as CSSProperties}><item.icon size={17} /><span>{item.short}</span></Tabs.Trigger>)}</Tabs.List>
        <Tabs.Content value={String(pillar)} className="service-cards">
          {catalog.map((item) => item.pillar === pillar && <article className="service-simple-card" key={item.name}>
            <span className="service-simple-icon" style={{ "--pillar": pillars[item.pillar].color } as CSSProperties}><ServiceIcon pillar={item.pillar} /></span>
            <h3>{item.name}</h3><p>{item.description}</p>
          </article>)}
        </Tabs.Content>
      </Tabs.Root>
    </div></section>
    <section className="studio-section studio-work" id="work"><div className="studio-container">
      <div className="studio-kicker"><span /> SELECTED WORK</div>
      <div className="studio-section-heading"><h2>Software built<br /><em>for people.</em></h2><p>Client work and product examples that show how we approach real needs.</p></div>
      <div className="kubatana-project-showcase"><Link to="/projects/kubatana-primary-school" className="kubatana-logo-project" aria-label="View Kubatana Primary School project"><img src="/kubatana-school-logo.png" alt="Kubatana Primary School crest" /><span>Kubatana Primary School</span><small>Education · Website</small></Link><div className="kubatana-context"><span>FEATURED PROJECT</span><h3>Kubatana Primary School</h3><p>A welcoming online home for school families, with admissions, school updates and community information.</p><a className="studio-text-link" href="https://kubatana.netlify.app/" target="_blank" rel="noopener noreferrer">Visit the live website <ArrowUpRight size={15} /></a></div></div>
      <LayoutGroup id="work-filters"><div className="work-filters" aria-label="Filter studio studies">
        {[["all", "All work"], ...pillars.map((item, index) => [String(index), item.short])].map(([value, name]) => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{filter === value && <motion.span layoutId="active-work-filter" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }} />}{name}</button>)}
      </div></LayoutGroup>
      <motion.div layout className="work-grid">{concepts.filter((concept) => filter === "all" || String(catalog[concept.service].pillar) === filter).map((concept) => {
        const item = catalog[concept.service];
        return <motion.article layout={!reduced} key={concept.name} style={{ "--card-tint": pillars[item.pillar].color } as MotionStyle}>
          <Dialog.Root><Tilt className="work-tilt" tiltEnable={!touch && !reduced} glareEnable={!touch && !reduced} glareMaxOpacity={.22} glareColor={pillars[item.pillar].color} tiltMaxAngleX={5} tiltMaxAngleY={5}>
            <Dialog.Trigger asChild><button className="work-card prism-border" type="button"><div className="work-art"><WorkImage service={concept.service} /></div><span className="work-title"><span><small>{concept.type}</small><strong>{concept.name}</strong></span><ArrowUpRight size={22} /></span></button></Dialog.Trigger>
          </Tilt><Dialog.Portal><Dialog.Overlay className="studio-dialog-overlay" /><Dialog.Content className="studio-dialog" style={{ "--card-tint": pillars[item.pillar].color } as CSSProperties}>
            <Dialog.Close className="dialog-close" aria-label="Close preview"><X size={21} /></Dialog.Close>
            <div className="studio-kicker"><span /> {concept.type} / STUDIO CONCEPT</div><Dialog.Title>{concept.name}</Dialog.Title>
            <div className="work-preview"><WorkImage service={concept.service === 11 ? 12 : concept.service} /></div><Dialog.Description>{concept.story}</Dialog.Description>
          </Dialog.Content></Dialog.Portal></Dialog.Root>
        </motion.article>;
      })}</motion.div>
      </div></section>
    <section className="studio-section studio-process" id="process"><div className="studio-container">
      <div className="studio-kicker"><span /> HOW WE BUILD</div><h2>Thoughtful work.<br /><em>Clear steps.</em></h2>
      <div className="process-track" aria-hidden="true"><div className="process-fill" /></div>
      <ol className="process-steps">{steps.map(([title, description], i) => <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </div></section>
    <ArchitectureSection />
    <PrinciplesSection />
    <Brief reduced={reduced} />
  </div>;
}

function ServiceIcon({ pillar }: { pillar: number }) {
  const Icon = [Layers3, Smartphone, Boxes, ShieldCheck][pillar];
  return <Icon size={20} strokeWidth={1.7} />;
}

function ArchitectureSection() {
  return <section className="studio-section architecture-section" id="architecture"><div className="studio-container architecture-layout">
    <div><div className="studio-kicker"><span /> SOFTWARE ARCHITECTURE</div><h2>Built beyond<br /><em>the interface.</em></h2><p>Great software is more than what people see. We engineer the systems, APIs, data, security and infrastructure behind a dependable experience.</p></div>
    <div className="architecture-flow" aria-label="A digital product connects people, web and mobile apps, shared services, data and cloud systems.">
      {[["People", "Your customers and team", Layers3], ["Web & mobile apps", "A clear experience on every screen", Smartphone], ["Business services", "The work behind each interaction", Code2], ["Data & integrations", "Information, tools and connections", Database], ["Cloud foundation", "Reliable systems ready to grow", Boxes]].map(([title, detail, Icon]) => <div className="architecture-node" key={title as string}><Icon size={19} /><span><strong>{title as string}</strong><small>{detail as string}</small></span></div>)}
      <div className="architecture-side-note"><ShieldCheck size={15} /> Security and reliability throughout</div>
    </div>
  </div></section>;
}

function PrinciplesSection() {
  const principles = [
    ["Architecture first", "We plan the structure before complexity starts to build."],
    ["Security by design", "We consider privacy and protection from the start."],
    ["Built to scale", "We make room to grow without adding needless complexity."],
    ["Maintainable by default", "We build clear systems that are easier to understand and improve."],
  ];
  return <section className="studio-section principles-section"><div className="studio-container">
    <div className="studio-kicker"><span /> HOW WE THINK</div><div className="studio-section-heading"><h2>Engineering<br /><em>principles.</em></h2><p>Good foundations make better products easier to build and care for.</p></div>
    <div className="principles-grid">{principles.map(([title, description], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
  </div></section>;
}

function WorkImage({ service }: { service: number }) {
  const scenes: Record<number, [number, number, string]> = {
    3: [0, 0, "Online grocery shopping and order management"],
    5: [50, 0, "Connected campus and organization services"],
    6: [100, 0, "A team connecting business tools and workflows"],
    7: [0, 100, "Cloud infrastructure and network operations"],
    11: [100, 100, "AI agents connected through an intelligent orchestrator"],
    12: [50, 100, "AI operations and monitoring dashboards"],
  };
  const [x, y, label] = scenes[service] ?? scenes[11];
  return <div className="work-scene" role="img" aria-label={label} style={{ backgroundPosition: `${x}% ${y}%` }} />;
}
function Ribbon({ children, reduced }: { children: ReactNode; reduced: boolean }) {
  if (reduced || typeof ResizeObserver === "undefined") return <div className="static-ribbon">{children}</div>;
  return <Marquee direction="left" speed={22} autoFill>{children}</Marquee>;
}



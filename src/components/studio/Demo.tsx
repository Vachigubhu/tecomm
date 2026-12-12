import { lazy, Suspense, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, ArrowUpRight, Boxes, CircleCheck, ScanLine, ShieldCheck, ShoppingBag } from "lucide-react";
import { catalog, pillars } from "./catalog";

const PrismCanvas = lazy(() => import("./PrismCanvas"));
const Globe = lazy(() => import("./Globe"));

const operationMetrics: Record<string, [string, string][]> = {
  "POS Systems": [["Transactions", "128"], ["Items in stock", "842"], ["Avg. checkout", "32s"]],
  "Android Apps": [["Active sessions", "2.4k"], ["Crash-free", "99.9%"], ["Cold start", "0.8s"]],
  ERPs: [["Orders routed", "342"], ["Stock accuracy", "99.4%"], ["Open requests", "18"]],
};
const cloudMetrics: Record<string, [string, string]> = {
  Docker: ["Images", "06"], Kubernetes: ["Replicas", "12"], "Cloud Services": ["Edge regions", "05"], "Software Upgrades": ["Migration batches", "04"],
};

export default function Demo({ service, speed, tint }: { service: typeof catalog[number]; speed: number; tint?: string }) {
  const color = tint ?? pillars[service.pillar].color;
  switch (service.demo) {
    case "cad":
      return <div className="demo-cad"><Suspense fallback={null}><PrismCanvas tint={color} speed={speed} cad /></Suspense><span>ORTHOGRAPHIC / XYZ</span></div>;
    case "poster":
      return <div className="demo-poster"><span>IDENTITY SYSTEM<br />GRAPHIC SPECIMEN</span><div /><strong>FORM<br />IN FLUX.</strong></div>;
    case "cloud":
      return <div className="demo-cloud"><Suspense fallback={null}><Globe speed={speed} /></Suspense><div className="demo-cluster"><Boxes size={19} /><span>{cloudMetrics[service.name][0]} <b>{cloudMetrics[service.name][1]}</b></span><div>{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ animationDelay: `${i * -.24}s` }} />)}</div></div></div>;
    case "security":
      return <div className="demo-security">
        <div className="radar"><div className="radar-sweep" /><svg viewBox="0 0 180 180" aria-hidden="true"><path d="M43 91 70 51 115 69 129 112 77 132 43 91 115 69 77 132 70 51 129 112" fill="none" stroke="#AC8AFF" strokeOpacity=".63" />{[[43,91],[70,51],[115,69],[129,112],[77,132]].map(([x,y], i) => <circle key={x} cx={x} cy={y} r="4" fill={["#FFB800","#FF78C3","#A88AFF","#00E5FF","#37EDB3"][i]} style={{ animationDelay: `${i * -.23}s` }} />)}</svg></div>
        <div className="packet-list"><ShieldCheck size={18} /><span>{service.name === "AI Consultancy" ? "Inference monitor" : "Threat telemetry"}</span><code>4F 8C 09 A1</code><code>2E B7 60 D3</code><code>88 F0 31 C9</code></div>
      </div>;
    case "operations":
      return <div className={`demo-dashboard ${service.name === "Android Apps" ? "demo-phone" : ""}`}><div><Activity size={16} /> {service.name} <span><CircleCheck size={14} /> Ready</span></div><div className="demo-metrics">{operationMetrics[service.name].map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div><div className="demo-bars">{[34, 49, 41, 62, 52, 77, 68, 89, 74, 96, 82, 100].map((height, i) => <i key={i} style={{ height: `${height}%`, animationDelay: `${i * -.13}s` }} />)}</div></div>;
    default:
      return <InterfaceDemo commerce={service.demo === "commerce"} />;
  }
}

function InterfaceDemo({ commerce }: { commerce: boolean }) {
  const [alternate, setAlternate] = useState(false);
  return <div className="demo-browser">
    <div className="browser-top"><i /><i /><i /><span>{commerce ? "Storefront / checkout" : "Responsive interface"}</span></div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div className="browser-body" key={String(alternate)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .14 }}>
        <div>
          <small>{commerce ? alternate ? "ORDER SUMMARY" : "COLLECTION 01" : alternate ? "COMPONENT LIBRARY" : "DESIGN SYSTEM"}</small>
          <strong>{commerce ? alternate ? "Checkout" : "Studio objects" : alternate ? "Build with patterns." : "Shape the interface."}</strong>
          {commerce ? <span><ShoppingBag size={13} /> {alternate ? "1 × Prism object · $48" : "Prism object · $48"}</span> : <span><ScanLine size={13} /> {alternate ? "Type · Color · Components" : "Interactive prototype"}</span>}
        </div>
        <div className={`browser-object${alternate ? " browser-object-alt" : ""}`}><ArrowUpRight size={15} /></div>
      </motion.div>
    </AnimatePresence>
    <button className="browser-action" type="button" onClick={() => setAlternate(!alternate)}>{commerce ? alternate ? "Back to storefront" : "Preview checkout" : alternate ? "Back to overview" : "Explore components"} <ArrowUpRight size={12} /></button>
  </div>;
}
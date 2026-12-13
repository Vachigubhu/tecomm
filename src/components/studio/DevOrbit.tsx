import { Bot, Smartphone, Cloud, Code2, Github, Network, Radio, ShieldCheck } from "lucide-react";
import type { CSSProperties } from "react";

function Docker() {
  return <svg viewBox="0 0 48 40" fill="currentColor" aria-hidden="true"><path d="M3 21h34c4 0 7-2 9-5-1-2-3-3-5-3 0-4-2-6-4-7-2 3-2 6-1 9-2 2-4 3-7 3H3v3Zm0 3h37c-2 9-9 14-20 14C10 38 5 34 3 24Z" />{[[6,11],[15,11],[24,11],[15,2],[24,2],[24,-7]].map(([x,y], i) => <rect key={i} x={x} y={y+7} width="7" height="7" rx=".7" />)}</svg>;
}

const technologies = [
  { name:"Containers", detail:"Docker · K8s", Icon:Docker, color:"#2496ed" },
  { name:"DevOps", detail:"GitHub · CI/CD", Icon:Github, color:"var(--fg)" },
  { name:"Cloud & Hosting", detail:"AWS · Cloudflare", Icon:Cloud, color:"#ed990b" },
  { name:"AI Solutions", detail:"Agents · Consultancy", Icon:Bot, color:"#a778ef" },
  { name:"Security", detail:"Cyber · AI Security", Icon:ShieldCheck, color:"#10b99a" },
  { name:"Mobile Apps", detail:"Android · iOS", Icon:Smartphone, color:"#3bbd7a" },
  { name:"Microservices", detail:"APIs · Integration", Icon:Network, color:"#089eaf" },
  { name:"IoT", detail:"Devices · Sensors", Icon:Radio, color:"#e39a24" },
];
export default function DevOrbit() {
  return <div className="dev-orbit" role="img" aria-label={`${technologies.map(({ name, detail }) => `${name}: ${detail}`).join(", ")} connected around software engineering`}>
    <div className="dev-orbit-ring" aria-hidden="true" />
    <div className="dev-orbit-core" aria-hidden="true"><Code2 /><span>ENGINEERED<br />TO CONNECT</span></div>
    <div className="dev-orbit-track" aria-hidden="true">{technologies.map(({ name, detail, Icon, color }, index) =>
      <div className="dev-orbit-position" key={name} style={{ "--orbit-delay":`${-index * 60 / technologies.length}s`, "--tech-color":color } as CSSProperties}>
        <div className="dev-orbit-counter"><div className="dev-orbit-card"><Icon /><span>{name}</span><small>{detail}</small></div></div>
      </div>
    )}</div>
  </div>;
}





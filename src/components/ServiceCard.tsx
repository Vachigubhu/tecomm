import {
  Activity, ArrowUpRight, Cloud, Code2, Compass, Layers3, ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "../data/services";

const icons = { compass: Compass, cloud: Cloud, code: Code2, shield: ShieldCheck, layers: Layers3, activity: Activity };

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  return (
    <Link className="service-card" to={`/services/${service.slug}`}>
      <div className="service-card-top">
        <span className="service-icon"><Icon size={20} strokeWidth={1.7} /></span>
        <span className="service-number">{service.number}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="card-link">Explore service <ArrowUpRight size={16} /></span>
    </Link>
  );
}

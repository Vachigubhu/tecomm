import {
  ArrowUpRight, Cloud, Code2, Layers3, Palette, ShieldCheck, Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Service } from "../data/services";

const icons = { palette: Palette, cloud: Cloud, code: Code2, shield: ShieldCheck, layers: Layers3, sparkles: Sparkles };

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  return (
    <motion.div
      whileHover={{ y: -6, rotateX: -1.2, rotateY: 1.2 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ transformPerspective: 900 }}
    >
    <Link className="service-card" to={`/services/${service.slug}`}>
      <div className="service-card-top">
        <span className="service-icon"><Icon size={20} strokeWidth={1.7} /></span>
        <span className="service-number">{service.number}</span>
      </div>
      {service.expanding && <span className="service-status">Roadmap</span>}
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="card-link">Explore service <ArrowUpRight size={16} /></span>
    </Link>
    </motion.div>
  );
}

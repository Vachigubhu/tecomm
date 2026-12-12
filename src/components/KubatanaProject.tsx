import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { kubatanaPath, kubatanaProject } from "../data/projects";

export function KubatanaArtwork() {
  return <div className="kubatana-art" aria-hidden="true">
    <div className="kubatana-art-icon"><BookOpen size={40} strokeWidth={1.35} /></div>
    <span>Unity is<br />Strength.</span>
  </div>;
}

export function KubatanaCard() {
  return <Link to={kubatanaPath} className="kubatana-card">
    <KubatanaArtwork />
    <div className="kubatana-card-info">
      <small>{kubatanaProject.category}</small>
      <h3>{kubatanaProject.name}</h3>
      <p>{kubatanaProject.summary}</p>
      <span className="studio-text-link">View project <ArrowUpRight size={16} /></span>
    </div>
  </Link>;
}

import { Blocks, Boxes, DraftingCompass, ShieldCheck } from "lucide-react";

export const pillars = [
  { name: "Design & Visual Branding", short: "Design & Branding", color: "#FF2A85", secondary: "#FF4D29", icon: DraftingCompass },
  { name: "Shops, Apps & Business Tools", short: "Shops & Business Tools", color: "#2563EB", secondary: "#10B981", icon: Blocks },
  { name: "Reliability, Growth & Cloud", short: "Growth & Cloud", color: "#06B6D4", secondary: "#0EA5E9", icon: Boxes },
  { name: "Smart AI & Protection", short: "AI & Protection", color: "#8B5CF6", secondary: "#F59E0B", icon: ShieldCheck },
];

type Demo = "interface" | "poster" | "cad" | "commerce" | "operations" | "cloud" | "security";
interface StudioService { name: string; pillar: number; demo: Demo; description: string }

export const catalog: StudioService[] = [
  { name: "Web Design", pillar: 0, demo: "interface", description: "Beautiful, modern websites that turn visitors into paying customers." },
  { name: "Graphics Design", pillar: 0, demo: "poster", description: "Memorable logos, brand identities, flyers and visuals that help you stand out." },
  { name: "Graphics Design with AutoCAD", pillar: 0, demo: "cad", description: "Crisp, accurate 2D and 3D technical drawings and design visuals." },
  { name: "E-Shopping Sites", pillar: 1, demo: "commerce", description: "Easy-to-use online stores where customers can browse and buy around the clock." },
  { name: "POS Systems", pillar: 1, demo: "operations", description: "Fast billing and simple stock tracking help every sale run smoothly." },
  { name: "Android Apps", pillar: 1, demo: "operations", description: "Custom mobile apps put your business in your customers' pockets." },
  { name: "ERPs", pillar: 1, demo: "operations", description: "One place to connect sales, staff and accounts." },
  { name: "Cloud Services", pillar: 2, demo: "cloud", description: "Dependable online hosting keeps your business open wherever you are." },
  { name: "Software Upgrades", pillar: 2, demo: "cloud", description: "We refresh and speed up the apps and systems you already rely on." },
  { name: "Docker", pillar: 2, demo: "cloud", description: "Careful packaging helps your software run smoothly in different places." },
  { name: "Kubernetes", pillar: 2, demo: "cloud", description: "Your apps stay ready when more customers visit." },
  { name: "AI Consultancy", pillar: 3, demo: "security", description: "Practical AI tools can save your team hours of repetitive work." },
  { name: "AI Security & Cybersecurity Consultancy", pillar: 3, demo: "security", description: "Protect your business, data and AI from online threats." },
];

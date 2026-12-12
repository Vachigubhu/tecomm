export interface Service {
  slug: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  outcomes: string[];
  idealFor: string;
  expanding?: boolean;
  icon: "palette" | "code" | "cloud" | "shield" | "sparkles" | "layers";
}

export const services: Service[] = [
  {
    slug: "web-design-uiux",
    number: "01",
    title: "Web Design & UI/UX Engineering",
    summary: "Turn complex journeys into clear, accessible interfaces that help users decide and act.",
    description: "We shape conversion-focused user experiences, practical design systems, and tested prototypes that give engineering teams a clear implementation target.",
    outcomes: ["Responsive interface and design system", "Interactive product prototype", "Accessibility and usability review"],
    idealFor: "Teams launching a product or improving the experience of an existing platform.",
    icon: "palette",
  },
  {
    slug: "web-development",
    number: "02",
    title: "Web Development",
    summary: "Build fast, maintainable full-stack applications around your real operational needs.",
    description: "We create React and TypeScript products with robust APIs, clear domain boundaries, and Core Web Vitals performance from architecture through delivery.",
    outcomes: ["Production web application", "API and system integration", "Testing, performance, and maintainability"],
    idealFor: "Businesses that need a dependable digital product or a modern replacement for legacy software.",
    icon: "code",
  },
  {
    slug: "cloud-services",
    number: "03",
    title: "Cloud Platforms & Services",
    summary: "Create secure, observable cloud foundations that scale without unnecessary cost.",
    description: "We plan migrations and platform improvements around reliability, automation, clear ownership, and cost-efficient operations.",
    outcomes: ["Cloud architecture and migration plan", "CI/CD and infrastructure automation", "Observability and cost controls"],
    idealFor: "Teams modernizing infrastructure or preparing an application for reliable growth.",
    icon: "cloud",
  },
  {
    slug: "cybersecurity-services",
    number: "04",
    title: "Cybersecurity Services",
    summary: "Reduce risk with secure-by-design reviews, focused remediation, and stronger access controls.",
    description: "We assess applications and infrastructure, identify practical risks, and improve authentication, authorization, threat modeling, and readiness.",
    outcomes: ["Application and infrastructure review", "Prioritized vulnerability remediation", "Security architecture and readiness plan"],
    idealFor: "Organizations that need clearer risk decisions or stronger assurance before scale.",
    icon: "shield",
  },
  {
    slug: "ai-consultancy",
    number: "05",
    title: "AI Consultancy",
    summary: "Move from AI experimentation to practical workflows, integrations, and measurable outcomes.",
    description: "We identify useful AI opportunities, design LLM and agent workflows, and build secure product features with appropriate human oversight.",
    outcomes: ["AI opportunity and risk assessment", "LLM or agent workflow prototype", "Production integration and evaluation"],
    idealFor: "Teams that want an evidence-led route into useful, governed AI capabilities.",
    icon: "sparkles",
  },
  {
    slug: "microservices-architecture",
    number: "06",
    title: "Microservices Architecture",
    summary: "Define an incremental path from focused modules to resilient distributed services.",
    description: "We help teams assess where decomposition creates real value and design API, event, gateway, deployment, and observability patterns that remain operable.",
    outcomes: ["Service decomposition and domain boundaries", "API and event-driven architecture", "Resilience and deployment strategy"],
    idealFor: "Growing systems and teams with a clear need for independent delivery or scale.",
    expanding: true,
    icon: "layers",
  },
];

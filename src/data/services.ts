export interface Service {
  slug: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  outcomes: string[];
  icon: "compass" | "cloud" | "code" | "shield" | "layers" | "activity";
}

export const services: Service[] = [
  {
    slug: "technology-strategy",
    number: "01",
    title: "Technology strategy",
    summary: "Make the complex feel clear. Turn business priorities into a focused, achievable technology roadmap.",
    description:
      "Good architecture starts with understanding where you want to go. We work alongside your team to assess the current landscape, clarify trade-offs, and shape a practical path forward.",
    outcomes: ["Architecture assessment and discovery", "Modernization roadmaps", "Technical due diligence and advisory"],
    icon: "compass",
  },
  {
    slug: "web-applications",
    number: "07",
    title: "Web & application development",
    summary: "Create accessible, responsive and maintainable applications for customers and internal teams.",
    description:
      "We design and implement web and application experiences with attention to usability, maintainability and the systems that support them.",
    outcomes: ["Responsive web applications", "Progressive and modern interfaces", "Application integration and maintenance"],
    icon: "code",
  },
  {
    slug: "digital-transformation",
    number: "08",
    title: "Digital transformation",
    summary: "Turn strategic priorities into practical, measurable technology programmes.",
    description:
      "We help organisations identify useful opportunities for technology change and turn them into sequenced, deliverable modernisation initiatives.",
    outcomes: ["Digital opportunity assessment", "Modernisation planning", "Delivery support and capability enablement"],
    icon: "compass",
  },
  {
    slug: "cloud-platforms",
    number: "02",
    title: "Cloud platforms",
    summary: "Build a secure, reliable foundation in the cloud—designed around how your teams actually work.",
    description:
      "From landing zones to platform engineering, we design and implement cloud environments that balance resilience, security, and delivery speed.",
    outcomes: ["Cloud architecture and migration", "Platform engineering and automation", "Reliability, cost, and operational readiness"],
    icon: "cloud",
  },
  {
    slug: "software-engineering",
    number: "03",
    title: "Software engineering",
    summary: "Ship thoughtfully designed software that stays understandable, adaptable, and ready to grow.",
    description:
      "We partner with product and engineering teams to shape and build applications, services, and integrations around the needs of the people using them.",
    outcomes: ["Application and API development", "System integration and modernization", "Developer experience and delivery practices"],
    icon: "code",
  },
  {
    slug: "microservices-architecture",
    number: "09",
    title: "Microservices architecture",
    summary: "Design independently deployable services that scale with your product and teams.",
    description:
      "We help teams decompose complex applications into well-bounded services, define resilient communication patterns, and build a practical path to operating distributed systems.",
    outcomes: ["Service decomposition and domain boundaries", "API and event-driven communication", "Resilience, observability, and deployment strategy"],
    icon: "layers",
  },
  {
    slug: "security-resilience",
    number: "04",
    title: "Security & resilience",
    summary: "Make security and reliability part of the design—not a last-minute layer on top.",
    description:
      "We help teams understand risk and build safer, more dependable systems with security, observability, and recovery in mind from the start.",
    outcomes: ["Security architecture and threat modeling", "Identity, access, and secure delivery", "Observability and resilience planning"],
    icon: "shield",
  },
  {
    slug: "data-architecture",
    number: "05",
    title: "Data architecture",
    summary: "Create trusted, well-governed data foundations that make better decisions possible.",
    description:
      "We bring structure to data platforms, integration patterns, and governance so that teams can make more useful data available responsibly.",
    outcomes: ["Data platform strategy", "Integration and information architecture", "Governance, quality, and responsible access"],
    icon: "layers",
  },
  {
    slug: "operations-enablement",
    number: "06",
    title: "Operations enablement",
    summary: "Help teams operate with confidence through useful signals, clear ownership, and repeatable practices.",
    description:
      "We improve the systems and habits behind reliable delivery, helping teams learn from production and continuously improve how they work.",
    outcomes: ["SRE and operational readiness", "CI/CD and infrastructure automation", "Team enablement and knowledge transfer"],
    icon: "activity",
  },
];

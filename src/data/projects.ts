export const kubatanaProject = {
  slug: "kubatana-primary-school",
  name: "Kubatana Primary School",
  category: "Education website",
  website: "https://kubatana.netlify.app/",
  location: "Epworth, Harare, Zimbabwe",
  summary: "A school website that gives families a clear path to admissions, school updates and ways to support the school.",
  features: [
    ["Admissions and enrolment", "The homepage gives prospective families a direct route to enrolment information."],
    ["School information", "Dedicated sections cover academics, student life, news and contact information."],
    ["School community", "The site makes school announcements visible and gives visitors a clear way to find out how to support the school."],
  ],
} as const;

export const kubatanaPath = `/projects/${kubatanaProject.slug}`;

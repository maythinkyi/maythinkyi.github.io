// All portfolio copy lives here. Everything is placeholder text: replace it with your own.

export const site = {
  name: "May Thin Kyi",
  logoText: "May Thin Kyi",
  year: 2026,
  email: "maythinkyi2003@gmail.com",
  location: "Yangon, Myanmar",
  navLinks: [
    { label: "about", href: "/#about" },
    { label: "experience", href: "/#experience" },
    { label: "skills", href: "/#services" },
    { label: "work", href: "/#work" },
    { label: "contact", href: "/#contact" },
  ],
  ctaLabel: "get in touch",
};

export const hero = {
  badge: "Software Engineer · 2+ years of experience",
  headline: "Passionate Software Engineer with a strong focus on system automation and effiency.",
  intro: ""
    // "A Software Engineer focused on building efficient and scalable software. Every project is a chance to learn, and I work with JavaScript, Go and Python ecosystems, and system integration through Apache Kafka, RabbitMQ and Redis.",
};

export const manifesto =
  "A Software Engineer specialized in Software Development, System Automation and Distributed Systems, worked with JavaScript, Golang, Python ecosystem having 2+ years of building production-grade Operation Support (OSS) Platform Systems including Ticketing System, Operation Support Portal and Controller Systems in Telecom/ISP environment.";

export const experience: {
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
  tags: string[];
}[] = [
  {
    company: "FRONTiiR",
    location: "Yangon, Myanmar",
    role: "Associate Software Engineer (R&D)",
    period: "Nov 2025 – Present",
    highlights: [
      "Design, architect and built the Ticketing System, Operations Support Portal and CLI automation tools to support Telecom/ISP operations",
      "Take responsibility for end-to-end module understanding, design, development, testing support, deployment support, and production issue follow-up.",
      "Built data migration scripts handling data integrity across 1K+ records during legacy system transition with zero corruption.",
      "Design and develop new features and enhancements on the Ticketing sub-systems such as automation workflow decision engine, call record services and external system integration.",
      "Designed Transactional reliability by implementing idempotent operations, bounded retries, timeouts and explicit failure states. Handle duplicate requests, uncertain data outcomes and reconciliation so the data remain correct.",
      "For Data Storage, messaging and event streaming, design MariaDB and MongoDB schemas, queries and use Redis as caching layer and distributed locking. Implement Event-Driven Pub/Sub workflows with reliable event publication and idempotent consumers by integrating RabbitMQ and Apache Kafka.",
      "Designed and built comprehensive load testing suite with K6, establishing performance baselines and surfacing bottlenecks before they reached to production environments."
    ],
    tags: ["Golang", "Python", "Apache Kafka", "RabbitMQ", "Redis", "MariaDB", "MongoDB", "K6 load testing"],
  },
  // {
  //   company: "Tech Code Solution",
  //   location: "Yangon, Myanmar",
  //   role: "Full Stack Developer",
  //   period: "2024 – 2025",
  //   highlights: [
  //     "Delivered full-stack features in Next.js, React, Node.js and TypeScript across the whole SDLC: frontend, backend APIs and database design.",
  //     "Turned Figma designs into responsive, production web pages.",
  //     "Added internationalization (i18n) to existing websites for multi-language support.",
  //     "Designed and tuned database schemas and queries for better performance.",
  //   ],
  //   tags: ["Next.js", "React", "Node.js", "TypeScript", "i18n", "Figma"],
  // },
];

export const services: {
  title: string;
  tags: string[];
  variant: "light" | "dark";
}[] = [
  {
    title: "Languages",
    tags: [ "Golang", "Python", "JavaScript", "TypeScript"],
    variant: "light",
  },
  {
    title: "Backend Engineering",
    tags: ["Concurrency Patterns", "Mutex", "Webhooks", "Background Jobs",
"Server-Sent-Event(SSE)"],
    variant: "light",
  },
  {
    title: "Databases",
    tags: [ "MariaDB", "MongoDB", "Redis","Database Design", "Transaction", "Locking", "Distributed Databases"],
    variant: "light",
  },
  {
    title: "Event Streaming and Messaging",
    tags: ["RabbitMQ", "Apache Kafka"],
    variant: "light",
  },
  {
    title: "Architecture",
    tags: ["Monolithic", "Microservices", "Distributed Systems", "Event-Driven", "Pub/Sub"],
    variant: "light",
  },
  {
    title: "Infrastructure",
    tags: ["Docker", "Gitlab CI", "CI/CD Pipelines"],
    variant: "light",
  },
];

export const industries = {
  description:
    "Systems I have built at my work, including operation support portal, ticketing platform and automation cli tools.",
  list: ["Operation Support Portal", "Telecom/ISP OSS Systems", "Ticketing System", "Automation CLI Tools"],
};

export const stats = [
  { value: 2, suffix: "+", label: "years of experience" },
  { value: 4, suffix: "+", label: "projects delivered" },
  { value: 1, suffix: "", label: "industries covered" },
];

export const testimonials = [
  {
    quote: "Placeholder testimonial. Replace it with a real quote from a client about the work you did together.",
    name: "Client Name",
    role: "CEO",
    company: "Company A",
  },
  {
    quote: "Placeholder testimonial. Describe the outcome and what made working together easy.",
    name: "Client Name",
    role: "CTO",
    company: "Company B",
  },
  {
    quote: "Placeholder testimonial. Keep it short and specific to the result.",
    name: "Client Name",
    role: "Founder",
    company: "Company C",
  },
  {
    quote: "Placeholder testimonial. Mention the product and how the new design changed daily use.",
    name: "Client Name",
    role: "Co-Founder",
    company: "Company D",
  },
  {
    quote: "Placeholder testimonial. Mention the team process and the results it delivered.",
    name: "Client Name",
    role: "Product Lead",
    company: "Company E",
  },
];

export const work = [
  {
    slug: "operation-support-portal",
    title: "Operation Support Portal",
    subtitle: "Telecom/ISP OSS System",
    tone: "from-emerald-900 to-emerald-600",
    tags: ["Python", "Web2py", "FastAPI", "RabbitMQ", "MongoDB"],
    industries: ["Telecom/ISP OSS System"],
    description:
      "SBS Network Device Controllers Inventory System. It keeps track of pole locations, the devices installed on each pole, and the current status of each device.",
    outcome:
      "Centralized place to see where every pole is located, what devices are installed on it, and whether each device is operating as expected.",
  },
  {
    slug: "ticketing-system",
    title: "Ticketing System",
    subtitle: "Telecom/ISP OSS System",
    tone: "from-indigo-900 to-violet-600",
    tags: ["Perl", "React", "Go", "REST APIs", "Apache Kafka", "Redis", "MySQL"],
    industries: ["Telecom/ISP OSS System"],
    description:
      "A ticketing system used by both technical and non-technical departments at a Telecom/ISP company, for tracking requests and issues from start to resolution.",
    outcome:
      "A ticketing platform for technical and non-technical departments at a Telecom/ISP company, extended with custom features and an automation workflow decision engine that routes each ticket to the right action.",
  },
];

export const footer = {
  address: ["Yangon, Myanmar"],
  phone: "(+95) 944 899 8082",
  emails: ["maythinkyi2003@gmail.com", "maythin.kyi@frontiir.net"],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/may-thin-kyi-023b861b6/" },
    { label: "GitHub", href: "https://github.com/maythinkyi" },
  ],
};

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
  "A Software Engineer specialized in Software Development, System Automation and Distributed Systems, worked with JavaScript, Golang, Python ecosystem having 2+ years of building Backend Services, Real-Time Data Streaming Pipelines, Workflow Automation and Automation CLI Tools in Telecom/ISP environment.";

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
      "Design, architect and built the Ticketing System, Operations Support Portal and CLI automation tools to support Telecom/ISP operations.",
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

export type WorkProject = {
  slug: string;
  title: string;
  subtitle: string;
  tone: string;
  tags: string[];
  industries: string[];
  description: string;
  outcome: string;
  responsibilities?: string[];
  impact?: string[];
};

export const work: WorkProject[] = [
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
  {
    slug: "rt-external-api",
    title: "RT External API",
    subtitle: "NOC Ticket Automation Service",
    tone: "from-sky-900 to-cyan-600",
    tags: [
      "Golang",
      "MariaDB",
      "Apache Kafka",
      "Redis",
      "Distributed Locking",
      "Transaction",
      "Concurrency Patterns",
      "Background Jobs",
      "Webhooks",
    ],
    industries: ["Telecom/ISP OSS System"],
    description:
      "FRONTiiR runs a fiber-to-the-home (FTTH) network. When a customer reports an internet or WiFi problem, a ticket goes to the Network Operations Center (NOC). Engineers had to check each part of the network one by one, from the central fiber equipment to the customer's router (OLT → splitter → ONU → CPE), and decide by hand whether to send the ticket to the field, LAN or infrastructure team. Most tickets followed the same patterns but took a lot of senior engineers' time, and the existing automation only ran as a CSV batch job every 2 hours.",
    outcome:
      "Replaced a 2-hour batch cycle with real-time ticket automation. Healthy-network tickets now resolve remotely in about 3 minutes, without a site visit.",
    responsibilities: [
      "Designed and built an asynchronous ticket-automation pipeline: when a trigger action happens, it pulls network data and applies the workflow decision engine rules.",
      "Built a dynamically configured workflow decision rule engine that turns senior NOC troubleshooting knowledge (network health → fault category → responsible team) into automated routing. Operations can adjust and configure the rules.",
      "Integrated Node-RED (live diagnostics for the router, ONU and fiber network), CPEMS (remote optimization of the customer's 2.4 GHz WiFi channel) and Kafka, with an inbound webhook plus a polling fallback for job results.",
      "Implemented idempotency for an at-least-once, event-driven pipeline: duplicate filtering on entry (24-hour window), per-ticket concurrency control and idempotent Kafka consumers, all backed by a shared state machine table that keeps every ticket consistent and auditable across services.",
      "Built background sweepers and a failure quarantine in Redis. Any failure sends the ticket back to NOC for manual review, so a ticket is never lost or sent to the wrong team.",
      "Built the reporting API behind the Report (daily, Manual Check and CSV export), giving NOC management visibility into automation results.",
    ],
    impact: [
      "Replaced the 2-hour automation batch cycle with real-time processing. The target is a remote-resolve MTTR under 5 minutes, and lifecycle tests showed about 3 minutes.",
      "Healthy-network tickets are resolved remotely without a site visit, which cuts field dispatch costs and customer wait time.",
    ],
  },
  {
    slug: "rt-util",
    title: "RT Util",
    subtitle: "RT Automation CLI",
    tone: "from-amber-900 to-orange-600",
    tags: ["Golang", "MariaDB", "Apache Kafka", "Background Jobs", "Command-Line Interface"],
    industries: ["Telecom/ISP OSS System"],
    description:
      "A CLI tool for bulk and automated ticket operations. NOC and support teams used to update hundreds of tickets by hand for queue transfers, remote-resolve closures and KPI data fixes, which was slow, error-prone and hurt the accuracy of service KPIs.",
    outcome:
      "Turned repetitive bulk ticket updates into single commands, and serves as the processing engine for real-time NOC Remote Resolve automation.",
    responsibilities: [
      "Built an event-driven subscriber that applies automation decisions to tickets: it changes queue, status, root-cause fields and comments through the RT REST2 API, and starts remote WiFi channel optimization on the customer's device.",
      "Built CLI commands for operations workflows: remote-resolve updates, queue transfers to field and LAN teams, ticket closing, comment updates and KPI record cleanup, all driven by CSV input.",
      "Integrated SMTP email notifications.",
    ],
    impact: [
      "Turned repetitive bulk ticket updates into single commands, saving NOC and support teams hours of manual work.",
      "Root-cause categories are now recorded consistently, which makes service KPI reporting more accurate.",
      "Serves as the processing engine for the real-time NOC Remote Resolve automation.",
    ],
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

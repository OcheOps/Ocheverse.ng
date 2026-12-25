// Single source of truth for /hire, /projects, /speaking.
// Facts mirror public/david-gideon-cv.pdf (web copy of the Senior Solutions Architect CV): update both together.

export const profile = {
  name: "David Gideon",
  headline: "Technical Lead and Senior Solutions Architect, Cumulus HQ (AWS Advanced Partner)",
  location: "Lagos, Nigeria",
  availability: "Open to remote, hybrid and on-site roles · Open to relocation",
  rolesSought: [
    "Platform / Cloud Engineer",
    "Solutions Architect",
    "DevSecOps Engineer",
    "Developer Relations",
  ],
  email: "ocheworks@gmail.com",
  linkedin: "https://www.linkedin.com/in/gideonodavid/",
  github: "https://github.com/OcheOps",
  cv: "/david-gideon-cv.pdf",
  // Set to a Cal.com / Calendly URL to show a "Book a call" button
  bookingUrl: "https://cal.com/oche-wur6t1",
  certificationsUrl: "https://www.linkedin.com/in/gideonodavid/details/certifications/",
  credlyUrl: "https://www.credly.com/users/oche-gideon",
};

export const impact = [
  {
    value: "75%",
    label: "faster deployments",
    detail: "3 hours → 45 minutes across 20+ environments",
    where: "Coronation Group",
  },
  {
    value: "50%",
    label: "cloud spend cut",
    detail: "$6,000 → $3,000 a month in regulated financial services",
    where: "Coronation Group",
  },
  {
    value: "$3,000",
    label: "saved a month",
    detail: "About $3,000 a month, migrating an FMCG client from Google Cloud to AWS with a RAG system on Amazon Bedrock",
    where: "Cumulus HQ · AWS Advanced Partner",
  },
  {
    value: "7",
    label: "client engagements",
    detail: "Fintech, government, healthtech, FMCG and edtech",
    where: "Cumulus HQ · AWS Advanced Partner",
  },
];

export const experience = [
  {
    role: "Technical Lead and Senior Solutions Architect",
    company: "Cumulus HQ (AWS Advanced Partner)",
    dates: "Nov 2025 – Present",
    type: "Full-time",
    summary:
      "Joined as Solutions Architect in November 2025 and was promoted to Technical Lead and Senior Solutions Architect from January 2027. Lead architecture on seven client engagements; led an FMCG client's migration from Google Cloud to AWS and designed a RAG system on Amazon Bedrock for it, saving about $3,000 a month.",
  },
  {
    role: "Solutions Architect and DevOps Engineer",
    company: "Coronation Group",
    dates: "Jan 2025 – Jan 2026",
    type: "Full-time",
    summary:
      "Hybrid cloud architecture across AWS and Azure for regulated financial systems; cut deployment time from about 3 hours to 45 minutes and monthly cloud spend from about $6,000 to $3,000.",
  },
  {
    role: "System Network Administrator",
    company: "Nigerian Ports Authority",
    dates: "Nov 2023 – Oct 2024",
    type: "Professional experience",
    summary: "Kept multi-site data centres at 99.99% uptime; automated configuration management with Ansible and hardened the firewall and VPN perimeter.",
  },
  {
    role: "DevOps Engineer",
    company: "Redeemer’s University",
    dates: "Oct 2022 – Aug 2023",
    type: "Contract",
    summary: "Moved backend systems into Docker and Kubernetes, and wrote reusable Terraform modules for provisioning.",
  },
];

// `repo` is used to pull live description/language/last-push from GitHub at build time.
export const projects = [
  {
    slug: "clyra-oss",
    name: "Clyra OSS",
    repo: "OcheOps/Clyra-OSS",
    tagline: "Prompt → editable cloud architecture diagram → deployable Terraform.",
    problem:
      "Architecture diagrams and the infrastructure code that implements them drift apart the moment either one changes.",
    built:
      "An architecture workbench: describe a system, get an editable multi-cloud diagram, export Terraform or CloudFormation, or reverse-ingest existing HCL back into a diagram. Ships an MCP server so Claude Desktop can drive it.",
    stack: ["TypeScript", "Terraform", "CloudFormation", "MCP"],
    showStars: false,
  },
  {
    slug: "infra-monitor",
    name: "Infra Monitor",
    repo: "OcheOps/Infra-Monitor",
    tagline: "Self-hosted monitoring for your servers, apps and sites in one CLI.",
    problem:
      "Standing up Prometheus, Grafana, Loki and alerting by hand takes days, so small teams run without observability.",
    built:
      "A guided installer that deploys the full stack on Docker Compose or Kubernetes, with agents, an HTTPS status page, a daily digest and opt-in AI explanations of alerts.",
    stack: ["Go", "Prometheus", "Grafana", "Loki", "Kubernetes"],
    showStars: false,
  },
  {
    slug: "passy",
    name: "Passy",
    repo: "OcheOps/passy",
    tagline: "A terminal-first, encrypted password manager.",
    problem: "Engineers live in the terminal but password managers make them leave it.",
    built:
      "A local AES-256-GCM encrypted vault with clipboard copy and a password generator, packaged for APT and DNF with cross-platform release builds.",
    stack: ["Go", "AES-256-GCM", "APT/DNF packaging"],
    showStars: false,
  },
  {
    slug: "paths-in-tech",
    name: "Paths-in-TECH",
    repo: "OcheOps/Paths-in-TECH",
    tagline: "A public career guide for people finding it hard in tech.",
    problem: "Newcomers to tech get conflicting, gatekept advice about where to start.",
    built:
      "An open, community-starred guide mapping career paths into tech, maintained in public.",
    stack: ["Community", "Technical writing"],
    showStars: true,
  },
];

// Grouped like the CV. Dates follow Credly where a badge exists (the verifiable record).
export const certifications = [
  {
    group: "Architecture & strategy",
    items: [
      { issuer: "AWS", name: "Solutions Architect Professional", date: "Mar 2026", verify: "https://www.credly.com/badges/1d840d8b-82ee-4396-aec2-ae0335ad148e" },
      { issuer: "AWS", name: "Advanced Networking Specialty", date: "Sep 2026", verify: "https://www.credly.com/badges/450a28ac-e6d5-4bc7-90e7-e8d02f50bb94" },
      { issuer: "AWS", name: "AI Business Strategist", date: "Oct 2026", verify: "https://www.credly.com/badges/9736af63-f73a-4de7-879a-c9e01d37be98" },
      { issuer: "Google Cloud", name: "Professional Cloud Architect", date: "Jan 2026", verify: "https://www.credly.com/badges/0fc7b78e-f826-4846-95c1-4182212829f5" },
      { issuer: "Microsoft", name: "Azure Solutions Architect Expert", date: "Mar 2026" },
    ],
  },
  {
    group: "Cloud & networking",
    items: [
      { issuer: "Microsoft", name: "Azure Network Engineer Associate", date: "May 2026" },
      { issuer: "Microsoft", name: "Azure Administrator Associate", date: "Mar 2025" },
      { issuer: "Microsoft", name: "Azure Developer Associate", date: "Mar 2025" },
      { issuer: "Oracle", name: "Multicloud Architect Professional", date: "Oct 2025" },
      { issuer: "Oracle", name: "Architect Professional", date: "Oct 2025" },
      { issuer: "AWS", name: "Solutions Architect Associate", date: "Jul 2025", verify: "https://www.credly.com/badges/b482cf4f-a96c-4758-892f-25ca6d575abc" },
    ],
  },
  {
    group: "Platform & security",
    items: [
      { issuer: "CNCF", name: "Kubernetes and Cloud Native Associate (KCNA)", date: "Jun 2025", verify: "https://www.credly.com/badges/2c099085-271e-4b82-a684-b9af4d70129f" },
      { issuer: "Gremlin", name: "Certified Chaos Engineering Practitioner" },
      { issuer: "Tigera", name: "Certified Calico Operator: AWS Expert", date: "Apr 2025", verify: "https://www.credly.com/badges/ad080d1c-0188-43d6-9776-2bd97044f267" },
      { issuer: "ISO", name: "ISO/IEC 27001:2022 Information Security Associate" },
    ],
  },
];

// Talks given. Empty until the first one: the /speaking page handles that honestly.
export const talks = [];

export const speakingTopics = [
  {
    title: "Halving a cloud bill in regulated fintech",
    blurb: "How we took monthly spend from $6k to $3k without slowing delivery or failing an audit.",
  },
  {
    title: "Shifting security left across 100+ pipelines",
    blurb: "SAST, DAST and policy checks that engineers don’t route around, and Go tooling that made review take minutes.",
  },
  {
    title: "Self-hosting CI when the cloud says no",
    blurb: "Billing locks, 40 KB/s uplinks and Cloudflare 524s: running GitHub Actions on your own runners over Tailscale.",
  },
  {
    title: "RAG on Amazon Bedrock for real businesses",
    blurb: "What a retrieval-augmented generation system for an FMCG client actually looked like, cost and all.",
  },
  {
    title: "Building a tech career from Nigeria",
    blurb: "Leveling, remote work and the gap between local and global engineering expectations.",
  },
];

export const speakingFormats = ["Conference talks", "Meetups", "Workshops", "Podcasts", "Panels", "Livestreams"];

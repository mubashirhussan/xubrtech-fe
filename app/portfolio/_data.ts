export type Metric = { value: string; label: string };
export type ApproachStep = { step: string; title: string; desc: string };
export type TechCategory = { category: string; items: string[] };
export type Testimonial = { quote: string; name: string; role: string };

export type CaseStudy = {
  slug: string;
  name: string;
  industry: string;
  tagline: string;
  summary: string;
  client: string;
  duration: string;
  team: string;
  year: string;
  problem: string;
  solution: string;
  result: string;
  metrics: Metric[];
  approach: ApproachStep[];
  techStack: TechCategory[];
  testimonial?: Testimonial;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "flowdesk-crm",
    name: "FlowDesk CRM Platform",
    industry: "SaaS · UAE",
    tagline: "A multi-tenant CRM that turned manual lead chaos into automated revenue.",
    summary:
      "FlowDesk needed to replace fragile spreadsheets with a real sales platform. We designed and shipped a multi-tenant CRM with pipelines, automations, and role-based access — built for fast onboarding and predictable scaling.",
    client: "FlowDesk Inc.",
    duration: "3 months",
    team: "1 PM · 3 engineers · 1 designer",
    year: "2024",
    problem:
      "FlowDesk's sales team was managing leads across multiple spreadsheets and inboxes. Follow-ups were missed, attribution was guesswork, and onboarding new reps took weeks. Reporting required manual exports and there was no single source of truth for pipeline health.",
    solution:
      "XubrTech built a multi-tenant CRM with sales pipelines, task automation, role-based dashboards, and a clean activity timeline. We integrated email, calendar, and Slack so reps lived inside one workflow — not five.",
    result:
      "Within 3 months, lead response time improved by 48% and monthly conversions jumped 31%. The team eliminated manual reporting entirely and onboarded new reps in days, not weeks.",
    metrics: [
      { value: "48%", label: "Faster response" },
      { value: "31%", label: "More conversions" },
      { value: "3 mo", label: "To launch" },
      { value: "0", label: "Manual reports" },
    ],
    approach: [
      {
        step: "01",
        title: "Discovery sprint",
        desc: "Two weeks of stakeholder interviews and pipeline mapping to lock scope and KPIs.",
      },
      {
        step: "02",
        title: "Architecture & design",
        desc: "Multi-tenant data model, role permissions, and a clean Figma system aligned with the brand.",
      },
      {
        step: "03",
        title: "Iterative build",
        desc: "Weekly demos, real user testing with sales reps, and tight feedback loops.",
      },
      {
        step: "04",
        title: "Launch & scale",
        desc: "Phased rollout with training, observability, and a 30-day stabilisation window.",
      },
    ],
    techStack: [
      {
        category: "Frontend",
        items: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
      },
      {
        category: "Backend",
        items: ["Node.js", "PostgreSQL", "Prisma", "Redis"],
      },
      {
        category: "Infra & tools",
        items: ["Azure", "Docker", "GitHub Actions", "Sentry"],
      },
    ],
    testimonial: {
      quote:
        "XubrTech turned our idea into a polished SaaS product in under 12 weeks. Their communication and speed were exceptional.",
      name: "Sara Mitchell",
      role: "Founder, FlowDesk",
    },
  },
  {
    slug: "medibridge-telehealth",
    name: "MediBridge Telehealth App",
    industry: "Healthcare · UK",
    tagline: "A secure cross-platform telehealth app onboarding 12K+ patients in 90 days.",
    summary:
      "MediBridge needed a HIPAA-aware mobile experience for appointment booking, video consultations, and prescriptions. We delivered a polished iOS + Android app with deep clinical integrations.",
    client: "MediBridge Health",
    duration: "5 months",
    team: "1 PM · 4 engineers · 1 designer · 1 QA",
    year: "2024",
    problem:
      "Patients struggled with phone-based booking and clinicians had no unified view of patient history during remote consultations. The provider needed a secure mobile app that respected privacy regulations while delivering a delightful booking and consultation experience.",
    solution:
      "We delivered a cross-platform mobile app with secure video calls, e-prescriptions, integrated patient records, push reminders, and an admin web portal for clinicians. End-to-end encryption and audit logs were baked in from day one.",
    result:
      "MediBridge onboarded 12,000 patients in the first 90 days, reduced no-shows by 27%, and unlocked a new revenue stream from remote consultations.",
    metrics: [
      { value: "12K+", label: "Users / 90 days" },
      { value: "27%", label: "Fewer no-shows" },
      { value: "iOS+Android", label: "Cross-platform" },
      { value: "5 mo", label: "From concept" },
    ],
    approach: [
      {
        step: "01",
        title: "Compliance-first design",
        desc: "We mapped data flows against UK NHS guidance and GDPR requirements before any code was written.",
      },
      {
        step: "02",
        title: "Patient + clinician research",
        desc: "Field interviews with both sides shaped two distinct, role-aware experiences.",
      },
      {
        step: "03",
        title: "Secure engineering",
        desc: "Encrypted video, e-prescription signing, audit trails, and zero-trust API access.",
      },
      {
        step: "04",
        title: "Phased rollout",
        desc: "Beta with one clinic, then a regional rollout with white-glove onboarding.",
      },
    ],
    techStack: [
      {
        category: "Mobile",
        items: ["React Native", "Expo", "TypeScript", "WebRTC"],
      },
      {
        category: "Backend",
        items: ["Node.js", ".NET APIs", "PostgreSQL", "Redis"],
      },
      {
        category: "Infra & security",
        items: ["AWS", "Cloudflare", "OAuth2", "End-to-end encryption"],
      },
    ],
    testimonial: {
      quote:
        "From architecture to deployment, they made complex decisions easy for our non-technical team.",
      name: "David Laurent",
      role: "CEO, MediBridge",
    },
  },
  {
    slug: "cartpilot-ai",
    name: "CartPilot AI Assistant",
    industry: "Ecommerce · Global",
    tagline: "An AI support agent that cut ticket load 42% and lifted CSAT to 4.6/5.",
    summary:
      "CartPilot's support team was drowning in repetitive tickets. We embedded an AI assistant trained on their product catalog, FAQs, and ticket history — with safe handoff to human agents.",
    client: "CartPilot Commerce",
    duration: "2 months",
    team: "1 PM · 2 engineers · 1 ML specialist",
    year: "2025",
    problem:
      "Support volume was growing faster than the team could hire. Customers waited hours for basic answers, agents repeated themselves on the same 20 questions, and CSAT was sliding. Off-the-shelf chatbots felt robotic and broke trust.",
    solution:
      "We built a retrieval-augmented AI assistant grounded in CartPilot's product data, policies, and historical resolutions. It handles tier-1 queries instantly, escalates ambiguous cases to humans with full context, and learns from every resolved ticket.",
    result:
      "Support ticket load dropped 42% in the first month, CSAT rose from 3.8 to 4.6, and the team finally had time to handle high-value, complex cases.",
    metrics: [
      { value: "42%", label: "Ticket reduction" },
      { value: "4.6/5", label: "CSAT score" },
      { value: "24/7", label: "Coverage" },
      { value: "2 mo", label: "Time to value" },
    ],
    approach: [
      {
        step: "01",
        title: "Knowledge audit",
        desc: "We mapped CartPilot's product catalog, policies, and 18 months of resolved tickets.",
      },
      {
        step: "02",
        title: "RAG architecture",
        desc: "Vector search over a curated knowledge base with citations on every answer.",
      },
      {
        step: "03",
        title: "Safe handoff",
        desc: "Confidence thresholds, human escalation paths, and a feedback loop for continuous learning.",
      },
      {
        step: "04",
        title: "Operate & improve",
        desc: "Weekly evaluation reports, prompt updates, and knowledge-base tuning.",
      },
    ],
    techStack: [
      {
        category: "AI & ML",
        items: ["OpenAI GPT-4", "LangChain", "Pinecone", "Embeddings"],
      },
      {
        category: "Application",
        items: ["Next.js", "Python", "FastAPI", "PostgreSQL"],
      },
      {
        category: "Infra & ops",
        items: ["Vercel", "AWS", "Datadog", "PostHog"],
      },
    ],
    testimonial: {
      quote:
        "We reduced manual operations by 65% after XubrTech built our custom internal platform. They felt like an in-house team.",
      name: "Ahmed Khan",
      role: "COO, CartPilot",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getRelatedCaseStudies(slug: string, limit = 2): CaseStudy[] {
  return caseStudies.filter((cs) => cs.slug !== slug).slice(0, limit);
}

export type Project = {
    slug: string;
    domain: string;
    company: string;
    description: string;
    tags: string[];
    href: string;
    spotlight: string;
    border: string;
    accent: string;
    accentBg: string;
    readTime: string;
    role: string;
    metric: string;
    highlight: boolean;
    conceptual?: boolean;
    image?: { src: string; alt: string };
    keyDecision?: string;
    teamSize?: string;
    liveLink?: { url: string; label: string };
    stakeholders?: string;
};

export const PROJECTS: Project[] = [
    {
        slug: "aulys",
        domain: "AI / ML",
        company: "Aulys",
        description: "I found out 96% of the web fails accessibility — then built a Figma plugin that scans 500 layers in under 10 seconds and tells you exactly what to fix.",
        tags: ["AI Agent", "Figma Plugin", "Typescript"],
        href: "/work/aulys",
        spotlight: "rgba(16, 185, 129, 0.12)",
        border: "group-hover:border-emerald-500/30",
        accent: "from-[#00BC7C] to-[#009B66]",
        accentBg: "bg-[#002B1D]",
        readTime: "12 min read",
        role: "Design Engineer",
        metric: "WCAG 2.2 AAA Compliance",
        highlight: true,
        keyDecision: "Chose to build a Figma plugin over a standalone web app — closer to where designers work, but meant learning the Plugin API from scratch.",
        teamSize: "Solo — design, code, and product",
        liveLink: { url: "https://aulys-app.vercel.app", label: "Live product" },
        stakeholders: "30+ beta designers, Figma community",
    },
    {
        slug: "aulys-code",
        domain: "AI / ML",
        company: "Aulys Code",
        description: "Accessibility audits live too late — after code ships. So I built a VS Code extension that flags WCAG violations inline as you type, explains them in plain English, and fixes them in one click.",
        tags: ["VS Code Extension", "AI Agent", "Typescript"],
        href: "/work/aulys-code",
        spotlight: "rgba(59, 130, 246, 0.12)",
        border: "group-hover:border-blue-500/30",
        accent: "from-[#3B82F6] to-[#2563EB]",
        accentBg: "bg-[#0B1E3D]",
        readTime: "9 min read",
        role: "Design Engineer",
        metric: "Real-time WCAG in the IDE",
        highlight: false,
        keyDecision: "Chose real-time inline detection over post-save audits — harder to build, but catches violations at the moment of creation when context is fresh.",
        teamSize: "Solo across a 3-workspace monorepo",
        stakeholders: "VS Code marketplace, AI backend",
    },
    {
        slug: "infosys",
        domain: "AI / ML",
        company: "Infosys × Imagine Learning",
        description: "GenAI tooling for K-12 teachers, plus TalentBridge — an internal staffing platform. The hard part was never the model. It was getting teachers to trust its output enough to act on it.",
        tags: ["Design System", "AI Platform", "B2B"],
        href: "/work/infosys",
        spotlight: "rgba(59, 130, 246, 0.12)",
        border: "group-hover:border-blue-500/30",
        accent: "from-blue-400 to-indigo-500",
        accentBg: "bg-blue-950",
        readTime: "10 min read",
        role: "Senior Product Designer",
        metric: "~70% faster assessments (pre/post time-on-task)",
        highlight: false,
        keyDecision: "Chose to build a unified design system over bespoke screens per team — more upfront work, but zero component forks across 5 teams.",
        teamSize: "Lead designer coordinating 5 product teams",
        stakeholders: "5 product teams, 3 PMs, engineering leads, CDO",
    },
    {
        slug: "simplifai",
        domain: "Enterprise",
        company: "Simplifai Workflow Engine",
        description: "Enterprise teams were building AI workflows in spreadsheets. I redesigned the entire product experience — adoption went from stuck to 73% in one quarter.",
        tags: ["Node Builder", "UX Strategy", "Enterprise"],
        href: "/work/simplifai",
        spotlight: "rgba(249, 115, 22, 0.12)",
        border: "group-hover:border-orange-500/30",
        accent: "from-orange-400 to-amber-500",
        accentBg: "bg-orange-950",
        readTime: "8 min read",
        role: "Lead Product Designer",
        metric: "73% workflow completion lift",
        highlight: false,
        keyDecision: "Traded pixel-perfect polish for speed — shipped the redesigned Flow Builder in weeks, not months, to validate the IA shift before investing in detail.",
        teamSize: "Only designer on a team of 8 engineers",
        stakeholders: "8 enterprise clients (JTBD interviews), 3 PMs, engineering lead",
    },
    {
        slug: "simplifai-design-system",
        domain: "Design Systems",
        company: "Simplifai Design System",
        description: "Five teams, five different buttons. I built the semantic token architecture and the Figma → React sync pipeline that put all of them on one library.",
        tags: ["Figma Tokens", "React", "Architecture"],
        href: "/work/simplifai-design-system",
        spotlight: "rgba(99, 102, 241, 0.12)",
        border: "group-hover:border-indigo-500/30",
        accent: "from-indigo-400 to-violet-500",
        accentBg: "bg-indigo-950",
        readTime: "6 min read",
        role: "Design Systems Lead",
        metric: "28 components, zero forks across 5 teams",
        highlight: false,
        keyDecision: "Chose semantic token architecture over hardcoded values — more work upfront, but enabled automated Figma-to-React handoff.",
        teamSize: "Design systems lead, 1 frontend engineer",
        stakeholders: "5 product teams, 3 frontend leads, design ops",
    },
    {
        slug: "ai-match-engine",
        domain: "AI / ML",
        company: "AI Match Engine",
        description: "Built a fully functional Multi-Agent AI system directly into my portfolio. One agent drafts the match against my case studies, a second reviews the draft for specific evidence, and the Analyzer gets one pass to revise.",
        tags: ["Multi-Agent AI", "Next.js", "Supabase"],
        href: "/work/ai-match-engine",
        spotlight: "rgba(99, 102, 241, 0.12)",
        border: "group-hover:border-indigo-500/30",
        accent: "from-[#6366F1] to-[#4F46E5]",
        accentBg: "bg-[#1E1B4B]",
        readTime: "4 min read",
        role: "Design Engineer",
        metric: "Two-agent review loop, live in production",
        highlight: false,
        keyDecision: "Built multi-agent debate system instead of simple keyword matching — more complex, but produces defensible reasoning hiring managers can verify.",
        teamSize: "Solo — design, code, AI architecture",
        liveLink: { url: "/compatibility", label: "Try it live" },
        stakeholders: "Groq + Gemini fallback, Supabase, hiring managers (end users)",
    },
    {
        slug: "medsecure",
        domain: "Healthcare",
        company: "MedSecure App",
        description: "Patient records are sensitive. Doctors are busy. Designed a secure, blockchain-backed patient portal that doctors actually want to use.",
        tags: ["Mobile App", "Healthcare", "Web3"],
        href: "/work/medsecure",
        spotlight: "rgba(16, 185, 129, 0.12)",
        border: "group-hover:border-emerald-500/30",
        accent: "from-emerald-400 to-teal-500",
        accentBg: "bg-emerald-950",
        readTime: "6 min read",
        role: "UX/UI Designer",
        metric: "8 languages, offline-capable",
        highlight: false,
        conceptual: true,
        keyDecision: "Traded feature breadth for accessibility depth — fewer screens, but every flow WCAG-compliant for patients with disabilities.",
        teamSize: "Solo designer, 3 engineers (concept)",
        stakeholders: "Medical advisors, accessibility consultants",
    },
];

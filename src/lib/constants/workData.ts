export interface ShippedWorkItem {
  id: string;
  code: string;
  slug: string;
  title: string;
  sector: string;
  category: string;
  challenge: string;
  approach: string;
  outcome: string;
  summary: string;
  stack: string[];
  architectureSummary: string;
  architectureLayers: { layer: string; detail: string }[];
  deliverables: string[];
  externalUrl?: string;
  externalLabel?: string;
}

export const SHIPPED_WORK: ShippedWorkItem[] = [
  {
    id: "railway",
    code: "ENGAGEMENT 01",
    slug: "railway-concession-management",
    title: "Railway Concession Management System",
    sector: "Transit & Institutional",
    category: "INSTITUTIONAL PLATFORM",
    challenge:
      "Manual paper-based concession queues and fragmented student verification across administrative desks.",
    approach:
      "Architected a role-governed Spring Boot and React portal with JWT/OTP authentication and MySQL audit logging.",
    outcome:
      "Centralized digital verification, multi-tier officer approvals, and exportable concession certificate records.",
    summary:
      "Role-governed institutional verification and transit pass platform replacing manual paper workflows with structured approvals.",
    stack: ["Spring Boot", "React", "MySQL", "JWT", "OTP Auth"],
    architectureSummary:
      "Spring Boot backend enforcing role-based access control (Student, Staff, Admin), JWT session tokens, OTP verification, and MySQL audit logs.",
    architectureLayers: [
      { layer: "Auth & RBAC", detail: "JWT + OTP student verification & staff roles" },
      { layer: "Core API", detail: "Spring Boot approval state machine & exports" },
      { layer: "Data Store", detail: "MySQL relational records & immutable audit log" },
    ],
    deliverables: [
      "Multi-role portal for students and verification staff",
      "OTP-secured authentication & JWT session handling",
      "Certificate range reporting & CSV export console",
    ],
  },
  {
    id: "stemfusion",
    code: "ENGAGEMENT 02",
    slug: "stemfusion",
    title: "STEMFUSION",
    sector: "Education Technology",
    category: "DIGITAL LEARNING PLATFORM",
    challenge:
      "Disconnected workshop discovery and scattered STEM curriculum assets across partner institutions.",
    approach:
      "Engineered a modular React platform backed by Python/Flask services and a normalized MySQL curriculum catalog.",
    outcome:
      "Unified project library, structured curriculum delivery, and streamlined institutional inquiry routing.",
    summary:
      "Education platform built for hands-on STEM learning, categorized project discovery, and interactive curriculum delivery.",
    stack: ["React", "TypeScript", "Python", "Flask", "MySQL"],
    architectureSummary:
      "Modular React frontend coupled with a Python/Flask API and normalized MySQL catalog for curriculum modules and workshop inquiries.",
    architectureLayers: [
      { layer: "Interface", detail: "Responsive React catalog & curriculum views" },
      { layer: "Services", detail: "Python/Flask REST endpoints & inquiry routing" },
      { layer: "Persistence", detail: "MySQL relational schema for modules & assets" },
    ],
    deliverables: [
      "Interactive STEM project library & domain filtering",
      "Curriculum track & downloadable learning modules",
      "Institutional inquiry & workshop registration flow",
    ],
    externalUrl: "https://stemfusion.in",
    externalLabel: "stemfusion.in",
  },
  {
    id: "datastraw",
    code: "ENGAGEMENT 03",
    slug: "datastraw-roster",
    title: "DataStraw Roster",
    sector: "Workforce Operations",
    category: "ENTERPRISE BUSINESS SYSTEM",
    challenge:
      "Spreadsheet-driven shift coordination creating scheduling conflicts and zero role-level visibility.",
    approach:
      "Built a Next.js workforce roster platform on Supabase with PostgreSQL Row-Level Security and real-time sync.",
    outcome:
      "Centralized shift allocation, availability tracking, and role-scoped schedule governance.",
    summary:
      "Workforce roster management platform engineered for shift allocation, availability tracking, and role-scoped team schedules.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    architectureSummary:
      "Next.js App Router frontend backed by Supabase Auth, PostgreSQL Row-Level Security policies, and real-time roster state synchronization.",
    architectureLayers: [
      { layer: "Frontend", detail: "Next.js server & client roster views" },
      { layer: "Auth & Policy", detail: "Supabase Auth + PostgreSQL RLS rules" },
      { layer: "Database", detail: "PostgreSQL shift, role & team tables" },
    ],
    deliverables: [
      "Shift matrix & team availability scheduling",
      "Role-scoped permissions via Supabase RLS",
      "Real-time schedule updates without manual sync",
    ],
  },
  {
    id: "briefready",
    code: "ENGAGEMENT 04",
    slug: "briefready",
    title: "BriefReady",
    sector: "Applied AI",
    category: "WORKFLOW AUTOMATION PLATFORM",
    challenge:
      "Unstructured client intake and inconsistent project scoping delaying engineering handoffs.",
    approach:
      "Paired a stateful React intake workflow with a Python validation and structured brief compilation backend.",
    outcome:
      "Repeatable, schema-validated project briefs ready for immediate architectural scoping and delivery.",
    summary:
      "Full-stack web application pairing a responsive React workflow UI with a Python backend for structured brief creation and review.",
    stack: ["React", "TypeScript", "Python", "REST API", "PostgreSQL"],
    architectureSummary:
      "React stateful multi-step intake application communicating with a Python backend API for schema validation, brief assembly, and persistence.",
    architectureLayers: [
      { layer: "Client UI", detail: "React guided intake & structured editor" },
      { layer: "API Layer", detail: "Python validation & brief compilation service" },
      { layer: "Storage", detail: "Structured brief records & version history" },
    ],
    deliverables: [
      "Guided multi-step brief & scope builder",
      "Python backend validation & REST endpoints",
      "Structured export-ready brief summaries",
    ],
  },
];

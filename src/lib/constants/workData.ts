export interface WorkViewAsset {
  id: string;
  label: string;
  src?: string;
  alt: string;
  routeLabel: string;
}

export interface ShippedWorkItem {
  id: string;
  code: string;
  slug: string;
  title: string;
  category: string;
  clientType: string;
  problem: string;
  outcome: string;
  summary: string;
  stack: string[];
  architectureSummary: string;
  architectureLayers: { layer: string; detail: string }[];
  deliverables: string[];
  externalUrl?: string;
  externalLabel?: string;
  domainLabel: string;
  views: WorkViewAsset[];
  fallbackVariant?: "datastraw" | "briefready";
}

export const SHIPPED_WORK: ShippedWorkItem[] = [
  {
    id: "stemfusion",
    code: "BUILD 01",
    slug: "stemfusion",
    title: "STEMFUSION",
    category: "EDUCATION PLATFORM",
    clientType: "STEM Learning & Curriculum Delivery",
    problem: "Fragmented workshop discovery & scattered learning materials",
    outcome: "Unified STEM portal with structured project library & curriculum tracks",
    summary:
      "Education platform built for hands-on STEM learning, categorized project discovery, and interactive curriculum delivery.",
    stack: ["React", "TypeScript", "Python", "Flask", "MySQL", "Tailwind CSS"],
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
    domainLabel: "stemfusion.in/project-library",
    views: [
      {
        id: "library",
        label: "Project Library",
        src: "/projects/stemfusion/evidence/02-stemfusion-project-library-desktop.png",
        alt: "STEMFUSION Project Library Interface",
        routeLabel: "stemfusion.in/project-library",
      },
      {
        id: "home",
        label: "Landing",
        src: "/projects/stemfusion/evidence/01-stemfusion-home-desktop.png",
        alt: "STEMFUSION Platform Home",
        routeLabel: "stemfusion.in",
      },
      {
        id: "curriculum",
        label: "Curriculum",
        src: "/projects/stemfusion/evidence/04-stemfusion-curriculum-learning-desktop.png",
        alt: "STEMFUSION Curriculum Learning Tracks",
        routeLabel: "stemfusion.in/curriculum",
      },
    ],
  },
  {
    id: "railway",
    code: "BUILD 02",
    slug: "railway-concession-management",
    title: "Railway Concession Management System",
    category: "INSTITUTIONAL PLATFORM",
    clientType: "Transit Pass Verification & Administration",
    problem: "Paper-based concession queues & manual officer verification",
    outcome: "Role-governed portal with JWT/OTP auth, staff review & audit trails",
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
    domainLabel: "concession-portal/applications",
    views: [
      {
        id: "student",
        label: "Student Portal",
        src: "/projects/railway/evidence/01-railway-student-applications-clean.jpg",
        alt: "Railway Concession Student Applications Portal",
        routeLabel: "portal/student/applications",
      },
      {
        id: "reports",
        label: "Staff Reports",
        src: "/projects/railway/evidence/02-railway-staff-reports-clean.jpg",
        alt: "Railway Concession Staff Reports Console",
        routeLabel: "portal/staff/reports",
      },
      {
        id: "auth",
        label: "Role Login",
        src: "/projects/railway/evidence/03-railway-role-login-clean.jpg",
        alt: "Railway Concession Role-Governed Login",
        routeLabel: "portal/auth/login",
      },
    ],
  },
  {
    id: "datastraw",
    code: "BUILD 03",
    slug: "datastraw-roster",
    title: "DataStraw Roster",
    category: "WORKFORCE OPERATIONS",
    clientType: "Scheduling & Shift Coordination",
    problem: "Spreadsheet-driven shift handoffs & scheduling conflicts",
    outcome: "Centralized roster platform with real-time Supabase persistence & RBAC",
    summary:
      "Workforce roster management platform engineered for shift allocation, availability tracking, and role-scoped team schedules.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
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
    domainLabel: "roster.datastraw.app",
    fallbackVariant: "datastraw",
    views: [
      {
        id: "roster",
        label: "Roster View",
        alt: "DataStraw Roster Management Interface Preview",
        routeLabel: "roster.datastraw.app/schedule",
      },
    ],
  },
  {
    id: "briefready",
    code: "BUILD 04",
    slug: "briefready",
    title: "BriefReady",
    category: "FULL-STACK WEB APP",
    clientType: "Structured Intake & Brief Workflows",
    problem: "Unstructured project briefs & inconsistent client intake",
    outcome: "Guided full-stack brief builder with validated Python API persistence",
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
    domainLabel: "app.briefready.io",
    fallbackVariant: "briefready",
    views: [
      {
        id: "workspace",
        label: "Brief Builder",
        alt: "BriefReady Full-Stack Web App Preview",
        routeLabel: "app.briefready.io/workspace",
      },
    ],
  },
];

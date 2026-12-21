import {
  BadgeCheck,
  BriefcaseBusiness,
  Camera,
  Clapperboard,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSearch,
  GraduationCap,
  Mail,
  MapPin,
  MonitorCog,
  RadioTower,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { contactLinks, profile } from "../profile";
import { englishProjects } from "../projects";

export const en = {
  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  controls: {
    languageLabel: "Language",
    contact: "Contact Me",
  },
  hero: {
    eyebrow: "Ready to Contribute · Full-Stack, Mobile & Software Engineer",
    title: "I build production web and mobile systems that teams rely on every day.",
    description:
      "Information Systems graduate (GPA 3.86) with real industry delivery at APP Group and freelance clients. I ship fast, maintainable software with Next.js, Laravel, C#, Flutter, and Kotlin—turning complex operational workflows into clean, role-secured apps.",
    primaryCta: "View Shipped Projects",
    secondaryCta: "Hire / Contact Me",
    panelTitle: "Recruiter Snapshot",
    panelSubtitle: "Production-ready · Full-Stack & Mobile",
    profileLine: "Proven track record from requirement analysis and SQL architecture to live deployment.",
    badges: ["Next.js & Laravel", "Flutter & Kotlin", "C# & SQL Server", "REST API & RBAC"],
    signals: [
      { label: "Immediate Value", value: "Production experience in enterprise, logistics, clinic & POS systems" },
      { label: "Technical Range", value: "Full-stack web, native/cross-platform mobile & relational SQL" },
      { label: "Why Hire Me", value: "High ownership, fast onboarding, and clear cross-team communication" },
    ],
    stats: [
      { value: "3.86", label: "GPA (IS)" },
      { value: "5+", label: "Live Systems" },
      { value: "9", label: "Work Roles" },
      { value: "E2E", label: "SDLC Owner" },
    ],
    highlights: [
      { label: "Web & Backend", value: "Next.js, Laravel, C#, Prisma ORM", icon: ServerCog },
      { label: "Mobile Engineering", value: "Flutter, Kotlin, Jetpack Compose", icon: Smartphone },
      { label: "Database & Cloud", value: "PostgreSQL, SQL Server, Supabase", icon: Database },
      { label: "DevOps & Security", value: "Docker, Git, RBAC, Pentesting", icon: ShieldCheck },
    ],
  },
  about: {
    eyebrow: "Why Work With Me",
    title: "I bridge clean engineering with how operations actually run on the ground.",
    description:
      "Hiring teams don't just need someone who writes syntax—they need an engineer who understands business workflows, protects data, and ships reliably under real deadlines.",
    body:
      "Across full-time engineering at APP Group, freelance builds, and technical apprenticeships, I've delivered full-stack web platforms, Android & Flutter field apps, RESTful APIs, and SQL databases (PostgreSQL, SQL Server, MySQL, SQLite) with strict authentication and RBAC.",
    bodyMuted:
      "I take full ownership across the SDLC—from clarifying requirements and designing schemas to implementation, security testing, and iterative improvements—so teams get dependable software without hand-holding.",
  },
  projectsSection: {
    eyebrow: "Project Experience",
    title: "Web and mobile systems built for real operational workflows.",
    description:
      "Each project addresses concrete operational needs—from container documentation and heavy equipment tracking to logistics dashboards, clinic platforms, and personal finance apps.",
    challenge: "Challenge",
    built: "What I built",
    outcome: "Outcome",
    features: "Key features",
    pause: "Pause",
    play: "Play",
    previous: "Previous project",
    next: "Next project",
  },
  projects: englishProjects,
  operationsSection: {
    eyebrow: "Supporting Background",
    title: "Cross-functional experience in security testing, web administration, and live production.",
    description:
      "Alongside core software engineering, I bring practical experience in web application security testing, WordPress/website administration, content workflows, and live production systems.",
  },
  operationsDocs: [
    {
      title: "Website Administration",
      context: "WordPress, faculty sites, and program pages",
      description: "Managed and maintained company, faculty, and undergraduate program websites with structured content updates.",
      image: "/images/operations/website-administration.svg",
      alt: "Website administration documentation",
      icon: MonitorCog,
      tags: ["WordPress", "Website maintenance", "Admin workflows"],
    },
    {
      title: "Security & Penetration Testing",
      context: "PUSIM Unmer internal apprenticeship",
      description: "Performed web application security testing and penetration testing across campus technology environments.",
      image: "/images/operations/security-review.svg",
      alt: "Security and penetration testing documentation",
      icon: FileSearch,
      tags: ["Security testing", "Penetration testing", "Web apps"],
    },
    {
      title: "TikTok Live Operations",
      context: "Remote apprenticeship content delivery",
      description: "Managed TikTok livestream operations, audience-facing delivery, and digital content workflows.",
      image: "/images/operations/live-streaming.svg",
      alt: "Live streaming operations documentation",
      icon: RadioTower,
      tags: ["TikTok Live", "Content delivery", "Operations"],
    },
    {
      title: "Content Production Workflow",
      context: "Social media & faculty profile media",
      description: "Created and managed digital content for social media platforms and supported faculty profile video production.",
      image: "/images/operations/content-production.svg",
      alt: "Content production workflow documentation",
      icon: Camera,
      tags: ["Digital content", "Social media", "Media workflow"],
    },
    {
      title: "Live Production Control",
      context: "OBS, ProPresenter, and Resolume Arena",
      description: "Operated live streaming, presentation systems, and LED visual systems for live events at Yosgawan Studios.",
      image: "/images/operations/live-production.svg",
      alt: "Live production control documentation",
      icon: Clapperboard,
      tags: ["OBS", "ProPresenter", "Resolume Arena"],
    },
    {
      title: "Field & Visual Production",
      context: "Videography and live event direction",
      description: "Assisted on-site videography activities and directed live video production and event operations.",
      image: "/images/operations/visual-production.svg",
      alt: "Field and visual production documentation",
      icon: Workflow,
      tags: ["Videography", "Video direction", "Event ops"],
    },
  ],
  experienceSection: {
    eyebrow: "Experience",
    title: "Track record across software engineering, digital operations, security, and production.",
    description:
      "From full-time full-stack & mobile development at APP Group and freelance logistics/POS builds to security testing, teaching assistance, and live production.",
    showAll: "Show all experiences",
    showLess: "Show fewer",
  },
  experiences: [
    {
      company: "APP (Asia Pulp & Paper) Group - Malang, Indonesia",
      role: "Full-Stack & Mobile Developer",
      period: "Full-time | June 25, 2026 - Present",
      description:
        "Develop and maintain full-stack web applications using HTML, CSS, JavaScript, and C#; develop mobile applications using Flutter for operational requirements; manage and maintain Microsoft SQL Server databases.",
    },
    {
      company: "CV AS Nusa Trans - Sidoarjo, Indonesia",
      role: "Full-Stack & Mobile Developer",
      period: "Freelance | September 2025 - Present",
      description:
        "Developed full-stack web applications using Next.js and Laravel, built a Flutter mobile app for logistics and financial operations, managed operational records, and containerized environments using Docker.",
    },
    {
      company: "Hospitality & Entertainment Venue - Jakarta, Indonesia",
      role: "Full-Stack Website Developer",
      period: "Remote Freelance | February 1, 2026 - February 28, 2026",
      description: "Developed a custom POS system using Next.js, Prisma.js, and PostgreSQL.",
    },
    {
      company: "PT Avatara Generasi Istimewa - Jakarta, Indonesia",
      role: "Website Administrator & Digital Content",
      period: "Remote Apprenticeship | November 2024 - September 2025",
      description:
        "Managed and maintained company websites using WordPress, created and managed digital content for social media platforms, and managed TikTok livestream operations and content delivery.",
    },
    {
      company: "PUSIM Unmer (Pusat Sistem Informasi Multimedia) - Malang, Indonesia",
      role: "Web Application Security Tester",
      period: "Internal Apprenticeship | September 2024 - February 2025",
      description: "Performed web application security testing and penetration testing.",
    },
    {
      company: "Pixelcraft Studios - Batu, Indonesia",
      role: "Videography Assistant",
      period: "Freelance | May 9, 2024",
      description: "Assisted with video production and on-site videography activities.",
    },
    {
      company: "Faculty of Information Technology Workshop - Malang, Indonesia",
      role: "Teaching Assistant",
      period: "Teaching Assistant | March 7, 2024 - March 9, 2024",
      description: "Assisted teaching of frontend web development and PHP/MySQL fundamentals.",
    },
    {
      company: "Faculty of Information Technology - Malang, Indonesia",
      role: "Website Manager",
      period: "Internal Apprenticeship | October 2023 - March 2024",
      description:
        "Managed and maintained the Faculty of Information Technology website and Information Systems undergraduate program website, and assisted with faculty profile video production.",
    },
    {
      company: "Yosgawan Studios - Malang, Indonesia",
      role: "Frontend Developer & Live Production Operator",
      period: "Freelance | January 2021 - Present",
      description:
        "Developed and maintained frontend websites using Next.js; operated live streaming and presentation systems (OBS, ProPresenter), managed LED visual systems (Resolume Arena), and directed live video production.",
    },
  ],
  skillsSection: {
    eyebrow: "Technical Skills",
    title: "Core stack across web, mobile, backend, databases, and DevOps.",
    description:
      "Focused on modern full-stack and mobile development technologies, relational databases, cloud backend services, and containerization.",
  },
  skills: [
    { title: "Frontend", icon: Code2, items: ["Next.js (App Router)", "React", "Tailwind CSS", "HTML", "CSS", "Bootstrap"] },
    { title: "Backend", icon: ServerCog, items: ["Laravel", "Next.js Route Handlers", "Prisma ORM", "REST API"] },
    { title: "Mobile Development", icon: Smartphone, items: ["Kotlin (Android)", "Flutter", "Jetpack Compose"] },
    { title: "Programming Languages", icon: Cpu, items: ["JavaScript", "TypeScript", "C#", "PHP"] },
    { title: "Database", icon: Database, items: ["PostgreSQL", "MySQL", "SQLite", "SQL Server"] },
    { title: "Cloud & Backend Services", icon: Cloud, items: ["Supabase", "Firebase"] },
    { title: "DevOps & Tools", icon: BriefcaseBusiness, items: ["Docker", "Git", "Postman"] },
    { title: "Security & Operations", icon: ShieldCheck, items: ["RBAC", "Penetration Testing", "WordPress", "OBS & Resolume"] },
  ],
  certificationsSection: {
    eyebrow: "Certifications & Education",
    title: "Information Systems foundation backed by continuous technical certification.",
    description:
      "Formal undergraduate training in Information Systems paired with certifications in deep learning, NLP, cryptography, information security, Git, and software engineering fundamentals.",
  },
  certifications: [
    {
      issuer: "NVIDIA (2025)",
      items: ["Building Transformer Based Natural Language Processing Applications", "Fundamentals of Deep Learning"],
    },
    {
      issuer: "Cyber Academy (2024)",
      items: ["Classical Cryptography for Beginner Course", "Introduction to Information Security"],
    },
    {
      issuer: "Dicoding (2023)",
      items: [
        "Learning Basic Git with Github",
        "Started a Basic Programming to Become a Software Developer",
        "Researching Careers as Software Developer",
        "Data Recognition in Programming (Data 101)",
        "Introduction to Programming Logic (Programming Logic 101)",
      ],
    },
  ],
  education: {
    eyebrow: "Education",
    institution: "University of Merdeka Malang",
    degree: "Bachelor of Information System",
    periodLabel: "Period",
    period: "2022 - 2026",
    gpaLabel: "GPA",
    gpa: profile.gpa,
  },
  contact: {
    eyebrow: "Contact",
    title: "Looking for a software, full-stack, or mobile developer?",
    description:
      "I am open to software engineering, full-stack web, mobile development, and operational systems opportunities. Share your role or project requirements and I will respond promptly.",
    nameLabel: "Your name",
    emailLabel: "Work email",
    messageLabel: "Opportunity or project context",
    namePlaceholder: "Your name",
    emailPlaceholder: "your@email.com",
    messagePlaceholder: "Tell me about the role, tech stack, or operational system you are building",
    send: "Send Message",
    copyEmail: "Copy Email",
    copiedEmail: "Copied!",
    sentHint: "Opening your email client. You can also copy my email address on the left.",
  },
  contactLinks,
  quickFacts: [
    { label: "Location", value: profile.location, icon: MapPin },
    { label: "Email", value: profile.email, icon: Mail },
    { label: "Availability", value: "Full-time, Contract & Freelance", icon: BriefcaseBusiness },
    { label: "Education", value: "Bachelor of Information System, GPA 3.86", icon: GraduationCap },
    { label: "Profile", value: "Analytical problem-solving, technical ownership, and reliable execution across web & mobile systems", icon: BadgeCheck },
  ],
} as const;

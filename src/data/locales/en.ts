import {
  BadgeCheck,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  MapPin,
  ServerCog,
  ShieldCheck,
  Smartphone,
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
    title: "Engineering reliable web and mobile systems that drive daily business operations.",
    description:
      "Information Systems graduate (GPA 3.86) with proven production delivery at APP Group and enterprise-oriented client engagements. Specialized in Next.js, Laravel, C#, Flutter, and Kotlin to transform complex operational workflows into secure, maintainable software.",
    primaryCta: "Explore Projects",
    secondaryCta: "Get in Touch",
    panelTitle: "Executive Summary",
    panelSubtitle: "Production-Ready · Full-Stack & Mobile",
    profileLine: "End-to-end delivery from system design to production release.",
    stats: [
      { value: "3.86", label: "GPA (IS)" },
      { value: "5+", label: "Shipped Systems" },
      { value: "8", label: "Professional Roles" },
      { value: "E2E", label: "SDLC Ownership" },
    ],
    highlights: [
      { label: "Web & Backend", value: "Next.js, Laravel, C#", icon: ServerCog },
      { label: "Mobile Apps", value: "Flutter, Kotlin, Compose", icon: Smartphone },
      { label: "Data & Cloud", value: "PostgreSQL, SQL Server", icon: Database },
      { label: "DevOps & Auth", value: "Docker, Git, RBAC", icon: ShieldCheck },
    ],
  },
  about: {
    eyebrow: "Professional Profile",
    title: "Bridging disciplined software architecture with real-world operational demands.",
    description:
      "High-performing engineering teams require more than code syntax—they rely on engineers who understand business processes, safeguard system integrity, and deliver consistently against operational milestones.",
    body:
      "Through full-time engineering at APP Group, freelance engagements, and specialized apprenticeships, I have architected and delivered full-stack web platforms, Android and Flutter field applications, RESTful APIs, and relational databases (PostgreSQL, SQL Server, MySQL, SQLite) reinforced with authentication and role-based access control (RBAC).",
    bodyMuted:
      "I assume full accountability across the software development lifecycle—from requirement elicitation and schema design to implementation, security assessment, and continuous optimization—enabling organizations to adopt dependable software with confidence.",
  },
  projectsSection: {
    eyebrow: "Project Experience",
    title: "Web and mobile solutions built for real operations.",
    description:
      "Key systems engineered for field documentation, asset tracking, logistics, clinical administration, and personal finance.",
    challenge: "Problem",
    built: "Solution",
    architectureLabel: "System Architecture",
    pause: "Pause",
    play: "Play",
    previous: "Previous project",
    next: "Next project",
  },
  projects: englishProjects,
  experienceSection: {
    eyebrow: "Professional Experience",
    title: "Proven delivery across enterprise engineering, freelance solutions, and technical operations.",
    description:
      "Spanning full-time full-stack and mobile development at APP Group, custom logistics and POS systems, security testing, and live production.",
    showAll: "View all experiences",
    showLess: "Show fewer",
  },
  experiences: [
    {
      company: "APP (Asia Pulp & Paper) Group - Malang, Indonesia",
      role: "Full-Stack & Mobile Developer",
      period: "Full-time | June 25, 2026 - Present",
      description:
        "Develop and maintain full-stack web applications using HTML, CSS, JavaScript, and C#; engineer mobile applications using Flutter for operational requirements; administer and maintain Microsoft SQL Server databases.",
    },
    {
      company: "CV AS Nusa Trans - Sidoarjo, Indonesia",
      role: "Full-Stack & Mobile Developer",
      period: "Freelance | September 2025 - Present",
      description:
        "Developed full-stack web applications using Next.js and Laravel, engineered a Flutter mobile application for logistics and financial operations, maintained operational records, and containerized application environments with Docker.",
    },
    {
      company: "Hospitality & Entertainment Venue - Jakarta, Indonesia",
      role: "Full-Stack Website Developer",
      period: "Remote Freelance | February 1, 2026 - February 28, 2026",
      description: "Designed and delivered a custom Point of Sale (POS) system utilizing Next.js, Prisma.js, and PostgreSQL.",
    },
    {
      company: "PT Avatara Generasi Istimewa - Jakarta, Indonesia",
      role: "Website Administrator & Digital Content",
      period: "Remote Apprenticeship | November 2024 - September 2025",
      description:
        "Administered corporate WordPress websites, produced and managed digital content across social platforms, and oversaw TikTok livestream operations and content delivery.",
    },
    {
      company: "PUSIM Unmer (Pusat Sistem Informasi Multimedia) - Malang, Indonesia",
      role: "Web Application Security Tester",
      period: "Internal Apprenticeship | September 2024 - February 2025",
      description: "Conducted web application security testing and penetration testing across institutional web systems.",
    },
    {
      company: "Faculty of Information Technology Workshop - Malang, Indonesia",
      role: "Teaching Assistant",
      period: "Teaching Assistant | March 7, 2024 - March 9, 2024",
      description: "Assisted instruction in frontend web development and PHP/MySQL fundamentals.",
    },
    {
      company: "Faculty of Information Technology - Malang, Indonesia",
      role: "Website Manager",
      period: "Internal Apprenticeship | October 2023 - March 2024",
      description:
        "Managed and maintained the Faculty of Information Technology and Information Systems undergraduate program websites, and supported faculty profile video production.",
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
    eyebrow: "Technical Stack",
    title: "Core technologies across web, mobile, backend, databases, and DevOps.",
    description:
      "Production-tested proficiency in modern full-stack web frameworks, mobile engineering, relational databases, cloud backend services, and containerization.",
  },
  skills: [
    { title: "Frontend", icon: Code2, items: ["Next.js (App Router)", "React", "Tailwind CSS", "HTML", "CSS", "Bootstrap"] },
    { title: "Backend", icon: ServerCog, items: ["Laravel", "Next.js Route Handlers", "Prisma ORM", "REST API"] },
    { title: "Mobile Development", icon: Smartphone, items: ["Kotlin (Android)", "Flutter", "Jetpack Compose"] },
    { title: "Programming Languages", icon: Cpu, items: ["JavaScript", "TypeScript", "C#", "PHP"] },
    { title: "Database", icon: Database, items: ["PostgreSQL", "MySQL", "SQLite", "SQL Server"] },
    { title: "Cloud & Backend Services", icon: Cloud, items: ["Supabase", "Firebase"] },
    { title: "DevOps & Tools", icon: BriefcaseBusiness, items: ["Docker", "Git", "Postman"] },
    { title: "Security & Architecture", icon: ShieldCheck, items: ["RBAC", "Penetration Testing", "API Security", "WordPress"] },
  ],
  certificationsSection: {
    eyebrow: "Certifications & Education",
    title: "Academic foundation reinforced by continuous technical certification.",
    description:
      "Formal undergraduate training in Information Systems complemented by specialized certifications in deep learning, NLP, cryptography, information security, Git, and software engineering fundamentals.",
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
    title: "Seeking a dedicated full-stack, mobile, or software engineer?",
    description:
      "I welcome discussions regarding software engineering, full-stack web, mobile development, and operational system initiatives. Please share your role or project requirements for a prompt response.",
    nameLabel: "Full name",
    emailLabel: "Work email",
    messageLabel: "Role or project details",
    namePlaceholder: "Enter your full name",
    emailPlaceholder: "name@company.com",
    messagePlaceholder: "Outline the position, technology stack, or operational system requirements",
    send: "Send Inquiry",
    copyEmail: "Copy Email",
    copiedEmail: "Copied",
    sentHint: "Opening your default email client. Alternatively, you may copy my email address on the left.",
  },
  contactLinks,
  quickFacts: [
    { label: "Availability", value: "Full-time, Contract & Freelance", icon: BriefcaseBusiness },
    { label: "Work Mode", value: "On-site, Hybrid & Remote", icon: MapPin },
    { label: "Languages", value: "Indonesian (Native) & English (Intermediate)", icon: GraduationCap },
    { label: "Core Strengths", value: "Full-SDLC ownership, clean SQL/REST architecture & dependable delivery", icon: BadgeCheck },
  ],
} as const;

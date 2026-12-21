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
import { indonesianProjects } from "../projects";

export const indonesian = {
  navItems: [
    { label: "Beranda", href: "#home" },
    { label: "Tentang", href: "#about" },
    { label: "Proyek", href: "#projects" },
    { label: "Pengalaman", href: "#experience" },
    { label: "Skill", href: "#skills" },
    { label: "Sertifikasi", href: "#certifications" },
    { label: "Kontak", href: "#contact" },
  ],
  controls: {
    languageLabel: "Bahasa",
    contact: "Hubungi Saya",
  },
  hero: {
    eyebrow: "Siap Berkontribusi · Full-Stack, Mobile & Software Engineer",
    title: "Saya membangun sistem web dan mobile produksi yang langsung dipakai tim setiap hari.",
    description:
      "Lulusan Sistem Informasi (IPK 3,86) dengan pengalaman kerja nyata di APP Group dan berbagai proyek klien. Saya merilis aplikasi yang cepat dan terstruktur menggunakan Next.js, Laravel, C#, Flutter, dan Kotlin—mengubah alur kerja kompleks menjadi software yang andal.",
    primaryCta: "Lihat Proyek Rilis",
    secondaryCta: "Hubungi / Rekrut",
    panelTitle: "Ringkasan untuk HR",
    panelSubtitle: "Siap Kerja · Full-Stack & Mobile",
    profileLine: "Terbukti menangani sistem dari analisis kebutuhan dan desain SQL hingga rilis produksi.",
    badges: ["Next.js & Laravel", "Flutter & Kotlin", "C# & SQL Server", "REST API & RBAC"],
    signals: [
      { label: "Nilai Tambah", value: "Berpengalaman membangun sistem enterprise, logistik, klinik & POS" },
      { label: "Jangkauan Teknis", value: "Web full-stack, mobile native/cross-platform & database SQL" },
      { label: "Keunggulan Kerja", value: "Ownership tinggi, cepat beradaptasi, dan komunikatif lintas tim" },
    ],
    stats: [
      { value: "3.86", label: "IPK (SI)" },
      { value: "5+", label: "Sistem Rilis" },
      { value: "9", label: "Pengalaman" },
      { value: "E2E", label: "Siklus SDLC" },
    ],
    highlights: [
      { label: "Web & Backend", value: "Next.js, Laravel, C#, Prisma ORM", icon: ServerCog },
      { label: "Mobile Engineering", value: "Flutter, Kotlin, Jetpack Compose", icon: Smartphone },
      { label: "Database & Cloud", value: "PostgreSQL, SQL Server, Supabase", icon: Database },
      { label: "Ops & Keamanan", value: "Docker, Git, RBAC, Pentesting", icon: ShieldCheck },
    ],
  },
  about: {
    eyebrow: "Mengapa Memilih Saya",
    title: "Menjembatani arsitektur kode yang rapi dengan kebutuhan operasional nyata.",
    description:
      "Tim engineering tidak hanya butuh seseorang yang bisa menulis kode—melainkan engineer yang paham alur bisnis, menjaga keamanan data, dan konsisten merilis solusi tepat waktu.",
    body:
      "Melalui peran full-time di APP Group, proyek freelance, dan magang teknis, saya telah membangun platform web full-stack, aplikasi lapangan Android & Flutter, RESTful API, serta database SQL (PostgreSQL, SQL Server, MySQL, SQLite) lengkap dengan autentikasi dan RBAC.",
    bodyMuted:
      "Saya terbiasa memegang tanggung jawab penuh di seluruh siklus SDLC—dari menggali kebutuhan dan merancang skema data hingga implementasi, security testing, dan perbaikan berkelanjutan—agar tim mendapat software yang siap pakai.",
  },
  projectsSection: {
    eyebrow: "Pengalaman Proyek",
    title: "Sistem web dan mobile yang dibangun untuk kebutuhan operasional nyata.",
    description:
      "Setiap proyek menjawab kebutuhan operasional konkret—mulai dari dokumentasi kontainer dan pelacakan alat berat hingga dashboard logistik, platform klinik, dan aplikasi keuangan.",
    challenge: "Tantangan",
    built: "Yang dibangun",
    outcome: "Dampak",
    features: "Fitur utama",
    pause: "Jeda",
    play: "Putar",
    previous: "Proyek sebelumnya",
    next: "Proyek berikutnya",
  },
  projects: indonesianProjects,
  operationsSection: {
    eyebrow: "Pengalaman Pendukung",
    title: "Pengalaman lintas fungsi di security testing, administrasi web, dan live production.",
    description:
      "Di samping software engineering inti, saya juga memiliki pengalaman praktis dalam security testing aplikasi web, administrasi website/WordPress, alur konten, dan sistem live production.",
  },
  operationsDocs: [
    {
      title: "Website Administration",
      context: "WordPress, website fakultas, dan halaman program studi",
      description: "Mengelola dan memelihara website perusahaan, fakultas, dan program studi S1 Sistem Informasi.",
      image: "/images/operations/website-administration.svg",
      alt: "Dokumentasi website administration",
      icon: MonitorCog,
      tags: ["WordPress", "Maintenance website", "Alur admin"],
    },
    {
      title: "Security & Penetration Testing",
      context: "Magang internal PUSIM Unmer",
      description: "Melakukan web application security testing dan penetration testing di lingkungan teknologi kampus.",
      image: "/images/operations/security-review.svg",
      alt: "Dokumentasi security dan penetration testing",
      icon: FileSearch,
      tags: ["Security testing", "Penetration testing", "Aplikasi web"],
    },
    {
      title: "TikTok Live Operations",
      context: "Remote apprenticeship & content delivery",
      description: "Mengelola operasional TikTok livestream, penyampaian konten, dan alur konten digital.",
      image: "/images/operations/live-streaming.svg",
      alt: "Dokumentasi live streaming operations",
      icon: RadioTower,
      tags: ["TikTok Live", "Content delivery", "Operasional"],
    },
    {
      title: "Content Production Workflow",
      context: "Media sosial & video profil fakultas",
      description: "Membuat dan mengelola konten digital untuk media sosial serta membantu produksi video profil fakultas.",
      image: "/images/operations/content-production.svg",
      alt: "Dokumentasi content production workflow",
      icon: Camera,
      tags: ["Konten digital", "Media sosial", "Alur media"],
    },
    {
      title: "Live Production Control",
      context: "OBS, ProPresenter, dan Resolume Arena",
      description: "Mengoperasikan live streaming, sistem presentasi, dan sistem visual LED untuk event di Yosgawan Studios.",
      image: "/images/operations/live-production.svg",
      alt: "Dokumentasi live production control",
      icon: Clapperboard,
      tags: ["OBS", "ProPresenter", "Resolume Arena"],
    },
    {
      title: "Field & Visual Production",
      context: "Videografi dan pengarahan video live",
      description: "Membantu aktivitas videografi di lapangan dan mengarahkan produksi video live serta operasional event.",
      image: "/images/operations/visual-production.svg",
      alt: "Dokumentasi field dan visual production",
      icon: Workflow,
      tags: ["Videografi", "Video direction", "Operasional event"],
    },
  ],
  experienceSection: {
    eyebrow: "Pengalaman",
    title: "Rekam jejak di software engineering, operasional digital, keamanan, dan produksi.",
    description:
      "Mulai dari peran full-time full-stack & mobile developer di APP Group dan proyek freelance logistik/POS hingga security testing, asisten pengajar, dan live production.",
    showAll: "Lihat semua pengalaman",
    showLess: "Tampilkan lebih ringkas",
  },
  experiences: [
    {
      company: "APP (Asia Pulp & Paper) Group - Malang, Indonesia",
      role: "Full-Stack & Mobile Developer",
      period: "Full-time | 25 Juni 2026 - Sekarang",
      description:
        "Mengembangkan dan memelihara aplikasi web full-stack menggunakan HTML, CSS, JavaScript, dan C#; mengembangkan aplikasi mobile menggunakan Flutter untuk kebutuhan operasional; mengelola dan memelihara database Microsoft SQL Server.",
    },
    {
      company: "CV AS Nusa Trans - Sidoarjo, Indonesia",
      role: "Full-Stack & Mobile Developer",
      period: "Freelance | September 2025 - Sekarang",
      description:
        "Mengembangkan aplikasi web full-stack menggunakan Next.js dan Laravel, membangun aplikasi mobile Flutter untuk operasional logistik dan keuangan, mengelola entri data operasional, serta melakukan containerization menggunakan Docker.",
    },
    {
      company: "Hospitality & Entertainment Venue - Jakarta, Indonesia",
      role: "Full-Stack Website Developer",
      period: "Remote Freelance | 1 Februari 2026 - 28 Februari 2026",
      description: "Mengembangkan sistem POS kustom menggunakan Next.js, Prisma.js, dan PostgreSQL.",
    },
    {
      company: "PT Avatara Generasi Istimewa - Jakarta, Indonesia",
      role: "Website Administrator & Digital Content",
      period: "Remote Apprenticeship | November 2024 - September 2025",
      description:
        "Mengelola dan memelihara website perusahaan menggunakan WordPress, membuat dan mengelola konten digital untuk media sosial, serta mengelola operasional TikTok livestream.",
    },
    {
      company: "PUSIM Unmer (Pusat Sistem Informasi Multimedia) - Malang, Indonesia",
      role: "Web Application Security Tester",
      period: "Internal Apprenticeship | September 2024 - Februari 2025",
      description: "Melakukan pengujian keamanan aplikasi web (security testing) dan penetration testing.",
    },
    {
      company: "Pixelcraft Studios - Batu, Indonesia",
      role: "Videography Assistant",
      period: "Freelance | 9 Mei 2024",
      description: "Membantu produksi video dan aktivitas videografi di lapangan.",
    },
    {
      company: "Faculty of Information Technology Workshop - Malang, Indonesia",
      role: "Teaching Assistant",
      period: "Teaching Assistant | 7 Maret 2024 - 9 Maret 2024",
      description: "Membantu pengajaran pengembangan web frontend serta dasar-dasar PHP dan MySQL.",
    },
    {
      company: "Faculty of Information Technology - Malang, Indonesia",
      role: "Website Manager",
      period: "Internal Apprenticeship | Oktober 2023 - Maret 2024",
      description:
        "Mengelola dan memelihara website Fakultas Teknologi Informasi dan website S1 Sistem Informasi, serta membantu produksi video profil fakultas.",
    },
    {
      company: "Yosgawan Studios - Malang, Indonesia",
      role: "Frontend Developer & Live Production Operator",
      period: "Freelance | Januari 2021 - Sekarang",
      description:
        "Mengembangkan dan memelihara website frontend menggunakan Next.js; mengoperasikan sistem live streaming dan presentasi (OBS, ProPresenter), mengelola sistem visual LED (Resolume Arena), dan mengarahkan produksi video live.",
    },
  ],
  skillsSection: {
    eyebrow: "Technical Skills",
    title: "Stack inti di web, mobile, backend, database, dan DevOps.",
    description:
      "Berfokus pada teknologi pengembangan web full-stack dan mobile modern, database relasional, layanan backend cloud, dan containerization.",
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
    eyebrow: "Sertifikasi & Pendidikan",
    title: "Fondasi Sistem Informasi dengan sertifikasi teknis berkelanjutan.",
    description:
      "Pendidikan sarjana Sistem Informasi yang didukung sertifikasi di bidang deep learning, NLP, kriptografi, keamanan informasi, Git, dan dasar rekayasa perangkat lunak.",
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
    eyebrow: "Pendidikan",
    institution: "University of Merdeka Malang",
    degree: "Bachelor of Information System",
    periodLabel: "Periode",
    period: "2022 - 2026",
    gpaLabel: "IPK",
    gpa: profile.gpa,
  },
  contact: {
    eyebrow: "Kontak",
    title: "Sedang mencari software, full-stack, atau mobile developer?",
    description:
      "Saya terbuka untuk peluang software engineering, full-stack web, mobile development, dan sistem operasional. Kirimkan detail peran atau kebutuhan proyek Anda, dan saya akan segera merespons.",
    nameLabel: "Nama",
    emailLabel: "Email kerja",
    messageLabel: "Konteks peluang atau proyek",
    namePlaceholder: "Nama Anda",
    emailPlaceholder: "email@perusahaan.com",
    messagePlaceholder: "Ceritakan peran, tech stack, atau sistem operasional yang sedang dibangun",
    send: "Kirim Pesan",
    copyEmail: "Salin Email",
    copiedEmail: "Tersalin!",
    sentHint: "Membuka aplikasi email Anda. Anda juga dapat menyalin alamat email di sebelah kiri.",
  },
  contactLinks,
  quickFacts: [
    { label: "Lokasi", value: profile.location, icon: MapPin },
    { label: "Email", value: profile.email, icon: Mail },
    { label: "Ketersediaan", value: "Full-time, Kontrak & Freelance", icon: BriefcaseBusiness },
    { label: "Pendidikan", value: "S1 Sistem Informasi, IPK 3.86", icon: GraduationCap },
    { label: "Profil", value: "Problem-solving analitis, technical ownership, dan eksekusi andal pada sistem web & mobile", icon: BadgeCheck },
  ],
} as const;

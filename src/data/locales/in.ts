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
import { indonesianProjects } from "../projects";

export const indonesian = {
  navItems: [
    { label: "Beranda", href: "#home" },
    { label: "Tentang", href: "#about" },
    { label: "Proyek", href: "#projects" },
    { label: "Pengalaman", href: "#experience" },
    { label: "Keahlian", href: "#skills" },
    { label: "Sertifikasi", href: "#certifications" },
    { label: "Kontak", href: "#contact" },
  ],
  controls: {
    languageLabel: "Bahasa",
    contact: "Hubungi Saya",
  },
  hero: {
    title: "Mengembangkan sistem web dan mobile berskala produksi untuk mendukung operasional bisnis.",
    description:
      "Lulusan Sistem Informasi (IPK 3,86) dengan pengalaman implementasi nyata di APP Group serta berbagai proyek klien. Berfokus pada Next.js, Laravel, C#, Flutter, dan Kotlin untuk merancang alur kerja bisnis yang kompleks menjadi perangkat lunak yang aman, terstruktur, dan andal.",
    primaryCta: "Lihat Portofolio Proyek",
    secondaryCta: "Hubungi Saya",
    panelTitle: "Ringkasan Eksekutif",
    panelSubtitle: "Siap Kontribusi · Full-Stack & Mobile",
    profileLine: "Pengiriman sistem end-to-end dari desain hingga rilis produksi.",
    stats: [
      { value: "3.86", label: "IPK (SI)" },
      { value: "5+", label: "Sistem Dirilis" },
      { value: "8", label: "Rekam Peran" },
      { value: "E2E", label: "Siklus SDLC" },
    ],
    highlights: [
      { label: "Web & Backend", value: "Next.js, Laravel, C#", icon: ServerCog },
      { label: "Aplikasi Mobile", value: "Flutter, Kotlin, Compose", icon: Smartphone },
      { label: "Data & Cloud", value: "PostgreSQL, SQL Server", icon: Database },
      { label: "DevOps & Auth", value: "Docker, Git, RBAC", icon: ShieldCheck },
    ],
  },
  about: {
    eyebrow: "Profil Profesional",
    title: "Menyelaraskan arsitektur perangkat lunak yang presisi dengan kebutuhan operasional lapangan.",
    description:
      "Tim engineering yang solid membutuhkan lebih dari sekadar kemampuan menulis kode—dibutuhkan engineer yang memahami proses bisnis, menjaga integritas data, dan konsisten memenuhi target rilis.",
    body:
      "Melalui peran full-time di APP Group, proyek freelance, dan program magang teknis, saya telah merancang dan membangun platform web full-stack, aplikasi lapangan Android & Flutter, RESTful API, serta basis data relasional (PostgreSQL, SQL Server, MySQL, SQLite) dengan sistem autentikasi dan role-based access control (RBAC).",
    bodyMuted:
      "Saya mengambil tanggung jawab penuh pada seluruh siklus pengembangan perangkat lunak (SDLC)—mulai dari perumusan kebutuhan dan perancangan skema data hingga implementasi, pengujian keamanan, serta penyempurnaan sistem secara berkelanjutan.",
  },
  projectsSection: {
    eyebrow: "Pengalaman Proyek",
    title: "Solusi web dan mobile untuk kebutuhan operasional nyata.",
    description:
      "Sistem inti yang dirancang untuk dokumentasi lapangan, pelacakan aset, logistik, klinik digital, dan keuangan pribadi.",
    challenge: "Permasalahan",
    built: "Solusi",
    architectureLabel: "Arsitektur Sistem",
    pause: "Jeda",
    play: "Putar",
    previous: "Proyek sebelumnya",
    next: "Proyek berikutnya",
  },
  projects: indonesianProjects,
  experienceSection: {
    eyebrow: "Pengalaman Profesional",
    title: "Rekam jejak kontribusi di pengembangan enterprise, proyek freelance, dan operasional teknis.",
    description:
      "Mencakup peran full-time full-stack dan mobile developer di APP Group, pengembangan sistem logistik dan POS kustom, pengujian keamanan web, hingga produksi langsung.",
    showAll: "Tampilkan seluruh pengalaman",
    showLess: "Tampilkan lebih ringkas",
  },
  experiences: [
    {
      company: "APP (Asia Pulp & Paper) Group - Malang, Indonesia",
      role: "Full-Stack & Mobile Developer",
      period: "Full-time | 25 Juni 2026 - Sekarang",
      description:
        "Mengembangkan dan memelihara aplikasi web full-stack menggunakan HTML, CSS, JavaScript, dan C#; membangun aplikasi mobile menggunakan Flutter untuk kebutuhan operasional; serta mengelola dan memelihara basis data Microsoft SQL Server.",
    },
    {
      company: "CV AS Nusa Trans - Sidoarjo, Indonesia",
      role: "Full-Stack & Mobile Developer",
      period: "Freelance | September 2025 - Sekarang",
      description:
        "Mengembangkan aplikasi web full-stack menggunakan Next.js dan Laravel, membangun aplikasi mobile Flutter untuk operasional logistik dan keuangan, mengelola pencatatan data operasional, serta melakukan containerization menggunakan Docker.",
    },
    {
      company: "Hospitality & Entertainment Venue - Jakarta, Indonesia",
      role: "Full-Stack Website Developer",
      period: "Remote Freelance | 1 Februari 2026 - 28 Februari 2026",
      description: "Merancang dan mengembangkan sistem Point of Sale (POS) kustom menggunakan Next.js, Prisma.js, dan PostgreSQL.",
    },
    {
      company: "PT Avatara Generasi Istimewa - Jakarta, Indonesia",
      role: "Website Administrator & Digital Content",
      period: "Remote Apprenticeship | November 2024 - September 2025",
      description:
        "Mengelola dan memelihara situs web perusahaan berbasis WordPress, menyusun konten digital untuk media sosial, serta mengelola operasional siaran langsung TikTok.",
    },
    {
      company: "PUSIM Unmer (Pusat Sistem Informasi Multimedia) - Malang, Indonesia",
      role: "Web Application Security Tester",
      period: "Internal Apprenticeship | September 2024 - Februari 2025",
      description: "Melaksanakan pengujian keamanan aplikasi web (security testing) dan penetration testing pada sistem web institusi.",
    },
    {
      company: "Faculty of Information Technology Workshop - Malang, Indonesia",
      role: "Teaching Assistant",
      period: "Teaching Assistant | 7 Maret 2024 - 9 Maret 2024",
      description: "Mendampingi pengajaran pengembangan web frontend serta dasar-dasar PHP dan MySQL.",
    },
    {
      company: "Faculty of Information Technology - Malang, Indonesia",
      role: "Website Manager",
      period: "Internal Apprenticeship | Oktober 2023 - Maret 2024",
      description:
        "Mengelola dan memelihara situs web Fakultas Teknologi Informasi serta program studi S1 Sistem Informasi, dan mendukung produksi video profil fakultas.",
    },
    {
      company: "Yosgawan Studios - Malang, Indonesia",
      role: "Frontend Developer & Live Production Operator",
      period: "Freelance | Januari 2021 - Sekarang",
      description:
        "Mengembangkan dan memelihara situs web frontend menggunakan Next.js; mengoperasikan sistem live streaming dan presentasi (OBS, ProPresenter), mengelola sistem visual LED (Resolume Arena), serta mengarahkan produksi video langsung.",
    },
  ],
  skillsSection: {
    eyebrow: "Keahlian Teknis",
    title: "Teknologi inti pada pengembangan web, mobile, backend, basis data, dan DevOps.",
    description:
      "Penguasaan teknologi pengembangan web full-stack dan mobile modern, basis data relasional, layanan backend cloud, serta containerization.",
  },
  skills: [
    { title: "Frontend", icon: Code2, items: ["Next.js (App Router)", "React", "Tailwind CSS", "HTML", "CSS", "Bootstrap"] },
    { title: "Backend", icon: ServerCog, items: ["Laravel", "Next.js Route Handlers", "Prisma ORM", "REST API"] },
    { title: "Mobile Development", icon: Smartphone, items: ["Kotlin (Android)", "Flutter", "Jetpack Compose"] },
    { title: "Bahasa Pemrograman", icon: Cpu, items: ["JavaScript", "TypeScript", "C#", "PHP"] },
    { title: "Basis Data", icon: Database, items: ["PostgreSQL", "MySQL", "SQLite", "SQL Server"] },
    { title: "Layanan Cloud & Backend", icon: Cloud, items: ["Supabase", "Firebase"] },
    { title: "DevOps & Perangkat", icon: BriefcaseBusiness, items: ["Docker", "Git", "Postman"] },
    { title: "Keamanan & Arsitektur", icon: ShieldCheck, items: ["RBAC", "Penetration Testing", "API Security", "WordPress"] },
  ],
  certificationsSection: {
    eyebrow: "Sertifikasi & Pendidikan",
    title: "Landasan akademik yang diperkuat oleh sertifikasi teknis berkelanjutan.",
    description:
      "Pendidikan sarjana Sistem Informasi yang didukung sertifikasi di bidang deep learning, NLP, kriptografi, keamanan informasi, Git, dan fondasi rekayasa perangkat lunak.",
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
    title: "Membutuhkan full-stack, mobile, atau software engineer yang siap berkontribusi?",
    description:
      "Saya terbuka untuk diskusi peluang kerja di bidang software engineering, pengembangan web full-stack, aplikasi mobile, maupun sistem operasional. Sampaikan kebutuhan peran atau proyek Anda untuk tindak lanjut yang cepat.",
    nameLabel: "Nama lengkap",
    emailLabel: "Email profesional",
    messageLabel: "Detail peran atau proyek",
    namePlaceholder: "Masukkan nama lengkap Anda",
    emailPlaceholder: "nama@perusahaan.com",
    messagePlaceholder: "Sampaikan posisi, kebutuhan teknologi, atau sistem operasional yang sedang dikembangkan",
    send: "Kirim Pesan",
    copyEmail: "Salin Email",
    copiedEmail: "Tersalin",
    sentHint: "Membuka aplikasi email utama Anda. Sebagai alternatif, alamat email dapat disalin pada panel di sebelah kiri.",
  },
  contactLinks,
  quickFacts: [
    { label: "Ketersediaan", value: "Full-time, Kontrak & Freelance", icon: BriefcaseBusiness },
    { label: "Sistem Kerja", value: "On-site, Hybrid & Remote", icon: MapPin },
    { label: "Bahasa", value: "Indonesia (Aktif) & Inggris (Intermediate)", icon: GraduationCap },
    { label: "Keunggulan Utama", value: "Kepemilikan penuh siklus SDLC, arsitektur SQL/REST rapi & rilis andal", icon: BadgeCheck },
  ],
} as const;

import { ExternalLink, Github, Layers3, MonitorCog, Smartphone, Workflow } from "lucide-react";
import { profile } from "./profile";

const githubReposUrl = `${profile.github}?tab=repositories`;

const sharedProjects = [
  {
    title: "Photo Container",
    tech: ["Flutter", "C#", "REST API", "Camera Integration", "QR Code"],
    icon: Smartphone,
    links: [
      { label: "Discuss Project", href: "#contact", icon: ExternalLink },
      { label: "GitHub", href: githubReposUrl, icon: Github },
    ],
  },
  {
    title: "Heavy Equipment Tracking",
    tech: ["Flutter", "REST API", "Camera Integration", "QR Code"],
    icon: Workflow,
    links: [
      { label: "Discuss Project", href: "#contact", icon: ExternalLink },
      { label: "GitHub", href: githubReposUrl, icon: Github },
    ],
  },
  {
    title: "AS Nusa Trans",
    tech: ["Flutter", "Supabase", "Firebase"],
    icon: Layers3,
    links: [
      { label: "Discuss Project", href: "#contact", icon: ExternalLink },
      { label: "GitHub", href: githubReposUrl, icon: Github },
    ],
  },
  {
    title: "HealthEase Clinic",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Supabase", "Flutter"],
    icon: MonitorCog,
    links: [
      { label: "Discuss Project", href: "#contact", icon: ExternalLink },
      { label: "GitHub", href: githubReposUrl, icon: Github },
    ],
  },
  {
    title: "CashFlow",
    tech: ["Kotlin", "Jetpack Compose", "Supabase"],
    icon: Smartphone,
    links: [
      { label: "Discuss Project", href: "#contact", icon: ExternalLink },
      { label: "GitHub", href: githubReposUrl, icon: Github },
    ],
  },
];

export const englishProjects = [
  {
    ...sharedProjects[0],
    subtitle: "Operational Documentation App",
    description:
      "Turns messy field container and IML photo checks into structured, verifiable records that sync straight to a monitoring dashboard.",
    problem:
      "Manual container photo documentation often results in huge image files, missing timestamps, and hard-to-trace submissions.",
    solution:
      "Built a Flutter app backed by a C# REST API with instant QR scanning, smart image compression, timestamp watermarking, and offline-ready local drafts.",
    impact:
      "Every container check is standardized, lightweight to upload, and fully traceable from field capture to dashboard review.",
    features: ["QR code scanning", "Auto image compression", "Timestamp watermark", "Offline local drafts"],
  },
  {
    ...sharedProjects[1],
    subtitle: "Heavy Equipment Field App",
    description:
      "Replaces paper hour-meter logs with fast QR-based equipment check-ins, service tracking, and photo proof.",
    problem:
      "Paper-based hour-meter and maintenance logs are slow to verify and easy to misread across field shifts.",
    solution:
      "Engineered QR-driven equipment identification, role-based access, background data sync, and timestamped photo verification.",
    impact:
      "Gives operations teams accurate, auditable equipment usage and maintenance records without slowing down field crews.",
    features: ["Hour-meter logging", "QR check-in", "Role-based access", "Timestamped photo proof"],
  },
  {
    ...sharedProjects[2],
    subtitle: "Logistics Operations Dashboard",
    description:
      "Brings fleet tracking, driver expenses, automated pricing, and order-to-invoice workflows into one role-aware mobile app.",
    problem:
      "Logistics teams lose time when orders, driver costs, pricing calculations, and invoicing live in disconnected spreadsheets.",
    solution:
      "Built a Flutter, Supabase, and Firebase platform that automates pricing, expense tracking, invoice generation, push alerts, and RBAC.",
    impact:
      "Accelerates order-to-invoice turnaround while keeping financial visibility clear and properly scoped per role.",
    features: ["Fleet & order control", "Automated invoicing", "Push notifications", "Financial reporting"],
  },
  {
    ...sharedProjects[3],
    subtitle: "Digital Clinic Platform",
    description:
      "Connects doctors, staff, and patients across web and Android—keeping medical records, appointments, and billing in sync.",
    problem:
      "Clinics struggle when front-desk scheduling, medical records, and billing run on separate tools with inconsistent access controls.",
    solution:
      "Architected a Next.js, Prisma, PostgreSQL, Supabase, and Flutter system with strict RBAC, QR integration, and real-time sync.",
    impact:
      "Unifies clinic operations across web and mobile with reliable, role-protected patient and billing data.",
    features: ["Multi-role RBAC", "Medical records & billing", "QR patient flow", "Web & Android sync"],
  },
  {
    ...sharedProjects[4],
    subtitle: "Android Personal Finance App",
    description:
      "A clean Jetpack Compose finance app that pairs daily cash-flow and debt tracking with AI-driven spending insights.",
    problem:
      "Tracking daily expenses, outstanding debts, and spending habits becomes tedious when apps feel cluttered or lack cloud backup.",
    solution:
      "Crafted a native Kotlin & Jetpack Compose app with Supabase authentication, cloud sync, debt tracking, and AI financial insights.",
    impact:
      "Helps users stay on top of cash flow and debt commitments with instant, synced analytics on Android.",
    features: ["Cash-flow analytics", "AI financial insights", "Debt tracking", "Encrypted cloud sync"],
  },
];

export const indonesianProjects = [
  {
    ...sharedProjects[0],
    subtitle: "Aplikasi Mobile Dokumentasi Kontainer",
    description:
      "Mengubah dokumentasi foto kontainer dan IML di lapangan menjadi arsip terstruktur yang langsung terpantau di dashboard.",
    problem:
      "Dokumentasi manual sering menghasilkan ukuran foto terlalu besar, tanpa timestamp, dan sulit ditelusuri saat audit.",
    solution:
      "Membangun aplikasi Flutter dengan backend C# REST API yang dilengkapi QR scanning, kompresi gambar otomatis, watermark timestamp, dan draft lokal.",
    impact:
      "Setiap pemeriksaan kontainer menjadi seragam, ringan diunggah, dan mudah dilacak dari lapangan hingga dashboard.",
    features: ["QR code scanning", "Kompresi gambar otomatis", "Watermark timestamp", "Draft lokal offline"],
  },
  {
    ...sharedProjects[1],
    subtitle: "Aplikasi Pelacakan Alat Berat",
    description:
      "Menggantikan catatan hour-meter manual dengan check-in QR cepat, pelacakan servis, dan bukti foto bertimestamp.",
    problem:
      "Pencatatan hour-meter dan jadwal servis di kertas rawan selisih data dan lambat diverifikasi antar shift.",
    solution:
      "Mengembangkan identifikasi unit via QR, akses berbasis peran (RBAC), sinkronisasi data, dan dokumentasi foto bertimestamp.",
    impact:
      "Tim operasional mendapat data pemakaian dan servis alat berat yang akurat tanpa menghambat kerja kru lapangan.",
    features: ["Pencatatan hour-meter", "Check-in QR", "Role-based access", "Bukti foto bertimestamp"],
  },
  {
    ...sharedProjects[2],
    subtitle: "Dashboard Operasional Logistik",
    description:
      "Menyatukan manajemen armada, biaya driver, kalkulasi harga otomatis, dan alur order-to-invoice dalam satu aplikasi mobile.",
    problem:
      "Tim logistik kewalahan saat data order, pengeluaran driver, tarif, dan invoice masih tersebar di spreadsheet terpisah.",
    solution:
      "Membangun platform Flutter, Supabase, dan Firebase untuk otomasi pricing, invoice, laporan keuangan, notifikasi, dan RBAC.",
    impact:
      "Mempercepat proses order hingga penagihan sekaligus menjaga kontrol akses keuangan tiap peran tetap aman.",
    features: ["Kontrol armada & order", "Otomasi invoice", "Push notification", "Laporan keuangan"],
  },
  {
    ...sharedProjects[3],
    subtitle: "Platform Manajemen Klinik Digital",
    description:
      "Menghubungkan dokter, staf, dan pasien di web dan Android—menjaga rekam medis, jadwal, dan billing tetap sinkron.",
    problem:
      "Operasional klinik terhambat jika pendaftaran, rekam medis, dan kasir berjalan di sistem terpisah tanpa kontrol akses jelas.",
    solution:
      "Merancang platform Next.js, Prisma, PostgreSQL, Supabase, dan Flutter dengan RBAC ketat, integrasi QR, dan sinkronisasi terpusat.",
    impact:
      "Menyatukan alur klinik lintas web dan Android dengan data pasien serta transaksi yang konsisten.",
    features: ["RBAC multi-peran", "Rekam medis & billing", "Integrasi QR", "Sinkronisasi web & Android"],
  },
  {
    ...sharedProjects[4],
    subtitle: "Aplikasi Keuangan Android",
    description:
      "Aplikasi Android berbasis Jetpack Compose yang memadukan pencatatan arus kas, hutang, dan insight keuangan berbasis AI.",
    problem:
      "Mengelola pengeluaran harian dan catatan hutang sering terabaikan jika aplikasinya rumit dan tidak tersinkron ke cloud.",
    solution:
      "Membangun aplikasi native Kotlin & Jetpack Compose dengan autentikasi Supabase, sinkronisasi cloud, pelacak hutang, dan insight AI.",
    impact:
      "Membantu pengguna memantau kondisi finansial dan kewajiban hutang secara praktis dari satu dashboard Android.",
    features: ["Analitik arus kas", "Insight keuangan AI", "Pelacakan hutang", "Sinkronisasi cloud"],
  },
];

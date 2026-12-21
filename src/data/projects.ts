import { Layers3, MonitorCog, Smartphone, Workflow } from "lucide-react";

const sharedProjects = [
  {
    title: "Photo Container",
    tech: ["Flutter", "C#", "REST API", "Camera Integration", "QR Code"],
    icon: Smartphone,
  },
  {
    title: "Heavy Equipment Tracking",
    tech: ["Flutter", "REST API", "Camera Integration", "QR Code"],
    icon: Workflow,
  },
  {
    title: "AS Nusa Trans",
    tech: ["Flutter", "Supabase", "Firebase"],
    icon: Layers3,
  },
  {
    title: "HealthEase Clinic",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Supabase", "Flutter"],
    icon: MonitorCog,
  },
  {
    title: "CashFlow",
    tech: ["Kotlin", "Jetpack Compose", "Supabase"],
    icon: Smartphone,
  },
];

export const englishProjects = [
  {
    ...sharedProjects[0],
    subtitle: "Container Documentation",
    architecture: {
      nodes: [
        { layer: "Mobile", name: "Flutter App" },
        { layer: "Backend", name: "C# REST API" },
        { layer: "Output", name: "Web Monitor" },
      ],
    },
    description: "Structured mobile documentation for container and IML photos synced to a monitoring dashboard.",
    problem: "Manual photo logs create oversized files without timestamps or clear traceability.",
    solution: "Built a Flutter + C# REST API app with QR scan, compression, watermarking, and local drafts.",
  },
  {
    ...sharedProjects[1],
    subtitle: "Heavy Equipment App",
    architecture: {
      nodes: [
        { layer: "Mobile", name: "Flutter App" },
        { layer: "Service", name: "REST + RBAC" },
        { layer: "Record", name: "Service Log" },
      ],
    },
    description: "Digital hour-meter and maintenance tracking with QR check-ins and photo verification.",
    problem: "Paper hour-meter logs are error-prone and slow to verify across field shifts.",
    solution: "Implemented QR identification, RBAC, data sync, and timestamped photo proof.",
  },
  {
    ...sharedProjects[2],
    subtitle: "Logistics Dashboard",
    architecture: {
      nodes: [
        { layer: "Mobile", name: "Flutter App" },
        { layer: "Backend", name: "Supabase" },
        { layer: "Notify", name: "Firebase" },
      ],
    },
    description: "Role-aware logistics app uniting fleet, driver expenses, pricing, and invoicing.",
    problem: "Orders, driver costs, and invoicing in separate spreadsheets slow down billing.",
    solution: "Automated pricing, expense tracking, invoice generation, push alerts, and RBAC.",
  },
  {
    ...sharedProjects[3],
    subtitle: "Digital Clinic Platform",
    architecture: {
      nodes: [
        { layer: "Clients", name: "Next.js + Flutter" },
        { layer: "Logic", name: "Prisma + RBAC" },
        { layer: "Database", name: "PostgreSQL" },
      ],
    },
    description: "Integrated web and Android clinic system for records, appointments, and billing.",
    problem: "Disconnected scheduling, medical records, and billing weaken access control.",
    solution: "Built Next.js, Prisma, PostgreSQL, and Flutter with multi-role RBAC and QR sync.",
  },
  {
    ...sharedProjects[4],
    subtitle: "Android Finance App",
    architecture: {
      nodes: [
        { layer: "Android", name: "Kotlin Compose" },
        { layer: "Engine", name: "AI Insights" },
        { layer: "Cloud", name: "Supabase" },
      ],
    },
    description: "Native Android finance tracker with debt management and AI spending insights.",
    problem: "Expense and debt tracking drops off without cloud sync or clear analytics.",
    solution: "Built with Kotlin, Jetpack Compose, Supabase auth, cloud sync, and AI insights.",
  },
];

export const indonesianProjects = [
  {
    ...sharedProjects[0],
    subtitle: "Dokumentasi Kontainer",
    architecture: {
      nodes: [
        { layer: "Mobile", name: "Flutter App" },
        { layer: "Backend", name: "C# REST API" },
        { layer: "Monitor", name: "Dashboard" },
      ],
    },
    description: "Dokumentasi foto kontainer dan IML terstruktur yang terhubung ke dashboard pemantauan.",
    problem: "Dokumentasi manual menghasilkan file besar tanpa timestamp dan sulit diaudit.",
    solution: "Membangun Flutter + C# REST API dengan scan QR, kompresi, watermark, dan draft lokal.",
  },
  {
    ...sharedProjects[1],
    subtitle: "Pelacakan Alat Berat",
    architecture: {
      nodes: [
        { layer: "Mobile", name: "Flutter App" },
        { layer: "Layanan", name: "REST + RBAC" },
        { layer: "Data", name: "Log Servis" },
      ],
    },
    description: "Pelacakan hour-meter dan aktivitas servis alat berat via QR dan bukti foto.",
    problem: "Catatan hour-meter kertas rawan salah input dan lambat diverifikasi antar shift.",
    solution: "Menerapkan identifikasi QR, RBAC, sinkronisasi data, dan foto bertimestamp.",
  },
  {
    ...sharedProjects[2],
    subtitle: "Dashboard Logistik",
    architecture: {
      nodes: [
        { layer: "Mobile", name: "Flutter App" },
        { layer: "Backend", name: "Supabase" },
        { layer: "Realtime", name: "Firebase" },
      ],
    },
    description: "Aplikasi logistik berbasis peran untuk armada, biaya driver, order, dan invoice.",
    problem: "Data pesanan, biaya driver, dan tagihan yang terpisah menghambat penagihan.",
    solution: "Otomasi tarif, pencatatan biaya, invoice, notifikasi push, dan RBAC via Supabase.",
  },
  {
    ...sharedProjects[3],
    subtitle: "Platform Klinik Digital",
    architecture: {
      nodes: [
        { layer: "Klien", name: "Next.js + Flutter" },
        { layer: "Logika", name: "Prisma + RBAC" },
        { layer: "Basis Data", name: "PostgreSQL" },
      ],
    },
    description: "Sistem klinik terpadu web dan Android untuk rekam medis, jadwal, dan billing.",
    problem: "Pendaftaran, rekam medis, dan kasir yang terpisah melemahkan kontrol akses.",
    solution: "Merancang Next.js, Prisma, PostgreSQL, dan Flutter dengan RBAC dan sinkronisasi QR.",
  },
  {
    ...sharedProjects[4],
    subtitle: "Keuangan Android",
    architecture: {
      nodes: [
        { layer: "Android", name: "Kotlin Compose" },
        { layer: "Analitik", name: "Insight AI" },
        { layer: "Cloud", name: "Supabase" },
      ],
    },
    description: "Aplikasi keuangan Android dengan pelacakan hutang dan analitik berbasis AI.",
    problem: "Pencatatan pengeluaran dan hutang sulit konsisten tanpa sinkronisasi cloud.",
    solution: "Dibangun dengan Kotlin, Jetpack Compose, auth Supabase, cloud sync, dan insight AI.",
  },
];

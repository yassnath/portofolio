"use client";

import { Bug, LockKeyhole, Route, ShieldCheck, Webhook } from "lucide-react";

type TechIconProps = {
  name: string;
};

export function TechIcon({ name }: TechIconProps) {
  switch (name) {
    case "Next.js (App Router)":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-slate-50" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 6.86 17.28L9.7 7.42V16H8.2V5.5h1.52l8.12 10.52A8.5 8.5 0 1 1 12 3.5a8.5 8.5 0 0 1 8.5 8.5c0 1.48-.38 2.87-1.05 4.08l1.14 1.48A10 10 0 0 0 12 2Zm2.5 5.5H16v6.35l-1.5-1.95V7.5Z" />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#38BDF8]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#38BDF8]" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
        </svg>
      );
    case "HTML":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#E34F26]" fill="currentColor" aria-hidden="true">
          <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4Zm12.8 5.2H9.3l.2 2.2h7.1l-.55 6.1L12 17.7l-4.05-1.2-.28-3.1h2.05l.14 1.55 2.14.6 2.14-.6.22-2.45H7.65L7.1 6.2h9.9l-.2 2Z" />
        </svg>
      );
    case "CSS":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#1572B6]" fill="currentColor" aria-hidden="true">
          <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4Zm12.7 5.2-.2 2.2-.55 6.1L12 17.7l-4.05-1.2-.28-3.1h2.05l.14 1.55 2.14.6 2.14-.6.22-2.45H9.4l-.18-2h5.35l.18-2H7.25L7.05 6.2h9.9l-.25 2Z" />
        </svg>
      );
    case "Bootstrap":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#7952B3]" fill="currentColor" aria-hidden="true">
          <path d="M6.5 3A3.5 3.5 0 0 0 3 6.5v11A3.5 3.5 0 0 0 6.5 21h11a3.5 3.5 0 0 0 3.5-3.5v-11A3.5 3.5 0 0 0 17.5 3h-11ZM8.5 7h4.2c1.85 0 3.1.95 3.1 2.48 0 1.07-.65 1.88-1.66 2.16v.05c1.3.26 2.08 1.15 2.08 2.44 0 1.76-1.36 2.87-3.44 2.87H8.5V7Zm2.15 4.1h1.75c.95 0 1.48-.44 1.48-1.2 0-.74-.5-1.15-1.42-1.15h-1.81v2.35Zm0 4.15h1.96c1.04 0 1.6-.46 1.6-1.28 0-.82-.58-1.26-1.64-1.26h-1.92v2.54Z" />
        </svg>
      );
    case "Laravel":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#FF2D20]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 6.5 7.5 4 12 6.5v5.5L7.5 14.5 3 12V6.5Zm9 5.5 4.5-2.5L21 12v5.5L16.5 20 12 17.5V12Zm-4.5 2.5L12 17.5m4.5-8V4L21 6.5V12" />
        </svg>
      );
    case "Next.js Route Handlers":
      return <Route className="h-5 w-5 text-cyan-300" aria-hidden="true" />;
    case "Prisma ORM":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#2DD4BF]" fill="currentColor" aria-hidden="true">
          <path d="M12.64 2.66a1.1 1.1 0 0 0-1.94.08L4.26 15.86a1.1 1.1 0 0 0 .14 1.16l3.2 4.02a1.1 1.1 0 0 0 1.18.37l10.12-3.04a1.1 1.1 0 0 0 .68-1.53L12.64 2.66Zm-.92 3.36 5.26 10.74-7.18 2.15 1.92-12.89Z" />
        </svg>
      );
    case "REST API":
      return <Webhook className="h-5 w-5 text-blue-400" aria-hidden="true" />;
    case "Kotlin (Android)":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#7F52FF]" fill="currentColor" aria-hidden="true">
          <path d="M3 3h18l-9 9 9 9H3V3Z" />
        </svg>
      );
    case "Flutter":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#42A5F5]" fill="currentColor" aria-hidden="true">
          <path d="M13.5 2 4 11.5l2.9 2.9L19.3 2h-5.8Zm0 9.2-5.1 5.1L13.5 22h5.8l-5.1-5.1 5.1-5.7h-5.8Z" />
        </svg>
      );
    case "Jetpack Compose":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#3DDC84]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" />
          <polygon points="12,7 16.2,9.4 16.2,14.6 12,17 7.8,14.6 7.8,9.4" fill="currentColor" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <text x="12.5" y="17.2" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <text x="12.5" y="17.2" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            TS
          </text>
        </svg>
      );
    case "C#":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#68217A" />
          <text x="12" y="15.4" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">
            C#
          </text>
        </svg>
      );
    case "PHP":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" />
          <text x="12" y="14.7" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
            php
          </text>
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#336791]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v12c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#00758F" />
          <text x="12" y="14.5" textAnchor="middle" fill="#F29111" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            MySQL
          </text>
        </svg>
      );
    case "SQLite":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#0EA5E9]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="4" y="3.5" width="16" height="17" rx="3" />
          <path d="M8 9h8M8 13h8M8 17h5" />
        </svg>
      );
    case "SQL Server":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#CC2927" />
          <text x="12" y="14.8" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="800" fontFamily="sans-serif">
            MSSQL
          </text>
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#3ECF8E]" fill="currentColor" aria-hidden="true">
          <path d="M13.3 21.1c-.55.7-1.68.31-1.68-.58v-6.9h7.15c1.14 0 1.77 1.31 1.07 2.2l-6.54 5.28ZM10.7 2.9c.55-.7 1.68-.31 1.68.58v6.9H5.23c-1.14 0-1.77-1.31-1.07-2.2L10.7 2.9Z" />
        </svg>
      );
    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#FFCA28]" fill="currentColor" aria-hidden="true">
          <path d="M5.4 17.8 8 4.4c.13-.65 1.03-.74 1.3-.13L11.7 9.6l2.4-4.5c.3-.56 1.12-.52 1.36.07l3.1 12.63-6.56 3.7-6.6-3.7Z" />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#2496ED]" fill="currentColor" aria-hidden="true">
          <path d="M13 6h2.2v2H13V6Zm-2.8 0h2.2v2h-2.2V6ZM7.4 8.6h2.2v2H7.4v-2Zm2.8 0h2.2v2h-2.2v-2Zm2.8 0h2.2v2H13v-2Zm2.8 0H18v2h-2.2v-2ZM4.6 8.6h2.2v2H4.6v-2Zm15.6 2.5c-.55-.37-1.45-.5-2.23-.32-.12-.88-.62-1.65-1.45-2.18l-.3-.2-.2.3c-.4.62-.52 1.62-.35 2.38-.42.24-1.22.46-2.17.46H3.2c-.22 1.25.05 2.9.88 4.1 1.05 1.52 2.86 2.3 5.22 2.3 4.45 0 7.75-2.05 9.28-5.78.63.04 1.98.02 2.66-1.32l.14-.26-.18-.48Z" />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#F05032]" fill="currentColor" aria-hidden="true">
          <path d="m21.4 11-8.4-8.4a1.5 1.5 0 0 0-2.12 0L8.8 4.68l2.22 2.22a1.78 1.78 0 0 1 2.26 2.26l2.14 2.14a1.78 1.78 0 1 1-1.06 1.02l-2-2v5.28a1.78 1.78 0 1 1-1.46-.04V10.2a1.78 1.78 0 0 1-.97-2.34L7.74 5.7 2.6 10.84a1.5 1.5 0 0 0 0 2.12l8.4 8.4a1.5 1.5 0 0 0 2.12 0l8.28-8.24a1.5 1.5 0 0 0 0-2.12Z" />
        </svg>
      );
    case "Postman":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#FF6C37]" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9.2 14.8 15.8 8.2m0 0h-4.6m4.6 0v4.6" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case "RBAC":
      return <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />;
    case "Penetration Testing":
      return <Bug className="h-5 w-5 text-rose-300" aria-hidden="true" />;
    case "API Security":
      return <LockKeyhole className="h-5 w-5 text-amber-300" aria-hidden="true" />;
    case "WordPress":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#21759B]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M5.5 9.2 9.1 18l2.7-7.4L14.5 18l3.5-8.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return <span className="text-xs font-bold text-slate-200">{name.slice(0, 2)}</span>;
  }
}

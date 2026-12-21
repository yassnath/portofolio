import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0b0f19 0%, #121826 55%, #0b0f19 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              border: "1px solid rgba(59, 130, 246, 0.5)",
              background: "rgba(59, 130, 246, 0.16)",
              color: "#22d3ee",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            AN
          </div>
          <div style={{ fontSize: "22px", color: "#22d3ee", fontWeight: 700 }}>
            Full-Stack, Mobile & Software Engineer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.12, color: "#f8fafc" }}>
            Andreas Natanael Irawan
          </div>
          <div style={{ fontSize: "28px", lineHeight: 1.4, color: "#94a3b8" }}>
            Building production web and mobile operational systems with Next.js, Laravel, C#, Flutter, Kotlin & SQL.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: "20px", color: "#cbd5e1" }}>
          <span>GPA 3.86 · Information Systems</span>
          <span>•</span>
          <span>Malang, Indonesia</span>
          <span>•</span>
          <span>andreas-nath.vercel.app</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

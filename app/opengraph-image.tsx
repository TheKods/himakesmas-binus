import { ImageResponse } from "next/og";

export const alt =
  "HIMAKESMAS BINUS — Himpunan Mahasiswa Kesehatan Masyarakat";
export const size = { width: 1200, height: 630 };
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
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #0090D1 0%, #1078B9 45%, #0F2942 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "9999px",
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.28)",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#F3931B",
            }}
          >
            BINUS UNIVERSITY · 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 900,
              letterSpacing: "0.04em",
              lineHeight: 1.05,
            }}
          >
            HIMAKESMAS
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#E2F3FC",
            }}
          >
            Himpunan Mahasiswa Kesehatan Masyarakat
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#F3931B",
              fontWeight: 700,
              marginTop: "6px",
            }}
          >
            Empowering Health, Inspiring Communities.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#CBD5E1",
          }}
        >
          <span>himakesmas-binus.vercel.app</span>
          <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
            Sehat Masyarakat, Kuat Masa Depan.
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}

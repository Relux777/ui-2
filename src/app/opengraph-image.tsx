import { ImageResponse } from "next/og";
import { SITE_URL } from "@/config/site";

export const alt =
  "RenDit UI — React-компоненты, SCSS-токены и собственный CSS-движок";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 48,
        color: "#fafafb",
        background:
          "radial-gradient(circle at 18% 0%, rgba(139, 92, 246, 0.5), transparent 42%), radial-gradient(circle at 100% 100%, rgba(163, 230, 53, 0.14), transparent 38%), #09090b",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 58,
          border: "1px solid rgba(255,255,255,0.16)",
          borderRadius: 32,
          background: "rgba(255,255,255,0.035)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 24,
            color: "#c4b5fd",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#a78bfa",
            }}
          />
          COMPONENT SYSTEM FOR REACT
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4 }}>
            RenDit UI
          </div>
          <div
            style={{
              maxWidth: 900,
              fontSize: 34,
              lineHeight: 1.35,
              color: "#d4d4d8",
            }}
          >
            React-компоненты, SCSS-токены и собственный CSS-движок
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#a1a1aa",
          }}
        >
          <span>Дизайн-система и инструменты</span>
          <span>{SITE_URL.host}</span>
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}

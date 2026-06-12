import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Million-Dollar Websites by Micro IT — P20,000-level websites for P4,000, portfolio launch offer, Gaborone, Botswana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Statically generated share image — what people see when the link lands in a WhatsApp chat. */
export default async function OgImage() {
  const fontDir = join(process.cwd(), "src/app/fonts");
  const [display, body] = await Promise.all([
    readFile(join(fontDir, "space-grotesk-700.ttf")),
    readFile(join(fontDir, "inter-500.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #07080C 0%, #0E1018 55%, #1A150C 100%)",
          fontFamily: "Inter",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 52,
              height: 52,
              border: "2px solid rgba(230,194,124,0.5)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 18, height: 18, background: "#E6C27C", transform: "rotate(45deg)" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "SpaceGrotesk", fontSize: 26, color: "#F4F0E6", letterSpacing: 3 }}>
              MILLION-DOLLAR WEBSITES
            </span>
            <span style={{ fontSize: 15, color: "#A9AFBC", letterSpacing: 6 }}>BY MICRO IT · GABORONE</span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <span
            style={{
              fontFamily: "SpaceGrotesk",
              fontSize: 76,
              color: "#F4F0E6",
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            P20,000-Level Websites
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <span
              style={{
                fontFamily: "SpaceGrotesk",
                fontSize: 76,
                lineHeight: 1.05,
                letterSpacing: -2,
                color: "#E6C27C",
              }}
            >
              for P4,000.
            </span>
            <span
              style={{
                fontSize: 24,
                color: "#07080C",
                background: "#E6C27C",
                padding: "10px 26px",
                borderRadius: 999,
              }}
            >
              Portfolio Launch Offer
            </span>
          </div>
        </div>

        {/* Footer row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 24, color: "#A9AFBC" }}>
            Free homepage preview before you pay anything
          </span>
          <span style={{ fontSize: 24, color: "#25D366" }}>WhatsApp +267 75 799 225</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "SpaceGrotesk", data: display, weight: 700, style: "normal" },
        { name: "Inter", data: body, weight: 500, style: "normal" },
      ],
    }
  );
}

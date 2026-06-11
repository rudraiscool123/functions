import { ImageResponse } from "next/og";
import { location, site } from "@/config/site";

/** Branded share card — what appears when the demo link is sent on WhatsApp. */
export const alt = `${site.name} — Setswana soul food in ${location.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Pull the brand serif from Google Fonts at build time (TTF via the css2 API). */
async function loadFraunces(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,360&display=swap",
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OgImage() {
  const fraunces = await loadFraunces();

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
            "radial-gradient(52% 44% at 80% 20%, rgba(214,168,78,.16), #18120e 70%), #18120e",
          color: "#f6eede",
          fontFamily: fraunces ? "Fraunces" : "serif",
          position: "relative",
        }}
      >
        {/* abstract plate, right side */}
        <div
          style={{
            position: "absolute",
            right: -90,
            top: 130,
            width: 400,
            height: 400,
            borderRadius: 9999,
            border: "1.5px solid rgba(214,168,78,.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 310,
              height: 310,
              borderRadius: 9999,
              background: "radial-gradient(circle at 38% 30%, #f2e8d4, #d3c19c)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 180,
                height: 180,
                borderRadius: 9999,
                background: "radial-gradient(circle at 36% 30%, #71492a, #3c2715)",
                display: "flex",
              }}
            />
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 54, height: 2, background: "#d6a84e", display: "flex" }} />
          <div style={{ fontSize: 21, letterSpacing: 7, color: "#d6a84e", display: "flex" }}>
            GABORONE · BOTSWANA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
          <div style={{ fontSize: 116, lineHeight: 1, display: "flex" }}>{site.name}</div>
          <div style={{ fontSize: 36, color: "#d6a84e", marginTop: 22, display: "flex" }}>
            The taste of home, served with pride.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ fontSize: 23, color: "#cabda7", display: "flex" }}>
            Setswana soul food · seswaa · pap · catering
          </div>
          <div
            style={{
              display: "flex",
              background: "#d6a84e",
              color: "#18120e",
              borderRadius: 999,
              padding: "16px 30px",
              fontSize: 23,
            }}
          >
            Order on WhatsApp
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fraunces
        ? [{ name: "Fraunces", data: fraunces, style: "normal" as const, weight: 400 as const }]
        : undefined,
    },
  );
}

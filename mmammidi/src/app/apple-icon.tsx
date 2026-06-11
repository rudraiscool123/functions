import { ImageResponse } from "next/og";

/** Home-screen icon for iPhone — looks branded if the owner saves the demo. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#18120e",
        }}
      >
        <div
          style={{
            width: 124,
            height: 124,
            borderRadius: 9999,
            border: "5px solid #d6a84e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 9999,
              background: "radial-gradient(circle at 35% 30%, #6f4a2c, #3c2715)",
              display: "flex",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}

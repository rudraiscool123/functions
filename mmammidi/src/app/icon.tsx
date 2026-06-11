import { ImageResponse } from "next/og";

/** Generated favicon — gold plate mark on espresso. */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 14,
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 9999,
            border: "2.5px solid #d6a84e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 22,
              height: 22,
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

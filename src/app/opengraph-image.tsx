import { ImageResponse } from "next/og";

export const alt = "Tanishq Narayankar, Product & Growth and student at IIT Bombay";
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
          background: "#0a0b0d",
          color: "#ecebe6",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#ff9a5c",
          }}
        >
          <span>IIT Bombay, Class of 2027</span>
          <span>Mumbai</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -1 }}>Tanishq Narayankar</div>
          <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, maxWidth: 860 }}>
            Product discovery, growth engineering, and real-time voice systems.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#a2a5ac" }}>
          23B2239@iitb.ac.in · github.com/tanishqd1216-source
        </div>
      </div>
    ),
    { ...size },
  );
}

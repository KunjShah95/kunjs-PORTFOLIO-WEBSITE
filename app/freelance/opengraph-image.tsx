import { ImageResponse } from "next/og";
import { site } from "@/lib/site-data";

/**
 * The freelance page's own share card. The home page pitches full-time
 * roles; this card pitches the fixed-scope build, so a link shared into
 * a founder community previews the offer that page actually makes.
 */

export const alt = "Freelance AI builds by Kunj Shah";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#f2f1ec",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 22,
              letterSpacing: 3,
              color: "#c4b5fd",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{ width: 44, height: 4, backgroundColor: "#8b5cf6", display: "flex" }}
            />
            Freelance · Fixed scope
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
              display: "flex",
            }}
          >
            AI builds, fixed price, in writing.
          </div>
          <div style={{ fontSize: 32, color: "#b4b2aa", display: "flex" }}>
            Shipped in two to four weeks, with the tests that prove they work.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2c2c29",
            paddingTop: 28,
            fontSize: 24,
            color: "#8f8d85",
          }}
        >
          <span style={{ display: "flex" }}>{site.name}</span>
          <span style={{ display: "flex" }}>kunjshah.in/freelance</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

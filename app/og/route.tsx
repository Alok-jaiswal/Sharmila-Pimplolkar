import { ImageResponse } from "next/og";
import { promises as fs } from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

const size = { width: 1200, height: 630 };

/** Default Open Graph card — brand colours, no photographic claims. */
export async function GET() {
  const logo = (await fs.readFile(path.join(process.cwd(), "public", "images", "logo.png"))).toString("base64");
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
          background: "linear-gradient(135deg, #06102a 0%, #0b1f3f 55%, #17356b 100%)",
          color: "white",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img
            src={`data:image/png;base64,${logo}`}
            alt="Shiv Sena"
            style={{ width: 72, height: 72, borderRadius: 999, objectFit: "cover", border: "2px solid #d9b85f" }}
          />
          <div style={{ display: "flex", flexDirection: "column", fontSize: 22, letterSpacing: 4, color: "#d9b85f", textTransform: "uppercase" }}>Mayor's Office · Thane</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Smt. Sharmila Pimplolkar</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 18, fontSize: 30, color: "#e6cf8a" }}>
            <div style={{ width: 80, height: 3, background: "#f4821f" }} />
            Mayor, Thane Municipal Corporation
          </div>
          <div style={{ marginTop: 34, fontSize: 28, fontStyle: "italic", color: "rgba(255,255,255,0.8)", maxWidth: 980 }}>
            Dedicated to Public Service. Committed to Thane's Development.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "rgba(255,255,255,0.6)" }}>
          <div>23rd Mayor of Thane · Fifth woman Mayor</div>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: "#f4821f" }} />
            <div style={{ width: 28, height: 28, borderRadius: 6, background: "#d9b85f" }} />
            <div style={{ width: 28, height: 28, borderRadius: 6, background: "#ffffff" }} />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

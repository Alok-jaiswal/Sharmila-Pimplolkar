import { ImageResponse } from "next/og";

export const runtime = "nodejs";

const size = { width: 1200, height: 630 };

/** Default Open Graph card — brand colours, no photographic claims. */
export async function GET() {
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
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #d9b85f",
              background: "#102a56",
            }}
          >
            <div style={{ width: 30, height: 15, borderRadius: "30px 30px 0 0", background: "linear-gradient(90deg,#ff9a3c,#d9b85f)" }} />
          </div>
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

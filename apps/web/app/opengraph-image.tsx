import { ImageResponse } from "next/og";

export const alt = "AeroEve — AI Travel Planner & Flight Price Radar";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "linear-gradient(180deg, #008AF0 0%, #1CA9FF 45%, #7FD6FF 100%)",
          color: "#0B0E14",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "28px 56px",
            background: "#0B0E14",
            color: "#FFFFFF",
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em" }}>AEROEVE</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#7DD3FC", letterSpacing: "0.08em" }}>
            FLIGHT PRICE RADAR // TRIP PLANNER
          </div>
        </div>

        {/* Center hero content + illustrated cloud */}
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "space-between",
            padding: "32px 56px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 740 }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                background: "#FFFDF7",
                border: "3px solid #0B0E14",
                padding: "8px 16px",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.08em",
                marginBottom: 22,
              }}
            >
              FLIGHT PRICE RADAR &amp; TRIP PLANNER
            </div>
            <div
              style={{
                fontSize: 74,
                fontWeight: 900,
                lineHeight: 0.96,
                letterSpacing: "-0.03em",
              }}
            >
              CATCH REAL FLIGHT DROPS.
            </div>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                background: "#0B0E14",
                color: "#FFFFFF",
                padding: "10px 20px",
                marginTop: 14,
                fontSize: 54,
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              PLAN THE WHOLE TRIP.
            </div>
          </div>

          {/* Bold-ink cloud motif */}
          <svg fill="none" height="190" viewBox="0 0 260 130" width="320">
            <path
              d="M46 112 H214 C236 112 248 97 248 79 C248 61 234 49 216 49 C212 49 208 50 204 51 C206 27 186 10 160 10 C145 10 134 16 127 24 C120 16 108 11 94 11 C69 11 50 29 52 52 C48 51 44 50 40 50 C22 50 12 63 12 80 C12 98 25 112 46 112 Z"
              fill="#FFFDF7"
              stroke="#0B0E14"
              strokeLinejoin="round"
              strokeWidth="7"
            />
          </svg>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "22px 56px",
            background: "#0B0E14",
            color: "#94A3B8",
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.06em",
          }}
        >
          <div>01 // 14-DAY PRICE RADAR</div>
          <div>02 // WALKABLE ITINERARIES</div>
          <div>03 // TRIP BUDGETING</div>
          <div style={{ color: "#34D399" }}>04 // EMAIL ALERTS + .ICS</div>
        </div>
      </div>
    ),
    size,
  );
}

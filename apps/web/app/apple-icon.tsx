import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          background: "linear-gradient(180deg, #008AF0 0%, #6BCEFF 100%)",
          border: "8px solid #0B0E14",
        }}
      >
        <svg fill="none" height="140" viewBox="0 0 102 102" width="140">
          <path
            d="M22 76 H80 C87.5 76 92 70.5 92 64 C92 57.5 87 53 80.5 53 C79 53 77.6 53.3 76.2 53.8 C76.8 45 69.5 38.5 60 38.5 C54.6 38.5 50.5 40.8 48 43.8 C45.4 40.8 41 39 36 39 C26.8 39 20 45.6 20.6 54.2 C19.2 53.7 17.8 53.4 16.2 53.4 C10 53.4 6 58 6 64.4 C6 71 11.2 76 22 76 Z"
            fill="#FFFDF7"
            stroke="#0B0E14"
            strokeLinejoin="round"
            strokeWidth="4.5"
          />
          <path d="M36 27 L67 19 L55 34 L48 28.5 L36 27 Z" fill="#0B0E14" />
        </svg>
      </div>
    ),
    size,
  );
}

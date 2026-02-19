import { ImageResponse } from "next/og";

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
          padding: 80,
          backgroundColor: "#0b2f3b",
          backgroundImage:
            "linear-gradient(135deg, #0b2f3b 0%, #0c3f52 40%, #2d1a2e 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 80, fontWeight: 800, letterSpacing: -2 }}>
            Volterra
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.2, maxWidth: 900 }}>
            Elbillading i borettslag og sameie
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            opacity: 0.9,
          }}
        >
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 9999,
                backgroundColor: "#54c0c6",
              }}
            />
            <div>volterra.example.com</div>
          </div>
          <div style={{ opacity: 0.8 }}>Enkelt. Skalerbart. Styrevennlig.</div>
        </div>
      </div>
    ),
    size
  );
}

import { ImageResponse } from "next/og";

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
          background: "#0F172A",
          color: "white",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", color: "#F59E0B", fontSize: 28, fontWeight: 700 }}>
          Brownsville · Port of Brownsville · Rio Grande Valley
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
            Brownsville Forklift Rental
          </div>
          <div style={{ fontSize: 32, color: "#CBD5E1" }}>
            Commercial lifts for warehouses, ports, and industrial jobsites
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#F59E0B" }}>
          brownsvilleforkliftrental.com
        </div>
      </div>
    ),
    size,
  );
}

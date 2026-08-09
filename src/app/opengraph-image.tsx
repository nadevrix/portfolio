import { ImageResponse } from "next/og";

export const alt =
  "Rodrigo Ricaldez Martínez — Full-stack Web3 developer portfolio";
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
          padding: "62px 72px",
          color: "#f5f5f3",
          background: "#0b0d10",
          border: "1px solid #272d33",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
            N<span style={{ color: "#ff3b30" }}>/</span>R
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#9ba3aa",
              fontSize: 17,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                background: "#a8ff60",
              }}
            />
            Available to build
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", color: "#ff3b30", fontSize: 21 }}>
            RODRIGO RICALDEZ MARTÍNEZ
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 980,
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1.02,
            }}
          >
            Full-stack Web3, from interface to contract.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "1px solid #272d33",
            color: "#9ba3aa",
            fontSize: 18,
          }}
        >
          <span>Products · Protocols · Infrastructure</span>
          <span>nadevrix.dpdns.org</span>
        </div>
      </div>
    ),
    size,
  );
}

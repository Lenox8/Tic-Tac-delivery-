import { ImageResponse } from "next/og";

// Imagem que aparece quando o link é partilhado no WhatsApp, Facebook, etc.
export const alt = "Tic-Tac Delivery: entregas na Matola e arredores";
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
          justifyContent: "center",
          background: "#FFD21F",
          color: "#111111",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 150, fontWeight: 900 }}>
          TIC-TAC
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#111111",
            color: "#FFD21F",
            fontSize: 64,
            fontWeight: 900,
            padding: "8px 32px",
            marginTop: 8,
          }}
        >
          DELIVERY
        </div>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700, marginTop: 40 }}>
          Entregamos até si, num Tic-Tac.
        </div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 16 }}>
          Matola e arredores | 07:00 às 17:00 | 845 720 307
        </div>
      </div>
    ),
    { ...size },
  );
}
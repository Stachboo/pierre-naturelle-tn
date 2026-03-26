import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

/* Route de génération d'images Open Graph dynamiques */
export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "Pierre Naturelle Tunisienne";
  const subtitle = searchParams.get("subtitle") || "Travertin Kadhel · Marbre de Thala · Gris Foussana";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#1a1612",
          position: "relative",
        }}
      >
        {/* Gradient décoratif */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "40%",
            height: "100%",
            background: "linear-gradient(135deg, transparent 0%, rgba(201,169,110,0.08) 100%)",
          }}
        />
        {/* Label */}
        <div
          style={{
            fontSize: 14,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#c9a96e",
            marginBottom: 24,
            fontFamily: "monospace",
          }}
        >
          Fournisseur Direct de Pierre Naturelle
        </div>
        {/* Titre */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 300,
            color: "#faf8f5",
            lineHeight: 1.1,
            marginBottom: 16,
            fontFamily: "serif",
          }}
        >
          {title}
        </div>
        {/* Sous-titre */}
        <div
          style={{
            fontSize: 24,
            color: "#8a8680",
            fontStyle: "italic",
            fontFamily: "serif",
          }}
        >
          {subtitle}
        </div>
        {/* Bordure dorée en bas */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #c9a96e, transparent)",
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

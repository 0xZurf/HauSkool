import { useState } from "react";
import TownshipRebellion from "./TownshipRebellion";
import CharlestheFirst from "./CharlestheFirst";

const artists = [
  {
    id: "township-rebellion",
    name: "Township Rebellion",
    genre: "Melodic House & Techno",
    accent: "#6366f1",
    component: TownshipRebellion,
  },
  {
    id: "charlesthefirst",
    name: "CharlestheFirst",
    genre: "Experimental Bass / Downtempo",
    accent: "#4ade80",
    component: CharlestheFirst,
  },
];

export default function App() {
  const [activeArtist, setActiveArtist] = useState(null);

  if (activeArtist) {
    const artist = artists.find((a) => a.id === activeArtist);
    const ArtistComponent = artist.component;
    return (
      <div>
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            background: "#0a0a0fee",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid #1e1e2e",
            padding: "8px 24px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <button
            onClick={() => setActiveArtist(null)}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              letterSpacing: 1,
              padding: "6px 14px",
              background: "none",
              border: "1px solid #1e1e2e",
              borderRadius: 6,
              color: "#8888a0",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            ← ALL FRAMEWORKS
          </button>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: artist.accent,
              letterSpacing: 2,
            }}
          >
            {artist.name.toUpperCase()}
          </span>
          <span
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: 11,
              color: "#8888a0",
            }}
          >
            {artist.genre}
          </span>
        </div>
        <div style={{ paddingTop: 44 }}>
          <ArtistComponent />
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#0a0a0f",
        minHeight: "100vh",
        color: "#e0e0e8",
        fontFamily: "'IBM Plex Sans', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #1e1e2e; border-radius: 3px; }
      `}</style>

      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "80px 24px",
        }}
      >
        <div style={{ marginBottom: 64, textAlign: "center" }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: 6,
              color: "#6366f1",
            }}
          >
            HAUSSKOOL
          </span>
          <h1
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: 42,
              fontWeight: 700,
              color: "#e0e0e8",
              marginTop: 8,
              lineHeight: 1.2,
            }}
          >
            Production Frameworks
          </h1>
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: 15,
              color: "#8888a0",
              marginTop: 12,
              lineHeight: 1.6,
              maxWidth: 520,
              margin: "12px auto 0",
            }}
          >
            Deep-dive production blueprints for electronic music. Arrangement
            structures, sound design, FX placement, and catalog analysis.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: 16,
          }}
        >
          {artists.map((artist) => (
            <button
              key={artist.id}
              onClick={() => setActiveArtist(artist.id)}
              style={{
                background: "#12121a",
                border: "1px solid #1e1e2e",
                borderRadius: 12,
                padding: "28px 24px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.2s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = artist.accent;
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `0 8px 32px ${artist.accent}15`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#1e1e2e";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: artist.accent,
                  opacity: 0.6,
                }}
              />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: 3,
                  color: artist.accent,
                }}
              >
                PRODUCTION FRAMEWORK
              </span>
              <h2
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#e0e0e8",
                  marginTop: 8,
                }}
              >
                {artist.name}
              </h2>
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: 13,
                  color: "#8888a0",
                  marginTop: 8,
                  lineHeight: 1.5,
                }}
              >
                {artist.genre}
              </p>
              <div
                style={{
                  marginTop: 20,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: artist.accent,
                  letterSpacing: 1,
                }}
              >
                EXPLORE →
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

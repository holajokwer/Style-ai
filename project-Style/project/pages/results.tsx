import { useRouter } from "next/router";

export default function Results() {
  const router = useRouter();
  const outfits = JSON.parse((router.query.outfits as string) || "[]");

  return (
    <div className="app-shell">
      <div className="liquid-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 20,
          }}
        >
          <div>
            <p className="hero-eyebrow">Your Looks</p>
            <h1 className="hero-title" style={{ fontSize: 24 }}>
              AI-Curated Outfit Recommendations
            </h1>
            <p className="hero-subtitle" style={{ marginTop: 4 }}>
              Tailored outfits generated using your preferences + AI fashion logic
            </p>
          </div>

          <button
            className="liquid-button"
            style={{ padding: "8px 18px", fontSize: 12 }}
            onClick={() => router.push("/upload")}
          >
            Try Again
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 22,
            marginTop: 20,
          }}
        >
          {outfits.map((o: any, i: number) => (
            <div
              key={i}
              style={{
                borderRadius: 20,
                padding: 20,
                background:
                  "radial-gradient(circle at top left, rgba(59,130,246,0.18), rgba(15,23,42,0.95))",
                border: "1px solid rgba(148,163,184,0.4)",
                boxShadow:
                  "0 18px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(148,163,184,0.2)",
                backdropFilter: "blur(20px) saturate(140%)",
              }}
            >
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  marginBottom: 10,
                  color: "#e5e7eb",
                }}
              >
                {o.name}
              </h3>

              <div style={{ color: "#d1d5db", fontSize: 14, lineHeight: 1.5 }}>
                <p>
                  <b style={{ color: "#a5b4fc" }}>Top:</b> {o.top}
                </p>
                <p>
                  <b style={{ color: "#a5b4fc" }}>Bottom:</b> {o.bottom}
                </p>
                <p>
                  <b style={{ color: "#a5b4fc" }}>Footwear:</b> {o.footwear}
                </p>
                <p>
                  <b style={{ color: "#a5b4fc" }}>Accessories:</b>{" "}
                  {o.accessories}
                </p>
                <p>
                  <b style={{ color: "#a5b4fc" }}>Colors:</b> {o.colors}
                </p>
                <p
                  style={{
                    marginTop: 12,
                    color: "#f1f5f9",
                    fontSize: 13,
                    opacity: 0.9,
                  }}
                >
                  <b style={{ color: "#a5b4fc" }}>Why it suits you:</b>{" "}
                  {o.explanation}
                </p>
              </div>
            </div>
          ))}
        </div>

        {outfits.length === 0 && (
          <p
            style={{
              marginTop: 30,
              textAlign: "center",
              color: "#94a3b8",
              fontSize: 14,
            }}
          >
            No outfits found. Try generating again.
          </p>
        )}
      </div>
    </div>
  );
}

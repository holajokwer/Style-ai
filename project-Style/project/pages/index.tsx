import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  return (
    <div className="app-shell">
      <div
        className="liquid-card"
        style={{
          maxWidth: 760,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <p className="hero-eyebrow">Minor Project · 5th Semester</p>

        <h1 className="hero-title" style={{ fontSize: 30 }}>
          AI Outfit Stylist
        </h1>

        <p
          className="hero-subtitle"
          style={{
            marginTop: 6,
            marginBottom: 26,
          }}
        >
          Upload a photo, set your occasion and style, and let our AI stylist
          create three personalized outfits just for you.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            marginBottom: 22,
          }}
        >
          <button
            className="liquid-button"
            onClick={() => router.push("/upload")}
          >
            Get Started
          </button>

          <button
            onClick={() => router.push("/upload")}
            style={{
              padding: "9px 20px",
              borderRadius: 999,
              border: "1px solid rgba(148,163,184,0.7)",
              backgroundColor: "rgba(15,23,42,0.7)",
              color: "#e5e7eb",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Demo with sample inputs
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 18,
            marginTop: 10,
            textAlign: "left",
          }}
        >
          <div
            style={{
              padding: 14,
              borderRadius: 16,
              background:
                "radial-gradient(circle at top left, rgba(59,130,246,0.16), rgba(15,23,42,0.9))",
              border: "1px solid rgba(148,163,184,0.4)",
              fontSize: 13,
              color: "#cbd5f5",
            }}
          >
            <p style={{ fontWeight: 600, marginBottom: 4 }}>Smart inputs</p>
            <p>
              Gender, occasion, style, weather and budget are captured to guide
              the AI styling logic.
            </p>
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 16,
              background:
                "radial-gradient(circle at top left, rgba(236,72,153,0.16), rgba(15,23,42,0.9))",
              border: "1px solid rgba(148,163,184,0.4)",
              fontSize: 13,
              color: "#cbd5f5",
            }}
          >
            <p style={{ fontWeight: 600, marginBottom: 4 }}>AI recommendations</p>
            <p>
              Groq LLaMA&nbsp;3.1 generates three full outfits with explanation
              for why each look suits you.
            </p>
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 16,
              background:
                "radial-gradient(circle at top left, rgba(16,185,129,0.16), rgba(15,23,42,0.9))",
              border: "1px solid rgba(148,163,184,0.4)",
              fontSize: 13,
              color: "#cbd5f5",
            }}
          >
            <p style={{ fontWeight: 600, marginBottom: 4 }}>Liquid-glass UI</p>
            <p>
              Modern Apple-inspired glassmorphism with soft glows, gradients and
              responsive layout for a premium feel.
            </p>
          </div>
        </div>

        <p
          style={{
            fontSize: 11,
            color: "#6b7280",
            marginTop: 22,
          }}
        >
          Stack: Next.js · TypeScript · Groq API · Tailwind-style custom CSS
        </p>
      </div>
    </div>
  );
}

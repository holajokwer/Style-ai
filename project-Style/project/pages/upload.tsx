import { useState } from "react";
import { useRouter } from "next/router";

export default function Upload() {
  const router = useRouter();

  const [image, setImage] = useState<string | null>(null);
  const [form, setForm] = useState({
    gender: "",
    occasion: "",
    style: "",
    weather: "",
    budget: "",
  });
  const [loading, setLoading] = useState(false);

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.gender || !form.occasion || !form.style || !form.weather || !form.budget) {
      alert("Please fill all the fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          imageUrl: image || "mock.jpg",
        }),
      });

      const data = await res.json();

      router.push({
        pathname: "/results",
        query: { outfits: JSON.stringify(data.outfits) },
      });
    } catch (err) {
      console.error(err);
      alert("Something went wrong while getting outfits.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="liquid-card">
        <div className="glass-grid">
          {/* LEFT: FORM */}
          <div>
            <h2
              style={{
                fontSize: 22,
                fontWeight: 700,
                marginBottom: 6,
                color: "#e5e7eb",
              }}
            >
              Create your look
            </h2>
            <p
              style={{
                fontSize: 13,
                color: "#9ca3af",
                marginBottom: 20,
              }}
            >
              Tell the AI stylist about you and the occasion. We&apos;ll
              generate three outfits that match your vibe.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 14,
              }}
            >
              {/* Gender */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    marginBottom: 4,
                    color: "#e5e7eb",
                  }}
                >
                  Gender
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => updateField("gender", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 12,
                    border: "1px solid rgba(148,163,184,0.7)",
                    backgroundColor: "rgba(15,23,42,0.85)",
                    color: "#e5e7eb",
                    fontSize: 13,
                  }}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Occasion */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    marginBottom: 4,
                    color: "#e5e7eb",
                  }}
                >
                  Occasion
                </label>
                <select
                  value={form.occasion}
                  onChange={(e) => updateField("occasion", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 12,
                    border: "1px solid rgba(148,163,184,0.7)",
                    backgroundColor: "rgba(15,23,42,0.85)",
                    color: "#e5e7eb",
                    fontSize: 13,
                  }}
                >
                  <option value="">Select Occasion</option>
                  <option>College</option>
                  <option>Interview</option>
                  <option>Party</option>
                  <option>Date</option>
                  <option>Wedding</option>
                  <option>Casual Outing</option>
                </select>
              </div>

              {/* Style */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    marginBottom: 4,
                    color: "#e5e7eb",
                  }}
                >
                  Style Preference
                </label>
                <select
                  value={form.style}
                  onChange={(e) => updateField("style", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 12,
                    border: "1px solid rgba(148,163,184,0.7)",
                    backgroundColor: "rgba(15,23,42,0.85)",
                    color: "#e5e7eb",
                    fontSize: 13,
                  }}
                >
                  <option value="">Select Style</option>
                  <option>Casual</option>
                  <option>Formal</option>
                  <option>Streetwear</option>
                  <option>Ethnic</option>
                  <option>Party</option>
                </select>
              </div>

              {/* Weather */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    marginBottom: 4,
                    color: "#e5e7eb",
                  }}
                >
                  Weather
                </label>
                <select
                  value={form.weather}
                  onChange={(e) => updateField("weather", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 12,
                    border: "1px solid rgba(148,163,184,0.7)",
                    backgroundColor: "rgba(15,23,42,0.85)",
                    color: "#e5e7eb",
                    fontSize: 13,
                  }}
                >
                  <option value="">Select Weather</option>
                  <option>Hot</option>
                  <option>Moderate</option>
                  <option>Cold</option>
                </select>
              </div>

              {/* Budget */}
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    marginBottom: 4,
                    color: "#e5e7eb",
                  }}
                >
                  Budget
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => updateField("budget", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 12,
                    border: "1px solid rgba(148,163,184,0.7)",
                    backgroundColor: "rgba(15,23,42,0.85)",
                    color: "#e5e7eb",
                    fontSize: 13,
                  }}
                >
                  <option value="">Select Budget</option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="liquid-button"
              style={{ marginTop: 22, opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Finding outfits..." : "Get Outfit Suggestions"}
            </button>
          </div>

          {/* RIGHT: IMAGE PREVIEW */}
          <div
            style={{
              borderRadius: 18,
              border: "1px dashed rgba(148,163,184,0.6)",
              padding: 16,
              background:
                "radial-gradient(circle at top left, rgba(148,163,184,0.20), rgba(15,23,42,0.95))",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 13,
                  color: "#cbd5f5",
                  marginBottom: 10,
                }}
              >
                Upload a clear full-body photo for more accurate suggestions.
              </p>
              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: "1px solid rgba(129,140,248,0.9)",
                  cursor: "pointer",
                  fontSize: 13,
                  color: "#e5e7eb",
                  background:
                    "radial-gradient(circle at top left,#4f46e5,#1d4ed8)",
                }}
              >
                Choose Image
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) =>
                    setImage(
                      e.target.files && e.target.files[0]
                        ? URL.createObjectURL(e.target.files[0])
                        : null
                    )
                  }
                />
              </label>
            </div>

            <div
              style={{
                marginTop: 16,
                borderRadius: 16,
                background: "rgba(15,23,42,0.9)",
                padding: 12,
                textAlign: "center",
                minHeight: 220,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {image ? (
                <img
                  src={image}
                  alt="Preview"
                  style={{
                    maxWidth: "100%",
                    maxHeight: 260,
                    borderRadius: 12,
                    objectFit: "cover",
                  }}
                />
              ) : (
                <span style={{ color: "#6b7280", fontSize: 13 }}>
                  No image selected yet
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

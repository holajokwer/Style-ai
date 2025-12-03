import type { NextApiRequest, NextApiResponse } from "next";

type Outfit = {
  name: string;
  top: string;
  bottom: string;
  footwear: string;
  accessories: string;
  colors: string;
  explanation: string;
};

type ApiResponse = {
  outfits: Outfit[];
  usedAi: boolean;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse | { error: string }>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { gender, occasion, style, weather, budget, imageUrl } = req.body || {};

  const userDescription = `
Gender: ${gender}
Occasion: ${occasion}
Style: ${style}
Weather: ${weather}
Budget: ${budget}
Image URL: ${imageUrl || "not provided"}
`.trim();

  let outfits: Outfit[] | null = null;
  let usedAi = false;

  // 1) Call Groq AI
  try {
    const groqKey = process.env.GROQ_API_KEY;
    console.log("Has GROQ key:", !!groqKey);

    if (groqKey) {
      const aiRes = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`,
          },
          body: JSON.stringify({
            model: "llama-3.1-8b-instant",
            response_format: { type: "json_object" }, // force JSON
            messages: [
              {
                role: "system",
                content:
                  "You are a professional fashion stylist. Always respond ONLY with valid JSON, no extra text.",
              },
              {
                role: "user",
                content: `
Given this user:

${userDescription}

Generate EXACTLY 3 outfit ideas in this JSON format:

{
  "outfits": [
    {
      "name": "string",
      "top": "string",
      "bottom": "string",
      "footwear": "string",
      "accessories": "string",
      "colors": "string",
      "explanation": "string"
    }
  ]
}
`,
              },
            ],
          }),
        }
      );

      const aiJson = await aiRes.json();
      console.log("FULL Groq response:", aiJson);

      const text = aiJson.choices?.[0]?.message?.content;
      if (text) {
        const parsed = JSON.parse(text);
        if (parsed && Array.isArray(parsed.outfits)) {
          outfits = parsed.outfits;
          usedAi = true;
        }
      }
    }
  } catch (err) {
    console.log("Groq AI error → using fallback:", err);
  }

  // 2) Fallback mock outfits
  if (!outfits) {
    outfits = [
      {
        name: "Smart Casual Vibes",
        top: "Light blue shirt",
        bottom: "Navy chinos",
        footwear: "White sneakers",
        accessories: "Minimal watch",
        colors: "Blue, navy, white",
        explanation:
          "A clean combination ideal for everyday wear with a balanced silhouette.",
      },
      {
        name: "Streetwear Bold",
        top: "Oversized white tee",
        bottom: "Black joggers",
        footwear: "Chunky sneakers",
        accessories: "Chain, cap",
        colors: "Black & white",
        explanation:
          "Trendy and comfortable with a modern aesthetic for casual outings.",
      },
      {
        name: "Evening Party Fit",
        top: "Black fitted shirt",
        bottom: "Grey trousers",
        footwear: "Loafers",
        accessories: "Metal watch",
        colors: "Black, grey, silver",
        explanation:
          "Monochrome enhances height and gives a classy, sleek night look.",
      },
    ];
  }

  console.log("Using Groq AI:", usedAi);
  return res.status(200).json({ outfits, usedAi });
}

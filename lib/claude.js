import config from "../config";

function buildUserPrompt(formData) {
  return [
    `Property Address: ${formData.propertyAddress || ""}`,
    `Bedrooms: ${formData.bedrooms || ""}`,
    `Bathrooms: ${formData.bathrooms || ""}`,
    `Square Footage: ${formData.squareFootage || ""}`,
    `Key Features: ${formData.keyFeatures || ""}`,
    `Neighborhood Highlights: ${formData.neighborhoodHighlights || ""}`,
    `Asking Price: ${formData.askingPrice || ""}`,
  ].join("\n");
}

export async function generateListingDescription(formData) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not set.");
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 700,
      system: config.ai.systemPrompt,
      messages: [
        {
          role: "user",
          content: buildUserPrompt(formData),
        },
      ],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    const apiError = data?.error?.message || "Claude API request failed.";
    throw new Error(apiError);
  }

  const text = data?.content?.find((item) => item.type === "text")?.text;

  if (!text) {
    throw new Error("Claude API returned an empty response.");
  }

  return text.trim();
}

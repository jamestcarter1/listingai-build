import { generateListingDescription } from "../../../lib/claude";

export async function POST(request) {
  try {
    const formData = await request.json();
    const description = await generateListingDescription(formData || {});
    return Response.json({ description });
  } catch (error) {
    return Response.json({ error: error.message || "Failed to generate listing description." }, { status: 500 });
  }
}

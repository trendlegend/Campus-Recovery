import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export interface MatchResult {
  matchScore: number;
  matchReason: string;
}

export async function matchItems(query: string, items: any[]): Promise<(any & MatchResult)[]> {
  if (items.length === 0) return [];

  const itemsContext = items.map((item, index) => ({
    index,
    title: item.title,
    description: item.description,
    location: item.location,
    date: item.dateLostOrFound,
  }));

  const prompt = `
    You are a campus lost and found assistant. A user is searching for: "${query}".
    Below is a list of reported items. 
    Compare the search query with each item and assign a match score (0-100) and a brief reason.
    
    Items:
    ${JSON.stringify(itemsContext)}
    
    Return the results as a JSON array of objects with "index", "matchScore", and "matchReason" fields.
    Only return the JSON.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean JSON from potential markdown blocks
    const cleanedJson = text.replace(/```json|```/g, "").trim();
    const matches = JSON.parse(cleanedJson);

    return matches.map((match: any) => ({
      ...items[match.index],
      matchScore: match.matchScore,
      matchReason: match.matchReason,
    })).sort((a: any, b: any) => b.matchScore - a.matchScore);
  } catch (error) {
    console.error("Gemini matching error:", error);
    // Fallback to original items with default scores if AI fails
    return items.map(item => ({
      ...item,
      matchScore: 0,
      matchReason: "AI matching unavailable"
    }));
  }
}

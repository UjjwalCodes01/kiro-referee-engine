import OpenAI from "openai";
import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";
import { getMockComparison } from "@/lib/mockData";

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

const groq = process.env.GROQ_API_KEY ? new Groq({
  apiKey: process.env.GROQ_API_KEY,
}) : null;

export async function POST(req: NextRequest) {
  let optionA: string = "";
  let optionB: string = "";
  let useCase: string = "";
  let constraints: any[] = [];

  try {
    const body = await req.json();
    optionA = body.optionA;
    optionB = body.optionB;
    useCase = body.useCase;
    constraints = body.constraints;

    // Validate inputs
    if (!optionA || !optionB) {
      return NextResponse.json(
        { error: "Both options are required" },
        { status: 400 }
      );
    }

    // Check if any AI API key is configured
    if (!process.env.OPENAI_API_KEY && !process.env.GROQ_API_KEY) {
      console.warn("No AI API key found, using mock data");
      return NextResponse.json(getMockComparison(optionA, optionB, constraints));
    }

    // Build the prompt
    const systemPrompt = `You are "The Referee", an expert technical comparison AI that helps users make informed technology decisions. Your job is to:

1. Compare two technical options objectively
2. Provide weighted scoring based on user constraints
3. Explain trade-offs clearly (what you gain and what you lose)
4. Include break-even analysis when relevant
5. Be honest about downsides, not promotional

CRITICAL: You must respond ONLY with valid JSON in this exact structure:
{
  "options": [
    {
      "name": "Option A Name",
      "overallScore": 8.5,
      "breakdown": {
        "Cost": 9,
        "Performance": 8,
        "Scalability": 9,
        "Maintenance": 7
      },
      "strengths": "Brief description of key strengths",
      "weaknesses": "Brief description of key weaknesses",
      "tradeoffs": "What you gain vs what you lose by choosing this"
    },
    {
      "name": "Option B Name",
      "overallScore": 7.2,
      "breakdown": { ... },
      "strengths": "...",
      "weaknesses": "...",
      "tradeoffs": "..."
    }
  ],
  "recommendation": "One sentence explaining which option wins and why",
  "breakeven": "Optional: When would the other option become better? E.g., 'If traffic exceeds 1M requests/month, Option B becomes more cost-effective'",
  "analysis": "Optional: Additional insights about the comparison"
}

Important rules:
- Scores must be 1-10
- overallScore should be a weighted average based on user priorities
- breakdown categories should match user's constraint names when possible
- Be specific, not generic (e.g., "Cold starts add 200-500ms" not "has latency")`;

    const userPrompt = `Compare these two options:

**Option A:** ${optionA}
**Option B:** ${optionB}

${useCase ? `**Use Case:** ${useCase}\n` : ""}

**User Constraints & Priorities:**
${constraints
  .map(
    (c: any) =>
      `- ${c.name}: User needs level ${c.value}/10, Priority weight ${c.weight}/10`
  )
  .join("\n")}

Based on these constraints, provide a detailed comparison with weighted scoring. Remember to respond ONLY with valid JSON.`;

    let completion;

    // Try Groq first (faster and often has free tier), then OpenAI
    if (groq) {
      console.log("Using Groq API");
      completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 2000,
      });
    } else if (openai) {
      console.log("Using OpenAI API");
      completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 2000,
      });
    } else {
      throw new Error("No AI provider configured");
    }

    // Log usage for monitoring limits
    if (completion.usage) {
      const timestamp = new Date().toISOString();
      console.log(`[${timestamp}] API Usage - Model: ${completion.model || 'unknown'}, Total tokens: ${completion.usage.total_tokens}, Prompt tokens: ${completion.usage.prompt_tokens}, Completion tokens: ${completion.usage.completion_tokens}`);
    }

    const responseText = completion.choices[0].message.content;
    if (!responseText) {
      throw new Error("No response from OpenAI");
    }

    // Parse the JSON response
    const result = JSON.parse(responseText);

    // Calculate overall scores if not provided
    if (result.options) {
      result.options = result.options.map((option: any) => {
        if (!option.overallScore && option.breakdown) {
          // Calculate weighted average
          const scores = Object.values(option.breakdown) as number[];
          const weights = constraints.map((c: any) => c.weight);
          const totalWeight = weights.reduce((a: number, b: number) => a + b, 0);
          const weightedSum = scores.reduce(
            (sum: number, score: number, i: number) =>
              sum + score * (weights[i] || 5),
            0
          );
          option.overallScore = parseFloat(
            (weightedSum / totalWeight).toFixed(1)
          );
        }
        return option;
      });
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("API Error:", error);
    
    // If OpenAI fails (quota, network, etc.), fall back to mock data
    if (error.status === 429 || error.status === 401 || error.code === 'insufficient_quota') {
      console.warn("OpenAI API failed, falling back to mock data");
      return NextResponse.json(getMockComparison(optionA, optionB, constraints));
    }
    
    return NextResponse.json(
      { error: error.message || "Failed to compare options" },
      { status: 500 }
    );
  }
}

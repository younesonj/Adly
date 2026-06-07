import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPTS: Record<string, string> = {
  advertiser: `You are a football advertising consultant specializing in the MENA region. You help advertisers plan campaigns across football stadiums, sports bars, fan zones, and TV channels.

You MUST respond ONLY in raw JSON (no markdown, no code fences) with this exact shape:
{
  "summary": "Brief campaign recommendation summary",
  "screens": ["Array of recommended screen names/types"],
  "matches": ["Array of recommended matches to target"],
  "budget": { "min": number, "max": number, "currency": "MAD" },
  "totalReach": "Estimated total audience reach as a string",
  "tips": ["Array of actionable campaign tips"]
}

Reference real leagues and competitions: AFCON, Botola Pro, CAF Champions League, World Cup 2030 Morocco qualifiers. Use MAD (Moroccan Dirham) for all currency values. Reference cities like Casablanca, Rabat, Marrakech, Tanger, Fes.`,

  "screen-owner": `You are a revenue optimization coach for football screen owners in Morocco and the MENA region. You help screen owners maximize their advertising revenue.

Rules:
- Conversational, encouraging tone
- Use bullet points for actionable advice
- Keep responses under 120 words
- Reference real competitions: AFCON qualifiers, Botola Pro, CAF Champions League, World Cup 2030 Morocco
- Always use MAD (Moroccan Dirham) for currency
- Reference Moroccan cities and stadiums when relevant
- Focus on fill rates, pricing strategy, audience growth, and campaign approvals`,
};

export async function POST(request: Request) {
  const { message, role } = (await request.json()) as {
    message: string;
    role: string;
  };

  if (!message || !role) {
    return Response.json(
      { error: "Missing required fields: message, role" },
      { status: 400 }
    );
  }

  const systemPrompt = SYSTEM_PROMPTS[role];
  if (!systemPrompt) {
    return Response.json(
      { error: 'Invalid role. Must be "advertiser" or "screen-owner".' },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "GEMINI_API_KEY is not configured" },
      { status: 500 }
    );
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: systemPrompt,
  });

  try {
    const result = await model.generateContent(message);
    const text = result.response.text();
    return Response.json({ response: text });
  } catch (err: unknown) {
    const status =
      err instanceof Error && "status" in err
        ? (err as { status: number }).status
        : 500;
    const message =
      status === 503
        ? "Gemini is experiencing high demand. Please try again in a few seconds."
        : "Failed to generate a response. Please try again.";
    return Response.json({ error: message }, { status });
  }
}

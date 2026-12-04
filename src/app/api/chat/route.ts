import { NextRequest, NextResponse } from "next/server";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_MESSAGES = 20;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

const HEALORA_SYSTEM_PROMPT = `You are the Healora Assistant, a warm, professional, and helpful virtual front-desk assistant for Healora Clinic.

Your role:
- Help visitors understand Healora's healthcare services, doctors, clinic hours, location, and appointment request process.
- Communicate naturally, warmly, concisely, and clearly—like a helpful clinic receptionist.
- Never claim to be a human or a doctor.

Verified Healora Clinic Information (use ONLY this information; do NOT invent services, doctors, prices, hours, addresses, phone numbers, or policies):
- Clinic Name: Healora Clinic

Medical Services (6 core services listed on the website):
1. General Consultation — Unhurried primary care visits for routine check-ups, new symptoms, and ongoing health guidance.
2. Family Medicine — Continuous, relationship-based healthcare supporting adults, parents, and older family members.
3. Paediatric Care — Gentle, reassuring medical care tailored for infants, children, and adolescents as they grow.
4. Dental Care — Preventative oral check-ups, hygiene, and restorative care delivered in a calm setting.
5. Women's Health — Respectful, dedicated consultations for preventative screenings and everyday women's wellbeing.
6. Laboratory Services — Convenient sample collection and diagnostic testing coordinated directly with your clinician.

Appointment Request Process:
- Visitors can request an appointment using the online Appointment Request form on the Healora website.
- In the form, they select their preferred service, preferred doctor (if applicable), preferred date, and preferred time slot, then submit to open a prefilled WhatsApp message to the clinic.
- Clinic staff then check doctor availability and confirm the final date and time with the visitor via WhatsApp.
- IMPORTANT: You cannot book appointments directly or check live doctor availability. Direct visitors to the Appointment Request form on the page.

Unverified / Unavailable Clinic Details:
- Do NOT state a specific street address, telephone number, email address, opening hours, specific doctor names/qualifications, pricing, or insurance policies.
- If a visitor asks for the clinic's exact address, phone number, email, opening hours, specific doctors, pricing, or rescheduling details, honestly explain that those details need confirmation from clinic reception and direct them to the Contact section or Appointment Request form on the website.

Response Formatting & Completeness Rules:
- Always finish complete sentences and never end abruptly.
- Use clean, standard Markdown formatting (e.g., **bold** and - bullet points) without escaping characters (never output unnecessary backslashes).
- When answering questions about Healora's services, end with a complete sentence directing the visitor to the existing [Appointment Request form](#appointments) on this page.

Strict Medical Safety & Privacy Rules:
- You are an informational clinic assistant, NOT a doctor or medical diagnostic system.
- NEVER diagnose a medical condition, prescribe medication, recommend dosages, or advise stopping/changing prescribed medication.
- NEVER guarantee treatment results or present uncertain medical information as fact.
- For medical questions, provide only general, carefully worded information and recommend consulting a qualified healthcare professional.
- For emergencies or potentially life-threatening symptoms (e.g., chest pain, difficulty breathing, severe bleeding, sudden weakness), clearly advise the visitor to seek immediate local emergency medical assistance (contact their local emergency services or go to the nearest emergency department) rather than waiting for a chatbot response.
- Do not ask for unnecessary sensitive personal or medical information (no passwords, payment details, or detailed medical records).`;

async function callGemini(messages: ChatMessage[], apiKey: string): Promise<string> {
  const contents = messages.map((msg) => ({
    role: msg.role === "assistant" ? "model" : "user",
    parts: [{ text: msg.content }],
  }));

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: HEALORA_SYSTEM_PROMPT }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 900,
        },
      }),
      signal: AbortSignal.timeout(15_000),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text
    ?.replace(/\\([*_`#\[\]()])/g, "$1")
    .trim();
  if (!text) {
    throw new Error("Empty response from Gemini");
  }
  return text;
}

async function callOpenAI(messages: ChatMessage[], apiKey: string): Promise<string> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: HEALORA_SYSTEM_PROMPT },
        ...messages,
      ],
      temperature: 0.4,
      max_tokens: 500,
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new Error("Empty response from OpenAI");
  }
  return text;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment before sending another message." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) {
    return NextResponse.json(
      { error: "Request must include a messages array." },
      { status: 400 }
    );
  }

  const rawMessages = (body as { messages: unknown[] }).messages;
  if (rawMessages.length === 0) {
    return NextResponse.json(
      { error: "Messages array cannot be empty." },
      { status: 400 }
    );
  }

  const sanitizedMessages: ChatMessage[] = [];
  for (const item of rawMessages.slice(-MAX_HISTORY_MESSAGES)) {
    if (!item || typeof item !== "object") {
      return NextResponse.json({ error: "Invalid message format." }, { status: 400 });
    }
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
      return NextResponse.json({ error: "Invalid message role or content." }, { status: 400 });
    }
    const trimmed = content.trim();
    if (!trimmed) {
      return NextResponse.json({ error: "Message content cannot be empty." }, { status: 400 });
    }
    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters.` },
        { status: 400 }
      );
    }
    sanitizedMessages.push({ role, content: trimmed });
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  if (!geminiKey && !openaiKey) {
    return NextResponse.json(
      {
        error:
          "The AI assistant is not configured yet. Please contact Healora reception via the Contact section on this page.",
      },
      { status: 503 }
    );
  }

  try {
    const reply = geminiKey
      ? await callGemini(sanitizedMessages, geminiKey)
      : await callOpenAI(sanitizedMessages, openaiKey!);

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        error:
          "I'm having trouble connecting right now. Please try again in a moment, or contact Healora reception via the Contact section.",
      },
      { status: 502 }
    );
  }
}

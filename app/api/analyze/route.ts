import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { buildSystemInstruction } from "@/lib/knowledgeBase";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const PER_MODEL_TIMEOUT_MS = 12_000; // 12 seconds strict timeout per attempt

// Ordered list of fast Gemini vision models verified 200 OK on v1beta
const MODEL_CANDIDATES = [
  "gemini-flash-lite-latest",
  "gemini-3.5-flash-lite",
  "gemini-3-flash-preview",
  "gemini-3.8-flash",
];

function resolveMimeType(file: File): string | null {
  if (ALLOWED_TYPES.includes(file.type)) {
    return file.type;
  }
  const name = file.name.toLowerCase();
  if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
  if (name.endsWith(".png")) return "image/png";
  if (name.endsWith(".webp")) return "image/webp";
  return null;
}

function extractErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return "An unexpected error occurred while analyzing the image.";
  }
  try {
    const parsed = JSON.parse(error.message);
    if (parsed?.error?.message) {
      return String(parsed.error.message);
    }
  } catch {
    // Not JSON; return raw error message
  }
  return error.message;
}

function isRetryableModelError(error: unknown): boolean {
  const raw = error instanceof Error ? error.message.toLowerCase() : "";
  return (
    raw.includes("503") ||
    raw.includes("429") ||
    raw.includes("404") ||
    raw.includes("timeout") ||
    raw.includes("timed out") ||
    raw.includes("aborted") ||
    raw.includes("high demand") ||
    raw.includes("unavailable") ||
    raw.includes("overloaded") ||
    raw.includes("resource_exhausted") ||
    raw.includes("not_found")
  );
}

async function withTimeout<T>(promise: Promise<T>, ms: number, model: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`Model ${model} timed out after ${ms / 1000}s.`));
    }, ms);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function generateWithFallback(
  ai: GoogleGenAI,
  systemInstruction: string,
  mimeType: string,
  base64Data: string
): Promise<{ text: string; model: string }> {
  let lastError: unknown;

  for (let i = 0; i < MODEL_CANDIDATES.length; i++) {
    const model = MODEL_CANDIDATES[i];
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model,
          contents: [
            {
              role: "user",
              parts: [
                {
                  inlineData: {
                    mimeType,
                    data: base64Data,
                  },
                },
                {
                  text: "Analyze this handwriting sample. First verify it contains clear human handwriting (if not, return the irrelevant input warning). Otherwise provide the concise Markdown personality analysis.",
                },
              ],
            },
          ],
          config: {
            systemInstruction,
            temperature: 0.65,
            maxOutputTokens: 1200,
          },
        }),
        PER_MODEL_TIMEOUT_MS,
        model
      );

      const text = response.text?.trim() ?? "";
      if (text) {
        return { text, model };
      }
      lastError = new Error(`Model ${model} returned an empty response.`);
    } catch (error) {
      lastError = error;
      const shouldFallback = isRetryableModelError(error);
      console.warn(
        `[AuraScript] Attempt ${i + 1}/${MODEL_CANDIDATES.length} failed on ${model}:`,
        extractErrorMessage(error)
      );

      if (!shouldFallback || i === MODEL_CANDIDATES.length - 1) {
        break;
      }
    }
  }

  throw lastError;
}

export async function POST(request: NextRequest) {
  const startedAt = Date.now();
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      console.error(
        "[AuraScript] Missing GEMINI_API_KEY environment variable. Check your .env.local file and restart the Next.js server."
      );
      return NextResponse.json(
        {
          error:
            "Server configuration error: GEMINI_API_KEY is missing. Please add it to .env.local and restart the server.",
        },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("image") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No image file provided. Please select an image to analyze." },
        { status: 400 }
      );
    }

    const mimeType = resolveMimeType(file);
    if (!mimeType) {
      return NextResponse.json(
        {
          error:
            "Invalid file type. Please upload a JPG, PNG, or WebP image.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum allowed size is 10MB." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString("base64");

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { apiVersion: "v1beta" },
    });
    const systemInstruction = buildSystemInstruction();

    const { text, model } = await generateWithFallback(
      ai,
      systemInstruction,
      mimeType,
      base64Data
    );

    const elapsedMs = Date.now() - startedAt;
    console.log(`[AuraScript] Analyzed via ${model} in ${elapsedMs}ms`);

    return NextResponse.json({ result: text, model, elapsedMs });
  } catch (error: unknown) {
    console.error("[AuraScript] Handwriting analysis error:", error);
    const message = extractErrorMessage(error);
    const status = isRetryableModelError(error) ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

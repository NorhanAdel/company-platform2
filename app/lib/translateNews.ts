import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

type Translations = {
  ar: string;
  en: string;
  fr: string;
  ru: string;
  zh: string;
};

export async function translateNews(
  text: string,
  type: "title" | "description"
): Promise<Translations> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing");
  }

  const response = await openai.responses.create({
    model: "gpt-5.6-luna",
    instructions: `
You are a professional translator for a corporate website.

Translate the provided Arabic ${type} into:
- Arabic (ar)
- English (en)
- French (fr)
- Russian (ru)
- Chinese Simplified (zh)

Rules:
- Preserve the exact meaning.
- Use professional corporate language.
- Do not add information.
- Do not remove information.
- Return ONLY valid JSON.
- The JSON must have exactly these keys:
  ar, en, fr, ru, zh
`,
    input: text,
  });

  const output = response.output_text.trim();

  let parsed: Partial<Translations>;

  try {
    parsed = JSON.parse(output);
  } catch {
    throw new Error(
      `Translation API returned invalid JSON: ${output}`
    );
  }

  return {
    ar: parsed.ar || text,
    en: parsed.en || "",
    fr: parsed.fr || "",
    ru: parsed.ru || "",
    zh: parsed.zh || "",
  };
}
import { NextResponse } from "next/server";
import { connectDB } from "../../lib/db";
import Report from "../../models/Report";
import fs from "fs";
import path from "path";

const supportedLocales = ["ar", "en", "fr", "ru", "zh"] as const;

type Locale = (typeof supportedLocales)[number];

const translationLanguages: Record<Locale, string> = {
  ar: "ar",
  en: "en",
  fr: "fr",
  ru: "ru",
  zh: "zh-CN",
};

function getLocale(value: string | null): Locale {
  if (value && supportedLocales.includes(value as Locale)) {
    return value as Locale;
  }

  return "ar";
}

function getLocalizedValue(value: any, locale: Locale): string {
  if (!value) return "";

  if (typeof value === "string") {
    return value;
  }

  return value[locale] || value.ar || value.en || "";
}

function splitText(text: string, maxBytes = 450): string[] {
  const chunks: string[] = [];
  let current = "";

  for (const word of text.split(/\s+/)) {
    const candidate = current
      ? `${current} ${word}`
      : word;

    const size = Buffer.byteLength(candidate, "utf8");

    if (size > maxBytes && current) {
      chunks.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
}

async function translateChunk(
  text: string,
  targetLanguage: string
): Promise<string> {
  if (!text.trim()) return "";

  const url = new URL(
    "https://api.mymemory.translated.net/get"
  );

  url.searchParams.set("q", text);
  url.searchParams.set(
    "langpair",
    `ar|${targetLanguage}`
  );

  const response = await fetch(url.toString(), {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Translation service returned ${response.status}`
    );
  }

  const data = await response.json();

  if (
    data.quotaFinished === true ||
    data.responseStatus !== 200
  ) {
    throw new Error(
      data.responseDetails ||
        "Translation quota finished"
    );
  }

  const translated =
    data?.responseData?.translatedText;

  if (
    typeof translated !== "string" ||
    !translated.trim()
  ) {
    throw new Error(
      "Translation service returned empty text"
    );
  }

  return translated;
}

async function translateText(
  text: string,
  targetLanguage: string
): Promise<string> {
  if (!text.trim()) return "";

  if (targetLanguage === "ar") {
    return text;
  }

  const chunks = splitText(text);
  const translatedChunks: string[] = [];

  for (const chunk of chunks) {
    const translated = await translateChunk(
      chunk,
      targetLanguage
    );

    translatedChunks.push(translated);
  }

  return translatedChunks.join(" ");
}

async function translateToAllLanguages(
  arabicText: string
): Promise<Record<Locale, string>> {
  const result: Record<Locale, string> = {
    ar: arabicText,
    en: "",
    fr: "",
    ru: "",
    zh: "",
  };

  for (const locale of supportedLocales) {
    if (locale === "ar") continue;

    result[locale] = await translateText(
      arabicText,
      translationLanguages[locale]
    );
  }

  return result;
}

export async function GET(req: Request) {
  try {
    await connectDB();

    const url = new URL(req.url);

    const locale = getLocale(
      url.searchParams.get("locale")
    );

    const reports = await Report.find()
      .sort({ createdAt: -1 })
      .lean();

    const data = reports.map((item: any) => ({
      _id: item._id.toString(),

      title: getLocalizedValue(
        item.title,
        locale
      ),

      description: getLocalizedValue(
        item.description,
        locale
      ),

      date: item.createdAt,

      images: item.images || [],
    }));

    return NextResponse.json({
      success: true,
      locale,
      data,
    });
  } catch (error: any) {
    console.error(
      "GET REPORTS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error.message ||
          "Failed to fetch reports",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const formData = await req.formData();

    const titleRaw =
      formData.get("title") as string | null;

    const descriptionRaw =
      formData.get("description") as string | null;

    const images =
      formData.getAll("images") as File[];

    if (
      !titleRaw?.trim() ||
      !descriptionRaw?.trim() ||
      images.length === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "كل البيانات مطلوبة",
        },
        {
          status: 400,
        }
      );
    }

    const titleArabic = titleRaw.trim();
    const descriptionArabic =
      descriptionRaw.trim();

    console.log(
      "بدأت ترجمة التقرير باستخدام MyMemory..."
    );

    const [
      translatedTitle,
      translatedDescription,
    ] = await Promise.all([
      translateToAllLanguages(titleArabic),
      translateToAllLanguages(
        descriptionArabic
      ),
    ]);

    console.log(
      "تمت ترجمة التقرير بنجاح"
    );

    const imagePaths: string[] = [];

    const uploadDirectory = path.join(
      process.cwd(),
      "public/uploads"
    );

    if (!fs.existsSync(uploadDirectory)) {
      fs.mkdirSync(uploadDirectory, {
        recursive: true,
      });
    }

    for (const image of images) {
      if (!image || image.size === 0) {
        continue;
      }

      const bytes =
        await image.arrayBuffer();

      const buffer = Buffer.from(bytes);

      const safeName = image.name.replace(
        /[^a-zA-Z0-9.-]/g,
        "-"
      );

      const fileName =
        Date.now() +
        "-" +
        Math.random()
          .toString(36)
          .substring(2, 8) +
        "-" +
        safeName;

      const uploadPath = path.join(
        uploadDirectory,
        fileName
      );

      fs.writeFileSync(
        uploadPath,
        buffer
      );

      imagePaths.push(
        `/uploads/${fileName}`
      );
    }

    if (imagePaths.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "يجب رفع صورة واحدة على الأقل",
        },
        {
          status: 400,
        }
      );
    }

    const report = await Report.create({
      title: translatedTitle,
      description: translatedDescription,
      images: imagePaths,
    });

    return NextResponse.json({
      success: true,
      data: report,
    });
  } catch (error: any) {
    console.error(
      "POST REPORT ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "حدث خطأ أثناء إنشاء التقرير",
      },
      {
        status: 500,
      }
    );
  }
}
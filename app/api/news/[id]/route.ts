import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import News from "../../../models/News";
import fs from "fs";
import path from "path";

const supportedLocales = [
  "ar",
  "en",
  "fr",
  "ru",
  "zh",
] as const;

type Locale = (typeof supportedLocales)[number];

const translationLanguages: Record<
  Locale,
  string
> = {
  ar: "ar",
  en: "en",
  fr: "fr",
  ru: "ru",
  zh: "zh-CN",
};

function splitText(
  text: string,
  maxBytes = 450
): string[] {
  const chunks: string[] = [];
  let current = "";

  for (const word of text.split(/\s+/)) {
    const candidate = current
      ? `${current} ${word}`
      : word;

    if (
      Buffer.byteLength(
        candidate,
        "utf8"
      ) > maxBytes &&
      current
    ) {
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
  const url = new URL(
    "https://api.mymemory.translated.net/get"
  );

  url.searchParams.set("q", text);

  url.searchParams.set(
    "langpair",
    `ar|${targetLanguage}`
  );

  const response = await fetch(
    url.toString(),
    {
      cache: "no-store",
    }
  );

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
      "Translation returned empty text"
    );
  }

  return translated;
}

async function translateText(
  text: string,
  targetLanguage: string
): Promise<string> {
  if (!text.trim()) {
    return "";
  }

  if (targetLanguage === "ar") {
    return text;
  }

  const chunks = splitText(text);

  const translatedChunks: string[] = [];

  for (const chunk of chunks) {
    translatedChunks.push(
      await translateChunk(
        chunk,
        targetLanguage
      )
    );
  }

  return translatedChunks.join(" ");
}

async function translateAll(
  arabicText: string
): Promise<Record<Locale, string>> {
  const result: Record<
    Locale,
    string
  > = {
    ar: arabicText,
    en: "",
    fr: "",
    ru: "",
    zh: "",
  };

  for (const locale of supportedLocales) {
    if (locale === "ar") continue;

    result[locale] =
      await translateText(
        arabicText,
        translationLanguages[locale]
      );
  }

  return result;
}

function getId(req: Request) {
  const url = new URL(req.url);
  const segments =
    url.pathname.split("/");

  return segments[
    segments.length - 1
  ];
}

export async function GET(req: Request) {
  try {
    await connectDB();

    const id = getId(req);

    const item =
      await News.findById(id);

    if (!item) {
      return NextResponse.json(
        {
          success: false,
          message:
            "الخبر غير موجود",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: item,
    });
  } catch (error: any) {
    console.error(
      "GET NEWS BY ID ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error.message ||
          "Failed to fetch news",
      },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    await connectDB();

    const id = getId(req);

    const formData =
      await req.formData();

    const title =
      formData.get("title") as
        | string
        | null;

    const description =
      formData.get("description") as
        | string
        | null;

    const image =
      formData.get("image") as
        | File
        | null;

    const updateData: any = {};

    if (title?.trim()) {
      updateData.title =
        await translateAll(
          title.trim()
        );
    }

    if (description?.trim()) {
      updateData.description =
        await translateAll(
          description.trim()
        );
    }

    if (
      image &&
      image.size > 0
    ) {
      const bytes =
        await image.arrayBuffer();

      const buffer =
        Buffer.from(bytes);

      const uploadDirectory =
        path.join(
          process.cwd(),
          "public/uploads"
        );

      if (
        !fs.existsSync(
          uploadDirectory
        )
      ) {
        fs.mkdirSync(
          uploadDirectory,
          {
            recursive: true,
          }
        );
      }

      const safeName =
        image.name.replace(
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

      const uploadPath =
        path.join(
          uploadDirectory,
          fileName
        );

      fs.writeFileSync(
        uploadPath,
        buffer
      );

      updateData.images = [
        `/uploads/${fileName}`,
      ];
    }

    const updated =
      await News.findByIdAndUpdate(
        id,
        updateData,
        {
          new: true,
        }
      );

    if (!updated) {
      return NextResponse.json(
        {
          success: false,
          message:
            "الخبر غير موجود",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error: any) {
    console.error(
      "PUT NEWS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "حدث خطأ أثناء تعديل الخبر",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();

    const id = getId(req);

    const deleted =
      await News.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        {
          success: false,
          message:
            "الخبر غير موجود",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error: any) {
    console.error(
      "DELETE NEWS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error.message ||
          "Failed to delete news",
      },
      { status: 500 }
    );
  }
}
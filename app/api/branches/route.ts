
import { NextResponse } from "next/server";
import { connectDB } from "../../lib/db";
import Branch from "../../models/Branch";
import { v2 as cloudinary } from "cloudinary";

export const runtime = "nodejs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function uploadFile(
  file: File,
  resourceType: "image" | "video" | "raw" | "auto",
  folder: string
): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result?.secure_url) {
          reject(new Error("Cloudinary did not return a file URL"));
          return;
        }

        resolve(result.secure_url);
      }
    );

    stream.end(buffer);
  });
}

export async function GET() {
  try {
    await connectDB();

    const branches = await Branch.find().sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      success: true,
      data: branches,
    });
  } catch (error) {
    console.error("GET /api/branches error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "تعذر الاتصال بقاعدة البيانات",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const formData = await req.formData();

    const name = String(formData.get("name") || "");
    const about = String(formData.get("about") || "");

    const vision = JSON.parse(
      String(formData.get("vision") || "[]")
    );

    const mission = JSON.parse(
      String(formData.get("mission") || "[]")
    );

    const goals = JSON.parse(
      String(formData.get("goals") || "[]")
    );

    const mainImage = formData.get("mainImage");
    const mainAudio = formData.get("mainAudio");

    const images = formData.getAll("images").filter(
      (file): file is File => file instanceof File && file.size > 0
    );

    const videos = formData.getAll("videos").filter(
      (file): file is File => file instanceof File && file.size > 0
    );

    if (
      !name ||
      !about ||
      !(mainImage instanceof File) ||
      mainImage.size === 0 ||
      !(mainAudio instanceof File) ||
      mainAudio.size === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "البيانات الأساسية والصورة والصوت مطلوبة",
        },
        { status: 400 }
      );
    }

    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      throw new Error("Cloudinary environment variables are missing");
    }

    const maxImageSize = 5 * 1024 * 1024;

    if (
      mainImage.size > maxImageSize ||
      images.some((file) => file.size > maxImageSize)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "حجم الصورة يجب ألا يتجاوز 5 ميجابايت",
        },
        { status: 400 }
      );
    }

    const imageFiles = [mainImage, ...images];

    for (const file of imageFiles) {
      if (
        !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(
          file.type
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "نوع الصورة غير مدعوم",
          },
          { status: 400 }
        );
      }
    }

    const mainImagePath = await uploadFile(
      mainImage,
      "image",
      "al-dhaheri/branches"
    );

    const mainAudioPath = await uploadFile(
      mainAudio,
      "auto",
      "al-dhaheri/branches/audio"
    );

    const imagePaths = await Promise.all(
      images.map((file) =>
        uploadFile(file, "image", "al-dhaheri/branches/gallery")
      )
    );

    const videoPaths = await Promise.all(
      videos.map((file) =>
        uploadFile(file, "video", "al-dhaheri/branches/videos")
      )
    );

    const branch = await Branch.create({
      name,
      about,
      mainImage: mainImagePath,
      mainAudio: mainAudioPath,
      vision,
      mission,
      goals,
      images: imagePaths,
      videos: videoPaths,
    });

    return NextResponse.json(
      {
        success: true,
        message: "تم إضافة الفرع بنجاح",
        data: branch,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/branches error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "حدث خطأ أثناء إنشاء الفرع",
        error:
          error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

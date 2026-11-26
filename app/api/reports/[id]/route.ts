import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import Report from "../../../models/Report";
import fs from "fs";
import path from "path";

export async function GET(
  req: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    await connectDB();

    const { id } = await context.params;

    const report = await Report.findById(id).lean();

    if (!report) {
      return NextResponse.json(
        {
          success: false,
          message: "التقرير غير موجود",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: report,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message:
          error.message ||
          "حدث خطأ أثناء جلب التقرير",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  req: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    await connectDB();

    const { id } = await context.params;

    const report =
      await Report.findById(id);

    if (!report) {
      return NextResponse.json(
        {
          success: false,
          message: "التقرير غير موجود",
        },
        {
          status: 404,
        }
      );
    }

    if (report.images?.length) {
      for (const image of report.images) {
        const imagePath = path.join(
          process.cwd(),
          "public",
          image.replace(/^\/+/, "")
        );

        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      }
    }

    await Report.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "تم حذف التقرير بنجاح",
    });
  } catch (error: any) {
    console.error(
      "DELETE REPORT ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error.message ||
          "حدث خطأ أثناء حذف التقرير",
      },
      {
        status: 500,
      }
    );
  }
}
"use server";
import { NextResponse } from "next/server";
import { connectDB } from "../../lib/db";
import Applicant from "../../models/Applicant";

export async function POST(req: Request) {
  try {
    await connectDB();

    const formData = await req.formData();
    const cvFile = formData.get("cv") as File;

    const arrayBuffer = await cvFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const pdfParse = require("pdf-parse");
    const data = await pdfParse(buffer);

    console.log(data.text);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "fail" }, { status: 500 });
  }
}
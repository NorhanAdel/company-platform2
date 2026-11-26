import {connectDB} from "../../lib/db";
import Candidate from "../../models/Candidate";

export const GET = async (req: Request) => {
  try {
    
    await connectDB();

    const url = new URL(req.url);
    const query = url.searchParams;

    // بناء فلتر ديناميكي حسب query params
    const filter: any = {};

    if (query.get("name")) filter.name = { $regex: query.get("name")!, $options: "i" };
    if (query.get("phone")) filter.phone = { $regex: query.get("phone")!, $options: "i" };
    if (query.get("jobTitle")) filter.jobTitle = { $regex: query.get("jobTitle")!, $options: "i" };
    if (query.get("description")) filter.description = { $regex: query.get("description")!, $options: "i" };
    if (query.get("skills")) {
      // المهارات كـ نص مفصول بـ , مثال: React,Next.js
      const skillsArr = query.get("skills")!.split(",").map(s => s.trim());
      filter.skills = { $all: skillsArr }; // جميع المهارات المطلوبة
    }
    if (query.get("experienceYears")) filter.experienceYears = parseInt(query.get("experienceYears")!, 10);

    const candidates = await Candidate.find(filter).sort({ createdAt: -1 });

    return new Response(JSON.stringify(candidates), { status: 200 });
  } catch (err) {
    console.error("API ERROR:", err);
    return new Response(JSON.stringify({ message: "حدث خطأ" }), { status: 500 });
  }
};
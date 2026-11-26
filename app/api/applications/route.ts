import { NextResponse } from "next/server";
import { connectDB } from "../../lib/db";
import Application from "../../models/Applicant";
import PDFParser from "pdf2json";

function normalizeText(text: string) {
  return text
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.])/g, "$1")
    .trim();
}

function cleanText(text: string) {
  return text
    .replace(/\s+/g, " ")
    .replace(/\s+([,.])/g, "$1")
    .trim();
}

function extractEmail(text: string) {
  const match = text.match(
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi
  );

  return match?.[0] || "";
}

function extractPhone(text: string) {
  const matches = text.match(
    /(?:\+?\d[\d\s().-]{7,}\d)/g
  );

  if (!matches?.length) {
    return "";
  }

  const phone = matches.find((item) => {
    const digits = item.replace(/\D/g, "");
    return digits.length >= 9;
  });

  return phone?.trim() || "";
}

function extractSkills(text: string) {
  const skillsList = [
    "JavaScript",
    "TypeScript",
    "React.js",
    "React",
    "React Native",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "SQL",
    "HTML5",
    "HTML",
    "CSS3",
    "CSS",
    "Sass",
    "SCSS",
    "Bootstrap",
    "Tailwind CSS",
    "Tailwindcss",
    "Git",
    "GitHub",
    "Figma",
    "Canva",
    "Illustrator",
    "Formik",
    "React Hook Form",
    "React hook form",
    "NextAuth",
    "Redux",
    "Redux Toolkit",
    "Framer Motion",
    "Swiper.js",
    "Shadcn UI",
    "Shadn ui",
    "Radix UI",
    "RESTful API",
    "REST API",
    "GraphQL",
    "JWT",
    "Multer",
    "CORS",
    "Python",
    "Java",
    "C++",
    "PHP",
    "Laravel",
    "WordPress",
    "WooCommerce",
    "Shopify",
  ];

  const lowerText = normalizeText(text).toLowerCase();

  const foundSkills = skillsList.filter((skill) =>
    lowerText.includes(skill.toLowerCase())
  );

  return [...new Set(foundSkills)];
}

function extractExperience(text: string) {
  const normalized = normalizeText(text);

  const patterns = [
    /(\d+)\+?\s*(?:years?|yrs?)\s*(?:of)?\s*experience/i,
    /experience\s*[:\-]?\s*(\d+)\+?\s*(?:years?|yrs?)/i,
  ];

  for (const pattern of patterns) {
    const match = normalized.match(pattern);

    if (match) {
      return Number(match[1]);
    }
  }

  const currentYear = new Date().getFullYear();

  const dateRanges = [
    ...normalized.matchAll(
      /\b(20\d{2})\s*[-–—]\s*(20\d{2}|Present|Current)\b/gi
    ),
  ];

  if (dateRanges.length) {
    let totalYears = 0;

    for (const range of dateRanges) {
      const startYear = Number(range[1]);

      const endYear =
        range[2].toLowerCase() === "present" ||
        range[2].toLowerCase() === "current"
          ? currentYear
          : Number(range[2]);

      if (
        startYear >= 2000 &&
        endYear >= startYear
      ) {
        totalYears += endYear - startYear;
      }
    }

    if (totalYears > 0) {
      return totalYears;
    }
  }

  return 0;
}

function extractSection(
  text: string,
  startHeadings: string[],
  endHeadings: string[]
) {
  const normalized = normalizeText(text);

  const startPattern = startHeadings
    .map((heading) =>
      heading
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        .replace(/\s+/g, "\\s+")
    )
    .join("|");

  const endPattern = endHeadings
    .map((heading) =>
      heading
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        .replace(/\s+/g, "\\s+")
    )
    .join("|");

  const regex = new RegExp(
    `(?:${startPattern})\\s*:?[\\s\\-]*(.*?)(?=\\s+(?:${endPattern})\\s|$)`,
    "i"
  );

  const match = normalized.match(regex);

  return match?.[1]?.trim() || "";
}

function extractSummary(text: string) {
  return extractSection(
    text,
    [
      "SUMMARY",
      "PROFESSIONAL SUMMARY",
      "PROFILE",
      "OBJECTIVE",
      "ABOUT ME",
    ],
    [
      "EXPERIENCE",
      "WORK EXPERIENCE",
      "EDUCATION",
      "PROJECTS",
      "TECHNICAL SKILLS",
      "SKILLS",
      "LANGUAGES",
      "CERTIFICATIONS",
    ]
  );
}

function extractEducation(text: string) {
  const section = extractSection(
    text,
    [
      "EDUCATION",
      "ACADEMIC BACKGROUND",
      "EDUCATIONAL BACKGROUND",
    ],
    [
      "PROJECTS",
      "EXPERIENCE",
      "WORK EXPERIENCE",
      "TECHNICAL SKILLS",
      "SKILLS",
      "LANGUAGES",
      "CERTIFICATIONS",
    ]
  );

  if (!section) {
    return [];
  }

  return splitEducation(section);
}

function splitEducation(text: string) {
  const normalized = cleanText(text);

  const matches = normalized.match(
    /(?:Bachelor|Master|Diploma|Degree|PhD|BSc|MSc|BA|MA)[^.!?]*(?:\d{4})?/gi
  );

  if (matches?.length) {
    return matches
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return normalized
    .split(/(?=Bachelor|Master|Diploma|Degree|BSc|MSc)/i)
    .map((item) => item.trim())
    .filter(Boolean);
}

function extractWorkExperience(text: string) {
  const section = extractSection(
    text,
    [
      "EXPERIENCE",
      "WORK EXPERIENCE",
      "PROFESSIONAL EXPERIENCE",
      "EMPLOYMENT HISTORY",
    ],
    [
      "EDUCATION",
      "PROJECTS",
      "TECHNICAL SKILLS",
      "SKILLS",
      "LANGUAGES",
      "CERTIFICATIONS",
    ]
  );

  if (!section) {
    return [];
  }

  const normalized = cleanText(section);

  const entries = normalized
    .split(
      /(?=(?:Frontend|Front-End|Backend|Back-End|Full Stack|Full-Stack|Software|UI\/UX|UX\/UI|Web|Mobile|React|Node|Developer|Designer|Engineer|Intern)\s+(?:Developer|Designer|Engineer|Intern|Manager|Specialist))/i
    )
    .map((item) => item.trim())
    .filter(Boolean);

  return entries.length
    ? entries
    : [normalized];
}

function extractLanguages(text: string) {
  const section = extractSection(
    text,
    [
      "LANGUAGES",
      "LANGUAGE SKILLS",
    ],
    [
      "TECHNICAL SKILLS",
      "SKILLS",
      "PROJECTS",
      "CERTIFICATIONS",
      "DATABASE MANAGEMENT",
      "LIBRARIES & TOOLS",
    ]
  );

  if (!section) {
    return [];
  }

  const normalized = cleanText(section);

  const languageNames = [
    "Arabic",
    "English",
    "German",
    "French",
    "Spanish",
    "Italian",
    "Chinese",
    "Russian",
    "Turkish",
  ];

  const result: string[] = [];

  for (const language of languageNames) {
    const regex = new RegExp(
      `${language}\\s*(?:-|–|—|:)\\s*[^.]*`,
      "i"
    );

    const match = normalized.match(regex);

    if (match) {
      result.push(cleanText(match[0]));
    }
  }

  if (result.length) {
    return result;
  }

  return normalized
    .split(/(?=Arabic|English|German|French|Spanish|Italian|Chinese|Russian|Turkish)/i)
    .map((item) => item.trim())
    .filter(Boolean);
}

function extractProjects(text: string) {
  const section = extractSection(
    text,
    [
      "PROJECTS",
      "PROJECT EXPERIENCE",
      "PERSONAL PROJECTS",
    ],
    [
      "TECHNICAL SKILLS",
      "SKILLS",
      "EDUCATION",
      "EXPERIENCE",
      "LANGUAGES",
      "CERTIFICATIONS",
    ]
  );

  if (!section) {
    return [];
  }

  const normalized = cleanText(section);

  return normalized
    .split(
      /(?=(?:Online|Amazon|Al-Ahly|Al Ahly|Project|System|Platform|Website))/i
    )
    .map((item) => item.trim())
    .filter(Boolean);
}

function extractCertifications(text: string) {
  const section = extractSection(
    text,
    [
      "CERTIFICATIONS",
      "CERTIFICATES",
      "TRAINING",
    ],
    [
      "LANGUAGES",
      "TECHNICAL SKILLS",
      "SKILLS",
      "PROJECTS",
      "EDUCATION",
    ]
  );

  if (!section) {
    return [];
  }

  return section
    .split(/(?=\b(?:Coursera|Udemy|Mahara|Orange|ITI|DEPI)\b)/i)
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function GET() {
  try {
    await connectDB();

    const applications = await Application.find()
      .sort({
        createdAt: -1,
      })
      .lean();

    const data = applications.map(
      (application: any) => ({
        id: application._id.toString(),

        name: application.name || "",

        phone: application.phone || "",

        email: application.email || "",

        jobTitle:
          application.jobTitle || "",

        cvUrl:
          application.cvUrl || "",

        cvText:
          application.cvText || "",

        summary:
          application.summary || "",

        skills:
          application.skills || [],

        experience:
          application.experience || 0,

        education:
          application.education || [],

        workExperience:
          application.workExperience || [],

        languages:
          application.languages || [],

        projects:
          application.projects || [],

        certifications:
          application.certifications || [],

        status:
          application.status || "pending",

        createdAt:
          application.createdAt,

        updatedAt:
          application.updatedAt,
      })
    );

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(
      "GET APPLICATIONS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to fetch applications",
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

    const formData =
      await req.formData();

    const name = String(
      formData.get("name") || ""
    ).trim();

    const phone = String(
      formData.get("phone") || ""
    ).trim();

    const jobTitle = String(
      formData.get("job") ||
        formData.get("jobTitle") ||
        ""
    ).trim();

    const cvFile =
      formData.get("cv") as File | null;

    if (!name || !phone || !jobTitle) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Name, phone and job are required",
        },
        {
          status: 400,
        }
      );
    }

    if (!cvFile) {
      return NextResponse.json(
        {
          success: false,
          error: "CV file is required",
        },
        {
          status: 400,
        }
      );
    }

    if (
      cvFile.type !==
      "application/pdf"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Only PDF files are supported",
        },
        {
          status: 400,
        }
      );
    }

    const arrayBuffer =
      await cvFile.arrayBuffer();

    const buffer =
      Buffer.from(arrayBuffer);

    const pdfParser =
      new PDFParser();

    const extractedText: string =
      await new Promise(
        (resolve, reject) => {
          pdfParser.on(
            "pdfParser_dataError",
            (error) => {
              reject(error);
            }
          );

          pdfParser.on(
            "pdfParser_dataReady",
            (pdfData) => {
              let text = "";

              pdfData.Pages.forEach(
                (page: any) => {
                  page.Texts.forEach(
                    (textItem: any) => {
                      textItem.R.forEach(
                        (r: any) => {
                          try {
                            text +=
                              decodeURIComponent(
                                r.T
                              ) + " ";
                          } catch {
                            text +=
                              r.T + " ";
                          }
                        }
                      );
                    }
                  );
                }
              );

              resolve(
                text.trim()
              );
            }
          );

          pdfParser.parseBuffer(
            buffer
          );
        }
      );

    const normalizedText =
      normalizeText(
        extractedText
      );

    const detectedEmail =
      extractEmail(
        normalizedText
      );

    const detectedPhone =
      extractPhone(
        normalizedText
      );

    const skills =
      extractSkills(
        normalizedText
      );

    const experience =
      extractExperience(
        normalizedText
      );

    const summary =
      extractSummary(
        normalizedText
      );

    const education =
      extractEducation(
        normalizedText
      );

    const workExperience =
      extractWorkExperience(
        normalizedText
      );

    const languages =
      extractLanguages(
        normalizedText
      );

    const projects =
      extractProjects(
        normalizedText
      );

    const certifications =
      extractCertifications(
        normalizedText
      );

    const newApplication =
      await Application.create({
        name,

        phone:
          phone ||
          detectedPhone,

        email:
          detectedEmail,

        jobTitle,

        cvUrl: "",

        cvText:
          extractedText,

        summary,

        skills,

        experience,

        education,

        workExperience,

        languages,

        projects,

        certifications,

        status:
          "pending",
      });

    return NextResponse.json(
      {
        success: true,

        data: {
          id: newApplication._id.toString(),

          name:
            newApplication.name,

          phone:
            newApplication.phone,

          email:
            newApplication.email,

          jobTitle:
            newApplication.jobTitle,

          cvUrl:
            newApplication.cvUrl,

          cvText:
            newApplication.cvText,

          summary:
            newApplication.summary,

          skills:
            newApplication.skills,

          experience:
            newApplication.experience,

          education:
            newApplication.education,

          workExperience:
            newApplication.workExperience,

          languages:
            newApplication.languages,

          projects:
            newApplication.projects,

          certifications:
            newApplication.certifications,

          status:
            newApplication.status,

          createdAt:
            newApplication.createdAt,
        },
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST APPLICATION ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to create application",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const { id, status } = body;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Application ID is required",
        },
        {
          status: 400,
        }
      );
    }

    if (!["pending", "accepted", "rejected"].includes(status)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid application status",
        },
        {
          status: 400,
        }
      );
    }

    const application = await Application.findByIdAndUpdate(
      id,
      {
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    ).lean();

    if (!application) {
      return NextResponse.json(
        {
          success: false,
          error: "Application not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: application._id.toString(),
        status: application.status,
      },
    });
  } catch (error) {
    console.error("UPDATE APPLICATION STATUS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update application status",
      },
      {
        status: 500,
      }
    );
  }
}
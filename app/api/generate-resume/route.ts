import { NextRequest, NextResponse } from "next/server";
import { generateResume } from "@/lib/ai";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const generated = await generateResume(data);

    const resume = await prisma.resume.create({
      data: {
        fullName: generated.personalInfo?.fullName,
        email: generated.personalInfo?.email,
        phone: generated.personalInfo?.phone,
        location: generated.personalInfo?.location,
        targetRole: generated.personalInfo?.targetRole,
        summary: generated.summary,
        score: generated.score,
        suggestions: JSON.stringify(generated.suggestions),
        experience: {
          create: generated.experience?.map((exp: any) => ({
            jobTitle: exp.jobTitle,
            companyName: exp.companyName,
            location: exp.location,
            startDate: exp.startDate,
            endDate: exp.endDate,
            isCurrent: exp.isCurrent,
            description: exp.description,
          })),
        },
        education: {
          create: generated.education?.map((edu: any) => ({
            school: edu.school,
            degree: edu.degree,
            fieldOfStudy: edu.fieldOfStudy,
            startDate: edu.startDate,
            endDate: edu.endDate,
            description: edu.description,
          })),
        },
        skills: {
          create: generated.skills?.map((skill: any) => ({
            name: skill.name,
            level: skill.level,
          })),
        },
        projects: {
          create: generated.projects?.map((proj: any) => ({
            title: proj.title,
            description: proj.description,
            link: proj.link,
          })),
        },
      },
    });

    return NextResponse.json({ resumeId: resume.id });
  } catch (error: any) {
    console.error("Error generating resume:", error);
    return NextResponse.json({ error: error.message || "Failed to generate resume" }, { status: 500 });
  }
}

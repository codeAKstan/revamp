import { NextRequest, NextResponse } from "next/server";
import { revampResume } from "@/lib/ai";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { text, targetRole, improvementGoals } = await req.json();
    const revamped = await revampResume(text, targetRole, improvementGoals);

    const resume = await prisma.resume.create({
      data: {
        fullName: revamped.personalInfo?.fullName,
        email: revamped.personalInfo?.email,
        phone: revamped.personalInfo?.phone,
        location: revamped.personalInfo?.location,
        targetRole: revamped.personalInfo?.targetRole || targetRole,
        summary: revamped.summary,
        score: revamped.score,
        suggestions: JSON.stringify(revamped.suggestions),
        experience: {
          create: revamped.experience?.map((exp: any) => ({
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
          create: revamped.education?.map((edu: any) => ({
            school: edu.school,
            degree: edu.degree,
            fieldOfStudy: edu.fieldOfStudy,
            startDate: edu.startDate,
            endDate: edu.endDate,
            description: edu.description,
          })),
        },
        skills: {
          create: revamped.skills?.map((skill: any) => ({
            name: skill.name,
            level: skill.level,
          })),
        },
        projects: {
          create: revamped.projects?.map((proj: any) => ({
            title: proj.title,
            description: proj.description,
            link: proj.link,
          })),
        },
      },
    });

    return NextResponse.json({ resumeId: resume.id });
  } catch (error: any) {
    console.error("Error revamping resume:", error);
    return NextResponse.json({ error: error.message || "Failed to revamp resume" }, { status: 500 });
  }
}

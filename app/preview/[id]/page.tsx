"use client";

import { useEffect, useState } from "react";
import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const ResumePDF = dynamic(() => import("@/components/ResumePDF"), { ssr: false });

export default function ResumePreview() {
  const params = useParams();
  const id = params?.id;
  const [resume, setResume] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchResume() {
      if (!id) return;
      try {
        const res = await fetch(`/api/resumes/${id}`);
        if (!res.ok) {
          // Fallback if direct ID route not yet implemented
          const allRes = await fetch('/api/resumes');
          const data = await allRes.json();
          const found = data.find((r: any) => r.id === id);
          if (found) {
            setResume(found);
          } else {
            throw new Error("Resume not found");
          }
        } else {
          setResume(await res.json());
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchResume();
  }, [id]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-900">Loading...</div>;
  }

  if (!resume) {
    return <div className="min-h-screen flex items-center justify-center text-slate-900">Resume not found</div>;
  }

  const suggestions = resume.suggestions ? JSON.parse(resume.suggestions) : [];

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopNavBar />
      <main className="pt-16 min-h-screen flex flex-col md:flex-row bg-surface-container-low">
        {/* Left Panel: High-Fidelity Resume Preview */}
        <section className="flex-1 p-6 md:p-12 overflow-y-auto max-h-[calc(100vh-64px)] scrollbar-hide">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">Draft: {resume.targetRole}</h1>
                <p className="text-on-surface-variant font-body">Last synced {new Date(resume.updatedAt).toLocaleTimeString()}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => router.push('/builder')}
                  className="flex items-center gap-2 px-4 py-2 border border-outline-variant/30 text-primary font-semibold rounded-lg bg-surface-container-lowest hover:bg-surface-container-low transition-colors text-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                  Edit Again
                </button>
                <ResumePDF resume={resume} />
              </div>
            </div>

            {/* Paper-on-Glass Resume Container */}
            <div className="bg-white shadow-2xl rounded-sm aspect-[1/1.414] w-full p-12 relative overflow-hidden ring-1 ring-slate-200 text-slate-900">
              <header className="mb-10">
                <h2 className="font-headline text-4xl font-extrabold text-on-surface mb-2">{resume.fullName?.toUpperCase()}</h2>
                <p className="text-primary font-semibold tracking-widest text-sm uppercase mb-6">{resume.targetRole}</p>
                <div className="flex gap-4 text-xs text-on-surface-variant font-medium">
                  {resume.location && <span>{resume.location}</span>}
                  {resume.location && resume.email && <span className="text-outline-variant">•</span>}
                  {resume.email && <span>{resume.email}</span>}
                  {resume.email && resume.phone && <span className="text-outline-variant">•</span>}
                  {resume.phone && <span>{resume.phone}</span>}
                </div>
              </header>

              <section className="mb-10">
                <h3 className="font-headline text-sm font-bold text-on-surface border-b border-surface-container-high pb-2 mb-4 uppercase tracking-wider">Professional Summary</h3>
                <p className="text-on-surface-variant text-[14px] leading-relaxed">
                  {resume.summary}
                </p>
              </section>

              <section className="mb-10">
                <h3 className="font-headline text-sm font-bold text-on-surface border-b border-surface-container-high pb-2 mb-4 uppercase tracking-wider">Experience</h3>
                <div className="space-y-8">
                  {resume.experience?.map((exp: any, i: number) => (
                    <div key={i}>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-on-surface">{exp.jobTitle} <span className="text-on-surface-variant font-medium">@ {exp.companyName}</span></h4>
                        <span className="text-xs font-semibold text-on-surface-variant">{exp.startDate} — {exp.isCurrent ? "PRESENT" : exp.endDate}</span>
                      </div>
                      <p className="text-[14px] text-on-surface-variant leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-headline text-sm font-bold text-on-surface border-b border-surface-container-high pb-2 mb-4 uppercase tracking-wider">Skills & Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {resume.skills?.map((skill: any, i: number) => (
                    <span key={i} className="px-3 py-1 bg-surface-container-low text-on-surface-variant text-xs font-semibold rounded">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* Right Panel: AI Suggestions & Improvements */}
        <aside className="w-full md:w-[420px] bg-surface-container-lowest shadow-2xl z-10 flex flex-col text-slate-900">
          <div className="p-8 border-b border-surface-container-low">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-tertiary-fixed rounded-lg text-tertiary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-lg text-on-surface">AI Insights</h3>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Rescore Analysis: {resume.score}/100</p>
              </div>
            </div>
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <div className="bg-primary h-full rounded-full" style={{ width: `${resume.score}%` }}></div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {suggestions.map((sug: any, i: number) => (
              <div key={i} className={`p-5 rounded-xl border-l-4 group hover:bg-surface-container-high transition-colors ${sug.type === 'Impact High' ? 'bg-surface-container-low border-primary' : 'bg-surface-container-low border-tertiary'}`}>
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full uppercase ${sug.type === 'Impact High' ? 'text-primary bg-primary/10' : 'text-tertiary bg-tertiary-fixed'}`}>
                    {sug.type}
                  </span>
                  <span className="material-symbols-outlined text-outline cursor-pointer hover:text-primary transition-colors">check_circle</span>
                </div>
                <h4 className="font-bold text-on-surface mb-2">{sug.title}</h4>
                <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">{sug.description}</p>
                {sug.suggestedChange && (
                  <div className="bg-surface-container-lowest p-3 rounded-lg text-sm border border-outline-variant/10 italic">
                    "{sug.suggestedChange}"
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Footer Action */}
          <div className="p-6 bg-surface-container-low">
            <button className="w-full py-3 bg-inverse-surface text-inverse-on-surface font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer">
              <span className="material-symbols-outlined text-[20px]">auto_fix_high</span>
              Apply All AI Suggestions
            </button>
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
}

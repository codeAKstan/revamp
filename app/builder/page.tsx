"use client";

import { useState } from "react";
import TopNavBar from "@/components/TopNavBar";
import PersonalInfo from "@/components/builder/PersonalInfo";
import Education from "@/components/builder/Education";
import Experience from "@/components/builder/Experience";
import Skills from "@/components/builder/Skills";
import Projects from "@/components/builder/Projects";
import CareerInsights from "@/components/builder/CareerInsights";
import { useRouter } from "next/navigation";

const STEPS = [
  { id: 1, name: "Personal Info", icon: "person" },
  { id: 2, name: "Education", icon: "school" },
  { id: 3, name: "Experience", icon: "work" },
  { id: 4, name: "Skills", icon: "psychology" },
  { id: 5, name: "Projects", icon: "article" },
];

export default function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeData, setResumeData] = useState({
    personalInfo: {},
    education: [],
    experience: [],
    skills: [],
    projects: [],
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateData = (section: string, data: any) => {
    setResumeData((prev) => ({ ...prev, [section]: data }));
  };

  const handleFinish = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resumeData),
      });

      if (!res.ok) throw new Error("Failed to generate resume");
      const { resumeId } = await res.json();
      router.push(`/preview/${resumeId}`);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfo data={resumeData.personalInfo} onChange={(d) => updateData("personalInfo", d)} />;
      case 2:
        return <Education data={resumeData.education} onChange={(d) => updateData("education", d)} />;
      case 3:
        return <Experience data={resumeData.experience} onChange={(d) => updateData("experience", d)} />;
      case 4:
        return <Skills data={resumeData.skills} onChange={(d) => updateData("skills", d)} />;
      case 5:
        return <Projects data={resumeData.projects} onChange={(d) => updateData("projects", d)} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopNavBar />
      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto w-full flex-grow">
        <div className="mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-surface-container-high -translate-y-1/2 z-0"></div>
            <div
              className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 z-0 transition-all duration-500"
              style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
            ></div>
            {STEPS.map((step) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentStep >= step.id
                    ? "bg-primary text-on-primary shadow-lg"
                    : "bg-surface-container-low text-outline"
                  } ${currentStep === step.id ? "ring-4 ring-surface" : ""}`}
                >
                  {currentStep > step.id ? (
                    <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  ) : (
                    <span className="font-bold text-sm">{step.id}</span>
                  )}
                </div>
                <span className={`text-xs font-semibold font-label ${currentStep >= step.id ? "text-primary" : "text-outline"}`}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-on-surface tracking-tight mb-2 font-headline">{STEPS[currentStep - 1].name}</h1>
          <p className="text-on-surface-variant max-w-xl">
            {currentStep === 1 && "Start with your basic contact information so recruiters know how to reach you."}
            {currentStep === 2 && "Detail your academic background and any certifications you've earned."}
            {currentStep === 3 && "Detail your professional journey. Start with your most recent role. Focus on impact."}
            {currentStep === 4 && "Highlight the technical and soft skills that make you the right candidate."}
            {currentStep === 5 && "Showcase significant projects that demonstrate your expertise in action."}
          </p>
        </div>

        <div className="flex gap-8 relative">
          <div className="flex-grow min-w-0">
            {renderStep()}
          </div>
          <CareerInsights currentStep={currentStep} data={resumeData} />
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-surface-container-high py-4 z-50">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="p-2 text-outline hover:text-on-surface transition-colors disabled:opacity-30 cursor-pointer"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-on-surface text-slate-900">{STEPS[currentStep - 1].name}</p>
              <p className="text-[10px] text-outline uppercase tracking-widest text-slate-900">Step {currentStep} of 5</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-6 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg transition-all cursor-pointer">Save Draft</button>
            <button
              onClick={handleNext}
              disabled={isGenerating}
              className="px-8 py-2.5 bg-primary text-white text-sm font-bold rounded-lg shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                "Generating..."
              ) : (
                <>
                  {currentStep === 5 ? "Finish" : "Next Step"}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

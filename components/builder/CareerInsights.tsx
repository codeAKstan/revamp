"use client";

interface CareerInsightsProps {
  currentStep: number;
  data: any;
}

export default function CareerInsights({ currentStep, data }: CareerInsightsProps) {
  const getInsight = () => {
    switch (currentStep) {
      case 1:
        return "Your professional summary will be generated based on your target role and key achievements.";
      case 2:
        return "Mentioning relevant coursework or honors can strengthen your resume for entry-level positions.";
      case 3:
        return "Using action verbs like 'Architected' or 'Spearheaded' can increase recruiter engagement by up to 12%.";
      case 4:
        return "Targeting specific skills found in job descriptions will help you clear ATS filters.";
      case 5:
        return "Quantifiable projects demonstrate hands-on experience and problem-solving skills.";
      default:
        return "Keep going! You're building a world-class professional narrative.";
    }
  };

  const calculateCompleteness = () => {
    let score = 0;
    if (Object.keys(data.personalInfo).length > 2) score += 20;
    if (data.education.length > 0) score += 20;
    if (data.experience.length > 0) score += 20;
    if (data.skills.length > 0) score += 20;
    if (data.projects.length > 0) score += 20;
    return score;
  };

  return (
    <aside className="fixed right-8 top-32 w-72 hidden xl:block text-slate-900">
      <div className="bg-surface-container-highest/50 backdrop-blur-md p-6 rounded-2xl ring-1 ring-primary/10 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <span className="material-symbols-outlined text-tertiary">insights</span>
          <h3 className="font-headline font-bold text-on-surface">Career Insights</h3>
        </div>
        <div className="space-y-4">
          <div className="p-3 bg-white/60 rounded-xl">
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Resume Completeness: <span className="font-bold text-primary">{calculateCompleteness()}%</span>
            </p>
            <div className="w-full h-1.5 bg-surface-container rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${calculateCompleteness()}%` }}
              ></div>
            </div>
          </div>
          <div className="p-3 bg-white/60 rounded-xl">
            <p className="text-xs text-on-surface-variant leading-relaxed">
              <span className="text-tertiary font-bold">Pro Tip:</span> {getInsight()}
            </p>
          </div>
        </div>
        <button className="w-full mt-6 py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg hover:bg-primary/20 transition-all cursor-pointer">
          Review Optimization
        </button>
      </div>
    </aside>
  );
}

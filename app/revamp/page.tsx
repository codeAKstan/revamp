"use client";

import { useState } from "react";
import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import SideNavBar from "@/components/SideNavBar";
import { useRouter } from "next/navigation";

export default function ResumeRevamp() {
  const [file, setFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState("");
  const [improvementGoals, setImprovementGoals] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleRevamp = async () => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(10);

    try {
      const formData = new FormData();
      formData.append("file", file);

      setUploadProgress(30);
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) throw new Error("Upload failed");
      const { text } = await uploadRes.json();

      setUploadProgress(60);

      const revampRes = await fetch("/api/revamp-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          targetRole,
          improvementGoals,
        }),
      });

      if (!revampRes.ok) throw new Error("Revamp failed");
      const { resumeId } = await revampRes.json();

      setUploadProgress(100);
      router.push(`/preview/${resumeId}`);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopNavBar />
      <div className="flex pt-16 flex-1">
        <SideNavBar />
        <main className="flex-1 bg-surface-container-low p-6 lg:p-12 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h1 className="text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight mb-4 font-headline">Resume Revamp</h1>
              <p className="text-on-surface-variant text-lg max-w-2xl font-body">
                Upload your existing resume and let our Precision AI architect a version that clears ATS filters and captures recruiter attention.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className={`bg-surface-container-lowest rounded-xl p-8 shadow-sm group border-2 border-dashed transition-colors duration-300 relative overflow-hidden ${file ? 'border-primary' : 'border-outline-variant hover:border-primary'}`}>
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                      <span className="material-symbols-outlined text-4xl text-primary">cloud_upload</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Drag and drop your resume</h3>
                    <p className="text-on-surface-variant mb-6 text-sm">Supports PDF, DOCX (Max 10MB)</p>
                    <input
                      type="file"
                      id="resume-upload"
                      className="hidden"
                      accept=".pdf,.docx"
                      onChange={handleFileChange}
                    />
                    <label
                      htmlFor="resume-upload"
                      className="px-6 py-3 border border-outline-variant text-primary font-bold rounded-lg hover:bg-surface-container transition-all cursor-pointer"
                    >
                      {file ? "Change File" : "Browse Files"}
                    </label>
                    {file && <p className="mt-4 text-sm font-bold text-primary">{file.name}</p>}
                  </div>

                  {isUploading && (
                    <div className="mt-4 pt-6 border-t border-surface-container-low">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-on-surface-variant flex items-center gap-2">
                          <span className="material-symbols-outlined text-base">article</span>
                          {file?.name}
                        </span>
                        <span className="text-xs font-bold text-primary">{uploadProgress}%</span>
                      </div>
                      <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                        <div
                          className="h-full primary-gradient rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-surface-container-highest/50 rounded-xl p-6 flex gap-4 items-start text-slate-900">
                  <span className="material-symbols-outlined text-tertiary">tips_and_updates</span>
                  <div>
                    <p className="font-bold text-sm text-on-surface mb-1">AI Recommendation</p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Upload a clean PDF for the best text extraction results. Our AI will automatically identify skills and achievements to highlight.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm space-y-6 text-slate-900">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface-variant block">Target Role</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-3 text-outline text-xl">work</span>
                      <input
                        className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest border-0 ring-1 ring-outline-variant/30 focus:ring-2 focus:ring-primary rounded-lg transition-all font-body text-sm placeholder:text-outline-variant text-slate-900"
                        placeholder="e.g. Senior Product Designer"
                        type="text"
                        value={targetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface-variant block">Improvement Goals</label>
                    <textarea
                      className="w-full p-4 bg-surface-container-lowest border-0 ring-1 ring-outline-variant/30 focus:ring-2 focus:ring-primary rounded-lg transition-all font-body text-sm placeholder:text-outline-variant resize-none text-slate-900"
                      placeholder="What should the AI focus on? (e.g. better metrics, tone adjustment, executive presence)"
                      rows={4}
                      value={improvementGoals}
                      onChange={(e) => setImprovementGoals(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Quick Directives</p>
                    <div className="flex flex-wrap gap-2">
                      {[ "Make it ATS-proof", "Quantify impact", "More professional tone" ].map((goal) => (
                        <button
                          key={goal}
                          onClick={() => setImprovementGoals(prev => prev ? `${prev}, ${goal}` : goal)}
                          className="bg-surface-container-highest text-primary px-3 py-1.5 rounded-full text-xs font-bold hover:bg-primary hover:text-white transition-all cursor-pointer"
                        >
                          {goal}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    disabled={!file || isUploading}
                    onClick={handleRevamp}
                    className="w-full primary-gradient text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:hover:scale-100 cursor-pointer"
                  >
                    <span className="material-symbols-outlined transition-transform group-hover:rotate-12">auto_awesome</span>
                    {isUploading ? "Improving..." : "Improve Resume"}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-24 mb-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="space-y-4 text-slate-900">
                  <div className="text-primary font-bold font-headline text-3xl">01</div>
                  <h4 className="font-bold text-lg">Semantic Parsing</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Our AI doesn't just read words; it understands the context of your achievements and maps them to industry standards.</p>
                </div>
                <div className="space-y-4 text-slate-900">
                  <div className="text-primary font-bold font-headline text-3xl">02</div>
                  <h4 className="font-bold text-lg">Metric Generation</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Weak statements like "Managed a team" are automatically transformed into impactful, data-driven bullet points.</p>
                </div>
                <div className="space-y-4 text-slate-900">
                  <div className="text-primary font-bold font-headline text-3xl">03</div>
                  <h4 className="font-bold text-lg">ATS Optimization</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Ensure your resume passes through Applicant Tracking Systems by optimizing for the exact keywords recruiters search for.</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopNavBar />
      <main className="pt-24 flex-grow">
        {/* Hero Section */}
        <section className="relative px-6 py-24 md:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 text-center md:text-left z-10">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-highest text-tertiary mb-6">
                <span className="material-symbols-outlined text-sm mr-2" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                <span className="text-xs font-bold tracking-wider uppercase">AI-Powered Career Evolution</span>
              </div>
              <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-on-surface mb-6">
                Build or Improve Your <span className="text-primary bg-clip-text">Resume with AI</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mb-10 leading-relaxed">
                Precision Architect leverages advanced neural networks to craft professional narratives that resonate with recruiters and bypass ATS filters. Your legacy, curated with mathematical precision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link href="/builder">
                  <button className="px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-white rounded-lg font-bold text-lg shadow-xl hover:shadow-primary/20 transition-all active:scale-95 cursor-pointer">
                    Create Resume
                  </button>
                </Link>
                <Link href="/revamp">
                  <button className="px-8 py-4 bg-surface-container-lowest border border-outline-variant/15 text-primary rounded-lg font-bold text-lg hover:bg-surface-container-low transition-all active:scale-95 cursor-pointer">
                    Improve Existing Resume
                  </button>
                </Link>
              </div>
            </div>
            <div className="flex-1 relative w-full aspect-square md:aspect-auto h-[400px] md:h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-3xl -rotate-3 translate-x-4"></div>
              <div className="absolute inset-0 bg-white shadow-2xl rounded-3xl p-8 border border-outline-variant/10 overflow-hidden">
                <div className="flex flex-col gap-6 opacity-80">
                  <div className="h-8 w-1/3 bg-surface-container-high rounded animate-pulse"></div>
                  <div className="h-4 w-full bg-surface-container rounded animate-pulse"></div>
                  <div className="h-4 w-5/6 bg-surface-container rounded animate-pulse"></div>
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="h-32 bg-surface-container-low rounded-xl border border-dashed border-outline-variant"></div>
                    <div className="h-32 bg-primary/5 rounded-xl border border-primary/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-4xl">psychology</span>
                    </div>
                  </div>
                  <div className="h-4 w-4/6 bg-surface-container rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="font-headline text-3xl md:text-5xl font-bold mb-4">Precision-Engineered Features</h2>
              <p className="text-on-surface-variant max-w-xl mx-auto">Modern tools for the modern professional. Built to win in the age of algorithmic hiring.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Feature 1: AI Generation */}
              <div className="md:col-span-8 bg-surface-container-lowest p-8 md:p-12 rounded-2xl shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <span className="material-symbols-outlined text-4xl text-primary mb-6">auto_awesome</span>
                    <h3 className="font-headline text-2xl font-bold mb-4">AI Resume Generation</h3>
                    <p className="text-on-surface-variant max-w-md">Our proprietary Large Language Model analyzes your career history to generate high-impact bullet points and summaries that highlight your unique value proposition.</p>
                  </div>
                  <div className="mt-12 flex gap-4">
                    <span className="px-4 py-1.5 rounded-full bg-surface-container-highest text-on-tertiary-container text-xs font-bold">Neural Engine v4.0</span>
                    <span className="px-4 py-1.5 rounded-full bg-surface-container-highest text-on-tertiary-container text-xs font-bold">Smart Parsing</span>
                  </div>
                </div>
              </div>
              {/* Feature 2: Resume Revamp */}
              <div className="md:col-span-4 bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all flex flex-col items-start">
                <span className="material-symbols-outlined text-4xl text-tertiary mb-6">history_edu</span>
                <h3 className="font-headline text-2xl font-bold mb-4">Resume Revamp</h3>
                <p className="text-on-surface-variant">Instant architectural overhaul of your existing document. We strip the clutter and reinforce the foundation.</p>
                <div className="mt-auto pt-8">
                  <Link href="/revamp" className="text-primary font-bold flex items-center group">
                    Learn more
                    <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </Link>
                </div>
              </div>
              {/* Feature 3: ATS Optimization */}
              <div className="md:col-span-4 bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all">
                <span className="material-symbols-outlined text-4xl text-primary mb-6">filter_alt</span>
                <h3 className="font-headline text-2xl font-bold mb-4">ATS Optimization</h3>
                <p className="text-on-surface-variant">Engineered to bypass Applicant Tracking Systems. We optimize keyword density and structural hierarchy without sacrificing readability.</p>
              </div>
              {/* Feature 4: Multiple Templates */}
              <div className="md:col-span-8 bg-surface-container-lowest p-8 md:p-12 rounded-2xl shadow-sm hover:shadow-xl transition-all overflow-hidden relative">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                  <div className="flex-1">
                    <span className="material-symbols-outlined text-4xl text-primary mb-6">dashboard_customize</span>
                    <h3 className="font-headline text-2xl font-bold mb-4">Multiple Templates</h3>
                    <p className="text-on-surface-variant">A curated collection of industry-specific architectural layouts. From creative flair to corporate minimalism.</p>
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div className="bg-surface-container-low h-32 rounded shadow-sm border border-outline-variant/10"></div>
                    <div className="bg-surface-container-high h-32 rounded shadow-sm border border-outline-variant/10"></div>
                    <div className="bg-surface-container-high h-32 rounded shadow-sm border border-outline-variant/10"></div>
                    <div className="bg-surface-container-low h-32 rounded shadow-sm border border-outline-variant/10"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto glass-effect rounded-[2rem] p-12 md:p-20 text-center border border-outline-variant/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-tertiary/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold mb-8 relative z-10 text-on-surface">Ready to build your professional legacy?</h2>
            <p className="text-lg text-on-surface-variant mb-12 max-w-2xl mx-auto relative z-10">Join 50,000+ career-driven individuals who used Precision Architect to land interviews at Tier-1 companies.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <Link href="/builder">
                <button className="px-10 py-5 bg-primary text-white rounded-xl font-bold text-xl shadow-lg hover:bg-primary-container transition-all cursor-pointer">Start For Free</button>
              </Link>
              <Link href="/templates">
                <button className="px-10 py-5 bg-transparent text-primary border-2 border-primary rounded-xl font-bold text-xl hover:bg-primary/5 transition-all cursor-pointer">View Templates</button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

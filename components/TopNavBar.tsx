import Link from "next/link";

export default function TopNavBar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm">
      <nav className="flex justify-between items-center px-6 py-3 max-w-screen-2xl mx-auto">
        <Link href="/" className="text-xl font-bold tracking-tight text-slate-900 font-headline">
          Precision Architect
        </Link>
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/#features" className="text-slate-600 hover:text-primary transition-colors font-body text-sm font-medium">
            Features
          </Link>
          <Link href="/#templates" className="text-slate-600 hover:text-primary transition-colors font-body text-sm font-medium">
            Templates
          </Link>
          <Link href="/#pricing" className="text-slate-600 hover:text-primary transition-colors font-body text-sm font-medium">
            Pricing
          </Link>
          <Link href="/dashboard" className="text-slate-600 hover:text-primary transition-colors font-body text-sm font-medium">
            Dashboard
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/builder">
            <button className="bg-primary hover:bg-primary-container text-white px-6 py-2.5 rounded font-semibold transition-all scale-98 active:scale-95 shadow-md text-sm cursor-pointer">
              Build My Resume
            </button>
          </Link>
        </div>
      </nav>
    </header>
  );
}

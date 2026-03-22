import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-12 border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="text-lg font-bold font-headline text-slate-900">Precision Architect AI</div>
          <p className="text-sm text-slate-500 max-w-xs text-center md:text-left">
            Architecting careers through precision AI technology and human-centric design.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <Link href="#" className="text-sm text-slate-500 hover:text-primary hover:underline transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="text-sm text-slate-500 hover:text-primary hover:underline transition-colors">
            Terms of Service
          </Link>
          <Link href="#" className="text-sm text-slate-500 hover:text-primary hover:underline transition-colors">
            Contact
          </Link>
          <Link href="#" className="text-sm text-slate-500 hover:text-primary hover:underline transition-colors">
            Affiliates
          </Link>
        </div>
        <div className="text-sm text-slate-500 font-body">
          © {new Date().getFullYear()} Precision Architect AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";

export default function SideNavBar() {
  return (
    <aside className="hidden lg:flex h-[calc(100vh-64px)] w-64 flex-col p-4 space-y-2 bg-slate-50 sticky top-16">
      <div className="px-4 py-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-white">
            <span className="material-symbols-outlined">account_circle</span>
          </div>
          <div>
            <p className="font-headline font-bold text-sm text-on-surface">Professional Tier</p>
            <p className="text-xs text-on-surface-variant font-body">Active Plan</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-200/50 rounded-xl transition-all duration-200 hover:translate-x-1"
        >
          <span className="material-symbols-outlined">description</span>
          <span className="font-body text-sm font-medium">My Resumes</span>
        </Link>
        <Link
          href="/revamp"
          className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-200/50 rounded-xl transition-all duration-200 hover:translate-x-1"
        >
          <span className="material-symbols-outlined text-primary">auto_awesome</span>
          <span className="font-body text-sm">AI Revamp</span>
        </Link>
        <Link
          href="/templates"
          className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-200/50 rounded-xl transition-all duration-200 hover:translate-x-1"
        >
          <span className="material-symbols-outlined">dashboard_customize</span>
          <span className="font-body text-sm font-medium">Templates</span>
        </Link>
        <Link
          href="/insights"
          className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-200/50 rounded-xl transition-all duration-200 hover:translate-x-1"
        >
          <span className="material-symbols-outlined">insights</span>
          <span className="font-body text-sm font-medium">Career Insights</span>
        </Link>
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-200/50 rounded-xl transition-all duration-200 hover:translate-x-1"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-body text-sm font-medium">Settings</span>
        </Link>
      </nav>
      <div className="pt-4 border-t border-slate-200/50">
        <button className="w-full py-3 px-4 bg-tertiary text-white rounded-xl font-bold text-sm mb-4 hover:opacity-90 transition-all cursor-pointer">
          Upgrade to Pro
        </button>
        <Link href="/help" className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-primary transition-all text-sm font-body">
          <span className="material-symbols-outlined">help</span>
          Help Center
        </Link>
        <Link href="/logout" className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-error transition-all text-sm font-body">
          <span className="material-symbols-outlined">logout</span>
          Logout
        </Link>
      </div>
    </aside>
  );
}

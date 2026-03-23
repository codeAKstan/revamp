'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import TopNavBar from '@/components/TopNavBar';
import SideNavBar from '@/components/SideNavBar';
import Footer from '@/components/Footer';

export default function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResumes() {
      try {
        const res = await fetch('/api/resumes');
        if (res.ok) {
          const data = await res.json();
          setResumes(data);
        }
      } catch (error) {
        console.error('Failed to fetch resumes:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchResumes();
  }, []);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <TopNavBar />
      <div className="flex pt-16 flex-1">
        <SideNavBar />
        <main className="flex-1 bg-surface-container-low p-6 lg:p-12 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">My Resumes</h1>
                <p className="text-on-surface-variant text-lg font-body">
                  Manage your professional narratives and track your career evolution.
                </p>
              </div>
              <Link href="/builder">
                <button className="bg-primary text-white px-6 py-3 rounded-lg font-bold shadow-md hover:bg-primary-container transition-all">
                  Create New
                </button>
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-surface-container-lowest rounded-xl p-6 shadow-sm animate-pulse h-48"></div>
                ))}
              </div>
            ) : resumes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resumes.map((resume: any) => (
                  <div key={resume.id} className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10 hover:shadow-lg transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">description</span>
                      </div>
                      <span className="text-[10px] font-bold text-outline-variant uppercase tracking-wider">
                        {new Date(resume.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="font-headline font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                      {resume.personalInfo?.fullName || 'Untitled Resume'}
                    </h3>
                    <p className="text-sm text-on-surface-variant mb-6 line-clamp-1">
                      {resume.personalInfo?.targetRole || 'No role specified'}
                    </p>
                    <div className="flex gap-3">
                      <Link href={`/preview/${resume.id}`} className="flex-1">
                        <button className="w-full py-2 bg-surface-container-low text-primary text-xs font-bold rounded hover:bg-primary hover:text-white transition-all">
                          View
                        </button>
                      </Link>
                      <button className="px-3 py-2 text-outline-variant hover:text-error transition-colors">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-surface-container-lowest rounded-2xl p-16 text-center border-2 border-dashed border-outline-variant">
                <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-4xl text-outline-variant">post_add</span>
                </div>
                <h3 className="text-xl font-bold mb-2">No resumes yet</h3>
                <p className="text-on-surface-variant mb-8 max-w-sm mx-auto">
                  Start building your professional legacy with our AI-powered architect.
                </p>
                <Link href="/builder">
                  <button className="px-8 py-3 bg-primary text-white rounded-lg font-bold shadow-lg">
                    Build My First Resume
                  </button>
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

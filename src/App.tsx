/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {SectorExplorerSection} from './components/SectorExplorerSection';
import {ExperienceSection} from './components/ExperienceSection';
import {EngagementsSection} from './components/EngagementsSection';
import {CredentialsSection} from './components/CredentialsSection';
import {ContactSection} from './components/ContactSection';
import {ResumeModal} from './components/ResumeModal';
import {PROFILE} from './data/portfolioData';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main className="flex-1">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <SectorExplorerSection />
          <ExperienceSection />
          <EngagementsSection />
          <CredentialsSection />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        <footer className="border-t border-slate-800 bg-[#070C18] text-slate-400">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-white">{PROFILE.name}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.title}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.locations}</span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-300 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-cyan-300 transition-colors"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Curriculum Vitae (PDF)
              </button>
            </div>
          </div>
        </footer>

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

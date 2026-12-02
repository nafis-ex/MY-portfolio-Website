import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, FileText, ArrowDownRight} from 'lucide-react';
import {HERO_METRICS, PROFILE} from '../data/portfolioData';
import {TONE_STYLES} from '../utils/toneStyles';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const MARQUEE_ITEMS = [
  'Statutory Audit (ISA)',
  'IAS & IFRS Financial Reporting',
  'Expected Credit Loss (IFRS 9)',
  'Forensic Transaction Analysis',
  'Deloitte Middle East Project',
  'Management Override of Controls',
  'Going Concern Assessment',
  'Power BI · Tableau · SQL',
];

export function HeroSection({onOpenResume}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-[#090F1E] text-white pt-10 pb-0 lg:pt-14"
    >
      {/* Atmospheric Editorial Radial Color Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-blue-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 w-[440px] h-[440px] rounded-full bg-emerald-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-0 w-[360px] h-[360px] rounded-full bg-amber-500/10 blur-[110px]"
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 pb-14 lg:pb-16">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs sm:text-sm font-medium text-cyan-300 tracking-wide mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>{PROFILE.title}</span>
                <span aria-hidden="true" className="text-slate-600">
                  /
                </span>
                <span className="text-slate-300">Dhaka &amp; Riyadh</span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-white leading-[1.08] max-w-2xl">
                Precision in Financial Reporting,{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Audit &amp; Assurance.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-[17px] text-slate-200 leading-[1.68] max-w-2xl">
                {PROFILE.summary}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] text-slate-400 leading-[1.65] max-w-2xl">
                {PROFILE.extendedSummary}
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-4">
              <a
                href="#sectors"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-lg transition-all duration-150 shadow-lg shadow-blue-950/50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090F1E]"
              >
                <span>Explore Practice</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090F1E]"
              >
                <FileText className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                <span>Inspect CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-emerald-300 hover:text-emerald-200 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md"
              >
                <span>Connect</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Portrait Column */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[370px] lg:min-h-full rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl shadow-blue-950/60">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Nafis Iqbal Akil, Senior Executive in Audit and Assurance"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full min-h-[370px] flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 p-8 text-center">
                  <span className="font-display text-3xl font-semibold text-white">
                    Nafis Iqbal Akil
                  </span>
                  <span className="mt-2 text-sm text-slate-300">
                    Senior Executive, Audit &amp; Assurance
                  </span>
                </div>
              )}

              {/* Measured dark scrim */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090F1E]/95 via-[#090F1E]/60 to-transparent p-6 pt-20">
                <p className="text-xs font-mono tabular-nums text-cyan-300">
                  Deloitte Bangladesh · Deloitte Middle East
                </p>
                <p className="mt-1 font-display text-xl font-medium text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-slate-200 mt-0.5">
                  {PROFILE.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip with Accent Top Bars */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_METRICS.map((metric, idx) => {
            const tone = TONE_STYLES[metric.tone];
            return (
              <motion.div
                key={metric.label}
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{
                  duration: 0.35,
                  delay: 0.14 + idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{y: -3}}
                className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-6 transition-colors hover:border-slate-700"
              >
                <div className={`absolute inset-x-0 top-0 h-1 ${tone.topBar}`} />
                <p className="font-mono tabular-nums text-2xl sm:text-[1.75rem] font-medium tracking-tight text-white">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-slate-100">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {metric.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Vivid Gradient Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 py-3 overflow-hidden select-none text-white"
      >
        <div className="animate-marquee text-xs font-medium tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="flex items-center gap-6 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="text-white/60">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowUpRight, X} from 'lucide-react';
import {
  SECTOR_ENGAGEMENTS,
  type AccentTone,
  type SectorCategory,
  type SectorEngagement,
} from '../data/portfolioData';
import {TONE_STYLES} from '../utils/toneStyles';

const SECTOR_FILTERS: SectorCategory[] = [
  'All',
  'Statutory & ISA',
  'IFRS & ECL',
  'Forensic & Controls',
  'Cross-Border (DME)',
];

function EngagementVisualHeader({tone, id}: {tone: AccentTone; id: string}) {
  const palette: Record<
    AccentTone,
    {bg: string; primary: string; secondary: string; accent: string}
  > = {
    emerald: {
      bg: 'from-emerald-950 via-emerald-900 to-teal-900',
      primary: '#34D399',
      secondary: '#10B981',
      accent: '#A7F3D0',
    },
    teal: {
      bg: 'from-cyan-950 via-sky-900 to-blue-950',
      primary: '#22D3EE',
      secondary: '#06B6D4',
      accent: '#BAE6FD',
    },
    cobalt: {
      bg: 'from-blue-950 via-indigo-950 to-slate-900',
      primary: '#60A5FA',
      secondary: '#3B82F6',
      accent: '#BFDBFE',
    },
    amber: {
      bg: 'from-amber-950 via-orange-950 to-slate-900',
      primary: '#FBBF24',
      secondary: '#F59E0B',
      accent: '#FDE68A',
    },
  };

  const c = palette[tone];

  return (
    <div
      aria-hidden="true"
      className={`relative h-28 w-full overflow-hidden bg-gradient-to-br ${c.bg} border-b border-slate-200/20`}
    >
      <svg
        viewBox="0 0 400 112"
        preserveAspectRatio="none"
        className="w-full h-full opacity-90"
      >
        <defs>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c.primary} stopOpacity="0.45" />
            <stop offset="100%" stopColor={c.secondary} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        {/* Subtle architectural grid lines */}
        <path
          d="M0 28 H400 M0 56 H400 M0 84 H400 M80 0 V112 M160 0 V112 M240 0 V112 M320 0 V112"
          stroke={c.accent}
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        {/* Analytical curve or bar motifs */}
        {tone === 'emerald' && (
          <>
            <path
              d="M0 90 C70 85, 110 42, 185 52 C250 60, 310 20, 400 26 L400 112 L0 112 Z"
              fill={`url(#grad-${id})`}
            />
            <path
              d="M0 90 C70 85, 110 42, 185 52 C250 60, 310 20, 400 26"
              fill="none"
              stroke={c.primary}
              strokeWidth="2.5"
            />
            <circle cx="185" cy="52" r="4.5" fill={c.accent} />
            <circle cx="320" cy="27" r="4.5" fill={c.accent} />
          </>
        )}
        {tone === 'teal' && (
          <>
            <path
              d="M40 96 Q 200 12 360 88"
              fill="none"
              stroke={c.primary}
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <circle cx="40" cy="96" r="5" fill={c.accent} />
            <circle cx="200" cy="50" r="6" fill={c.primary} opacity="0.5" />
            <circle cx="360" cy="88" r="5" fill={c.accent} />
          </>
        )}
        {tone === 'cobalt' && (
          <>
            <rect x="44" y="62" width="28" height="50" rx="3" fill={c.primary} fillOpacity="0.45" />
            <rect x="92" y="44" width="28" height="68" rx="3" fill={c.primary} fillOpacity="0.65" />
            <rect x="140" y="54" width="28" height="58" rx="3" fill={c.primary} fillOpacity="0.5" />
            <rect x="188" y="28" width="28" height="84" rx="3" fill={c.accent} fillOpacity="0.8" />
            <rect x="236" y="38" width="28" height="74" rx="3" fill={c.primary} fillOpacity="0.6" />
          </>
        )}
        {tone === 'amber' && (
          <>
            <path
              d="M0 78 L75 68 L135 84 L205 30 L270 64 L335 44 L400 58"
              fill="none"
              stroke={c.primary}
              strokeWidth="2.5"
            />
            <circle cx="205" cy="30" r="5.5" fill={c.accent} />
            <circle cx="205" cy="30" r="14" fill="none" stroke={c.primary} strokeOpacity="0.45" />
          </>
        )}
      </svg>
    </div>
  );
}

export function EngagementsSection() {
  const [activeFilter, setActiveFilter] = useState<SectorCategory>('All');
  const [selectedEngagement, setSelectedEngagement] = useState<SectorEngagement | null>(
    null
  );

  const filteredEngagements =
    activeFilter === 'All'
      ? SECTOR_ENGAGEMENTS
      : SECTOR_ENGAGEMENTS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedEngagement) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEngagement(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEngagement]);

  return (
    <section id="engagements" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono tabular-nums font-medium text-amber-700 mb-2">
              03 · Industry &amp; Assurance Matrix
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Selected Sector Engagements
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter engagements by practice area"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl self-start lg:self-auto"
          >
            {SECTOR_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative z-10 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="engagement-filter-pill"
                      transition={{type: 'spring', stiffness: 420, damping: 34}}
                      className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10"
                    />
                  )}
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredEngagements.map((item) => {
            const tone = TONE_STYLES[item.tone];
            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                whileHover={{y: -4}}
                whileTap={{scale: 0.99}}
                transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                onClick={() => setSelectedEngagement(item)}
                className={`group text-left bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  activeFilter === 'All' ? item.spanClass : 'md:col-span-1'
                }`}
              >
                <div className="w-full">
                  <EngagementVisualHeader tone={item.tone} id={item.id} />

                  <div className="p-6 sm:p-8 pb-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className={`font-semibold ${tone.text}`}>{item.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.region}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-slate-950 leading-snug group-hover:text-blue-700 transition-colors">
                      {item.headline}
                    </h3>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {item.brief}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-slate-500 truncate">
                    {item.standardsApplied.join(' · ')}
                  </span>
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold ${tone.text} whitespace-nowrap shrink-0`}>
                    <span>Inspect Scope</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Engagement Inspection Modal */}
      <AnimatePresence>
        {selectedEngagement && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.16}}
            role="dialog"
            aria-modal="true"
            aria-labelledby="engagement-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
            onClick={() => setSelectedEngagement(null)}
          >
            <motion.div
              initial={{opacity: 0, scale: 0.97, y: 8}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.97, y: 8}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <EngagementVisualHeader
                tone={selectedEngagement.tone}
                id={`modal-${selectedEngagement.id}`}
              />

              {/* Modal Header */}
              <div className="px-6 py-5 sm:px-8 border-b border-slate-200 flex items-start justify-between gap-4">
                <div>
                  <p className={`text-xs font-semibold ${TONE_STYLES[selectedEngagement.tone].text}`}>
                    {selectedEngagement.sector} · {selectedEngagement.region}
                  </p>
                  <h3
                    id="engagement-modal-title"
                    className="mt-1.5 font-display text-2xl font-semibold text-slate-950 leading-snug"
                  >
                    {selectedEngagement.headline}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEngagement(null)}
                  aria-label="Close engagement details"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-950 hover:border-slate-300 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500">
                    Engagement Context
                  </h4>
                  <p className="mt-2 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {selectedEngagement.brief}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-500">
                    Key Audit &amp; Analytical Procedures
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedEngagement.procedures.map((proc, index) => (
                      <li
                        key={proc}
                        className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                      >
                        <span
                          className={`font-mono tabular-nums text-xs ${
                            TONE_STYLES[selectedEngagement.tone].text
                          } mt-1 shrink-0`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{proc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500">
                      Applicable Frameworks
                    </h4>
                    <p className="mt-1.5 text-sm font-mono text-slate-800">
                      {selectedEngagement.standardsApplied.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500">
                      Platforms &amp; Analytics
                    </h4>
                    <p className="mt-1.5 text-sm font-mono text-slate-800">
                      {selectedEngagement.analyticsTools.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 sm:px-8 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  {selectedEngagement.engagementType}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedEngagement(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

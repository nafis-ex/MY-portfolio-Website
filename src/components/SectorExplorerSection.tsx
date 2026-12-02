import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Globe2, Building, Layers, ArrowRight} from 'lucide-react';
import {SECTOR_MATRIX} from '../data/portfolioData';
import {TONE_STYLES} from '../utils/toneStyles';

type HubFilter = 'All' | 'Dhaka · Deloitte BD' | 'Riyadh · Deloitte ME';

const HUB_FILTERS: HubFilter[] = [
  'All',
  'Dhaka · Deloitte BD',
  'Riyadh · Deloitte ME',
];

export function SectorExplorerSection() {
  const [hubFilter, setHubFilter] = useState<HubFilter>('All');
  const [selectedSectorId, setSelectedSectorId] = useState<string>(SECTOR_MATRIX[0].id);

  const visibleSectors =
    hubFilter === 'All'
      ? SECTOR_MATRIX
      : SECTOR_MATRIX.filter((s) => s.hub === hubFilter);

  const activeSector =
    visibleSectors.find((s) => s.id === selectedSectorId) ?? visibleSectors[0];

  const activeTone = TONE_STYLES[activeSector.tone];

  return (
    <section
      id="sectors"
      className="py-16 lg:py-20 bg-gradient-to-b from-[#F8FAFC] to-white border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header + Hub Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono tabular-nums font-medium text-blue-700 mb-2">
              01 · Interactive Sector Coverage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              8 Industries Across Two Regional Hubs
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter industries by Deloitte practice hub"
            className="relative flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl self-start lg:self-auto"
          >
            {HUB_FILTERS.map((hub) => {
              const isActive = hubFilter === hub;
              return (
                <button
                  key={hub}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setHubFilter(hub);
                    const nextList =
                      hub === 'All'
                        ? SECTOR_MATRIX
                        : SECTOR_MATRIX.filter((s) => s.hub === hub);
                    if (!nextList.some((s) => s.id === selectedSectorId) && nextList[0]) {
                      setSelectedSectorId(nextList[0].id);
                    }
                  }}
                  className={`relative z-10 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive ? 'text-slate-950' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hub-filter-bg"
                      transition={{type: 'spring', stiffness: 420, damping: 34}}
                      className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10"
                    />
                  )}
                  {hub === 'All' ? 'All 8 Sectors' : hub}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split: Sector Selector Grid + Live Practice Briefing */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Sector Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
            {visibleSectors.map((sector, idx) => {
              const isSelected = sector.id === activeSector.id;
              const tone = TONE_STYLES[sector.tone];
              return (
                <motion.button
                  key={sector.id}
                  type="button"
                  layout
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.99}}
                  onClick={() => setSelectedSectorId(sector.id)}
                  aria-pressed={isSelected}
                  className={`relative overflow-hidden text-left p-5 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? `bg-white ${tone.border} shadow-md`
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 transition-opacity ${
                      isSelected ? `${tone.topBar} opacity-100` : `${tone.topBar} opacity-35`
                    }`}
                  />

                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{sector.hub}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                    {sector.name}
                  </h3>

                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {sector.engagementFocus}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className={`font-mono ${isSelected ? tone.text : 'text-slate-500'}`}>
                      {sector.standards.length} Standards
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isSelected ? `${tone.text} translate-x-0.5` : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Live Animated Briefing Panel */}
          <div className="lg:col-span-5 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="w-full relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1220] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 ${activeTone.topBar}`} />

                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-cyan-300">
                      {activeSector.hub.includes('Riyadh') ? (
                        <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Building className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{activeSector.hub}</span>
                    </span>
                    <span className="font-mono tabular-nums text-slate-400">
                      {activeSector.tools.length} Tools Deployed
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-semibold text-white">
                    {activeSector.name}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-emerald-300">
                    {activeSector.engagementFocus}
                  </p>

                  <p className="mt-5 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                    {activeSector.summary}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800 space-y-5">
                  <div>
                    <p className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                      <span>Frameworks &amp; Standards</span>
                    </p>
                    <p className="mt-2 font-mono text-xs sm:text-[13px] text-slate-100 leading-relaxed">
                      {activeSector.standards.join(' · ')}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-400">
                      Analytics &amp; Audit Technology
                    </p>
                    <p className="mt-1.5 font-mono text-xs sm:text-[13px] text-cyan-300">
                      {activeSector.tools.join(' · ')}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

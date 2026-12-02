import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Building2, MapPin, Calendar} from 'lucide-react';
import {
  EXPERIENCE_ROLES,
  type MandateCategory,
} from '../data/portfolioData';
import {TONE_STYLES} from '../utils/toneStyles';

const MANDATE_FILTERS: MandateCategory[] = [
  'All',
  'Statutory Audit',
  'IFRS & Reporting',
  'Forensic & Risk',
  'Specialized',
];

export function ExperienceSection() {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(EXPERIENCE_ROLES[0].id);
  const [categoryFilter, setCategoryFilter] = useState<MandateCategory>('All');

  const activeRole =
    EXPERIENCE_ROLES.find((r) => r.id === selectedRoleId) ?? EXPERIENCE_ROLES[0];

  const activeTone = TONE_STYLES[activeRole.tone];

  const visibleMandates =
    categoryFilter === 'All'
      ? activeRole.mandates
      : activeRole.mandates.filter((m) => m.category === categoryFilter);

  return (
    <section id="experience" className="py-16 lg:py-20 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono tabular-nums font-medium text-emerald-700 mb-2">
              02 · Career Chronology
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Deloitte Practice &amp; Cross-Border Mandates
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Switch between domestic statutory leadership in Dhaka and cross-border regional
            engagements under the Deloitte Middle East Project in Riyadh.
          </p>
        </div>

        {/* Role Selector + Mandate Workspace */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Role Switcher */}
          <div className="lg:col-span-4 space-y-4">
            {EXPERIENCE_ROLES.map((role) => {
              const isSelected = role.id === activeRole.id;
              const tone = TONE_STYLES[role.tone];
              return (
                <motion.button
                  key={role.id}
                  type="button"
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.99}}
                  onClick={() => {
                    setSelectedRoleId(role.id);
                    setCategoryFilter('All');
                  }}
                  aria-pressed={isSelected}
                  className={`relative overflow-hidden w-full text-left p-6 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? `bg-[#F8FAFC] ${tone.border} shadow-md`
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 ${
                      isSelected ? `${tone.topBar}` : `${tone.topBar} opacity-30`
                    }`}
                  />

                  <div className="flex items-center justify-between gap-3 text-xs font-mono tabular-nums text-slate-500">
                    <span>{role.period}</span>
                    <span className={isSelected ? `${tone.text} font-medium` : 'text-slate-400'}>
                      {role.mandates.length} Mandates
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold text-slate-950 leading-snug">
                    {role.role}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {role.organization}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-200/70 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span>{role.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.division}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Mandate Details */}
          <div className="lg:col-span-8 relative overflow-hidden bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className={`absolute inset-x-0 top-0 h-1 ${activeTone.topBar}`} />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.id}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              >
                {/* Active Role Header */}
                <div className="pb-6 border-b border-slate-200">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 font-mono tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className={`w-3.5 h-3.5 ${activeTone.text}`} aria-hidden="true" />
                      <span>{activeRole.organization}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>{activeRole.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>{activeRole.period}</span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950">
                    {activeRole.role}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {activeRole.summary}
                  </p>

                  <p className="mt-4 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Industries Covered: </span>
                    {activeRole.sectors.join(' · ')}
                  </p>
                </div>

                {/* Interactive Mandate Focus Filter */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-slate-700">
                    Scope &amp; Deliverables
                  </span>
                  <div
                    role="tablist"
                    aria-label="Filter role responsibilities by focus area"
                    className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl"
                  >
                    {MANDATE_FILTERS.map((cat) => {
                      const active = categoryFilter === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setCategoryFilter(cat)}
                          className={`relative z-10 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            active ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="mandate-filter-pill"
                              transition={{type: 'spring', stiffness: 420, damping: 34}}
                              className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10"
                            />
                          )}
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mandates List */}
                <div className="mt-6 divide-y divide-slate-200">
                  {visibleMandates.length === 0 ? (
                    <div className="py-10 text-center text-sm text-slate-500">
                      No mandates in this focus category for {activeRole.organization}. Select
                      &ldquo;All&rdquo; to view all recorded responsibilities.
                    </div>
                  ) : (
                    visibleMandates.map((mandate, idx) => {
                      const itemTone = TONE_STYLES[mandate.tone];
                      return (
                        <motion.div
                          key={mandate.id}
                          initial={{opacity: 0}}
                          animate={{opacity: 1}}
                          transition={{duration: 0.18, delay: idx * 0.02}}
                          className="py-5 first:pt-2 last:pb-0"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-[15px] font-semibold text-slate-950 flex items-baseline gap-2.5">
                              <span className={`font-mono tabular-nums text-xs ${itemTone.text}`}>
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span>{mandate.title}</span>
                            </h4>
                            <span className={`text-xs font-medium ${itemTone.text}`}>
                              {mandate.category}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed pl-7">
                            {mandate.detail}
                          </p>
                          <p className="mt-2 text-xs text-slate-500 pl-7 font-mono">
                            {mandate.standards.join(' / ')}
                          </p>
                        </motion.div>
                      );
                    })
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  CORE_COMPETENCIES,
  QUALIFICATIONS,
  TECHNICAL_STACK,
} from '../data/portfolioData';
import {TONE_STYLES} from '../utils/toneStyles';

type CredentialTab = 'competencies' | 'technical' | 'education';

export function CredentialsSection() {
  const [activeTab, setActiveTab] = useState<CredentialTab>('competencies');
  const [selectedCompId, setSelectedCompId] = useState<string>(CORE_COMPETENCIES[0].id);

  const selectedComp =
    CORE_COMPETENCIES.find((c) => c.id === selectedCompId) ?? CORE_COMPETENCIES[0];

  const compTone = TONE_STYLES[selectedComp.tone];

  return (
    <section id="credentials" className="py-16 lg:py-20 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header + Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono tabular-nums font-medium text-cyan-700 mb-2">
              04 · Standards, Tools &amp; Qualifications
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Competencies &amp; Technical Ledger
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Credentials and skill categories"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl self-start lg:self-auto"
          >
            {(
              [
                {id: 'competencies', label: 'Core Competencies'},
                {id: 'technical', label: 'Technical & BI Stack'},
                {id: 'education', label: 'Education & Certifications'},
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    active ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="credentials-tab-pill"
                      transition={{type: 'spring', stiffness: 420, damping: 34}}
                      className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Tab 1: Interactive Core Competencies Explorer */}
          {activeTab === 'competencies' && (
            <motion.div
              key="competencies"
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.18}}
              className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
                {CORE_COMPETENCIES.map((comp) => {
                  const isSelected = comp.id === selectedComp.id;
                  const tone = TONE_STYLES[comp.tone];
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelectedCompId(comp.id)}
                      aria-pressed={isSelected}
                      className={`w-full text-left py-4 px-4 flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                        isSelected ? tone.bgSoft : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-2 h-2 rounded-xs shrink-0 ${
                            isSelected ? tone.swatch : 'bg-slate-300'
                          }`}
                        />
                        <span
                          className={`font-mono tabular-nums text-xs shrink-0 ${
                            isSelected ? `${tone.text} font-semibold` : 'text-slate-400'
                          }`}
                        >
                          {comp.index}
                        </span>
                        <span
                          className={`text-sm sm:text-[15px] font-medium truncate ${
                            isSelected ? 'text-slate-950 font-semibold' : 'text-slate-800'
                          }`}
                        >
                          {comp.name}
                        </span>
                      </div>
                      <span
                        className={`text-xs whitespace-nowrap shrink-0 ${
                          isSelected ? `${tone.text} font-medium` : 'text-slate-500'
                        }`}
                      >
                        {comp.domain}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Detail Inspection Panel */}
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedComp.id}
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.16}}
                    className="relative overflow-hidden bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm"
                  >
                    <div className={`absolute inset-x-0 top-0 h-1.5 ${compTone.topBar}`} />
                    <p className={`font-mono tabular-nums text-xs ${compTone.text} font-medium`}>
                      Competency {selectedComp.index} · {selectedComp.domain}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950 leading-snug">
                      {selectedComp.name}
                    </h3>

                    <div className="mt-6 pt-5 border-t border-slate-200 space-y-5">
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500">
                          Applied Methodology
                        </h4>
                        <p className="mt-1.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                          {selectedComp.methodology}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold text-slate-500">
                          Key Workpapers &amp; Deliverables
                        </h4>
                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                          {selectedComp.deliverables}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* Tab 2: Technical & BI Stack */}
          {activeTab === 'technical' && (
            <motion.div
              key="technical"
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.18}}
              className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {TECHNICAL_STACK.map((group) => {
                const tone = TONE_STYLES[group.tone];
                return (
                  <motion.div
                    key={group.id}
                    whileHover={{y: -3}}
                    className="relative overflow-hidden bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col"
                  >
                    <div className={`absolute inset-x-0 top-0 h-1.5 ${tone.topBar}`} />
                    <h3 className="font-display text-xl font-semibold text-slate-950 pb-4 border-b border-slate-200">
                      {group.category}
                    </h3>
                    <div className="mt-4 divide-y divide-slate-200/80">
                      {group.items.map((tool) => (
                        <div key={tool.name} className="py-4 first:pt-1 last:pb-0">
                          <span className="text-sm font-semibold text-slate-950">
                            {tool.name}
                          </span>
                          <p className={`mt-0.5 text-xs font-mono ${tone.text}`}>
                            {tool.proficiency}
                          </p>
                          <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                            {tool.application}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Tab 3: Education, Certifications & Scholarships */}
          {activeTab === 'education' && (
            <motion.div
              key="education"
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.18}}
              className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {QUALIFICATIONS.map((item) => {
                const tone = TONE_STYLES[item.tone];
                return (
                  <motion.div
                    key={item.id}
                    whileHover={{y: -3}}
                    className="relative overflow-hidden bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 ${tone.topBar}`} />
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">{item.type}</span>
                        <span className={`font-mono tabular-nums font-medium ${tone.text}`}>
                          {item.credentialDetail}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold text-slate-950 leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-slate-700">
                        {item.institution}
                      </p>
                    </div>

                    <p className="mt-5 pt-4 border-t border-slate-200 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {item.highlight}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

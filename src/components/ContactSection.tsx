import {useState} from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

interface ContactSectionProps {
  onOpenResume: () => void;
}

const INQUIRY_TOPICS = [
  'Statutory Audit & Assurance',
  'IFRS Financial Reporting Advisory',
  'Forensic Review & Internal Controls',
  'Executive Finance Role / Recruitment',
];

export function ContactSection({onOpenResume}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'brief' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'brief') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setStatusFeedback('Clipboard access unavailable in this browser.');
    }
  };

  const buildBriefBody = () => {
    const cleanName = senderName.trim() || 'Prospective Contact';
    const cleanOrg = organization.trim() ? ` (${organization.trim()})` : '';
    const cleanMsg =
      message.trim() ||
      'I would like to connect regarding an audit, financial reporting, or finance leadership opportunity.';
    return `Hello Nafis,\n\nTopic: ${topic}\nFrom: ${cleanName}${cleanOrg}\n\n${cleanMsg}\n`;
  };

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic}`);
    const body = encodeURIComponent(buildBriefBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatusFeedback('Opening your default email client with the prepared brief.');
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#090F1E] text-white py-16 lg:py-20"
    >
      {/* Subtle bottom atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 w-[480px] h-[480px] rounded-full bg-blue-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-[360px] h-[360px] rounded-full bg-emerald-500/10 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tabular-nums font-medium text-cyan-300 mb-2">
              05 · Direct Correspondence
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Connect for Assurance, Reporting &amp; Finance Roles
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
              Available for statutory audit leadership, IFRS financial reporting advisory,
              and corporate finance opportunities across Dhaka and the Middle East.
            </p>

            {/* Contact Ledger */}
            <div className="mt-8 divide-y divide-slate-800 border-y border-slate-800">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block text-sm font-medium text-white hover:text-cyan-300 truncate"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="mt-0.5 block font-mono tabular-nums text-sm font-medium text-white hover:text-cyan-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">LinkedIn Profile</p>
                  <p className="mt-0.5 text-sm font-medium text-white truncate">
                    linkedin.com/in/nafisiqbalakil
                  </p>
                </div>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-lg transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect Full CV PDF</span>
              </button>
              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>Call Direct</span>
              </a>
            </div>
          </div>

          {/* Right Inquiry Brief Composer */}
          <div className="lg:col-span-7 bg-white text-slate-950 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="pb-5 border-b border-slate-200">
              <h3 className="font-display text-2xl font-semibold text-slate-950">
                Prepare an Inquiry Brief
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Structure your message and send directly via email or copy the formatted brief.
              </p>
            </div>

            <form onSubmit={handleComposeEmail} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Sarah Rahman"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-org"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Organization
                  </label>
                  <input
                    id="inquiry-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Multinational FMCG / Advisory"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Focus Area
                </span>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-transparent shadow-xs'
                            : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Message / Engagement Scope
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, audit engagement timeline, or reporting advisory needs..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:bg-white transition-colors resize-y"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(buildBriefBody(), 'brief')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedField === 'brief' ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span className="text-emerald-700">Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        <span>Copy Brief Text</span>
                      </>
                    )}
                  </button>
                </div>

                {statusFeedback && (
                  <p className="text-xs text-slate-600" role="status">
                    {statusFeedback}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

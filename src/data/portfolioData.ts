export type AccentTone = 'cobalt' | 'emerald' | 'amber' | 'teal';

export type MandateCategory =
  | 'All'
  | 'Statutory Audit'
  | 'IFRS & Reporting'
  | 'Forensic & Risk'
  | 'Specialized';

export interface MandateItem {
  id: string;
  category: Exclude<MandateCategory, 'All'>;
  tone: AccentTone;
  title: string;
  detail: string;
  standards: string[];
}

export interface ExperienceRole {
  id: string;
  role: string;
  organization: string;
  division: string;
  location: string;
  period: string;
  tone: AccentTone;
  summary: string;
  sectors: string[];
  mandates: MandateItem[];
}

export type SectorCategory =
  | 'All'
  | 'Statutory & ISA'
  | 'IFRS & ECL'
  | 'Forensic & Controls'
  | 'Cross-Border (DME)';

export interface SectorEngagement {
  id: string;
  sector: string;
  region: string;
  engagementType: string;
  category: Exclude<SectorCategory, 'All'>;
  tone: AccentTone;
  spanClass: string;
  headline: string;
  brief: string;
  procedures: string[];
  standardsApplied: string[];
  analyticsTools: string[];
}

export interface SectorNode {
  id: string;
  name: string;
  hub: 'Dhaka · Deloitte BD' | 'Riyadh · Deloitte ME';
  tone: AccentTone;
  engagementFocus: string;
  standards: string[];
  tools: string[];
  summary: string;
}

export interface CompetencyItem {
  id: string;
  index: string;
  name: string;
  domain: string;
  tone: AccentTone;
  methodology: string;
  deliverables: string;
}

export interface TechGroup {
  id: string;
  category: string;
  tone: AccentTone;
  items: {
    name: string;
    proficiency: string;
    application: string;
  }[];
}

export interface QualificationItem {
  id: string;
  type: 'Education' | 'Certification' | 'Achievement';
  tone: AccentTone;
  title: string;
  institution: string;
  credentialDetail: string;
  highlight: string;
}

export const PROFILE = {
  name: 'Nafis Iqbal Akil',
  title: 'Senior Executive, Audit & Assurance',
  subtitle: 'Finance & Accounting · Financial Reporting · Audit & Assurance',
  locations: 'Dhaka, Bangladesh · Riyadh, Saudi Arabia',
  email: 'nafisiqbalakil@gmail.com',
  phone: '+8801629168692',
  linkedin: 'https://www.linkedin.com/in/nafisiqbalakil',
  portraitUrl: '/assets/aistudio/IMG_1261_735afff6.jpeg',
  cvUrl: '/assets/aistudio/CV_Nafis_7d4e14aa.pdf',
  summary:
    'Finance and Accounting professional with 3+ years of experience at Deloitte Bangladesh across statutory audit, financial reporting, regulatory compliance, risk assessment, internal controls, and financial analysis. Experienced with multinational corporations and leading local entities across FMCG, tobacco, security services, banking, advertising and marketing, telecom, investment, and ITES sectors.',
  extendedSummary:
    'Strong working knowledge of IFRS, ISA, financial reporting, internal controls, analytical procedures, ECL, financial modelling, and data analytics, with exposure to international audit methodologies and cross-border engagements under the Deloitte Middle East Project.',
};

export const HERO_METRICS = [
  {
    value: '3+ Years',
    label: 'Deloitte Audit & Assurance',
    detail: 'Statutory, special & forensic engagements',
    tone: 'cobalt' as AccentTone,
  },
  {
    value: '8 Sectors',
    label: 'Multinational & Local',
    detail: 'FMCG, banking, telecom, tobacco & ITES',
    tone: 'emerald' as AccentTone,
  },
  {
    value: 'CA-CC',
    label: 'ICAB Professional Level',
    detail: 'Chartered Accountant partly qualified',
    tone: 'amber' as AccentTone,
  },
  {
    value: '3.68 / 4.00',
    label: 'BBA in AIS · UIU',
    detail: 'Awarded 9 trimester scholarships',
    tone: 'teal' as AccentTone,
  },
];

export const SECTOR_MATRIX: SectorNode[] = [
  {
    id: 'banking',
    name: 'Banking',
    hub: 'Dhaka · Deloitte BD',
    tone: 'emerald',
    engagementFocus: 'Statutory Audit & IFRS 9 Expected Credit Loss (ECL)',
    standards: ['ISA', 'IFRS 9 (ECL)', 'ISA 240 (MOC)', 'Local Banking Regulations'],
    tools: ['Advanced Excel', 'SQL', 'Deloitte Audit Tools'],
    summary:
      'Executed credit risk staging validation, ECL implementation reviews, internal control testing, and statutory financial statement audits for banking entities.',
  },
  {
    id: 'fmcg',
    name: 'FMCG',
    hub: 'Dhaka · Deloitte BD',
    tone: 'cobalt',
    engagementFocus: 'Multinational Statutory Audit & Analytical Review',
    standards: ['ISA', 'IAS & IFRS', 'Dividend Certification'],
    tools: ['Power BI', 'Tableau', 'Advanced Excel'],
    summary:
      'Managed end-to-end audit execution across high-velocity inventory cycles, revenue recognition, working capital, and dividend certification.',
  },
  {
    id: 'tobacco',
    name: 'Tobacco',
    hub: 'Dhaka · Deloitte BD',
    tone: 'cobalt',
    engagementFocus: 'Regulatory Compliance, Excise & Share Certification',
    standards: ['ISA', 'IFRS', 'Share & Dividend Certification'],
    tools: ['Deloitte Audit Tools', 'Power BI', 'Advanced Excel'],
    summary:
      'Delivered statutory audits, excise and regulatory compliance testing, and specialized share & dividend certifications for leading entities.',
  },
  {
    id: 'security',
    name: 'Security Services',
    hub: 'Dhaka · Deloitte BD',
    tone: 'amber',
    engagementFocus: 'Forensic Audit & Internal Control Evaluation',
    standards: ['Forensic Audit', 'ISA 240 (MOC)', 'ISA 570 (Going Concern)'],
    tools: ['SQL', 'SPSS', 'Advanced Excel'],
    summary:
      'Investigated financial irregularities, analyzed suspicious disbursement patterns, and authored formal findings reports to reinforce controls.',
  },
  {
    id: 'advertising',
    name: 'Advertising & Marketing',
    hub: 'Dhaka · Deloitte BD',
    tone: 'amber',
    engagementFocus: 'Revenue Cutoff, MOC & Governance Strengthening',
    standards: ['ISA', 'IFRS 15', 'Internal Controls'],
    tools: ['QuickBooks / Xero', 'Tableau', 'Advanced Excel'],
    summary:
      'Evaluated agency revenue recognition, client retainer reconciliations, management override of controls, and financial reporting governance.',
  },
  {
    id: 'telecom',
    name: 'Telecom',
    hub: 'Riyadh · Deloitte ME',
    tone: 'teal',
    engagementFocus: 'Cross-Border Statutory & Special Audits (DME)',
    standards: ['ISA', 'Regional KSA Regulations', 'Global Audit Methodology'],
    tools: ['Deloitte Audit Tools', 'Power BI', 'SQL'],
    summary:
      'Contributed to statutory and special audit engagements for Middle Eastern telecom portfolios under Deloitte Middle East cross-border teams.',
  },
  {
    id: 'investment',
    name: 'Investment',
    hub: 'Riyadh · Deloitte ME',
    tone: 'teal',
    engagementFocus: 'Investment Valuation & Regional Reporting Compliance',
    standards: ['ISA', 'IFRS', 'Global Deloitte Standards'],
    tools: ['Deloitte Audit Tools', 'Advanced Excel'],
    summary:
      'Performed substantive audit procedures on investment portfolios, fair value disclosures, and regional compliance in Riyadh.',
  },
  {
    id: 'ites',
    name: 'ITES',
    hub: 'Riyadh · Deloitte ME',
    tone: 'teal',
    engagementFocus: 'Cross-Border Technology & Service Audits (DME)',
    standards: ['ISA', 'Special Purpose Audits', 'Global Methodology'],
    tools: ['Deloitte Engagement Tools', 'Power BI', 'Excel'],
    summary:
      'Executed cross-border audit procedures for IT-Enabled Services entities, collaborating across international Deloitte knowledge-sharing teams.',
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'deloitte-bd',
    role: 'Senior Executive, Audit & Assurance',
    organization: 'Deloitte Bangladesh (Nurul Faruk Hasan & Co.)',
    division: 'Audit & Assurance Practice',
    location: 'Dhaka, Bangladesh',
    period: 'Feb 2026 – Present',
    tone: 'cobalt',
    summary:
      'Leading statutory audits, IFRS compliance reviews, forensic investigations, and specialized assurance certifications for multinational corporations and premier domestic enterprises.',
    sectors: ['FMCG', 'Tobacco', 'Security Services', 'Banking', 'Advertising & Marketing'],
    mandates: [
      {
        id: 'bd-1',
        category: 'Statutory Audit',
        tone: 'cobalt',
        title: 'International Standards on Auditing (ISA) Execution',
        detail:
          'Execute statutory audits in accordance with ISA and applicable local regulatory frameworks for multinational corporations and leading local entities.',
        standards: ['ISA', 'Local Statutory Regulations'],
      },
      {
        id: 'bd-2',
        category: 'Statutory Audit',
        tone: 'cobalt',
        title: 'Multi-Industry Engagement Management',
        detail:
          'Manage end-to-end audit assignments across FMCG, tobacco, security services, banking, and advertising & marketing industries.',
        standards: ['Engagement Planning', 'Substantive Testing'],
      },
      {
        id: 'bd-3',
        category: 'IFRS & Reporting',
        tone: 'emerald',
        title: 'Financial Statement Analysis & Internal Control Evaluation',
        detail:
          'Perform financial statement analysis, risk assessment, substantive procedures, and internal control evaluation to support reliable financial reporting.',
        standards: ['Analytical Procedures', 'COSO / Internal Controls'],
      },
      {
        id: 'bd-4',
        category: 'Forensic & Risk',
        tone: 'amber',
        title: 'Management Override of Controls (MOC) & Going Concern',
        detail:
          'Assess Management Override of Controls (MOC) and evaluate going concern assumptions as core components of audit and financial reporting procedures.',
        standards: ['ISA 240 (Fraud & MOC)', 'ISA 570 (Going Concern)'],
      },
      {
        id: 'bd-5',
        category: 'IFRS & Reporting',
        tone: 'emerald',
        title: 'IFRS Compliance & Control Framework Strengthening',
        detail:
          'Evaluate compliance with International Financial Reporting Standards (IFRS) and contribute directly to strengthening financial reporting and control frameworks.',
        standards: ['IAS', 'IFRS', 'Governance Frameworks'],
      },
      {
        id: 'bd-6',
        category: 'Forensic & Risk',
        tone: 'amber',
        title: 'Forensic Audit & Irregularity Investigations',
        detail:
          'Perform forensic audit procedures involving investigation of financial irregularities, analysis of suspicious transactions, and preparation of formal findings reports.',
        standards: ['Forensic Transaction Analysis', 'Findings Reporting'],
      },
      {
        id: 'bd-7',
        category: 'Statutory Audit',
        tone: 'cobalt',
        title: 'Audit Technology & Data Analytics Integration',
        detail:
          'Leverage Deloitte audit technology and data analytics platforms to elevate audit efficiency, substantive analytical review precision, and engagement quality.',
        standards: ['Deloitte Audit Tools', 'Data Analytics'],
      },
      {
        id: 'bd-8',
        category: 'IFRS & Reporting',
        tone: 'emerald',
        title: 'Executive Client Liaison & Governance Advisory',
        detail:
          'Liaise directly with client management to resolve complex financial reporting and audit issues while supporting improvements in corporate governance and controls.',
        standards: ['Stakeholder Management', 'Governance'],
      },
      {
        id: 'bd-9',
        category: 'Specialized',
        tone: 'teal',
        title: 'ECL Implementation, Dividend & Share Certifications',
        detail:
          'Deliver specialized assurance assignments including IFRS 9 Expected Credit Loss (ECL) implementation, dividend certification, and share certification engagements.',
        standards: ['IFRS 9 ECL', 'Dividend & Share Certification'],
      },
    ],
  },
  {
    id: 'deloitte-me',
    role: 'Experienced Associate, Audit & Assurance',
    organization: 'Deloitte and Touche & Co.',
    division: 'Deloitte Middle East (DME) Project',
    location: 'Riyadh, Saudi Arabia',
    period: 'Nov 2025 – Mar 2026',
    tone: 'teal',
    summary:
      'Deployed on cross-border statutory and special audit engagements across high-growth Middle Eastern telecom, investment, and ITES portfolios under global Deloitte methodologies.',
    sectors: ['Telecom', 'Investment', 'ITES'],
    mandates: [
      {
        id: 'me-1',
        category: 'Statutory Audit',
        tone: 'teal',
        title: 'Deloitte Middle East (DME) Statutory & Special Audits',
        detail:
          'Contributed to statutory and special audits for prominent telecom, investment, and ITES clients under the cross-border Deloitte Middle East (DME) Project.',
        standards: ['ISA', 'Special Purpose Audits'],
      },
      {
        id: 'me-2',
        category: 'IFRS & Reporting',
        tone: 'emerald',
        title: 'Regional Regulatory Alignment & Global Standards',
        detail:
          'Performed audit procedures in strict accordance with ISA, Saudi regional regulations, and global Deloitte audit standards.',
        standards: ['ISA', 'Regional Compliance', 'Global Methodology'],
      },
      {
        id: 'me-3',
        category: 'Specialized',
        tone: 'cobalt',
        title: 'Cross-Border Audit Knowledge Exchange',
        detail:
          'Collaborated with international engagement teams through cross-border knowledge-sharing activities, building deep fluency in regional regulations and international methodologies.',
        standards: ['Cross-Border Collaboration', 'Global Audit Tools'],
      },
    ],
  },
];

export const SECTOR_ENGAGEMENTS: SectorEngagement[] = [
  {
    id: 'banking-ecl',
    sector: 'Banking & Financial Services',
    region: 'Dhaka, Bangladesh',
    engagementType: 'Statutory Audit & ECL Implementation',
    category: 'IFRS & ECL',
    tone: 'emerald',
    spanClass: 'md:col-span-2',
    headline: 'Expected Credit Loss (ECL) & Regulatory Assurance for Banking Entities',
    brief:
      'Executed statutory audit procedures, internal control evaluations, and specialized IFRS 9 Expected Credit Loss (ECL) implementation reviews alongside going concern and regulatory compliance testing.',
    procedures: [
      'Evaluated credit risk staging logic, probability of default inputs, and ECL model assumptions under IFRS 9.',
      'Tested design and operating effectiveness of internal controls across lending, treasury, and financial close cycles.',
      'Assessed Management Override of Controls (MOC) through targeted journal entry analytics and substantive testing.',
    ],
    standardsApplied: ['ISA', 'IFRS 9 (ECL)', 'IAS / IFRS', 'ISA 240 (MOC)'],
    analyticsTools: ['Advanced Excel', 'SQL', 'Deloitte Audit Tools'],
  },
  {
    id: 'dme-telecom',
    sector: 'Telecom, Investment & ITES',
    region: 'Riyadh, Saudi Arabia (DME Project)',
    engagementType: 'Cross-Border Statutory & Special Audits',
    category: 'Cross-Border (DME)',
    tone: 'teal',
    spanClass: 'md:col-span-1',
    headline: 'Middle East Cross-Border Audit Delivery',
    brief:
      'Contributed to statutory and special audit engagements for telecom, investment, and ITES portfolios under the Deloitte Middle East Project in Riyadh.',
    procedures: [
      'Executed revenue, investment valuation, and operational expense substantive testing aligned with ISA and Saudi regional frameworks.',
      'Collaborated across international engagement desks using unified Deloitte audit and engagement platforms.',
    ],
    standardsApplied: ['ISA', 'Regional Regulations', 'Global Audit Standards'],
    analyticsTools: ['Deloitte Audit Tools', 'Power BI', 'Advanced Excel'],
  },
  {
    id: 'fmcg-tobacco',
    sector: 'FMCG & Tobacco Multinationals',
    region: 'Dhaka, Bangladesh',
    engagementType: 'Multinational Statutory Audit & Certifications',
    category: 'Statutory & ISA',
    tone: 'cobalt',
    spanClass: 'md:col-span-1',
    headline: 'High-Volume Inventory, Revenue & Dividend Certification',
    brief:
      'Managed statutory audits for multinational FMCG and tobacco corporations, delivering analytical reviews, IFRS compliance, and dividend/share certification assignments.',
    procedures: [
      'Performed analytical review across high-volume SKU revenue streams, excise obligations, and working capital cycles.',
      'Delivered specialized dividend certification and share certification engagements with management liaison.',
    ],
    standardsApplied: ['ISA', 'IFRS', 'Dividend & Share Certification'],
    analyticsTools: ['Tableau', 'Power BI', 'Advanced Excel'],
  },
  {
    id: 'forensic-irregularities',
    sector: 'Security Services & Advertising',
    region: 'Dhaka, Bangladesh',
    engagementType: 'Forensic Audit & Governance Remediation',
    category: 'Forensic & Controls',
    tone: 'amber',
    spanClass: 'md:col-span-2',
    headline: 'Forensic Transaction Investigation & Internal Control Strengthening',
    brief:
      'Conducted forensic audit procedures investigating financial irregularities, analyzing suspicious transactions, and authoring structured findings reports to reinforce governance.',
    procedures: [
      'Analyzed anomalous disbursements, vendor master anomalies, and ledger overrides to trace financial irregularities.',
      'Evaluated going concern assumptions and management control override vulnerabilities across service entities.',
      'Prepared clear, evidence-backed findings reports and worked with client leadership to remediate control gaps.',
    ],
    standardsApplied: ['Forensic Audit', 'ISA 240 (MOC)', 'ISA 570 (Going Concern)', 'Internal Controls'],
    analyticsTools: ['SQL', 'SPSS', 'Advanced Excel', 'Deloitte Engagement Tools'],
  },
];

export const CORE_COMPETENCIES: CompetencyItem[] = [
  {
    id: 'c1',
    index: '01',
    name: 'Financial Reporting with IAS & IFRS',
    domain: 'Standards & Reporting',
    tone: 'emerald',
    methodology:
      'Evaluating recognition, measurement, presentation, and disclosure compliance across full-set financial statements for multinational and local corporate groups.',
    deliverables: 'IFRS compliance reviews, disclosure checklists, and reporting framework enhancements.',
  },
  {
    id: 'c2',
    index: '02',
    name: 'Statutory & Special Audit',
    domain: 'Assurance Execution',
    tone: 'cobalt',
    methodology:
      'Risk-based planning, materiality calibration, substantive procedures, and completion under International Standards on Auditing (ISA) and local statutes.',
    deliverables: 'Statutory audit files, special audit deliverables, and cross-border DME workpapers.',
  },
  {
    id: 'c3',
    index: '03',
    name: 'ECL Implementation',
    domain: 'Credit Risk & IFRS 9',
    tone: 'emerald',
    methodology:
      'Structured review and implementation support for Expected Credit Loss provisioning, staging criteria, and forward-looking loss rate calibration.',
    deliverables: 'ECL methodology validation, staging schedules, and audit working papers.',
  },
  {
    id: 'c4',
    index: '04',
    name: 'Forensic Audit & Transaction Analysis',
    domain: 'Investigation & Integrity',
    tone: 'amber',
    methodology:
      'Tracing irregular financial flows, testing suspicious ledger entries, and synthesizing documentary audit trails into actionable governance reports.',
    deliverables: 'Forensic investigation schedules, anomaly logs, and formal findings reports.',
  },
  {
    id: 'c5',
    index: '05',
    name: 'Management Override of Controls (MOC)',
    domain: 'Fraud Risk Assessment',
    tone: 'amber',
    methodology:
      'Targeted journal entry testing, retrospective review of accounting estimates, and scrutiny of unusual non-routine transactions outside normal operations.',
    deliverables: 'MOC risk matrices, journal entry population tests, and estimate bias reviews.',
  },
  {
    id: 'c6',
    index: '06',
    name: 'Going Concern Assessment',
    domain: 'Continuity & Solvency',
    tone: 'cobalt',
    methodology:
      'Evaluating cash flow forecasts, debt covenants, liquidity headroom, and sensitivity stress tests to substantiate going concern assumptions.',
    deliverables: 'Liquidity models, covenant compliance checks, and ISA 570 conclusion memos.',
  },
  {
    id: 'c7',
    index: '07',
    name: 'Risk Assessment & Internal Controls',
    domain: 'Governance & Controls',
    tone: 'amber',
    methodology:
      'Process walkthroughs across revenue, procurement, payroll, and financial close to identify control deficiencies and design remediation steps.',
    deliverables: 'Process narratives, risk & control matrices, and management letter recommendations.',
  },
  {
    id: 'c8',
    index: '08',
    name: 'Financial Analysis & Financial Modelling',
    domain: 'Corporate Finance',
    tone: 'emerald',
    methodology:
      'Multi-period ratio analysis, variance decomposition, working capital diagnostics, and structured spreadsheet modelling to support audit and advisory conclusions.',
    deliverables: 'Analytical review workbooks, variance bridges, and financial projection models.',
  },
  {
    id: 'c9',
    index: '09',
    name: 'Regulatory Compliance',
    domain: 'Statutory Governance',
    tone: 'cobalt',
    methodology:
      'Cross-referencing corporate reporting, dividend distributions, and capital issuances against domestic Bangladesh and regional Middle East regulatory mandates.',
    deliverables: 'Dividend certifications, share certifications, and regulatory compliance sign-offs.',
  },
  {
    id: 'c10',
    index: '10',
    name: 'Data Analytics',
    domain: 'Audit Technology',
    tone: 'teal',
    methodology:
      'Applying Power BI, Tableau, SQL, and SPSS to interrogate full transaction populations rather than relying solely on judgmental sampling.',
    deliverables: 'Interactive audit dashboards, population exception queries, and trend visualizations.',
  },
  {
    id: 'c11',
    index: '11',
    name: 'Client & Stakeholder Management',
    domain: 'Leadership & Liaison',
    tone: 'teal',
    methodology:
      'Conducting constructive technical discussions with CFOs, controllers, and international engagement partners to resolve reporting issues efficiently.',
    deliverables: 'Audit committee briefings, issue resolution logs, and cross-border team coordination.',
  },
];

export const TECHNICAL_STACK: TechGroup[] = [
  {
    id: 'bi-analytics',
    category: 'Data Analytics & Business Intelligence',
    tone: 'teal',
    items: [
      {
        name: 'Microsoft Power BI',
        proficiency: 'Certified Workshop & Applied Audit Use',
        application: 'Interactive financial dashboards, variance monitoring, and audit analytics.',
      },
      {
        name: 'Tableau',
        proficiency: 'BCET UK Workshop Certified',
        application: 'Visual anomaly detection and multi-entity revenue & margin exploration.',
      },
      {
        name: 'SQL',
        proficiency: 'Querying & Data Extraction',
        application: 'Full-population ledger interrogation and transaction reconciliation.',
      },
      {
        name: 'SPSS',
        proficiency: 'Statistical & Quantitative Analysis',
        application: 'Regression diagnostics, analytical procedures, and quantitative testing.',
      },
    ],
  },
  {
    id: 'accounting-erp',
    category: 'Accounting Software & ERP Systems',
    tone: 'emerald',
    items: [
      {
        name: 'QuickBooks Online',
        proficiency: 'Certified ProAdvisor',
        application: 'General ledger management, cloud bookkeeping, and applied accounting workflows.',
      },
      {
        name: 'Xero',
        proficiency: 'Certified ProAdvisor',
        application: 'Reconciliation, financial reporting setup, and SME/corporate accounting.',
      },
      {
        name: 'Tally ERP & Odoo',
        proficiency: 'Operational Proficiency',
        application: 'Audit extraction, inventory valuation checks, and local statutory trial balances.',
      },
      {
        name: 'SAP (Basic) & Wave',
        proficiency: 'Enterprise & Applied Exposure',
        application: 'Enterprise ledger navigation and practical cloud accounting workflows.',
      },
    ],
  },
  {
    id: 'office-audit',
    category: 'Audit Technology & Office Suite',
    tone: 'cobalt',
    items: [
      {
        name: 'Deloitte Audit & Engagement Tools',
        proficiency: 'Daily Production Use (BD & DME)',
        application: 'Global audit documentation, risk scoping, workpaper review, and quality control.',
      },
      {
        name: 'Advanced Microsoft Excel',
        proficiency: 'Financial Modelling & Substantive Testing',
        application: 'ECL schedules, dynamic reconciliations, and automated analytical procedures.',
      },
      {
        name: 'Microsoft Office Suite',
        proficiency: 'Executive Reporting',
        application: 'Forensic findings reports, audit committee presentations, and technical memos.',
      },
    ],
  },
];

export const QUALIFICATIONS: QualificationItem[] = [
  {
    id: 'q1',
    type: 'Education',
    tone: 'cobalt',
    title: 'Chartered Accountant — Partly Qualified (CA-CC)',
    institution: 'Institute of Chartered Accountants of Bangladesh (ICAB)',
    credentialDetail: 'Professional Level',
    highlight: 'Completed articleship & pursuing remaining professional charter qualification',
  },
  {
    id: 'q2',
    type: 'Education',
    tone: 'emerald',
    title: 'BBA in Accounting & Information System (AIS)',
    institution: 'United International University (UIU)',
    credentialDetail: 'CGPA 3.68 out of 4.00',
    highlight: 'Awarded 9 academic scholarships based on trimester-wise academic performance',
  },
  {
    id: 'q3',
    type: 'Certification',
    tone: 'teal',
    title: 'Certified ProAdvisor — QuickBooks Online & Xero',
    institution: 'Intuit QuickBooks & Xero',
    credentialDetail: 'Dual Cloud Accounting Certification',
    highlight: 'Recognized specialist in cloud ledger setup, reconciliation, and reporting',
  },
  {
    id: 'q4',
    type: 'Certification',
    tone: 'amber',
    title: 'Data Analytics Workshop (Tableau & Power BI)',
    institution: 'BCET — Brit College of Engineering & Technology, UK',
    credentialDetail: '3-Day Intensive Certificate of Completion',
    highlight: 'Applied business intelligence & visual analytics for financial decision-making',
  },
  {
    id: 'q5',
    type: 'Certification',
    tone: 'emerald',
    title: 'Applied Accounting Training (Practical Work-Based)',
    institution: 'Abacus Academy (a Concern of Abacus Associates)',
    credentialDetail: '3-Month Intensive Program',
    highlight: 'Hands-on execution across QuickBooks Online, Xero, Wave & MS Excel',
  },
  {
    id: 'q6',
    type: 'Achievement',
    tone: 'amber',
    title: '9 Trimester Academic Merit Scholarships',
    institution: 'United International University',
    credentialDetail: 'Consistent Academic Distinction',
    highlight: 'Sustained top-tier academic standing throughout undergraduate AIS studies',
  },
];

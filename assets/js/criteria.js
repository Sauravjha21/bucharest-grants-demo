// Scoring grid for the demo call. Shared by evaluation.html and evaluate.html.
// type "options": evaluator picks one option. type "formula": points computed from inputs.
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const round2 = v => Math.round(v * 100) / 100;

const GRID = [
  {
    id: 'A', name: 'Contribution to programme objectives', short: 'Contribution', max: 25, color: '#1d4f91',
    intro: 'Does the project advance the region’s smart specialisation strategy and create quality jobs?',
    items: [
      { id: '1.1', title: 'Innovation domain', max: 10, reject: true, source: 'Application form · Section 3, Annex 5',
        hint: 'Check the project’s main CAEN class against the list of eligible smart specialisation domains.',
        options: [
          { label: 'High-tech manufacturing in a priority domain', pts: 10 },
          { label: 'Knowledge-intensive high-tech services', pts: 8 },
          { label: 'Medium-high-tech manufacturing', pts: 6 },
          { label: 'Other knowledge-intensive services', pts: 4 },
          { label: 'Outside the eligible domains', pts: 0 },
        ] },
      { id: '1.2', title: 'New jobs created and kept for 3 years', max: 10, source: 'Application form · Indicators',
        hint: 'Difference between baseline and target average headcount, maintained over the monitoring period.',
        options: [
          { label: '3 or more new jobs', pts: 10 },
          { label: '2 new jobs', pts: 5 },
          { label: '0 or 1 new job', pts: 0 },
        ] },
      { id: '1.3', title: 'Degree of novelty', max: 5, source: 'Business plan · Section 2',
        hint: 'How new is the product, service or process the project introduces?',
        options: [
          { label: 'New to the market (EU or global)', pts: 5 },
          { label: 'New to Romania', pts: 3 },
          { label: 'New to the company only', pts: 1 },
        ] },
    ],
  },
  {
    id: 'B', name: 'Quality, maturity and financial health', short: 'Quality & finances', max: 51, color: '#1d4f91',
    intro: 'Is the project well prepared, is the technology mature, and can the company carry it?',
    items: [
      { id: '2.1', title: 'All required annexes submitted and complete', max: 2, reject: true, source: 'Attached documents list',
        hint: 'An annex submitted blank or incomplete counts as not submitted.',
        options: [ { label: 'Yes, all complete', pts: 2 }, { label: 'No', pts: 0 } ] },
      { id: '2.2', title: 'Market demand and competitive advantage', max: 10, source: 'Business plan · Section 4',
        hint: 'Look for evidence: letters of intent, market data, competitor comparison.',
        options: [
          { label: 'Fully demonstrated with evidence', pts: 10 },
          { label: 'Partly demonstrated', pts: 6 },
          { label: 'Stated without evidence', pts: 2 },
          { label: 'Not addressed', pts: 0 },
        ] },
      { id: '2.3', title: 'Technology readiness level (TRL)', max: 6, source: 'Application form · Section 3.4',
        hint: 'TRL claimed must be backed by test reports or a prototype description.',
        options: [
          { label: 'TRL 7 or higher', pts: 6 },
          { label: 'TRL 6', pts: 4 },
          { label: 'TRL 5', pts: 3 },
          { label: 'TRL 4', pts: 1 },
        ] },
      { id: '2.4', title: 'Grant compared with turnover', max: 10, type: 'formula', source: 'Budget · Financial statements (ANAF)',
        hint: 'Ratio between the grant requested and last year’s turnover.',
        formula: 'r = Grant ÷ Turnover',
        bands: [ { label: 'r ≤ 0.5', pts: '10' }, { label: '0.5 < r < 3', pts: '12 − 4 × r' }, { label: 'r ≥ 3', pts: '0' } ],
        inputs: [ { key: 'grant', label: 'Grant requested (€)' }, { key: 'turnover', label: 'Turnover last year (€)' } ],
        calc: v => { const r = v.grant / v.turnover; if (!isFinite(r)) return null; return r <= 0.5 ? 10 : r >= 3 ? 0 : round2(12 - 4 * r); },
        show: v => 'r = ' + (v.grant / v.turnover).toFixed(2) },
      { id: '2.5', title: 'Profitability rate', max: 7, type: 'formula', source: 'Financial statements (ANAF)',
        hint: 'Net profit as a percentage of turnover, last closed fiscal year.',
        formula: 'RP% = Net profit ÷ Turnover × 100',
        bands: [ { label: 'RP% ≤ 0', pts: '0' }, { label: '0 < RP% < 6', pts: '1.1667 × RP%' }, { label: 'RP% ≥ 6', pts: '7' } ],
        inputs: [ { key: 'profit', label: 'Net profit (€)' }, { key: 'turnover', label: 'Turnover (€)' } ],
        calc: v => { const rp = v.profit / v.turnover * 100; if (!isFinite(rp)) return null; return rp <= 0 ? 0 : rp >= 6 ? 7 : round2(1.1667 * rp); },
        show: v => 'RP% = ' + (v.profit / v.turnover * 100).toFixed(2) },
      { id: '2.6', title: 'General solvency ratio', max: 7, type: 'formula', source: 'Financial statements (ANAF)',
        hint: 'Total assets divided by total liabilities.',
        formula: 'RSG = Total assets ÷ Total liabilities',
        bands: [ { label: 'RSG < 1', pts: '0' }, { label: '1 ≤ RSG < 2', pts: '6.93 × RSG − 6.86' }, { label: 'RSG ≥ 2', pts: '7' } ],
        inputs: [ { key: 'assets', label: 'Total assets (€)' }, { key: 'debts', label: 'Total liabilities (€)' } ],
        calc: v => { const r = v.assets / v.debts; if (!isFinite(r)) return null; return r < 1 ? 0 : r >= 2 ? 7 : round2(clamp(6.93 * r - 6.86, 0, 7)); },
        show: v => 'RSG = ' + (v.assets / v.debts).toFixed(2) },
      { id: '2.7', title: 'Company age at submission', max: 6, source: 'Trade register certificate',
        options: [
          { label: 'Founded before 1 Jan 2021', pts: 6 },
          { label: 'Founded before 1 Jan 2022', pts: 5 },
          { label: 'Founded before 1 Jan 2023', pts: 4 },
          { label: 'Founded before 1 Jan 2024', pts: 2 },
          { label: 'Founded later', pts: 0 },
        ] },
      { id: '2.8', title: 'Turnover growth, last 2 fiscal years', max: 3, source: 'Financial statements (ANAF)',
        options: [
          { label: 'Growth in both years', pts: 3 },
          { label: 'Growth in one year', pts: 1.5 },
          { label: 'No growth', pts: 0 },
        ] },
    ],
  },
  {
    id: 'C', name: 'Budget and cash flow', short: 'Budget', max: 16, color: '#1d4f91',
    intro: 'Are costs eligible, justified and affordable over the life of the project?',
    items: [
      { id: '3.1', title: 'Costs correctly classified, caps respected', max: 4, source: 'Annex 9 · Budget',
        hint: 'Check each cost line against eligible categories and caps (e.g. indirect costs ≤ 7%).',
        options: [ { label: 'Yes, no corrections', pts: 4 }, { label: 'Minor corrections needed', pts: 2 }, { label: 'Major corrections needed', pts: 0 } ] },
      { id: '3.2', title: 'Costs backed by quotes or catalogues', max: 2, source: 'Annex 17 · Price offers',
        options: [ { label: 'All major items backed', pts: 2 }, { label: 'Partly backed', pts: 1 }, { label: 'Not backed', pts: 0 } ] },
      { id: '3.3', title: 'Cumulative net cash flow over 3 years', max: 5, source: 'Business plan · Financial projections',
        options: [ { label: 'Positive throughout', pts: 5 }, { label: 'Negative at any point', pts: 0 } ] },
      { id: '3.4', title: 'Change in eligible value after evaluation', max: 5, source: 'Evaluator corrections',
        options: [ { label: 'Unchanged', pts: 5 }, { label: 'Changed by 10% or less', pts: 3 }, { label: 'Changed by more than 10%', pts: 0 } ] },
    ],
  },
  {
    id: 'D', name: 'Horizontal principles', short: 'Horizontal', max: 8, color: '#1d4f91',
    intro: 'Does the project respect equal opportunities and sustainable development, and work with research partners?',
    items: [
      { id: '4.1', title: 'Equal opportunities and accessibility', max: 3, source: 'Application form · Section 6',
        options: [ { label: 'Concrete, measurable measures', pts: 3 }, { label: 'General commitment only', pts: 1 }, { label: 'Not addressed', pts: 0 } ] },
      { id: '4.2', title: 'Green and sustainable development measures', max: 3, source: 'Application form · Section 6, DNSH',
        options: [ { label: 'Concrete, measurable measures', pts: 3 }, { label: 'General commitment only', pts: 1 }, { label: 'Not addressed', pts: 0 } ] },
      { id: '4.3', title: 'Collaboration with a research organisation', max: 2, source: 'Partnership documents',
        options: [ { label: 'Signed agreement', pts: 2 }, { label: 'Letter of intent', pts: 1 }, { label: 'None', pts: 0 } ] },
    ],
  },
];

const THRESHOLD = 50;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

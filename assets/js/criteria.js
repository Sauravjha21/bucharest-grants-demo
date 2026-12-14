// Scoring grid for the sample SME digitalisation call. Shared by evaluation.html and evaluate.html.
// type "options": evaluator picks one option. type "formula": points computed from inputs.
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const round2 = v => Math.round(v * 100) / 100;
const C = '#1d4f91';

const GRID = [
  {
    id: 'A', name: 'Digital maturity and need', short: 'Digital need', max: 20, color: C,
    intro: 'Does the company understand where it stands digitally, and will the project move it forward?',
    items: [
      { id: '1.1', title: 'Progress in digital maturity', max: 10, reject: true, source: 'Digital maturity assessment report (DMA)',
        hint: 'Compare the maturity level in the assessment with the level the project targets at the end.',
        options: [
          { label: 'Moves up 2 or more maturity levels', pts: 10 },
          { label: 'Moves up 1 maturity level', pts: 6 },
          { label: 'No change in maturity level', pts: 0 },
        ] },
      { id: '1.2', title: 'Clear link between problem, solution and results', max: 10, source: 'Application form · Section 2, Digital transformation plan',
        hint: 'The plan should name a business problem, show how the technology solves it and set results to measure.',
        options: [
          { label: 'Clear and consistent throughout', pts: 10 },
          { label: 'Partly consistent', pts: 5 },
          { label: 'Weak or missing', pts: 0 },
        ] },
    ],
  },
  {
    id: 'B', name: 'Quality of the digital solution', short: 'Solution', max: 35, color: C,
    intro: 'Is the solution well chosen, well planned and safe, and will staff be able to use it?',
    items: [
      { id: '2.1', title: 'Advanced digital technologies used', max: 10, reject: true, source: 'Digital transformation plan · Annex 3 List of investments',
        hint: 'For example ERP, CRM, e-commerce, cloud services, process automation (RPA), IoT, data analytics or AI. Integrated systems count once each.',
        options: [
          { label: '3 or more technologies, integrated with each other', pts: 10 },
          { label: '2 technologies', pts: 7 },
          { label: '1 technology', pts: 4 },
          { label: 'Only basic hardware or office software', pts: 0 },
        ] },
      { id: '2.2', title: 'Implementation plan', max: 8, source: 'Digital transformation plan · Section 4',
        hint: 'Look for milestones, a named integrator or supplier, data migration and a go-live date within 24 months.',
        options: [
          { label: 'Detailed, with milestones and supplier chosen', pts: 8 },
          { label: 'Outline only, milestones unclear', pts: 4 },
          { label: 'No usable plan', pts: 0 },
        ] },
      { id: '2.3', title: 'Cybersecurity and data protection', max: 5, source: 'Digital transformation plan · Section 5',
        options: [
          { label: 'Documented measures (backups, access control, GDPR)', pts: 5 },
          { label: 'Some measures mentioned', pts: 3 },
          { label: 'Not addressed', pts: 0 },
        ] },
      { id: '2.4', title: 'Digital skills training for staff', max: 6, source: 'Annex 3 · Training plan',
        options: [
          { label: 'Half or more of staff trained', pts: 6 },
          { label: '20% to 49% of staff trained', pts: 3 },
          { label: 'Less than 20% of staff trained', pts: 0 },
        ] },
      { id: '2.5', title: 'Measurable results', max: 6, source: 'Application form · Indicators',
        hint: 'For example order processing time, share of online sales or stock errors, with a starting value and a target.',
        options: [
          { label: 'Starting values and targets for each result', pts: 6 },
          { label: 'Targets without starting values', pts: 3 },
          { label: 'No measurable results', pts: 0 },
        ] },
    ],
  },
  {
    id: 'C', name: 'Financial capacity and budget', short: 'Finances', max: 35, color: C,
    intro: 'Can the company pay its share and carry the project, and are costs justified?',
    items: [
      { id: '3.1', title: 'All required annexes submitted and complete', max: 2, reject: true, source: 'Attached documents list',
        hint: 'An annex submitted blank or incomplete counts as not submitted.',
        options: [ { label: 'Yes, all complete', pts: 2 }, { label: 'No', pts: 0 } ] },
      { id: '3.2', title: 'Grant compared with turnover', max: 10, type: 'formula', source: 'Budget · Financial statements (ANAF)',
        hint: 'Ratio between the grant requested and last year’s turnover.',
        formula: 'r = Grant ÷ Turnover',
        bands: [ { label: 'r ≤ 0.5', pts: '10' }, { label: '0.5 < r < 3', pts: '12 − 4 × r' }, { label: 'r ≥ 3', pts: '0' } ],
        inputs: [ { key: 'grant', label: 'Grant requested (€)' }, { key: 'turnover', label: 'Turnover last year (€)' } ],
        calc: v => { const r = v.grant / v.turnover; if (!isFinite(r)) return null; return r <= 0.5 ? 10 : r >= 3 ? 0 : round2(12 - 4 * r); },
        show: v => 'r = ' + (v.grant / v.turnover).toFixed(2) },
      { id: '3.3', title: 'Profitability rate', max: 6, type: 'formula', source: 'Financial statements (ANAF)',
        hint: 'Net profit as a percentage of turnover, last closed fiscal year.',
        formula: 'RP% = Net profit ÷ Turnover × 100',
        bands: [ { label: 'RP% ≤ 0', pts: '0' }, { label: '0 < RP% < 6', pts: 'RP%' }, { label: 'RP% ≥ 6', pts: '6' } ],
        inputs: [ { key: 'profit', label: 'Net profit (€)' }, { key: 'turnover', label: 'Turnover (€)' } ],
        calc: v => { const rp = v.profit / v.turnover * 100; if (!isFinite(rp)) return null; return rp <= 0 ? 0 : rp >= 6 ? 6 : round2(rp); },
        show: v => 'RP% = ' + (v.profit / v.turnover * 100).toFixed(2) },
      { id: '3.4', title: 'General solvency ratio', max: 6, type: 'formula', source: 'Financial statements (ANAF)',
        hint: 'Total assets divided by total liabilities.',
        formula: 'RSG = Total assets ÷ Total liabilities',
        bands: [ { label: 'RSG < 1', pts: '0' }, { label: '1 ≤ RSG < 2', pts: '6 × (RSG − 1)' }, { label: 'RSG ≥ 2', pts: '6' } ],
        inputs: [ { key: 'assets', label: 'Total assets (€)' }, { key: 'debts', label: 'Total liabilities (€)' } ],
        calc: v => { const r = v.assets / v.debts; if (!isFinite(r)) return null; return r < 1 ? 0 : r >= 2 ? 6 : round2(clamp(6 * (r - 1), 0, 6)); },
        show: v => 'RSG = ' + (v.assets / v.debts).toFixed(2) },
      { id: '3.5', title: 'Costs backed by price offers', max: 5, source: 'Annex 4 · Price offers',
        hint: 'Each major item should have at least 2 comparable offers from unrelated suppliers.',
        options: [ { label: 'All major items backed by 2 or more offers', pts: 5 }, { label: 'Some items backed', pts: 3 }, { label: 'Not backed', pts: 0 } ] },
      { id: '3.6', title: 'Own contribution above the minimum', max: 6, type: 'formula', source: 'Budget',
        hint: 'The applicant must pay at least 10% of eligible costs. A higher share scores more.',
        formula: 'CS% = Own contribution ÷ Eligible costs × 100',
        bands: [ { label: 'CS% = 10', pts: '0' }, { label: '10 < CS% < 30', pts: '0.3 × CS% − 3' }, { label: 'CS% ≥ 30', pts: '6' } ],
        inputs: [ { key: 'own', label: 'Own contribution (€)' }, { key: 'eligible', label: 'Total eligible costs (€)' } ],
        calc: v => { const cs = v.own / v.eligible * 100; if (!isFinite(cs)) return null; return cs <= 10 ? 0 : cs >= 30 ? 6 : round2(0.3 * cs - 3); },
        show: v => 'CS% = ' + (v.own / v.eligible * 100).toFixed(2) },
    ],
  },
  {
    id: 'D', name: 'Sustainability and horizontal principles', short: 'Sustainability', max: 10, color: C,
    intro: 'Will the systems still be used after the project, and does the project respect EU principles?',
    items: [
      { id: '4.1', title: 'Systems kept running for 3 years', max: 4, source: 'Digital transformation plan · Section 6',
        options: [ { label: 'Maintenance contract and a named internal owner', pts: 4 }, { label: 'One of the two', pts: 2 }, { label: 'Neither', pts: 0 } ] },
      { id: '4.2', title: 'Energy-efficient and green IT', max: 3, source: 'Application form · Section 6, DNSH',
        options: [ { label: 'Concrete measures (cloud, efficient equipment, recycling)', pts: 3 }, { label: 'General commitment only', pts: 1 }, { label: 'Not addressed', pts: 0 } ] },
      { id: '4.3', title: 'Equal opportunities and accessibility', max: 3, source: 'Application form · Section 6',
        options: [ { label: 'Concrete measures, for example accessible online services', pts: 3 }, { label: 'General commitment only', pts: 1 }, { label: 'Not addressed', pts: 0 } ] },
    ],
  },
];

const THRESHOLD = 50;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

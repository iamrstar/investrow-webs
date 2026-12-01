// Comprehensive Registry of 27 Indian Financial & Mutual Fund Calculators
// Structured for Programmatic SEO (/calculator/[slug]), Featured Snippets & FAQPage JSON-LD

export const CALCULATOR_CATEGORIES = [
  { id: 'all', label: 'All Calculators' },
  { id: 'mutual-funds', label: 'Mutual Funds & SIP' },
  { id: 'retirement-govt', label: 'Retirement & Govt Schemes' },
  { id: 'tax-salary', label: 'Tax & Salary' },
  { id: 'loans-banking', label: 'Loans & Banking' },
  { id: 'stocks-returns', label: 'Returns & Stocks' },
];

export const CALCULATORS_LIST = [
  {
    slug: 'sip-calculator',
    name: 'SIP Calculator',
    shortName: 'SIP Calculator',
    category: 'mutual-funds',
    categoryLabel: 'Mutual Funds & SIP',
    popular: true,
    more: false,
    defaultRate: '12% p.a. (Equity MF Avg)',
    defaultRateNote: 'Default 12% p.a. reflects historical 10–15 year average returns of diversified Indian equity mutual funds — drag the slider to test 8% to 20%.',
    metaTitle: 'SIP Calculator India 2026 | Calculate Mutual Fund SIP Returns Online | Investrow',
    metaDescription: 'Free online Mutual Fund SIP Calculator with realistic 12% default average equity return. Drag sliders to project total invested amount, estimated wealth gain, and maturity corpus.',
    keywords: 'SIP calculator, mutual fund SIP calculator, systematic investment plan calculator, SIP return calculator India, monthly SIP calculator, Investrow SIP calculator',
    tagline: 'Calculate how much wealth your monthly Systematic Investment Plan (SIP) can generate over time with rupee-cost averaging.',
    whatIs: 'A Systematic Investment Plan (SIP) Calculator estimates the future value of regular monthly investments in mutual funds. Because equity markets fluctuate in the short term, SIPs automatically buy more units when markets dip and fewer units when markets rise — lowering your average purchase cost.',
    howItWorks: [
      'Adjust your Monthly Investment slider (from ₹500 up to ₹5,00,000/month).',
      'Set the Expected Annual Return Rate — pre-filled at 12% p.a. (long-term diversified equity average), or drag to match Debt (7.5%) or Mid-Cap (14–15%).',
      'Select your Investment Time Horizon in years to instantly view Total Invested Capital vs. Compounded Wealth Gain.'
    ],
    formula: 'FV = P × [((1 + r)^n - 1) / r] × (1 + r)',
    formulaExplanation: 'Where P is the monthly SIP investment, r is the periodic monthly rate of return (Annual Return % ÷ 12 ÷ 100), and n is the total number of monthly installments (Years × 12).',
    example: {
      title: 'Example of SIP Wealth Creation',
      summary: 'If you start a monthly SIP of ₹10,000 for 10 years at an average equity mutual fund return of 12% p.a.:',
      points: [
        'Total Invested Capital = ₹10,000 × 120 months = ₹12,00,000 (₹12 Lakh)',
        'Estimated Wealth Gain = ₹11,23,391',
        'Final Maturity Value = ₹23,23,391 (₹23.23 Lakh)'
      ]
    },
    faqs: [
      { q: 'What is the average return to expect in an Equity SIP?', a: 'Historically over 10+ year horizons, diversified Indian large-cap and flexi-cap mutual funds have delivered 11%–13% annualized returns, which is why 12% p.a. is used as the baseline default.' },
      { q: 'Can I modify or pause my SIP anytime?', a: 'Yes. Open-ended mutual fund SIPs are completely flexible. You can increase, decrease, pause, or stop installments at zero penalty.' },
      { q: 'Are SIP calculator figures guaranteed?', a: 'No. Mutual fund investments are subject to market risks. The calculator shows projected mathematical compounding assuming a steady annualized return.' },
      { q: 'What is better: Monthly SIP or Lumpsum?', a: 'For salaried investors with regular monthly income, SIP automates discipline and averages volatility. For one-time windfalls, staggered deployment via STP or lumpsum works well.' }
    ]
  },
  {
    slug: 'lumpsum-calculator',
    name: 'Lumpsum Calculator',
    shortName: 'Lumpsum Calculator',
    category: 'mutual-funds',
    categoryLabel: 'Mutual Funds & SIP',
    popular: true,
    more: false,
    defaultRate: '12% p.a. (Equity MF Avg)',
    defaultRateNote: 'Default 12% p.a. matches long-term diversified equity mutual fund averages. Adjust between 6% (Debt) and 18% (High Growth) using the slider.',
    metaTitle: 'Lumpsum Calculator | One-Time Mutual Fund Return Calculator India | Investrow',
    metaDescription: 'Estimate one-time lumpsum mutual fund maturity value accurately. Default 12% average CAGR with draggable sliders for amount, return rate, and investment tenure.',
    keywords: 'lumpsum calculator, mutual fund lumpsum calculator, one time investment calculator India, lumpsum return calculator',
    tagline: 'Project the compounded future value of a one-time lumpsum investment in equity, hybrid, or debt mutual funds.',
    whatIs: 'A Lumpsum Calculator helps investors compute the maturity value of a single one-time capital deployment (such as an annual bonus, property sale proceeds, or matured FD) invested over multiple years.',
    howItWorks: [
      'Enter or drag the Total One-Time Investment slider (₹5,000 to ₹5 Crore).',
      'Adjust Expected Annual Return % (defaulted at 12% p.a. equity average).',
      'Choose your holding period in years to see exact compounding multiplication.'
    ],
    formula: 'FV = P × (1 + r)^t',
    formulaExplanation: 'Where P is the initial lumpsum principal invested, r is the annual expected rate of return (Annual % ÷ 100), and t is the investment duration in years.',
    example: {
      title: 'Example of Lumpsum Compounding',
      summary: 'Investing ₹5,00,000 once for 10 years at an average return of 12% p.a.:',
      points: [
        'Total Principal Invested = ₹5,00,000',
        'Estimated Wealth Gain = ₹10,52,924',
        'Final Value After 10 Years = ₹15,52,924 (over 3.1× your money)'
      ]
    },
    faqs: [
      { q: 'When should I invest lumpsum instead of SIP?', a: 'When you already have idle cash in a savings account or matured FD, investing lumpsum (or staggering it over 6–12 months via STP into equity) puts all capital to work immediately.' },
      { q: 'What is the Rule of 72 for lumpsum?', a: 'Divide 72 by your annual return rate to know how fast money doubles. At 12% p.a., your money doubles roughly every 6 years (72 ÷ 12 = 6).' },
      { q: 'How are lumpsum mutual fund gains taxed?', a: 'For equity mutual funds (>65% equity), holding >12 months qualifies for 12.5% LTCG (with ₹1.25 Lakh annual exemption). Under 12 months is taxed at 20% STCG.' }
    ]
  },
  {
    slug: 'swp-calculator',
    name: 'SWP Calculator',
    shortName: 'SWP Calculator',
    category: 'mutual-funds',
    categoryLabel: 'Mutual Funds & SIP',
    popular: true,
    more: false,
    defaultRate: '8.5% p.a. (Hybrid / Balanced Avg)',
    defaultRateNote: 'Default 8.5% p.a. reflects typical Balanced Advantage / Conservative Hybrid funds suited for sustainable monthly SWP withdrawals.',
    metaTitle: 'SWP Calculator | Systematic Withdrawal Plan Monthly Income Calculator | Investrow',
    metaDescription: 'Plan monthly retirement cashflow with Investrow SWP Calculator. Pre-filled at realistic 8.5% hybrid mutual fund average return to verify corpus longevity.',
    keywords: 'SWP calculator, systematic withdrawal plan calculator, mutual fund monthly income calculator, SWP retirement calculator India',
    tagline: 'Simulate regular monthly withdrawals from your accumulated corpus while checking remaining portfolio value over time.',
    whatIs: 'A Systematic Withdrawal Plan (SWP) lets you withdraw a fixed rupee amount every month from your mutual fund investment while the remaining balance continues earning returns. It is one of the most tax-efficient alternatives to Bank FD interest.',
    howItWorks: [
      'Set your Total Initial Corpus (e.g., ₹50 Lakh).',
      'Choose your desired Monthly Withdrawal amount (e.g., ₹35,000/month).',
      'Set expected portfolio return (default 8.5% p.a. for hybrid funds) and duration to verify whether your corpus grows or sustains.'
    ],
    formula: 'Balance(m) = [Balance(m-1) × (1 + r_monthly)] - Withdrawal',
    formulaExplanation: 'Every month, remaining capital earns 1/12th of annual return before deducting the monthly withdrawal payout until the end of the selected period.',
    example: {
      title: 'Example of Monthly Cashflow via SWP',
      summary: 'With ₹50,00,000 invested at 8.5% p.a. and withdrawing ₹35,000 every month for 15 years:',
      points: [
        'Total Cash Withdrawn Over 15 Years = ₹63,00,000',
        'Final Remaining Portfolio Value ≈ ₹51,78,000',
        'Even after withdrawing ₹63 Lakh, your original ₹50 Lakh principal stays preserved!'
      ]
    },
    faqs: [
      { q: 'Why is SWP more tax-efficient than Bank FD interest?', a: 'In an FD, 100% of interest is taxed at your slab rate every year. In SWP, each payout contains mostly principal + small capital gain, so you only pay capital gains tax on the profit component.' },
      { q: 'What is a safe monthly SWP withdrawal rate?', a: 'Withdrawing 6% to 8% annually (0.5%–0.65% per month) from a balanced mutual fund typically allows your corpus to survive inflation for 25–30+ years.' },
      { q: 'What happens if my withdrawal rate is higher than return rate?', a: 'The principal will gradually deplete over time; the calculator shows the exact final balance (or month when corpus hits zero).' }
    ]
  },
  {
    slug: 'mutual-fund-returns-calculator',
    name: 'Mutual Fund Returns Calculator',
    shortName: 'MF Returns Calculator',
    category: 'mutual-funds',
    categoryLabel: 'Mutual Funds & SIP',
    popular: true,
    more: false,
    defaultRate: '12% p.a. (Category Presets)',
    defaultRateNote: 'Pre-configured with quick category averages: Large Cap (11.5%), Flexi Cap (13%), Mid Cap (15%), Balanced Advantage (10%), and Debt (7.5%).',
    metaTitle: 'Mutual Fund Returns Calculator | SIP & Lumpsum Category Estimator | Investrow',
    metaDescription: 'Compare Mutual Fund returns across Large Cap, Flexi Cap, Mid Cap, Hybrid, and Debt funds for both SIP and Lumpsum modes.',
    keywords: 'mutual fund returns calculator, mutual fund calculator India, flexi cap return calculator, mid cap SIP calculator',
    tagline: 'Calculate returns for both SIP and Lumpsum across major SEBI mutual fund categories with one click.',
    whatIs: 'The Mutual Fund Returns Calculator allows you to benchmark how different mutual fund categories (Large Cap, Flexi Cap, Mid Cap, Hybrid, and Debt) compound wealth across SIP or one-time lumpsum modes.',
    howItWorks: [
      'Toggle between Monthly SIP or One-Time Lumpsum investment.',
      'Pick a Mutual Fund Category preset (or drag the Expected Return slider manually).',
      'Inspect total invested amount, wealth gained, absolute %, and maturity value.'
    ],
    formula: 'SIP: P × [((1+r)^n - 1)/r] × (1+r)  |  Lumpsum: P × (1+r)^t',
    formulaExplanation: 'Automatically applies monthly compounding annuity math for SIPs and annual CAGR compounding for one-time investments.',
    example: {
      title: 'Example Across Fund Categories (₹15,000/mo SIP for 12 Years)',
      summary: 'Comparing category averages on ₹21.60 Lakh total investment:',
      points: [
        'Hybrid / BAF (10% p.a.): ₹41.48 Lakh',
        'Large Cap (11.5% p.a.): ₹46.15 Lakh',
        'Flexi Cap (13% p.a.): ₹51.49 Lakh'
      ]
    },
    faqs: [
      { q: 'Which mutual fund category is best for 3–5 years vs 7+ years?', a: 'For 3–5 years, Balanced Advantage or Hybrid funds offer smoother rides. For 7+ years, Flexi-Cap and Mid-Cap equity schemes historically beat inflation comfortably.' },
      { q: 'What is the difference between Absolute Return and CAGR?', a: 'Absolute return measures total % profit regardless of time. CAGR annualizes the return per year so different tenures can be compared fairly.' }
    ]
  },
  {
    slug: 'ssy-calculator',
    name: 'Sukanya Samriddhi Yojana (SSY) Calculator',
    shortName: 'SSY Calculator',
    category: 'retirement-govt',
    categoryLabel: 'Retirement & Govt Schemes',
    popular: true,
    more: false,
    defaultRate: '8.2% p.a. (Official Govt Rate)',
    defaultRateNote: 'Pre-filled at 8.2% p.a. (current Govt of India SSY interest rate). Deposits run for 15 years; account matures at Year 21 with EEE tax-free status.',
    metaTitle: 'Sukanya Samriddhi Yojana Calculator (SSY) 2026 | 8.2% Interest | Investrow',
    metaDescription: 'Official Sukanya Samriddhi Yojana (SSY) Calculator at 8.2% Government interest rate. Calculate 21-year tax-free maturity corpus for your daughter education & marriage.',
    keywords: 'Sukanya Samriddhi Yojana calculator, SSY calculator, SSY 8.2 interest calculator, girl child investment calculator India',
    tagline: 'Plan your daughter’s higher education and future milestones with EEE tax-free Government compounding.',
    whatIs: 'Sukanya Samriddhi Yojana (SSY) is a Government of India small-savings scheme exclusively for a girl child below age 10. It enjoys EEE (Exempt-Exempt-Exempt) tax status under Section 80C: contributions up to ₹1.5 Lakh/year are deductible, annual interest is tax-free, and maturity proceeds at Year 21 are 100% tax-free.',
    howItWorks: [
      'Set Annual Investment (between ₹250 and ₹1,50,000 per financial year).',
      'Choose the Girl Child’s Current Age (0 to 10 years) and Start Year.',
      'Interest Rate defaults to 8.2% p.a. (can be adjusted via slider to test rate revisions). Remember: you deposit only for the first 15 years, while interest continues compounding for all 21 years!'
    ],
    formula: 'Deposits: Years 1–15 | Compounding: Years 1–21 at A = P(1 + r)^t',
    formulaExplanation: 'Yearly contributions earn annual compound interest for 15 years; from Year 16 to Year 21, zero fresh deposit is required while the accumulated balance continues compounding at the SSY rate.',
    example: {
      title: 'Example of SSY Maturity Power',
      summary: 'Investing ₹1,50,000 every year for 15 years at 8.2% p.a. (total 21-year tenure):',
      points: [
        'Total Deposit Over 15 Years = ₹22,50,000',
        'Total Tax-Free Interest Earned = ₹46,77,578',
        'Final Maturity Value at Year 21 = ₹69,27,578 (approx. ₹69.28 Lakh)'
      ]
    },
    faqs: [
      { q: 'Is Sukanya Samriddhi maturity completely tax-free?', a: 'Yes, SSY comes under the Exempt-Exempt-Exempt (EEE) category. Contribution up to ₹1.5L qualifies under Old Regime Section 80C, and both interest and maturity are 100% tax-free.' },
      { q: 'Can partial withdrawal be made for higher education?', a: 'Yes, up to 50% of the balance standing at the end of the preceding financial year can be withdrawn once the girl child reaches age 18 or passes 10th standard.' },
      { q: 'Should I use SSY alone or combine with Equity Mutual Funds?', a: 'SSY offers guaranteed 8.2% sovereign safety, while pairing it with an Equity Mutual Fund SIP (targeting 12%+ over 15 years) protects your daughter’s foreign/higher education goal from 8–10% education inflation.' }
    ]
  },
  {
    slug: 'income-tax-calculator',
    name: 'Income Tax Calculator',
    shortName: 'Income Tax Calculator',
    category: 'tax-salary',
    categoryLabel: 'Tax & Salary',
    popular: true,
    more: false,
    defaultRate: 'FY 2025-26 / AY 2026-27 Slabs',
    defaultRateNote: 'Automatically compares the latest New Tax Regime (₹75,000 Standard Deduction + ₹12L rebate) vs Old Tax Regime (80C, 80D, HRA, NPS 80CCD1B).',
    metaTitle: 'Income Tax Calculator India FY 2025-26 & FY 2026-27 | New vs Old Regime | Investrow',
    metaDescription: 'Compare New vs Old Tax Regime instantly for FY 2025-26 / AY 2026-27. Includes ₹75,000 standard deduction, Section 87A ₹12L rebate, ELSS 80C, 80D & NPS 80CCD(1B).',
    keywords: 'income tax calculator India, new vs old tax regime calculator, FY 2025-26 tax calculator, section 87A rebate 12 lakh calculator',
    tagline: 'Compare your exact tax liability under New vs Old Income Tax Regimes and spot hidden ELSS & NPS tax savings.',
    whatIs: 'An Income Tax Calculator computes your payable tax including 4% Health & Education Cess under both the default New Tax Regime (with enhanced slabs & ₹75,000 standard deduction) and the Old Tax Regime (allowing Section 80C ELSS, 80D health insurance, HRA, and NPS deductions).',
    howItWorks: [
      'Enter or slide your Gross Annual Income (Salary + Other Income).',
      'Select Age Category (Below 60, Senior 60–80, Super Senior 80+).',
      'Adjust deductions claimed under 80C (ELSS/PPF/EPF up to ₹1.5L), 80D Medical Insurance, HRA/Home Loan Interest, and NPS 80CCD(1B) to see which regime saves you more money.'
    ],
    formula: 'Taxable Income = Gross Income - Eligible Deductions; Payable Tax = Slab Tax - Sec 87A Rebate + 4% Cess',
    formulaExplanation: 'Under New Regime (FY 2025-26), salaried employees receive ₹75,000 standard deduction and full Section 87A tax rebate if net taxable income is ≤ ₹12,00,000 (making up to ₹12.75L salary effectively zero-tax).',
    example: {
      title: 'Example Tax Comparison (₹15,00,000 Gross Salary)',
      summary: 'Comparing New vs Old Regime with ₹1,50,000 80C + ₹25,000 80D + ₹1,00,000 HRA:',
      points: [
        'New Regime (Standard Deduction ₹75,000): Net Taxable ₹14.25L -> Total Tax incl. Cess = ₹97,500',
        'Old Regime (Total Deductions ₹3.25L incl. ₹50k Std Ded): Net Taxable ₹11.75L -> Total Tax = ₹1,71,600',
        'Result: New Regime saves ₹74,100 in tax!'
      ]
    },
    faqs: [
      { q: 'Up to what salary is income tax zero in New Tax Regime FY 2025-26?', a: 'With the ₹75,000 standard deduction and enhanced Section 87A rebate up to ₹12,00,000 taxable income, salaried individuals earning up to ₹12,75,000 pay ₹0 income tax.' },
      { q: 'Does Employer NPS contribution (80CCD(2)) save tax even under New Regime?', a: 'Yes! Up to 14% of Basic+DA contributed by your employer to NPS Tier 1 under Section 80CCD(2) is tax-deductible even inside the New Tax Regime.' }
    ]
  },
  {
    slug: 'ppf-calculator',
    name: 'PPF Calculator',
    shortName: 'PPF Calculator',
    category: 'retirement-govt',
    categoryLabel: 'Retirement & Govt Schemes',
    popular: true,
    more: false,
    defaultRate: '7.1% p.a. (Official Govt Rate)',
    defaultRateNote: 'Default 7.1% p.a. is the official Govt of India Public Provident Fund interest rate. You can drag the slider from 6% to 9% to test rate scenarios.',
    metaTitle: 'PPF Calculator 2026 | Public Provident Fund 7.1% Maturity Calculator | Investrow',
    metaDescription: 'Calculate 15-year to 30-year Public Provident Fund (PPF) tax-free maturity corpus at current 7.1% Government rate with draggable annual deposit sliders.',
    keywords: 'PPF calculator, public provident fund calculator, PPF 7.1 interest calculator, 15 year PPF maturity calculator',
    tagline: 'Compute your 15-year (or extended 20–30 year) tax-free Public Provident Fund corpus at 7.1% p.a.',
    whatIs: 'The Public Provident Fund (PPF) is a sovereign-backed 15-year long-term savings instrument with EEE tax exemption. Annual investments from ₹500 to ₹1,50,000 compound annually and remain tax-free at maturity.',
    howItWorks: [
      'Adjust Yearly Investment amount (₹500 to ₹1,50,000/year).',
      'Select Tenure (15 years minimum statutory lock-in, extendable in blocks of 5 years up to 30+ years).',
      'Interest Rate is set to 7.1% p.a. by default.'
    ],
    formula: 'F = P × [({(1 + i)^n} - 1) / i] × (1 + i)',
    formulaExplanation: 'Assumes investment deposited before the 5th of April each financial year so full annual compound interest applies across all 12 months.',
    example: {
      title: 'Example of 15-Year PPF Deposit',
      summary: 'Depositing the maximum ₹1,50,000/year for 15 years at 7.1% p.a.:',
      points: [
        'Total Amount Invested = ₹22,50,000',
        'Total Tax-Free Interest = ₹18,18,209',
        'Maturity Corpus = ₹40,68,209 (₹40.68 Lakh)'
      ]
    },
    faqs: [
      { q: 'When should I deposit into PPF to earn maximum interest?', a: 'Deposit before the 5th of the month (and ideally before April 5 for the whole year), as PPF interest is calculated on the lowest balance between the 5th and last day of every month.' },
      { q: 'Can PPF beat inflation over 15 years compared to ELSS?', a: 'PPF at 7.1% slightly beats 6% inflation, whereas ELSS mutual funds (also eligible under Old Regime 80C) have historically averaged ~12%+ over 15 years with a 3-year lock-in.' }
    ]
  },
  {
    slug: 'epf-calculator',
    name: 'EPF Calculator',
    shortName: 'EPF Calculator',
    category: 'retirement-govt',
    categoryLabel: 'Retirement & Govt Schemes',
    popular: true,
    more: false,
    defaultRate: '8.25% p.a. (Official EPFO Rate)',
    defaultRateNote: 'Default 8.25% p.a. is the official EPFO declared annual interest rate, factoring in 12% employee + 3.67% employer EPF contribution & annual salary growth.',
    metaTitle: 'EPF Calculator | Employees Provident Fund Corpus Estimator (8.25%) | Investrow',
    metaDescription: 'Accurate EPF Calculator using 8.25% EPFO rate. Includes Basic+DA salary growth, 12% employee + 3.67% employer split, and retirement corpus at 58.',
    keywords: 'EPF calculator, PF calculator India, employees provident fund calculator, EPFO 8.25 interest calculator',
    tagline: 'Project your Provident Fund retirement balance with annual salary increments and EPFO compounding.',
    whatIs: 'The Employees’ Provident Fund (EPF) is a mandatory retirement savings scheme for salaried employees in India. Each month, 12% of Basic + DA is contributed by the employee, and out of the employer’s 12% share, 3.67% goes to EPF while 8.33% goes to EPS (capped at ₹1,250/month on ₹15,000 wage ceiling).',
    howItWorks: [
      'Set your Monthly Basic + DA Salary and Current Age.',
      'Adjust Expected Annual Salary Increment % (default 6%) and Retirement Age (default 58).',
      'EPF Interest Rate is set at 8.25% p.a. (official EPFO rate) and can be adjusted anytime.'
    ],
    formula: 'Monthly Accumulation = Employee (12%) + Employer EPF Share (3.67% + excess EPS) + Monthly Interest (8.25% / 12)',
    formulaExplanation: 'Calculates month-by-month compounding on both existing/growing monthly contributions plus yearly salary increments.',
    example: {
      title: 'Example of EPF Retirement Corpus',
      summary: 'A 28-year-old with ₹50,000 Basic+DA salary, 6% annual increment, retiring at 58 at 8.25% p.a.:',
      points: [
        'Total Tenure: 30 Years',
        'Total Combined Contributions ≈ ₹89.26 Lakh',
        'Final EPF Retirement Corpus ≈ ₹2.93 Crore'
      ]
    },
    faqs: [
      { q: 'Why does only 3.67% of employer contribution go into EPF?', a: 'Out of the employer’s 12% contribution, 8.33% is diverted to the Employees’ Pension Scheme (EPS), capped on ₹15,000 salary (max ₹1,250/mo). Any remaining amount flows into your EPF.' },
      { q: 'Is EPF interest taxable?', a: 'EPF interest is completely tax-free up to ₹2,50,000 of employee contribution per financial year.' }
    ]
  },
  {
    slug: 'fd-calculator',
    name: 'FD Calculator',
    shortName: 'FD Calculator',
    category: 'loans-banking',
    categoryLabel: 'Loans & Banking',
    popular: true,
    more: false,
    defaultRate: '7.0% p.a. (Major Bank Avg)',
    defaultRateNote: 'Default 7.0% p.a. represents average Indian bank FD rates (SBI, HDFC, ICICI). Uses standard quarterly compounding applied by Indian banks.',
    metaTitle: 'FD Calculator | Fixed Deposit Maturity & Interest Calculator India | Investrow',
    metaDescription: 'Calculate exact Indian Bank Fixed Deposit (FD) interest and maturity amount using quarterly compounding at default 7.0% p.a. average rate.',
    keywords: 'FD calculator, fixed deposit calculator India, bank FD interest calculator, SBI HDFC FD calculator',
    tagline: 'Check exact Fixed Deposit maturity value and interest earned using Indian banking quarterly compounding.',
    whatIs: 'A Fixed Deposit (FD) Calculator tells you the maturity value and interest payable on a bank or corporate term deposit. Most Indian banks compound FD interest on a quarterly basis.',
    howItWorks: [
      'Select your Fixed Deposit Principal Amount (₹5,000 to ₹1 Crore).',
      'Set the Interest Rate — defaults to 7.0% p.a. (standard 1–5 yr bank FD average; Senior Citizens typically earn +0.50%).',
      'Select Tenure in Years to inspect Principal vs Interest Earned.'
    ],
    formula: 'A = P × (1 + r / 4)^(4 × t)',
    formulaExplanation: 'Standard quarterly compounding formula used by scheduled commercial banks in India (compounded 4 times per year).',
    example: {
      title: 'Example of Quarterly Compounded FD',
      summary: 'Depositing ₹5,00,000 for 5 years at 7.0% p.a. quarterly compounded:',
      points: [
        'Total Principal Invested = ₹5,00,000',
        'Total Interest Earned = ₹2,07,389',
        'Maturity Amount = ₹7,07,389'
      ]
    },
    faqs: [
      { q: 'Are Fixed Deposit returns taxable?', a: 'Yes, FD interest is added to your annual income and taxed at your marginal income tax slab (up to 30% + cess). In contrast, Equity/Arbitrage/Hybrid mutual funds enjoy lower capital gains taxation upon redemption.' },
      { q: 'When do banks deduct TDS on FD?', a: 'TDS at 10% applies if total FD interest exceeds ₹40,000 in a financial year (₹50,000 for senior citizens) — subject to updated Budget limits.' }
    ]
  },
  {
    slug: 'rd-calculator',
    name: 'RD Calculator',
    shortName: 'RD Calculator',
    category: 'loans-banking',
    categoryLabel: 'Loans & Banking',
    popular: true,
    more: false,
    defaultRate: '6.75% p.a. (Major Bank Avg)',
    defaultRateNote: 'Default 6.75% p.a. reflects typical Indian scheduled bank Recurring Deposit rates using standard quarterly compounding.',
    metaTitle: 'RD Calculator | Recurring Deposit Maturity Calculator India | Investrow',
    metaDescription: 'Free Recurring Deposit (RD) Calculator with quarterly compounding and 6.75% default bank rate. Compare RD vs Mutual Fund SIP wealth over 1 to 10 years.',
    keywords: 'RD calculator, recurring deposit calculator, post office RD calculator, bank RD interest calculator India',
    tagline: 'Calculate the maturity proceeds of monthly Recurring Deposits with Indian bank quarterly compounding.',
    whatIs: 'A Recurring Deposit (RD) allows you to deposit a fixed sum every month into a bank or post office account for a fixed tenure and earn guaranteed quarterly compounded interest.',
    howItWorks: [
      'Adjust your Monthly RD Deposit amount (₹500 to ₹2,00,000/mo).',
      'Set the Interest Rate (default 6.75% p.a. bank average) and Tenure (1 to 10 years).',
      'Compare total principal deposited vs guaranteed interest earned.'
    ],
    formula: 'M = Σ R × (1 + i / 4)^(4 × (months_left / 12))',
    formulaExplanation: 'Each monthly installment R compounds quarterly for the exact number of quarters/months remaining until maturity.',
    example: {
      title: 'Example of 5-Year Monthly RD',
      summary: 'Depositing ₹10,000 every month for 5 years at 6.75% p.a.:',
      points: [
        'Total Principal Deposited = ₹6,00,000',
        'Interest Earned = ₹1,15,431',
        'Maturity Value = ₹7,15,431'
      ]
    },
    faqs: [
      { q: 'How does an RD compare with a Mutual Fund SIP?', a: 'An RD offers fixed ~6.75% interest (fully taxable at slab rate), making it good for short 1–2 year certainty. For 5+ year wealth creation, an Equity SIP averaging 12% has historically generated significantly higher post-tax wealth.' },
      { q: 'Can I close an RD prematurely?', a: 'Most banks allow premature withdrawal with a 0.5% to 1% interest penalty on the applicable rate for the period held.' }
    ]
  },
  {
    slug: 'emi-calculator',
    name: 'EMI Calculator',
    shortName: 'EMI Calculator',
    category: 'loans-banking',
    categoryLabel: 'Loans & Banking',
    popular: true,
    more: false,
    defaultRate: '8.75% p.a. (Home Loan Avg)',
    defaultRateNote: 'Default 8.75% p.a. reflects prevailing Indian Home Loan averages. Quick presets included for Home (8.75%), Car (9.2%), and Personal Loans (11.5%).',
    metaTitle: 'EMI Calculator | Home, Car & Personal Loan EMI Calculator | Investrow',
    metaDescription: 'Calculate exact monthly loan EMI, total interest payable, and principal breakup for Home Loans, Car Loans, and Personal Loans.',
    keywords: 'EMI calculator, home loan EMI calculator, car loan EMI calculator, personal loan EMI calculator India',
    tagline: 'Determine your exact monthly loan installment (EMI), total interest burden, and loan payoff schedule.',
    whatIs: 'An Equated Monthly Installment (EMI) Calculator determines the fixed monthly payout required to repay a Home, Car, Education, or Personal loan over a chosen tenure.',
    howItWorks: [
      'Pick a Loan Preset (Home, Car, Personal) or enter custom Loan Amount.',
      'Set the Annual Interest Rate (default 8.75% p.a.) and Loan Tenure in years.',
      'Instantly see Monthly EMI, Total Interest Payable, and Total Repayment Amount.'
    ],
    formula: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]',
    formulaExplanation: 'Where P is loan principal, r is monthly interest rate (Annual Rate ÷ 12 ÷ 100), and n is total monthly installments (Years × 12).',
    example: {
      title: 'Example of Home Loan EMI',
      summary: 'A ₹30,00,000 Home Loan for 20 years at 8.75% p.a.:',
      points: [
        'Monthly EMI = ₹26,511',
        'Total Interest Payable = ₹33,62,704 (more than principal!)',
        'Total Repayment Amount = ₹63,62,704 (Pro tip: A small 10% SIP alongside your loan can recover your entire interest cost!)'
      ]
    },
    faqs: [
      { q: 'How can I recover my Home Loan interest using Mutual Funds?', a: 'By starting an Equity Mutual Fund SIP equal to just 10%–15% of your monthly EMI alongside the loan, long-term compounding often equals or exceeds the total loan interest paid!' },
      { q: 'What reduces EMI faster: lower rate or shorter tenure?', a: 'A shorter tenure dramatically slashes total interest outgo, though it increases monthly EMI slightly. Partial prepayments early in the tenure save maximum interest.' }
    ]
  },
  {
    slug: 'gst-calculator',
    name: 'GST Calculator',
    shortName: 'GST Calculator',
    category: 'tax-salary',
    categoryLabel: 'Tax & Salary',
    popular: true,
    more: false,
    defaultRate: '18% GST Slab (Standard Default)',
    defaultRateNote: 'Default 18% GST covers most financial, IT, and commercial services in India. Switch instantly between 5%, 12%, 18%, 28% and GST Exclusive / Inclusive modes.',
    metaTitle: 'GST Calculator India | Add or Remove GST (5%, 12%, 18%, 28%) | Investrow',
    metaDescription: 'Instant online GST Calculator for India. Calculate CGST + SGST split in both GST Exclusive and GST Inclusive modes across 5%, 12%, 18%, and 28% slabs.',
    keywords: 'GST calculator, GST calculator India, reverse GST calculator, CGST SGST calculator 18 percent',
    tagline: 'Add GST or extract base price from GST-inclusive invoices with instant CGST + SGST split.',
    whatIs: 'A Goods and Services Tax (GST) Calculator accurately computes the pre-tax base amount, tax amount (split equally into CGST and SGST for intra-state or IGST for inter-state billing), and final invoice value.',
    howItWorks: [
      'Toggle between GST Exclusive (Add GST to Base Price) or GST Inclusive (Remove GST from Total Amount).',
      'Enter or slide the Amount.',
      'Click a standard Indian GST slab (5%, 12%, 18%, 28%) or drag to any custom rate.'
    ],
    formula: 'Exclusive GST = Base × (Rate/100)  |  Inclusive GST = Total - [Total / (1 + Rate/100)]',
    formulaExplanation: 'For intra-state supplies, total GST is divided equally: CGST = GST ÷ 2 and SGST = GST ÷ 2.',
    example: {
      title: 'Example of 18% GST Calculation',
      summary: 'On a ₹10,000 service fee at 18% GST (Exclusive):',
      points: [
        'Base Amount = ₹10,000',
        'CGST (9%) = ₹900 | SGST (9%) = ₹900 (Total GST = ₹1,800)',
        'Final Invoice Amount = ₹11,800'
      ]
    },
    faqs: [
      { q: 'How do I calculate GST backward from a GST-inclusive bill?', a: 'Select "GST Inclusive" mode, enter the final bill amount, and pick 18%. The calculator divides the total by 1.18 to isolate the true base price and tax component.' },
      { q: 'Are mutual fund investments subject to GST?', a: 'No GST is charged on your invested principal. Fund management expense ratios include applicable statutory GST on AMC fees.' }
    ]
  },
  {
    slug: 'xirr-calculator',
    name: 'XIRR Calculator',
    shortName: 'XIRR Calculator',
    category: 'stocks-returns',
    categoryLabel: 'Returns & Stocks',
    popular: true,
    more: false,
    defaultRate: 'Live Irregular Cashflow Solver',
    defaultRateNote: 'Uses exact Newton-Raphson iterative IRR calculation across actual investment and redemption dates. Pre-loaded with a realistic 4-entry sample portfolio.',
    metaTitle: 'XIRR Calculator | Extended Internal Rate of Return for Mutual Funds | Investrow',
    metaDescription: 'Calculate exact annualized XIRR on irregular SIPs, top-up lumpsums, and partial withdrawals with dynamic cashflow dates.',
    keywords: 'XIRR calculator, mutual fund XIRR calculator, irregular SIP return calculator, annualized XIRR online',
    tagline: 'Measure your true annualized return across staggered SIPs, top-ups, and partial redemptions with exact dates.',
    whatIs: 'Extended Internal Rate of Return (XIRR) is the single most accurate metric for evaluating mutual fund portfolios when you invest or withdraw irregular amounts on different dates. Unlike CAGR, which assumes a single start and end date, XIRR weights every single rupee by the exact number of days it remained invested.',
    howItWorks: [
      'Enter each Cash Outflow (Investments/SIPs) and Cash Inflow (Redemptions + Current Portfolio Valuation) with dates.',
      'Click "+ Add Transaction" to include more investments or withdrawals.',
      'View exact Net Profit, Total Invested, and Annualized XIRR % immediately.'
    ],
    formula: 'Σ [ CF_i / (1 + XIRR)^((date_i - date_0) / 365) ] = 0',
    formulaExplanation: 'Solves iteratively for the discount rate (XIRR) that sets the Net Present Value (NPV) of all dated cashflows equal to zero.',
    example: {
      title: 'Example of Multi-Tranche XIRR',
      summary: 'Investing ₹50,000 in Jan 2023, ₹1,00,000 in Jan 2024, and holding ₹2,15,000 value by Jan 2026:',
      points: [
        'Total Invested Capital = ₹1,50,000',
        'Current Portfolio Valuation = ₹2,15,000 (Net Profit ₹65,000)',
        'True Annualized XIRR ≈ 15.72% p.a.'
      ]
    },
    faqs: [
      { q: 'Why is XIRR better than CAGR for SIP investors?', a: 'In a SIP, your first installment is invested for 10 years, while your last installment is invested for just 1 month. XIRR accurately accounts for the exact holding period of every single installment.' },
      { q: 'How should I enter Current Portfolio Value in XIRR?', a: 'Enter your latest portfolio valuation as a positive "Withdrawal / Current Value (+)" row dated today, while keeping all investments as "Investment (-)".' }
    ]
  },
  {
    slug: 'cagr-calculator',
    name: 'CAGR Calculator',
    shortName: 'CAGR Calculator',
    category: 'stocks-returns',
    categoryLabel: 'Returns & Stocks',
    popular: false,
    more: true,
    defaultRate: 'Auto-Computed Annualized CAGR',
    defaultRateNote: 'Defaults to Initial ₹1,00,000 growing to ₹3,10,585 over 10 years (= 12.00% CAGR). Drag sliders to measure any asset performance.',
    metaTitle: 'CAGR Calculator | Compound Annual Growth Rate Calculator | Investrow',
    metaDescription: 'Calculate exact Compound Annual Growth Rate (CAGR) for mutual funds, stocks, gold, or real estate between Initial Value, Final Value, and Years.',
    keywords: 'CAGR calculator, compound annual growth rate calculator, mutual fund CAGR calculator, investment return rate calculator',
    tagline: 'Find the true smoothed year-over-year annualized growth rate (CAGR) of any investment.',
    whatIs: 'Compound Annual Growth Rate (CAGR) measures the constant annual rate at which an investment would have grown from its starting balance to its ending balance assuming profits were reinvested every year.',
    howItWorks: [
      'Set Initial Investment Value (e.g., ₹1,00,000).',
      'Set Final / Current Value (e.g., ₹3,10,585).',
      'Choose Duration in Years to reveal exact Annualized CAGR % and Absolute Return %.'
    ],
    formula: 'CAGR = [(Final Value / Initial Value)^(1 / Years) - 1] × 100',
    formulaExplanation: 'Normalizes multi-year growth into a single standardized annual percentage so 3-year, 5-year, and 10-year investments can be compared apples-to-apples.',
    example: {
      title: 'Example of 10-Year Mutual Fund CAGR',
      summary: 'If ₹2,00,000 invested 10 years ago is worth ₹6,21,170 today:',
      points: [
        'Total Absolute Return = 210.59%',
        'Annualized CAGR = (6,21,170 / 2,00,000)^(1/10) - 1 = 12.00% p.a.'
      ]
    },
    faqs: [
      { q: 'What is a good CAGR in Indian Mutual Funds?', a: 'Over 7–10 years, 11%–14% CAGR in diversified equity funds beats inflation comfortably by 5%–8% annually.' },
      { q: 'Can CAGR be negative?', a: 'Yes, if Final Value is less than Initial Value, CAGR reflects the annualized rate of decline.' }
    ]
  },
  {
    slug: 'gratuity-calculator',
    name: 'Gratuity Calculator',
    shortName: 'Gratuity Calculator',
    category: 'tax-salary',
    categoryLabel: 'Tax & Salary',
    popular: false,
    more: true,
    defaultRate: 'Statutory 15/26 Formula',
    defaultRateNote: 'Uses the official Payment of Gratuity Act formula (15 × Last Drawn Basic+DA × Years ÷ 26). Minimum 5 years of continuous service normally applies.',
    metaTitle: 'Gratuity Calculator India 2026 | Payment of Gratuity Act Formula | Investrow',
    metaDescription: 'Calculate exact employee gratuity payout based on last drawn Basic + DA salary and years of service under Indian labour law.',
    keywords: 'gratuity calculator, gratuity formula India, Payment of Gratuity Act calculator, 5 year gratuity calculator',
    tagline: 'Compute your statutory retirement/exit gratuity benefit based on last drawn salary and tenure.',
    whatIs: 'Gratuity is a statutory lump-sum monetary reward paid by employers to employees who complete 5 or more years of continuous service under the Payment of Gratuity Act, 1972.',
    howItWorks: [
      'Enter or drag Monthly Last Drawn Salary (Basic Salary + Dearness Allowance).',
      'Set Total Completed Years of Service (note: >6 months in the final year is rounded up to the next full year).',
      'Instantly view Eligible Gratuity Payout and Tax-Free status (exempt up to ₹20,00,000 under IT Act).'
    ],
    formula: 'Gratuity = (15 × Last Drawn Basic+DA × Years of Service) / 26',
    formulaExplanation: 'Assumes 26 working days in a month and pays 15 days of salary for every completed year of service.',
    example: {
      title: 'Example of 10-Year Gratuity Calculation',
      summary: 'With ₹60,000 monthly Basic + DA and 10 years of service:',
      points: [
        'Gratuity = (15 × 60,000 × 10) / 26',
        'Payable Gratuity Amount = ₹3,46,154 (100% tax-free within ₹20 Lakh statutory limit)'
      ]
    },
    faqs: [
      { q: 'What is the maximum tax-exempt gratuity limit in India?', a: 'Under Section 10(10) of the Income Tax Act, gratuity up to ₹20,00,000 is exempt from income tax for private-sector employees covered under the Gratuity Act.' },
      { q: 'How should I invest a lump-sum gratuity payout?', a: 'Investors approaching retirement often deploy gratuity payouts into Balanced Advantage or Debt-Hybrid mutual funds with an SWP for regular monthly cashflow.' }
    ]
  },
  {
    slug: 'hra-calculator',
    name: 'HRA Calculator',
    shortName: 'HRA Calculator',
    category: 'tax-salary',
    categoryLabel: 'Tax & Salary',
    popular: false,
    more: true,
    defaultRate: 'Sec 10(13A) Tax Exemption',
    defaultRateNote: 'Automatically evaluates all 3 Income Tax Act criteria (Actual HRA, Rent Paid minus 10% Basic, and 50% Metro / 40% Non-Metro limit).',
    metaTitle: 'HRA Calculator | House Rent Allowance Tax Exemption Calculator | Investrow',
    metaDescription: 'Calculate exact taxable vs tax-exempt HRA under Section 10(13A) for Metro (50%) and Non-Metro (40%) cities under the Old Tax Regime.',
    keywords: 'HRA calculator, house rent allowance exemption calculator, section 10 13A calculator India',
    tagline: 'Calculate exact tax-exempt House Rent Allowance (HRA) and taxable HRA balance for Old Regime filers.',
    whatIs: 'House Rent Allowance (HRA) exemption under Section 10(13A) reduces taxable salary for salaried individuals living in rented accommodation and opting for the Old Tax Regime.',
    howItWorks: [
      'Set Annual Basic + DA Salary and Actual Annual HRA Received.',
      'Enter Actual Annual Rent Paid and toggle Metro (Delhi, Mumbai, Kolkata, Chennai) vs Non-Metro City.',
      'The calculator automatically applies the lowest of the 3 statutory conditions.'
    ],
    formula: 'Exempt HRA = Minimum of: (1) Actual HRA, (2) Rent Paid - 10% Basic+DA, (3) 50% Metro / 40% Non-Metro Basic',
    formulaExplanation: 'Whatever portion of Actual HRA exceeds the minimum of these three figures becomes taxable under Salary income.',
    example: {
      title: 'Example of HRA Exemption (Non-Metro e.g. Dhanbad/Ranchi)',
      summary: 'With ₹6,00,000 annual Basic, ₹2,40,000 HRA received, and ₹1,80,000 annual rent paid:',
      points: [
        '1. Actual HRA = ₹2,40,000 | 2. Rent - 10% Basic = ₹1,20,000 | 3. 40% Non-Metro Basic = ₹2,40,000',
        'Exempt HRA (Lowest) = ₹1,20,000',
        'Taxable HRA = ₹1,20,000'
      ]
    },
    faqs: [
      { q: 'Is HRA exemption available in the New Tax Regime?', a: 'No. Section 10(13A) HRA exemption can only be claimed if you file taxes under the Old Tax Regime.' },
      { q: 'Can I claim HRA if paying rent to my parents?', a: 'Yes, provided your parents own the house, you have a valid rent agreement/receipts, transfer rent via bank, and your parents report the rent in their ITR.' }
    ]
  },
  {
    slug: 'nps-calculator',
    name: 'NPS Calculator',
    shortName: 'NPS Calculator',
    category: 'retirement-govt',
    categoryLabel: 'Retirement & Govt Schemes',
    popular: false,
    more: true,
    defaultRate: '10.0% p.a. (Historical Blended Avg)',
    defaultRateNote: 'Default 10.0% p.a. mirrors long-term historical NPS Tier-1 returns blending Equity (E), Corporate Bonds (C), and Govt Securities (G). Adjust from 7% to 14%.',
    metaTitle: 'NPS Calculator | National Pension System Retirement & Pension Estimator | Investrow',
    metaDescription: 'Calculate NPS Tier 1 maturity corpus, 60% tax-free lump sum, and estimated monthly pension at age 60. Pre-filled at 10% historical blended return.',
    keywords: 'NPS calculator, national pension system calculator, NPS tier 1 pension calculator, NPS tax benefit 80CCD',
    tagline: 'Project your National Pension System corpus at age 60, lump sum withdrawal, and monthly lifelong annuity.',
    whatIs: 'The National Pension System (NPS) is a PFRDA-regulated retirement scheme offering market-linked returns across Equity (E), Corporate Debt (C), and G-Secs (G). At age 60, up to 60% of the corpus can be withdrawn tax-free, while at least 40% purchases an annuity for monthly pension.',
    howItWorks: [
      'Set your Monthly NPS Contribution (e.g., ₹5,000 to ₹1,00,000), Current Age, and Retirement Age (60).',
      'Adjust Expected NPS Return (default 10% p.a.), Annuity Allocation % (min 40%), and Annuity Rate (default 6.5%).',
      'View Total Retirement Corpus, Tax-Free Lumpsum Withdrawal, and Monthly Pension.'
    ],
    formula: 'Corpus = Monthly SIP Comp. @ Expected Return; Lumpsum = Corpus × (1 - Annuity%); Monthly Pension = (Corpus × Annuity% × AnnuityRate) / 12',
    formulaExplanation: 'Compounds monthly Tier-1 investments until age 60 and splits the maturity pool between tax-free lump sum and monthly pension annuity.',
    example: {
      title: 'Example of NPS at Age 30 to 60',
      summary: 'Contributing ₹5,000/month from age 30 to 60 (30 years) at 10% return & 40% annuity @ 6.5%:',
      points: [
        'Total Contributed Capital = ₹18,00,000',
        'Total Retirement Corpus at 60 = ₹1,13,96,627 (₹1.14 Cr)',
        '60% Tax-Free Lumpsum = ₹68,37,976 | Estimated Monthly Pension = ₹24,693/mo'
      ]
    },
    faqs: [
      { q: 'What are the extra tax benefits of NPS?', a: 'Under Old Regime, Section 80CCD(1B) gives an exclusive ₹50,000 deduction OVER the ₹1.5 Lakh 80C limit. Under BOTH Old & New Regimes, Corporate NPS under Sec 80CCD(2) offers employer deduction up to 14% of Basic+DA.' },
      { q: 'Investrow is a registered NPS point of presence/facilitator in Jharkhand — how can I open PRAN?', a: 'You can open your e-PRAN completely online or visit our Dhanbad office for Aadhaar-based instant PRAN registration.' }
    ]
  },
  {
    slug: 'nsc-calculator',
    name: 'NSC Calculator',
    shortName: 'NSC Calculator',
    category: 'retirement-govt',
    categoryLabel: 'Retirement & Govt Schemes',
    popular: false,
    more: true,
    defaultRate: '7.7% p.a. (Official Post Office Rate)',
    defaultRateNote: 'Default 7.7% p.a. matches the current Govt of India National Savings Certificate (VIII Issue) interest rate over its statutory 5-year maturity.',
    metaTitle: 'NSC Calculator 2026 | National Savings Certificate 7.7% Interest | Investrow',
    metaDescription: 'Calculate 5-year National Savings Certificate (NSC) maturity value and Section 80C reinvested interest benefit at the official 7.7% Govt rate.',
    keywords: 'NSC calculator, national savings certificate calculator, post office NSC 7.7 interest calculator',
    tagline: 'Calculate guaranteed 5-year Post Office National Savings Certificate (NSC) maturity proceeds.',
    whatIs: 'National Savings Certificate (NSC VIII Issue) is a 5-year fixed-income Government savings bond available at India Post offices. Interest compounds annually and qualifies for Old Regime Section 80C tax deduction during the first 4 years.',
    howItWorks: [
      'Adjust Investment Amount (₹1,000 minimum, no upper ceiling).',
      'Interest Rate defaults to 7.7% p.a. (official Govt rate) and Tenure defaults to the statutory 5-year lock-in.',
      'See Principal Invested vs Compounded Interest at maturity.'
    ],
    formula: 'Maturity = P × (1 + r)^5',
    formulaExplanation: 'Compounded annually (rate r ÷ 100) over the 5-year NSC maturity period and paid out in full at completion.',
    example: {
      title: 'Example of 5-Year NSC Deposit',
      summary: 'Investing ₹1,00,000 in Post Office NSC at 7.7% p.a. for 5 years:',
      points: [
        'Invested Amount = ₹1,00,000',
        'Total Interest Earned = ₹44,903',
        'Maturity Amount = ₹1,44,903'
      ]
    },
    faqs: [
      { q: 'Is NSC interest taxable at maturity?', a: 'While the first 4 years’ accrued interest is deemed reinvested and eligible under Old Regime Section 80C, the 5th-year interest is taxable at your slab rate.' },
      { q: 'Can I compare NSC 5-Year lock-in vs ELSS Mutual Funds?', a: 'ELSS has a shorter 3-year lock-in under Section 80C and historically higher equity returns, while NSC offers fixed sovereign returns.' }
    ]
  },
  {
    slug: 'simple-interest-calculator',
    name: 'Simple Interest Calculator',
    shortName: 'Simple Interest Calculator',
    category: 'loans-banking',
    categoryLabel: 'Loans & Banking',
    popular: false,
    more: true,
    defaultRate: '8.0% p.a. (Standard Baseline)',
    defaultRateNote: 'Default 8.0% p.a. gives a clean baseline for short-term loans, bonds, or non-compounding credit calculations — drag sliders to adjust freely.',
    metaTitle: 'Simple Interest Calculator | Fast Principal & Interest Estimator | Investrow',
    metaDescription: 'Calculate exact Simple Interest (SI) and Total Maturity Amount instantaneously using Principal, Interest Rate %, and Time Period.',
    keywords: 'simple interest calculator, SI calculator online, PNR by 100 calculator',
    tagline: 'Compute straightforward Simple Interest earned or payable without compounding.',
    whatIs: 'Simple Interest calculates interest strictly on the original principal amount over the loan or deposit tenure, without paying interest-on-interest.',
    howItWorks: [
      'Set Principal Amount (₹1,000 to ₹50,00,000).',
      'Adjust Annual Interest Rate % (default 8% p.a.) and Time Period in Years.',
      'View Simple Interest Earned and Total Amount (Principal + Interest).'
    ],
    formula: 'SI = (P × R × T) / 100  |  Total = P + SI',
    formulaExplanation: 'Multiplies Principal (P), annual Rate (R), and Years (T) directly without exponential compounding.',
    example: {
      title: 'Example of Simple Interest Calculation',
      summary: 'Calculating Simple Interest on ₹1,00,000 for 5 years at 8% p.a.:',
      points: [
        'Simple Interest = (1,00,000 × 8 × 5) / 100 = ₹40,000',
        'Total Amount = ₹1,40,000'
      ]
    },
    faqs: [
      { q: 'What is the difference between Simple and Compound Interest?', a: 'Over 10 years at 12% on ₹1 Lakh: Simple interest gives ₹1.20 Lakh gain (₹2.20L total), whereas Compound Interest gives ₹2.10 Lakh gain (₹3.10L total) — proving why compounding builds real wealth.' }
    ]
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    shortName: 'Compound Interest Calculator',
    category: 'loans-banking',
    categoryLabel: 'Loans & Banking',
    popular: false,
    more: true,
    defaultRate: '12.0% p.a. (Wealth Growth Avg)',
    defaultRateNote: 'Default 12% p.a. reflects historical wealth compounding in equities, with selectable Yearly, Half-Yearly, Quarterly, and Monthly compounding frequencies.',
    metaTitle: 'Compound Interest Calculator | Annual, Quarterly & Monthly Compounding | Investrow',
    metaDescription: 'Calculate Compound Interest accurately across Yearly, Half-Yearly, Quarterly, and Monthly frequencies with Investrow.',
    keywords: 'compound interest calculator, CI calculator India, quarterly compounding calculator, power of compounding',
    tagline: 'Visualize exponential wealth creation with customizable compounding frequencies.',
    whatIs: 'Compound Interest earns returns not just on your initial capital, but also on every rupee of accumulated return from previous periods — famously called the 8th wonder of the world.',
    howItWorks: [
      'Adjust Principal Amount, Annual Rate % (default 12%), and Years.',
      'Switch Compounding Frequency (Yearly, Half-Yearly, Quarterly, Monthly).',
      'Inspect total interest gained vs original principal.'
    ],
    formula: 'A = P × (1 + r / n)^(n × t)',
    formulaExplanation: 'Where n is compounding frequency per year (1 = Yearly, 2 = Half-Yearly, 4 = Quarterly, 12 = Monthly).',
    example: {
      title: 'Example of Compounding Acceleration',
      summary: '₹1,00,000 compounded annually at 12% p.a. over 15 years:',
      points: [
        'Principal = ₹1,00,000',
        'Compound Interest = ₹4,47,357',
        'Total Value = ₹5,47,357 (5.47× growth!)'
      ]
    },
    faqs: [
      { q: 'Does higher compounding frequency increase total returns?', a: 'Yes. At 12% annual nominal rate, monthly compounding delivers an effective yield of ~12.68%, higher than 12.00% annual compounding.' }
    ]
  },
  {
    slug: 'apy-calculator',
    name: 'APY Calculator (Atal Pension Yojana)',
    shortName: 'APY Calculator',
    category: 'retirement-govt',
    categoryLabel: 'Retirement & Govt Schemes',
    popular: false,
    more: true,
    defaultRate: 'Official PFRDA Pension Table',
    defaultRateNote: 'Uses exact PFRDA statutory contribution slabs based on joining age (18–39) and guaranteed monthly pension tier (₹1,000 to ₹5,000/month after age 60).',
    metaTitle: 'Atal Pension Yojana (APY) Calculator | Official PFRDA Monthly Chart | Investrow',
    metaDescription: 'Check your exact monthly APY contribution, total investment until age 60, and nominee corpus based on official PFRDA Atal Pension Yojana slabs.',
    keywords: 'APY calculator, Atal Pension Yojana calculator, APY contribution chart 2026, PFRDA pension calculator',
    tagline: 'Find your exact monthly contribution for guaranteed Govt-backed lifelong pension under Atal Pension Yojana.',
    whatIs: 'Atal Pension Yojana (APY) is a Government of India social security scheme administered by PFRDA guaranteeing a fixed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 starting at age 60. Upon death of subscriber and spouse, the accumulated pension corpus is returned to the nominee.',
    howItWorks: [
      'Select your Desired Guaranteed Monthly Pension (₹1,000 to ₹5,000/month).',
      'Slide your Entry Age (18 to 39 years).',
      'Instantly see the exact PFRDA Monthly Contribution, Years to Contribute, Total Outlay, and Returnable Corpus for Nominee.'
    ],
    formula: 'Based on Official PFRDA Actuarial Age-Slab Contribution Matrix (Ages 18–39)',
    formulaExplanation: 'Guaranteed corpus returned to nominee matches official PFRDA tiers: ₹1.7L (₹1k pension), ₹3.4L (₹2k), ₹5.1L (₹3k), ₹6.8L (₹4k), and ₹8.5L (₹5k pension).',
    example: {
      title: 'Example of Joining APY Early vs Late',
      summary: 'For a guaranteed ₹5,000/month lifelong pension from age 60:',
      points: [
        'Joining at Age 18: Monthly Contribution is just ₹210/month (Corpus to nominee ₹8.5 Lakh)',
        'Joining at Age 25: Monthly Contribution = ₹376/month',
        'Joining at Age 35: Monthly Contribution rises to ₹902/month'
      ]
    },
    faqs: [
      { q: 'Who is eligible to join Atal Pension Yojana?', a: 'Any Indian citizen aged 18 to 40 years with a savings bank account who is NOT an income-tax payer (per updated PFRDA rules from Oct 2022) is eligible.' },
      { q: 'Can APY alone fund modern urban retirement?', a: 'Since ₹5,000/month is fixed without inflation adjustment, APY serves as a helpful baseline safety net while NPS and Equity SIPs build inflation-beating retirement wealth.' }
    ]
  },
  {
    slug: 'retirement-calculator',
    name: 'Retirement Calculator',
    shortName: 'Retirement Calculator',
    category: 'retirement-govt',
    categoryLabel: 'Retirement & Govt Schemes',
    popular: true,
    more: true,
    defaultRate: 'Pre: 12% | Post: 8% | Inflation: 6%',
    defaultRateNote: 'Defaults to realistic Indian assumptions: 6% CPI inflation, 12% p.a. equity SIP accumulation before retirement, and 8% p.a. hybrid return post-retirement.',
    metaTitle: 'Retirement Calculator India | Required Corpus & Monthly SIP Planner | Investrow',
    metaDescription: 'Calculate inflation-adjusted retirement corpus needed at age 60 and exact monthly SIP required today. Pre-filled with 6% India inflation & 12% pre-retirement equity return.',
    keywords: 'retirement calculator, retirement corpus calculator India, FIRE calculator India, pension planning SIP calculator',
    tagline: 'Calculate how large your retirement nest egg must be after inflation — and the monthly SIP required today.',
    whatIs: 'A comprehensive Retirement Calculator factors in compounding inflation on your monthly household expenses until retirement age, computes the required corpus needed to sustain post-retirement cashflows up to life expectancy (e.g., 85), subtracts existing savings growth, and tells you the exact monthly SIP needed today.',
    howItWorks: [
      'Adjust Current Age (30), Retirement Age (60), and Life Expectancy (85).',
      'Set Current Monthly Living Expenses (e.g., ₹50,000) and Existing Retirement Savings.',
      'Pre-filled assumptions (6% Inflation, 12% Pre-Retirement Equity Return, 8% Post-Retirement Hybrid Return) can all be dragged and customized.'
    ],
    formula: 'Future Expense = Exp × (1 + inf)^(RetAge - Age)  |  PV Corpus via Real Rate (1+r)/(1+inf) - 1',
    formulaExplanation: 'Determines both your inflation-adjusted monthly lifestyle cost at retirement and the exact capital pool needed so withdrawals never run out before age 85.',
    example: {
      title: 'Example of Holistic Retirement Roadmap',
      summary: 'A 30-year-old spending ₹50,000/month today, retiring at 60 (6% inflation, 12% accumulation, 8% SWP):',
      points: [
        'Monthly Expenses at Age 60 (at 6% inflation) = ₹2,87,175/month',
        'Required Retirement Corpus at Age 60 ≈ ₹6.75 Crore',
        'Monthly SIP Needed Today (assuming ₹5L existing savings) ≈ ₹16,500/month'
      ]
    },
    faqs: [
      { q: 'Why do expenses multiply so much by retirement?', a: 'At 6% annual inflation, household costs double roughly every 12 years. ₹50,000/month today becomes ~₹2.87 Lakh/month after 30 years!' },
      { q: 'How can I reduce the required monthly SIP?', a: 'Using a 10% Step-Up SIP instead of a flat SIP lets you start with nearly 40–45% lower initial contribution while hitting the exact same ₹6+ Crore target.' }
    ]
  },
  {
    slug: 'stock-average-calculator',
    name: 'Stock Average Calculator',
    shortName: 'Stock Average Calculator',
    category: 'stocks-returns',
    categoryLabel: 'Returns & Stocks',
    popular: true,
    more: true,
    defaultRate: 'Multi-Tranche Weighted Avg',
    defaultRateNote: 'Add unlimited stock buy tranches with Buy Price & Quantity. Computes Total Shares, Total Invested Amount, and Weighted Average Price live.',
    metaTitle: 'Stock Average Calculator | Calculate Average Share Buy Price | Investrow',
    metaDescription: 'Free Stock Average Price Calculator. Enter multiple buy prices and share quantities (Share 1, Share 2, Add More) to calculate true weighted average share price.',
    keywords: 'stock average calculator, share average price calculator, average down stock calculator, equity buy price calculator',
    tagline: 'Compute your exact weighted average buy price across multiple share purchases or averaging down tranches.',
    whatIs: 'When you buy shares of the same company at different market prices across multiple trades (for example, averaging down during market dips or scaling up during rallies), the Stock Average Calculator computes your true weighted average cost per share.',
    howItWorks: [
      'Enter Buy Price and Quantity for Share 1 and Share 2.',
      'Click "+ Add More Purchase" to include as many additional buy lots as needed.',
      'Optionally enter Current Market Price (CMP) to preview live Unrealized Profit/Loss and % Gain.'
    ],
    formula: 'Average Price = [(P1 × Q1) + (P2 × Q2) + ... + (Pn × Qn)] / (Q1 + Q2 + ... + Qn)',
    formulaExplanation: 'Weights each buy price by the exact quantity purchased in that tranche and divides total capital deployed by total shares held.',
    example: {
      title: 'Example of Stock Average Price',
      summary: 'Buying 100 shares at ₹250 and then buying 200 shares during a dip at ₹275:',
      points: [
        'Total Invested Capital = (100 × 250) + (200 × 275) = ₹25,000 + ₹55,000 = ₹80,000',
        'Total Shares Held = 100 + 200 = 300 Shares',
        'Weighted Average Share Price = ₹80,000 ÷ 300 = ₹266.67'
      ]
    },
    faqs: [
      { q: 'Does FIFO taxation depend on Average Price?', a: 'While your broker portfolio displays Weighted Average Price for P&L tracking, Income Tax capital gains in India always apply FIFO (First-In, First-Out) order per lot when shares are sold.' },
      { q: 'Is averaging down risky on single stocks vs Mutual Funds?', a: 'Single stocks can lose permanent value if company fundamentals fail. Buying dips through diversified Mutual Fund SIPs automatically avoids single-stock risk.' }
    ]
  },
  {
    slug: 'step-up-sip-calculator',
    name: 'Step-Up SIP Calculator',
    shortName: 'Step-Up SIP Calculator',
    category: 'mutual-funds',
    categoryLabel: 'Mutual Funds & SIP',
    popular: false,
    more: true,
    defaultRate: '12% Return + 10% Annual Step-Up',
    defaultRateNote: 'Defaults to ₹10,000/month SIP increasing by 10% every year (matching salary hikes) at 12% p.a. equity average return.',
    metaTitle: 'Step-Up SIP Calculator | Top-Up Mutual Fund SIP Wealth Calculator | Investrow',
    metaDescription: 'See how increasing your monthly SIP by just 10% annually nearly doubles your final mutual fund corpus compared to a flat SIP.',
    keywords: 'step up SIP calculator, top up SIP calculator India, growing SIP calculator, annual increment SIP calculator',
    tagline: 'Multiply your mutual fund wealth exponentially by stepping up your SIP in line with your annual income growth.',
    whatIs: 'A Step-Up SIP (or Top-Up SIP) automatically increases your monthly SIP amount by a fixed percentage (typically 10% per year) as your salary or business income grows.',
    howItWorks: [
      'Choose your Starting Monthly SIP (e.g., ₹10,000/month).',
      'Set Annual Step-Up % (default 10% yearly increase) and Expected Return % (default 12%).',
      'Compare Final Step-Up Maturity against a Flat Regular SIP.'
    ],
    formula: 'SIP(year y) = SIP(initial) × (1 + stepUp)^(y - 1), compounded monthly',
    formulaExplanation: 'Every 12 months, the monthly installment steps up by the selected increment percentage while previously invested units continue compounding.',
    example: {
      title: 'Example: Flat SIP vs 10% Step-Up SIP (15 Years @ 12%)',
      summary: 'Starting with ₹10,000/month for 15 years:',
      points: [
        'Regular Flat SIP Corpus = ₹47,59,314',
        '10% Annual Step-Up SIP Corpus = ₹81,77,424 (+₹34.18 Lakh Extra Wealth!)'
      ]
    },
    faqs: [
      { q: 'Why do wealth specialists recommend a 10% Step-Up SIP?', a: 'Most salaried professionals receive 8%–12% annual raises. Stepping up your SIP by 10% feels effortless on lifestyle while boosting 15–20 year retirement wealth by 70%+.' }
    ]
  },
  {
    slug: 'goal-sip-calculator',
    name: 'Goal SIP Planner (₹1 Crore Calculator)',
    shortName: 'Goal SIP Calculator',
    category: 'mutual-funds',
    categoryLabel: 'Mutual Funds & SIP',
    popular: false,
    more: true,
    defaultRate: '12% p.a. (Target Back-Solver)',
    defaultRateNote: 'Defaults to ₹1 Crore target over 15 years at 12% equity average — reverse-solves the exact Monthly SIP required today.',
    metaTitle: 'Goal SIP Calculator | How Much Monthly SIP for ₹1 Crore or ₹5 Crore | Investrow',
    metaDescription: 'Reverse-calculate exact monthly SIP needed to reach ₹50 Lakh, ₹1 Crore, or ₹5 Crore for child education, home purchase, or financial freedom.',
    keywords: 'goal SIP calculator, 1 crore SIP calculator, child education SIP calculator, target corpus calculator',
    tagline: 'Work backward from your financial goal (₹1 Cr, Home, Child Education) to find the exact monthly SIP needed today.',
    whatIs: 'Instead of guessing how much to save, a Goal-Based SIP Calculator takes your exact target corpus (e.g., ₹1 Crore) and timeline, then tells you the exact monthly SIP required to achieve it.',
    howItWorks: [
      'Set your Target Financial Goal Corpus (₹10 Lakh to ₹10 Crore).',
      'Choose Time Horizon (Years) and Expected Return Rate % (default 12% p.a.).',
      'Instantly see the exact Required Monthly SIP and Total Capital Outlay.'
    ],
    formula: 'Required Monthly SIP = TargetFV / [(((1 + r)^n - 1) / r) × (1 + r)]',
    formulaExplanation: 'Inverts the standard SIP compounding formula to solve for monthly installment P.',
    example: {
      title: 'Example: Reaching ₹1 Crore Target @ 12% p.a.',
      summary: 'How time drastically cuts your required monthly investment:',
      points: [
        '10-Year Timeline: Requires ₹43,041/month',
        '15-Year Timeline: Requires just ₹19,819/month (less than half!)',
        '20-Year Timeline: Requires only ₹9,998/month'
      ]
    },
    faqs: [
      { q: 'Should I adjust my target corpus for inflation first?', a: 'Yes! If a child’s college costs ₹25 Lakh today, in 12 years at 8% education inflation it will cost ~₹63 Lakh. Set ₹63 Lakh as your target corpus.' }
    ]
  },
  {
    slug: 'elss-calculator',
    name: 'ELSS Tax Saver Calculator',
    shortName: 'ELSS Calculator',
    category: 'tax-salary',
    categoryLabel: 'Tax & Salary',
    popular: false,
    more: true,
    defaultRate: '12.5% p.a. (Equity ELSS Avg)',
    defaultRateNote: 'Default 12.5% p.a. matches multi-year ELSS fund averages. Calculates both Section 80C income tax saved (Old Regime) and 3+ year wealth growth.',
    metaTitle: 'ELSS Mutual Fund Calculator | Section 80C Tax Savings & Growth | Investrow',
    metaDescription: 'Calculate Section 80C tax saved (up to ₹46,800) and wealth compounded via ELSS Mutual Funds vs 5-Year Tax-Saver Bank FDs.',
    keywords: 'ELSS calculator, 80C tax saving mutual fund calculator, ELSS vs PPF FD calculator India',
    tagline: 'Compare wealth creation and Section 80C tax savings from 3-year lock-in ELSS Mutual Funds.',
    whatIs: 'Equity Linked Savings Schemes (ELSS) are diversified equity mutual funds offering Section 80C tax deduction up to ₹1,50,000/year under the Old Tax Regime — with the shortest lock-in period (only 3 years) among all 80C instruments.',
    howItWorks: [
      'Select Annual ELSS Investment (up to ₹1,50,000/yr for max 80C deduction).',
      'Pick your Marginal Tax Slab (5%, 20%, or 30% + 4% Cess).',
      'Adjust Tenure (minimum 3 years) and Expected Return % (default 12.5%).'
    ],
    formula: 'Tax Saved = min(Investment, ₹1.5L) × (TaxSlab × 1.04)  |  Wealth = SIP/Yearly Compounding',
    formulaExplanation: 'Computes immediate annual income tax saved under 80C alongside compounded equity portfolio value.',
    example: {
      title: 'Example of 80C ELSS + Compounding',
      summary: 'Investing ₹1,50,000/year in ELSS for 5 years in the 30% tax bracket @ 12.5% return:',
      points: [
        'Immediate Income Tax Saved (30% + Cess) = ₹46,800 per year (₹2.34 Lakh saved over 5 yrs)',
        'Total Invested = ₹7,50,000',
        'Estimated Portfolio Value = ₹10,77,400+'
      ]
    },
    faqs: [
      { q: 'Does each ELSS SIP installment have its own 3-year lock-in?', a: 'Yes. Each monthly SIP unit unlocks exactly 3 years from its specific allotment date.' },
      { q: 'What if I am in the New Tax Regime?', a: 'Under the New Regime, Section 80C deduction is not available, so Flexi-Cap funds without a 3-year lock-in often suit better — though existing ELSS funds remain strong wealth creators.' }
    ]
  },
  {
    slug: 'inflation-calculator',
    name: 'Inflation Calculator',
    shortName: 'Inflation Calculator',
    category: 'loans-banking',
    categoryLabel: 'Loans & Banking',
    popular: false,
    more: true,
    defaultRate: '6.0% p.a. (India CPI Avg)',
    defaultRateNote: 'Default 6.0% p.a. reflects India’s long-term Consumer Price Index (CPI) average inflation — drag slider to simulate 8–10% Healthcare & Education inflation.',
    metaTitle: 'Inflation Calculator India | Future Cost & Purchasing Power Erosion | Investrow',
    metaDescription: 'See how 6%–8% annual inflation increases future living expenses and erodes the real purchasing power of idle cash or low-yield savings.',
    keywords: 'inflation calculator India, future value inflation calculator, purchasing power calculator rupee',
    tagline: 'Discover what today’s expenses will cost in the future and how inflation erodes idle cash.',
    whatIs: 'An Inflation Calculator illustrates how rising prices reduce the purchasing power of money over time — highlighting why keeping money in 3% savings accounts loses real value every year.',
    howItWorks: [
      'Enter or drag Current Cost / Lifestyle Expense (e.g., ₹1,00,000 or ₹10,00,000).',
      'Set Annual Inflation Rate % (default 6% general CPI; try 8–10% for Medical/Education).',
      'Choose Years Ahead to inspect Future Equivalent Cost and Real Purchasing Power Loss.'
    ],
    formula: 'Future Cost = Present Value × (1 + inf)^t',
    formulaExplanation: 'Demonstrates compounding price escalation; inverse formula PV / (1 + inf)^t shows purchasing power of today’s cash in future rupees.',
    example: {
      title: 'Example of 6% Inflation Over 15 Years',
      summary: 'How ₹1,00,000 of monthly household expenses grows in 15 years at 6% inflation:',
      points: [
        'Today’s Monthly Expense = ₹1,00,000',
        'Future Cost After 15 Years = ₹2,39,656/month (nearly 2.4× higher!)',
        'Today’s ₹1,00,000 cash will only buy ₹41,727 worth of goods in 15 years.'
      ]
    },
    faqs: [
      { q: 'How do Indian investors beat 6%–8% inflation reliably?', a: 'By allocating long-term savings (5+ years) to Equity Mutual Funds targeting 11%–13% annualized growth rather than taxable FDs earning ~4.9%–5.5% post-tax.' }
    ]
  }
];

export function getCalculatorBySlug(slug) {
  return CALCULATORS_LIST.find((c) => c.slug === slug);
}

export function getPopularCalculators() {
  return CALCULATORS_LIST.filter((c) => c.popular);
}

export function getMoreCalculators() {
  return CALCULATORS_LIST.filter((c) => !c.popular || c.more);
}

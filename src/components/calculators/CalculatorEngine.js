'use client';

import { useState, useMemo } from 'react';
import { RotateCcw, Plus, Trash2, TrendingUp, CheckCircle2, Info } from 'lucide-react';

// Official PFRDA Atal Pension Yojana (APY) Monthly Contribution Matrix (Ages 18 to 40)
// Tiers: [1000, 2000, 3000, 4000, 5000]
const APY_TABLE = {
  18: [42, 84, 126, 168, 210],
  19: [46, 92, 138, 183, 228],
  20: [50, 100, 150, 198, 248],
  21: [54, 108, 162, 215, 269],
  22: [59, 117, 177, 234, 292],
  23: [64, 127, 192, 254, 318],
  24: [70, 139, 208, 277, 346],
  25: [76, 151, 226, 301, 376],
  26: [82, 164, 246, 327, 409],
  27: [90, 178, 268, 356, 446],
  28: [97, 194, 292, 388, 485],
  29: [106, 212, 318, 423, 529],
  30: [116, 231, 347, 462, 577],
  31: [126, 252, 379, 504, 630],
  32: [138, 276, 414, 551, 689],
  33: [151, 302, 453, 602, 752],
  34: [165, 330, 495, 659, 824],
  35: [181, 362, 543, 722, 902],
  36: [198, 396, 594, 792, 990],
  37: [218, 436, 654, 870, 1087],
  38: [240, 480, 720, 960, 1196],
  39: [264, 528, 792, 1054, 1318],
  40: [291, 582, 873, 1164, 1454],
};

export function formatINR(val, compact = false) {
  if (val === null || val === undefined || isNaN(val)) return '₹0';
  const sign = val < 0 ? '-' : '';
  const absVal = Math.abs(val);
  if (compact) {
    if (absVal >= 10000000) return `${sign}₹${(absVal / 10000000).toFixed(2)} Cr`;
    if (absVal >= 100000) return `${sign}₹${(absVal / 100000).toFixed(2)} L`;
  }
  return `${sign}₹${Math.round(absVal).toLocaleString('en-IN')}`;
}

// Reusable Slider + Editable Number Input Row
function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix = '',
  suffix = '',
  hint = '',
}) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min || 1)) * 100));

  const handleNumberChange = (e) => {
    const raw = e.target.value.replace(/[^0-9.]/g, '');
    if (raw === '') {
      onChange(0);
      return;
    }
    const parsed = parseFloat(raw);
    if (!isNaN(parsed)) {
      onChange(Math.min(max * 10, Math.max(0, parsed)));
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '12px' }}>
        <div>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#1E293B', display: 'block' }}>{label}</label>
          {hint && <span style={{ fontSize: '11.5px', color: '#64748B' }}>{hint}</span>}
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: '#EFF6FF',
            border: '1px solid #BFDBFE',
            borderRadius: '8px',
            padding: '5px 10px',
            minWidth: '122px',
            justifyContent: 'flex-end',
          }}
        >
          {prefix && <span style={{ fontSize: '14px', fontWeight: 700, color: '#0369A1', marginRight: '3px' }}>{prefix}</span>}
          <input
            type="text"
            inputMode="decimal"
            value={value}
            onChange={handleNumberChange}
            aria-label={label}
            style={{
              width: '86px',
              border: 'none',
              background: 'transparent',
              textAlign: 'right',
              fontSize: '15px',
              fontWeight: 700,
              color: '#0369A1',
              outline: 'none',
            }}
          />
          {suffix && <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#0369A1', marginLeft: '3px' }}>{suffix}</span>}
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, value))}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        aria-label={`${label} slider`}
        className="calc-range-slider"
        style={{
          width: '100%',
          height: '6px',
          borderRadius: '999px',
          appearance: 'none',
          WebkitAppearance: 'none',
          background: `linear-gradient(to right, #008AD8 0%, #008AD8 ${pct}%, #E2E8F0 ${pct}%, #E2E8F0 100%)`,
          cursor: 'pointer',
          outline: 'none',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
        <span>{prefix}{min.toLocaleString('en-IN')}{suffix}</span>
        <span>{prefix}{max.toLocaleString('en-IN')}{suffix}</span>
      </div>
    </div>
  );
}

// Clean SVG Donut Chart matching Groww + Investrow visual clarity
function BreakdownDonut({ primaryVal, secondaryVal, primaryLabel, secondaryLabel, primaryColor = '#CBD5E1', secondaryColor = '#008AD8' }) {
  const safeA = Math.max(0, primaryVal || 0);
  const safeB = Math.max(0, secondaryVal || 0);
  const total = safeA + safeB || 1;
  const pctB = Math.min(100, Math.max(0, (safeB / total) * 100));

  const size = 156;
  const stroke = 22;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashB = (pctB / 100) * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={primaryColor}
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={secondaryColor}
            strokeWidth={stroke}
            strokeDasharray={`${dashB} ${circumference}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.35s ease' }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '12px',
          }}
        >
          <span style={{ fontSize: '10.5px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Gain Share</span>
          <span style={{ fontSize: '18px', fontWeight: 800, color: '#0A1628' }}>{pctB.toFixed(1)}%</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', justifyContent: 'center', fontSize: '12px', fontWeight: 600, color: '#475569' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: primaryColor }} />
          {primaryLabel}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: secondaryColor }} />
          {secondaryLabel}
        </span>
      </div>
    </div>
  );
}

// Newton-Raphson + Bisection fallback XIRR solver
function computeXIRR(cashflows) {
  if (!cashflows || cashflows.length < 2) return null;
  const parsed = cashflows
    .map((cf) => ({
      amount: Number(cf.amount) * (cf.type === 'invest' ? -1 : 1),
      date: new Date(cf.date),
    }))
    .filter((cf) => !isNaN(cf.amount) && !isNaN(cf.date.getTime()))
    .sort((a, b) => a.date - b.date);

  if (parsed.length < 2) return null;
  const hasPos = parsed.some((p) => p.amount > 0);
  const hasNeg = parsed.some((p) => p.amount < 0);
  if (!hasPos || !hasNeg) return null;

  const t0 = parsed[0].date.getTime();
  const npv = (rate) => {
    if (rate <= -0.9999) return 1e12;
    return parsed.reduce((acc, cf) => {
      const years = (cf.date.getTime() - t0) / (365 * 24 * 60 * 60 * 1000);
      return acc + cf.amount / Math.pow(1 + rate, years);
    }, 0);
  };

  let low = -0.95;
  let high = 5.0;
  let mid = 0.12;
  for (let i = 0; i < 80; i++) {
    mid = (low + high) / 2;
    const val = npv(mid);
    if (Math.abs(val) < 1e-4) break;
    if (val > 0) low = mid;
    else high = mid;
  }
  return mid * 100;
}

export default function CalculatorEngine({ slug }) {
  // Common wealth states
  const [sipMonthly, setSipMonthly] = useState(10000);
  const [lumpsumAmt, setLumpsumAmt] = useState(500000);
  const [rate, setRate] = useState(() => {
    const defaults = {
      'sip-calculator': 12,
      'lumpsum-calculator': 12,
      'swp-calculator': 8.5,
      'mutual-fund-returns-calculator': 12,
      'ssy-calculator': 8.2,
      'ppf-calculator': 7.1,
      'epf-calculator': 8.25,
      'fd-calculator': 7.0,
      'rd-calculator': 6.75,
      'emi-calculator': 8.75,
      'gst-calculator': 18,
      'nps-calculator': 10.0,
      'nsc-calculator': 7.7,
      'simple-interest-calculator': 8.0,
      'compound-interest-calculator': 12.0,
      'step-up-sip-calculator': 12.0,
      'goal-sip-calculator': 12.0,
      'elss-calculator': 12.5,
      'inflation-calculator': 6.0,
    };
    return defaults[slug] ?? 12;
  });

  const [years, setYears] = useState(() => {
    const defYears = {
      'ppf-calculator': 15,
      'nsc-calculator': 5,
      'fd-calculator': 5,
      'rd-calculator': 5,
      'emi-calculator': 20,
      'swp-calculator': 15,
      'step-up-sip-calculator': 15,
      'goal-sip-calculator': 15,
      'elss-calculator': 5,
      'inflation-calculator': 15,
      'simple-interest-calculator': 5,
    };
    return defYears[slug] ?? 10;
  });

  // SWP states
  const [swpCorpus, setSwpCorpus] = useState(5000000);
  const [swpWithdrawal, setSwpWithdrawal] = useState(35000);

  // Mutual Fund Returns toggle
  const [mfMode, setMfMode] = useState('sip');

  // Step-up SIP
  const [stepUpPct, setStepUpPct] = useState(10);

  // Goal SIP
  const [targetCorpus, setTargetCorpus] = useState(10000000);

  // SSY states
  const [ssyYearly, setSsyYearly] = useState(150000);
  const [ssyAge, setSsyAge] = useState(5);
  const [ssyStartYear, setSsyStartYear] = useState(2026);

  // PPF states
  const [ppfYearly, setPpfYearly] = useState(150000);

  // EPF states
  const [epfBasic, setEpfBasic] = useState(50000);
  const [epfAge, setEpfAge] = useState(28);
  const [epfRetireAge, setEpfRetireAge] = useState(58);
  const [epfHike, setEpfHike] = useState(6);
  const [epfEmpPct, setEpfEmpPct] = useState(12);

  // FD / RD / SI / CI / Inflation / Principal
  const [principal, setPrincipal] = useState(100000);
  const [rdMonthly, setRdMonthly] = useState(10000);
  const [ciFreq, setCiFreq] = useState(4); // 1=Yearly, 2=Half-yearly, 4=Quarterly, 12=Monthly

  // EMI states
  const [loanAmt, setLoanAmt] = useState(3000000);

  // GST states
  const [gstAmt, setGstAmt] = useState(10000);
  const [gstMode, setGstMode] = useState('exclusive'); // 'exclusive' | 'inclusive'

  // CAGR states
  const [cagrInitial, setCagrInitial] = useState(100000);
  const [cagrFinal, setCagrFinal] = useState(310585);
  const [cagrYears, setCagrYears] = useState(10);

  // Gratuity states
  const [gratuitySalary, setGratuitySalary] = useState(60000);
  const [gratuityYears, setGratuityYears] = useState(10);

  // HRA states
  const [hraBasic, setHraBasic] = useState(600000);
  const [hraReceived, setHraReceived] = useState(240000);
  const [hraRentPaid, setHraRentPaid] = useState(180000);
  const [hraIsMetro, setHraIsMetro] = useState(false);

  // NPS states
  const [npsMonthly, setNpsMonthly] = useState(5000);
  const [npsAge, setNpsAge] = useState(30);
  const [npsAnnuityPct, setNpsAnnuityPct] = useState(40);
  const [npsAnnuityRate, setNpsAnnuityRate] = useState(6.5);

  // APY states
  const [apyAge, setApyAge] = useState(25);
  const [apyPension, setApyPension] = useState(5000);

  // Retirement Calculator states
  const [retCurrentAge, setRetCurrentAge] = useState(30);
  const [retAge, setRetAge] = useState(60);
  const [retLifeExp, setRetLifeExp] = useState(85);
  const [retMonthlyExp, setRetMonthlyExp] = useState(50000);
  const [retExistingSavings, setRetExistingSavings] = useState(500000);
  const [retInflation, setRetInflation] = useState(6);
  const [retPreReturn, setRetPreReturn] = useState(12);
  const [retPostReturn, setRetPostReturn] = useState(8);

  // Income Tax states
  const [taxIncome, setTaxIncome] = useState(1500000);
  const [taxAgeGroup, setTaxAgeGroup] = useState('below60'); // 'below60' | 'senior' | 'supersenior'
  const [taxIsSalaried, setTaxIsSalaried] = useState(true);
  const [tax80C, setTax80C] = useState(150000);
  const [tax80D, setTax80D] = useState(25000);
  const [taxHRA, setTaxHRA] = useState(100000);
  const [taxNPS, setTaxNPS] = useState(50000);

  // ELSS states
  const [elssYearly, setElssYearly] = useState(150000);
  const [elssTaxSlab, setElssTaxSlab] = useState(30);

  // Stock Average Calculator state (multi-tranche matching Groww screenshot)
  const [stockLots, setStockLots] = useState([
    { id: 1, price: '250', qty: '100' },
    { id: 2, price: '275', qty: '200' },
  ]);
  const [stockCmp, setStockCmp] = useState('');

  // XIRR Cashflow rows
  const [xirrRows, setXirrRows] = useState([
    { id: 1, date: '2023-01-10', type: 'invest', amount: '50000' },
    { id: 2, date: '2024-01-10', type: 'invest', amount: '100000' },
    { id: 3, date: '2025-01-10', type: 'invest', amount: '50000' },
    { id: 4, date: '2026-01-10', type: 'withdraw', amount: '275000' },
  ]);

  const resetDefaults = () => {
    setSipMonthly(10000);
    setLumpsumAmt(500000);
    setSwpCorpus(5000000);
    setSwpWithdrawal(35000);
    setStepUpPct(10);
    setTargetCorpus(10000000);
    setSsyYearly(150000);
    setSsyAge(5);
    setPpfYearly(150000);
    setEpfBasic(50000);
    setEpfAge(28);
    setEpfRetireAge(58);
    setEpfHike(6);
    setEpfEmpPct(12);
    setPrincipal(100000);
    setRdMonthly(10000);
    setLoanAmt(3000000);
    setGstAmt(10000);
    setGstMode('exclusive');
    setCagrInitial(100000);
    setCagrFinal(310585);
    setCagrYears(10);
    setGratuitySalary(60000);
    setGratuityYears(10);
    setHraBasic(600000);
    setHraReceived(240000);
    setHraRentPaid(180000);
    setNpsMonthly(5000);
    setNpsAge(30);
    setNpsAnnuityPct(40);
    setNpsAnnuityRate(6.5);
    setApyAge(25);
    setApyPension(5000);
    setRetCurrentAge(30);
    setRetAge(60);
    setRetLifeExp(85);
    setRetMonthlyExp(50000);
    setRetExistingSavings(500000);
    setRetInflation(6);
    setRetPreReturn(12);
    setRetPostReturn(8);
    setTaxIncome(1500000);
    setTax80C(150000);
    setTax80D(25000);
    setTaxHRA(100000);
    setTaxNPS(50000);
    setElssYearly(150000);
    setElssTaxSlab(30);
    setStockLots([
      { id: 1, price: '250', qty: '100' },
      { id: 2, price: '275', qty: '200' },
    ]);
    setStockCmp('');
    setXirrRows([
      { id: 1, date: '2023-01-10', type: 'invest', amount: '50000' },
      { id: 2, date: '2024-01-10', type: 'invest', amount: '100000' },
      { id: 3, date: '2025-01-10', type: 'invest', amount: '50000' },
      { id: 4, date: '2026-01-10', type: 'withdraw', amount: '275000' },
    ]);
  };

  // Calculations Memo
  const output = useMemo(() => {
    switch (slug) {
      case 'sip-calculator':
      case 'mutual-fund-returns-calculator': {
        if (slug === 'mutual-fund-returns-calculator' && mfMode === 'lumpsum') {
          const r = rate / 100;
          const total = lumpsumAmt * Math.pow(1 + r, years);
          const gains = total - lumpsumAmt;
          return {
            metrics: [
              { label: 'Invested Amount', value: formatINR(lumpsumAmt) },
              { label: 'Est. Returns', value: formatINR(gains), highlight: '#059669' },
              { label: 'Total Value', value: formatINR(total), bold: true, primary: true },
            ],
            donut: [lumpsumAmt, gains, 'Invested', 'Est. Returns'],
          };
        }
        const mRate = rate / 12 / 100;
        const n = Math.max(1, years * 12);
        const invested = sipMonthly * n;
        const fv = mRate === 0 ? invested : sipMonthly * ((Math.pow(1 + mRate, n) - 1) / mRate) * (1 + mRate);
        const gains = Math.max(0, fv - invested);
        return {
          metrics: [
            { label: 'Invested Amount', value: formatINR(invested) },
            { label: 'Est. Returns', value: formatINR(gains), highlight: '#059669' },
            { label: 'Total Value', value: formatINR(fv), bold: true, primary: true },
          ],
          donut: [invested, gains, 'Invested', 'Est. Returns'],
        };
      }

      case 'lumpsum-calculator': {
        const r = rate / 100;
        const total = lumpsumAmt * Math.pow(1 + r, years);
        const gains = Math.max(0, total - lumpsumAmt);
        return {
          metrics: [
            { label: 'Invested Amount', value: formatINR(lumpsumAmt) },
            { label: 'Est. Returns', value: formatINR(gains), highlight: '#059669' },
            { label: 'Total Value', value: formatINR(total), bold: true, primary: true },
          ],
          donut: [lumpsumAmt, gains, 'Invested', 'Est. Returns'],
        };
      }

      case 'step-up-sip-calculator': {
        const mRate = rate / 12 / 100;
        const step = stepUpPct / 100;
        const totalMonths = years * 12;
        let invested = 0;
        let fv = 0;
        for (let y = 0; y < years; y++) {
          const curSip = sipMonthly * Math.pow(1 + step, y);
          for (let m = 0; m < 12; m++) {
            invested += curSip;
            const rem = totalMonths - (y * 12 + m);
            fv += curSip * Math.pow(1 + mRate, rem);
          }
        }
        const gains = Math.max(0, fv - invested);
        const flatFV = mRate === 0 ? sipMonthly * totalMonths : sipMonthly * ((Math.pow(1 + mRate, totalMonths) - 1) / mRate) * (1 + mRate);
        return {
          metrics: [
            { label: 'Total Invested', value: formatINR(invested) },
            { label: 'Est. Wealth Gain', value: formatINR(gains), highlight: '#059669' },
            { label: 'Step-Up Maturity', value: formatINR(fv), bold: true, primary: true },
            { label: 'Extra vs Flat SIP', value: `+${formatINR(Math.max(0, fv - flatFV))}`, highlight: '#EA580C' },
          ],
          donut: [invested, gains, 'Invested', 'Wealth Gain'],
        };
      }

      case 'goal-sip-calculator': {
        const mRate = rate / 12 / 100;
        const n = Math.max(1, years * 12);
        const factor = mRate === 0 ? n : ((Math.pow(1 + mRate, n) - 1) / mRate) * (1 + mRate);
        const reqSip = targetCorpus / factor;
        const invested = reqSip * n;
        const gains = Math.max(0, targetCorpus - invested);
        return {
          metrics: [
            { label: 'Required Monthly SIP', value: formatINR(reqSip), bold: true, primary: true },
            { label: 'Total Cash Invested', value: formatINR(invested) },
            { label: 'Wealth Compounded', value: formatINR(gains), highlight: '#059669' },
            { label: 'Target Corpus', value: formatINR(targetCorpus) },
          ],
          donut: [invested, gains, 'Your Deposits', 'Compounded Gain'],
        };
      }

      case 'swp-calculator': {
        const mRate = rate / 12 / 100;
        const n = years * 12;
        let bal = swpCorpus;
        let withdrawn = 0;
        let exhaustedMonth = null;
        for (let m = 1; m <= n; m++) {
          bal = bal * (1 + mRate);
          if (bal >= swpWithdrawal) {
            bal -= swpWithdrawal;
            withdrawn += swpWithdrawal;
          } else {
            withdrawn += Math.max(0, bal);
            bal = 0;
            if (!exhaustedMonth) exhaustedMonth = m;
            break;
          }
        }
        return {
          metrics: [
            { label: 'Initial Investment', value: formatINR(swpCorpus) },
            { label: 'Total Withdrawn', value: formatINR(withdrawn), highlight: '#059669' },
            { label: 'Final Remaining Value', value: formatINR(bal), bold: true, primary: true },
            { label: 'Corpus Status', value: exhaustedMonth ? `Exhausts in ${(exhaustedMonth / 12).toFixed(1)} Yrs` : 'Sustainable ✓', highlight: exhaustedMonth ? '#DC2626' : '#059669' },
          ],
          donut: [swpCorpus, Math.max(0, withdrawn + bal - swpCorpus), 'Initial Corpus', 'Total Net Gain'],
        };
      }

      case 'ssy-calculator': {
        const r = rate / 100;
        let bal = 0;
        let invested = 0;
        for (let yr = 1; yr <= 21; yr++) {
          if (yr <= 15) {
            bal += ssyYearly;
            invested += ssyYearly;
          }
          bal = bal * (1 + r);
        }
        const interest = Math.max(0, bal - invested);
        return {
          metrics: [
            { label: 'Total Invested (15 Yrs)', value: formatINR(invested) },
            { label: 'Tax-Free Interest', value: formatINR(interest), highlight: '#059669' },
            { label: `Maturity (${ssyStartYear + 21})`, value: formatINR(bal), bold: true, primary: true },
            { label: 'Daughter Age at Maturity', value: `${ssyAge + 21} Years` },
          ],
          donut: [invested, interest, 'Deposits (15 Yrs)', 'Interest (21 Yrs)'],
        };
      }

      case 'ppf-calculator': {
        const r = rate / 100;
        let bal = 0;
        for (let yr = 1; yr <= years; yr++) {
          bal = (bal + ppfYearly) * (1 + r);
        }
        const invested = ppfYearly * years;
        const interest = Math.max(0, bal - invested);
        return {
          metrics: [
            { label: 'Total Invested', value: formatINR(invested) },
            { label: 'Tax-Free Interest', value: formatINR(interest), highlight: '#059669' },
            { label: `Maturity (${years} Yrs)`, value: formatINR(bal), bold: true, primary: true },
          ],
          donut: [invested, interest, 'Invested', 'Tax-Free Interest'],
        };
      }

      case 'epf-calculator': {
        const totalYears = Math.max(1, epfRetireAge - epfAge);
        const mRate = rate / 12 / 100;
        let bal = 0;
        let totalContribution = 0;
        let curBasic = epfBasic;
        for (let y = 0; y < totalYears; y++) {
          const empM = curBasic * (epfEmpPct / 100);
          const epsCap = Math.min(1250, Math.min(curBasic, 15000) * 0.0833);
          const emprM = Math.max(0, curBasic * 0.12 - epsCap);
          const mContrib = empM + emprM;
          for (let m = 0; m < 12; m++) {
            totalContribution += mContrib;
            bal = (bal + mContrib) * (1 + mRate);
          }
          curBasic = curBasic * (1 + epfHike / 100);
        }
        const interest = Math.max(0, bal - totalContribution);
        return {
          metrics: [
            { label: 'Total Contributions', value: formatINR(totalContribution) },
            { label: 'Total EPFO Interest', value: formatINR(interest), highlight: '#059669' },
            { label: `Corpus at Age ${epfRetireAge}`, value: formatINR(bal), bold: true, primary: true },
          ],
          donut: [totalContribution, interest, 'Contributions', 'Interest Earned'],
        };
      }

      case 'fd-calculator': {
        const r = rate / 100;
        const maturity = principal * Math.pow(1 + r / 4, 4 * years);
        const interest = Math.max(0, maturity - principal);
        return {
          metrics: [
            { label: 'Principal Invested', value: formatINR(principal) },
            { label: 'Est. Interest (Quarterly)', value: formatINR(interest), highlight: '#059669' },
            { label: 'Maturity Amount', value: formatINR(maturity), bold: true, primary: true },
          ],
          donut: [principal, interest, 'Principal', 'FD Interest'],
        };
      }

      case 'rd-calculator': {
        const r = rate / 100;
        const nMonths = years * 12;
        let maturity = 0;
        for (let i = 0; i < nMonths; i++) {
          const remYears = (nMonths - i) / 12;
          maturity += rdMonthly * Math.pow(1 + r / 4, 4 * remYears);
        }
        const invested = rdMonthly * nMonths;
        const interest = Math.max(0, maturity - invested);
        return {
          metrics: [
            { label: 'Total Deposited', value: formatINR(invested) },
            { label: 'Est. Interest', value: formatINR(interest), highlight: '#059669' },
            { label: 'Maturity Value', value: formatINR(maturity), bold: true, primary: true },
          ],
          donut: [invested, interest, 'Deposited', 'RD Interest'],
        };
      }

      case 'emi-calculator': {
        const mRate = rate / 12 / 100;
        const n = Math.max(1, years * 12);
        const emi = mRate === 0 ? loanAmt / n : (loanAmt * mRate * Math.pow(1 + mRate, n)) / (Math.pow(1 + mRate, n) - 1);
        const totalPayment = emi * n;
        const totalInterest = Math.max(0, totalPayment - loanAmt);
        return {
          metrics: [
            { label: 'Monthly EMI', value: formatINR(emi), bold: true, primary: true },
            { label: 'Principal Amount', value: formatINR(loanAmt) },
            { label: 'Total Interest Payable', value: formatINR(totalInterest), highlight: '#EA580C' },
            { label: 'Total Repayment', value: formatINR(totalPayment) },
          ],
          donut: [loanAmt, totalInterest, 'Principal', 'Interest Cost'],
          donutSecondaryColor: '#FF6A13',
        };
      }

      case 'gst-calculator': {
        const r = rate / 100;
        let netAmt = gstAmt;
        let gstTotal = 0;
        let finalAmt = gstAmt;
        if (gstMode === 'exclusive') {
          gstTotal = gstAmt * r;
          finalAmt = gstAmt + gstTotal;
        } else {
          netAmt = gstAmt / (1 + r);
          gstTotal = gstAmt - netAmt;
          finalAmt = gstAmt;
        }
        return {
          metrics: [
            { label: 'Pre-GST Base Amount', value: formatINR(netAmt) },
            { label: `CGST (${(rate / 2).toFixed(1)}%) + SGST (${(rate / 2).toFixed(1)}%)`, value: `${formatINR(gstTotal / 2)} + ${formatINR(gstTotal / 2)}`, highlight: '#059669' },
            { label: `Total GST (${rate}%)`, value: formatINR(gstTotal), highlight: '#EA580C' },
            { label: 'Final Invoice Value', value: formatINR(finalAmt), bold: true, primary: true },
          ],
          donut: [netAmt, gstTotal, 'Base Value', 'Total GST'],
        };
      }

      case 'cagr-calculator': {
        const init = Math.max(1, cagrInitial);
        const dur = Math.max(1, cagrYears);
        const cagrVal = (Math.pow(cagrFinal / init, 1 / dur) - 1) * 100;
        const absGain = cagrFinal - cagrInitial;
        const absPct = (absGain / init) * 100;
        return {
          metrics: [
            { label: 'CAGR (Annualized)', value: `${cagrVal.toFixed(2)}% p.a.`, bold: true, primary: true },
            { label: 'Absolute Gain', value: formatINR(absGain), highlight: absGain >= 0 ? '#059669' : '#DC2626' },
            { label: 'Absolute Return %', value: `${absPct.toFixed(1)}%` },
          ],
          donut: [cagrInitial, Math.max(0, absGain), 'Initial Value', 'Wealth Gain'],
        };
      }

      case 'gratuity-calculator': {
        const gratuity = (15 * gratuitySalary * gratuityYears) / 26;
        const taxExempt = Math.min(gratuity, 2000000);
        return {
          metrics: [
            { label: 'Total Gratuity Payable', value: formatINR(gratuity), bold: true, primary: true },
            { label: 'Tax-Free Portion (Sec 10(10))', value: formatINR(taxExempt), highlight: '#059669' },
            { label: 'Minimum Eligibility Note', value: gratuityYears >= 5 ? 'Eligible (≥5 Yrs) ✓' : '< 5 Yrs Continuous Service', highlight: gratuityYears >= 5 ? '#059669' : '#EA580C' },
          ],
        };
      }

      case 'hra-calculator': {
        const cond1 = hraReceived;
        const cond2 = Math.max(0, hraRentPaid - 0.1 * hraBasic);
        const cond3 = (hraIsMetro ? 0.5 : 0.4) * hraBasic;
        const exempt = Math.min(cond1, cond2, cond3);
        const taxable = Math.max(0, hraReceived - exempt);
        return {
          metrics: [
            { label: 'Tax-Exempt HRA (Yearly)', value: formatINR(exempt), bold: true, primary: true },
            { label: 'Taxable HRA (Yearly)', value: formatINR(taxable), highlight: '#EA580C' },
            { label: '1. Actual HRA Received', value: formatINR(cond1) },
            { label: '2. Rent - 10% Basic', value: formatINR(cond2) },
            { label: `3. ${hraIsMetro ? '50% Metro' : '40% Non-Metro'} Basic`, value: formatINR(cond3) },
          ],
          donut: [exempt, taxable, 'Exempt HRA', 'Taxable HRA'],
          donutSecondaryColor: '#FF6A13',
        };
      }

      case 'nps-calculator': {
        const nMonths = Math.max(12, (60 - npsAge) * 12);
        const mRate = rate / 12 / 100;
        const invested = npsMonthly * nMonths;
        const corpus = mRate === 0 ? invested : npsMonthly * ((Math.pow(1 + mRate, nMonths) - 1) / mRate) * (1 + mRate);
        const annuityAmt = corpus * (npsAnnuityPct / 100);
        const lumpsumAmt = corpus - annuityAmt;
        const monthlyPension = (annuityAmt * (npsAnnuityRate / 100)) / 12;
        return {
          metrics: [
            { label: 'Total Corpus at Age 60', value: formatINR(corpus), bold: true, primary: true },
            { label: `Tax-Free Lumpsum (${100 - npsAnnuityPct}%)`, value: formatINR(lumpsumAmt), highlight: '#059669' },
            { label: `Est. Monthly Pension`, value: `${formatINR(monthlyPension)}/mo`, highlight: '#008AD8' },
            { label: 'Total Invested', value: formatINR(invested) },
          ],
          donut: [invested, Math.max(0, corpus - invested), 'Invested', 'Wealth Gain'],
        };
      }

      case 'nsc-calculator': {
        const r = rate / 100;
        const maturity = principal * Math.pow(1 + r, 5);
        const interest = Math.max(0, maturity - principal);
        return {
          metrics: [
            { label: 'Principal Invested', value: formatINR(principal) },
            { label: '5-Year Total Interest', value: formatINR(interest), highlight: '#059669' },
            { label: 'Maturity Value (Year 5)', value: formatINR(maturity), bold: true, primary: true },
          ],
          donut: [principal, interest, 'Principal', 'NSC Interest'],
        };
      }

      case 'simple-interest-calculator': {
        const si = (principal * rate * years) / 100;
        const total = principal + si;
        return {
          metrics: [
            { label: 'Principal Amount', value: formatINR(principal) },
            { label: 'Total Simple Interest', value: formatINR(si), highlight: '#059669' },
            { label: 'Total Amount', value: formatINR(total), bold: true, primary: true },
          ],
          donut: [principal, si, 'Principal', 'Simple Interest'],
        };
      }

      case 'compound-interest-calculator': {
        const r = rate / 100;
        const total = principal * Math.pow(1 + r / ciFreq, ciFreq * years);
        const ci = Math.max(0, total - principal);
        return {
          metrics: [
            { label: 'Principal Amount', value: formatINR(principal) },
            { label: 'Compound Interest Earned', value: formatINR(ci), highlight: '#059669' },
            { label: 'Maturity Amount', value: formatINR(total), bold: true, primary: true },
          ],
          donut: [principal, ci, 'Principal', 'Compound Interest'],
        };
      }

      case 'apy-calculator': {
        const clampedAge = Math.min(40, Math.max(18, Math.round(apyAge)));
        const tierIndex = [1000, 2000, 3000, 4000, 5000].indexOf(apyPension);
        const monthlyContrib = (APY_TABLE[clampedAge] || APY_TABLE[25])[tierIndex >= 0 ? tierIndex : 4];
        const contribYears = 60 - clampedAge;
        const totalInvested = monthlyContrib * 12 * contribYears;
        const nomineeCorpus = apyPension * 170; // 1k -> 1.7L, 5k -> 8.5L exact PFRDA ratio
        return {
          metrics: [
            { label: 'Monthly Contribution', value: `${formatINR(monthlyContrib)}/mo`, bold: true, primary: true },
            { label: 'Investment Duration', value: `${contribYears} Years (till Age 60)` },
            { label: 'Total Outlay', value: formatINR(totalInvested) },
            { label: 'Corpus Returned to Nominee', value: formatINR(nomineeCorpus), highlight: '#059669' },
          ],
        };
      }

      case 'retirement-calculator': {
        const yrsToRet = Math.max(1, retAge - retCurrentAge);
        const yrsInRet = Math.max(1, retLifeExp - retAge);
        const inf = retInflation / 100;
        const pre = retPreReturn / 100;
        const post = retPostReturn / 100;

        const futureMonthlyExp = retMonthlyExp * Math.pow(1 + inf, yrsToRet);
        const realM = Math.pow((1 + post) / (1 + inf), 1 / 12) - 1;
        const retMonths = yrsInRet * 12;
        const reqCorpus =
          Math.abs(realM) < 1e-6
            ? futureMonthlyExp * retMonths
            : futureMonthlyExp * ((1 - Math.pow(1 + realM, -retMonths)) / realM);

        const existingFV = retExistingSavings * Math.pow(1 + pre, yrsToRet);
        const gap = Math.max(0, reqCorpus - existingFV);
        const preM = pre / 12;
        const accMonths = yrsToRet * 12;
        const reqSip = preM === 0 ? gap / accMonths : gap / (((Math.pow(1 + preM, accMonths) - 1) / preM) * (1 + preM));

        return {
          metrics: [
            { label: `Monthly Expense @ Age ${retAge}`, value: `${formatINR(futureMonthlyExp)}/mo`, highlight: '#EA580C' },
            { label: 'Required Retirement Corpus', value: formatINR(reqCorpus, true), bold: true, primary: true },
            { label: 'Existing Savings Value @ Ret.', value: formatINR(existingFV, true), highlight: '#059669' },
            { label: 'Monthly SIP Needed Today', value: `${formatINR(reqSip)}/mo`, highlight: '#008AD8', bold: true },
          ],
          donut: [existingFV, gap, 'Existing Savings Growth', 'New SIP Corpus Needed'],
        };
      }

      case 'income-tax-calculator': {
        // New Regime FY 2025-26 / AY 2026-27
        const newStd = taxIsSalaried ? 75000 : 0;
        const newTaxable = Math.max(0, taxIncome - newStd);
        const computeNewSlabTax = (t) => {
          let tax = 0;
          const slabs = [
            [400000, 0],
            [400000, 0.05],
            [400000, 0.1],
            [400000, 0.15],
            [400000, 0.2],
            [400000, 0.25],
            [Infinity, 0.3],
          ];
          let rem = t;
          for (const [limit, rateVal] of slabs) {
            if (rem <= 0) break;
            const chunk = Math.min(rem, limit);
            tax += chunk * rateVal;
            rem -= chunk;
          }
          if (t <= 1200000) return 0; // Section 87A rebate up to ₹12L taxable
          // Marginal relief just above 12L
          const excess = t - 1200000;
          if (tax > excess) tax = excess;
          return tax * 1.04; // 4% Cess
        };
        const newRegimeTax = computeNewSlabTax(newTaxable);

        // Old Regime
        const oldStd = taxIsSalaried ? 50000 : 0;
        const capped80C = Math.min(150000, tax80C);
        const capped80D = Math.min(100000, tax80D);
        const cappedNPS = Math.min(50000, taxNPS);
        const oldTaxable = Math.max(0, taxIncome - oldStd - capped80C - capped80D - taxHRA - cappedNPS);
        const exemptLimit = taxAgeGroup === 'supersenior' ? 500000 : taxAgeGroup === 'senior' ? 300000 : 250000;
        const computeOldSlabTax = (t) => {
          if (t <= 500000) return 0; // Sec 87A rebate up to 5L
          let tax = 0;
          if (t > exemptLimit) {
            tax += Math.max(0, Math.min(t, 500000) - exemptLimit) * 0.05;
          }
          if (t > 500000) {
            tax += Math.max(0, Math.min(t, 1000000) - 500000) * 0.2;
          }
          if (t > 1000000) {
            tax += (t - 1000000) * 0.3;
          }
          return tax * 1.04;
        };
        const oldRegimeTax = computeOldSlabTax(oldTaxable);
        const diff = Math.abs(newRegimeTax - oldRegimeTax);
        const better = newRegimeTax <= oldRegimeTax ? 'New Regime' : 'Old Regime';

        return {
          metrics: [
            { label: 'New Regime Tax (incl. 4% Cess)', value: formatINR(newRegimeTax), bold: newRegimeTax <= oldRegimeTax, primary: newRegimeTax <= oldRegimeTax },
            { label: 'Old Regime Tax (incl. 4% Cess)', value: formatINR(oldRegimeTax), bold: oldRegimeTax < newRegimeTax, primary: oldRegimeTax < newRegimeTax },
            { label: 'Recommended Regime', value: `${better} (Saves ${formatINR(diff)})`, highlight: '#059669' },
            { label: 'New Regime Taxable Income', value: formatINR(newTaxable) },
          ],
        };
      }

      case 'elss-calculator': {
        const taxSavedAnnual = Math.min(150000, elssYearly) * (elssTaxSlab / 100) * 1.04;
        const totalTaxSaved = taxSavedAnnual * years;
        const r = rate / 100;
        let fv = 0;
        for (let yr = 1; yr <= years; yr++) {
          fv = (fv + elssYearly) * (1 + r);
        }
        const totalInvested = elssYearly * years;
        const wealthGain = Math.max(0, fv - totalInvested);
        return {
          metrics: [
            { label: 'Annual Sec 80C Tax Saved', value: formatINR(taxSavedAnnual), highlight: '#059669' },
            { label: `Total Tax Saved (${years} Yrs)`, value: formatINR(totalTaxSaved), highlight: '#059669' },
            { label: 'Total Invested', value: formatINR(totalInvested) },
            { label: 'Est. ELSS Portfolio Value', value: formatINR(fv), bold: true, primary: true },
          ],
          donut: [totalInvested, wealthGain, 'Invested', 'Wealth Gain'],
        };
      }

      case 'inflation-calculator': {
        const r = rate / 100;
        const futureCost = principal * Math.pow(1 + r, years);
        const todayPurchasingPower = principal / Math.pow(1 + r, years);
        return {
          metrics: [
            { label: 'Current Expense / Cost', value: formatINR(principal) },
            { label: `Future Cost After ${years} Yrs`, value: formatINR(futureCost), bold: true, primary: true },
            { label: 'Inflation Increase', value: `+${formatINR(futureCost - principal)}`, highlight: '#EA580C' },
            { label: `Value of Today's Cash Later`, value: formatINR(todayPurchasingPower), highlight: '#64748B' },
          ],
          donut: [principal, Math.max(0, futureCost - principal), 'Current Cost', 'Inflation Escalation'],
          donutSecondaryColor: '#FF6A13',
        };
      }

      case 'stock-average-calculator': {
        let totalShares = 0;
        let totalAmount = 0;
        stockLots.forEach((lot) => {
          const p = parseFloat(lot.price) || 0;
          const q = parseFloat(lot.qty) || 0;
          if (p > 0 && q > 0) {
            totalShares += q;
            totalAmount += p * q;
          }
        });
        const avgPrice = totalShares > 0 ? totalAmount / totalShares : 0;
        const cmpVal = parseFloat(stockCmp);
        const hasCmp = !isNaN(cmpVal) && cmpVal > 0 && totalShares > 0;
        const currentValue = hasCmp ? cmpVal * totalShares : 0;
        const pnl = hasCmp ? currentValue - totalAmount : 0;
        return {
          stockStats: { totalShares, totalAmount, avgPrice, hasCmp, currentValue, pnl },
        };
      }

      case 'xirr-calculator': {
        const xirrVal = computeXIRR(xirrRows);
        let totalInv = 0;
        let totalOut = 0;
        xirrRows.forEach((row) => {
          const amt = parseFloat(row.amount) || 0;
          if (row.type === 'invest') totalInv += amt;
          else totalOut += amt;
        });
        const netGain = totalOut - totalInv;
        return {
          xirrStats: { xirrVal, totalInv, totalOut, netGain },
        };
      }

      default:
        return {};
    }
  }, [
    slug, sipMonthly, lumpsumAmt, rate, years, swpCorpus, swpWithdrawal, mfMode,
    stepUpPct, targetCorpus, ssyYearly, ssyAge, ssyStartYear, ppfYearly,
    epfBasic, epfAge, epfRetireAge, epfHike, epfEmpPct, principal, rdMonthly, ciFreq,
    loanAmt, gstAmt, gstMode, cagrInitial, cagrFinal, cagrYears, gratuitySalary, gratuityYears,
    hraBasic, hraReceived, hraRentPaid, hraIsMetro, npsMonthly, npsAge, npsAnnuityPct, npsAnnuityRate,
    apyAge, apyPension, retCurrentAge, retAge, retLifeExp, retMonthlyExp, retExistingSavings,
    retInflation, retPreReturn, retPostReturn, taxIncome, taxAgeGroup, taxIsSalaried,
    tax80C, tax80D, taxHRA, taxNPS, elssYearly, elssTaxSlab, stockLots, stockCmp, xirrRows
  ]);

  // Render Specialized Stock Average Calculator (Groww style)
  if (slug === 'stock-average-calculator') {
    const s = output.stockStats || { totalShares: 0, totalAmount: 0, avgPrice: 0 };
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
            Enter Share Purchase Lots
          </span>
          <button
            type="button"
            onClick={resetDefaults}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              background: '#F1F5F9',
              border: '1px solid #CBD5E1',
              borderRadius: '8px',
              padding: '5px 10px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#475569',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '16px' }}>
          {stockLots.map((lot, idx) => (
            <div
              key={lot.id}
              style={{
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '14px 16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#0A1628' }}>Share {idx + 1}</span>
                {stockLots.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setStockLots(stockLots.filter((l) => l.id !== lot.id))}
                    aria-label={`Remove Share ${idx + 1}`}
                    style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '2px' }}
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', color: '#64748B', fontWeight: 600, display: 'block', marginBottom: '5px' }}>Buy Price</label>
                  <div style={{ display: 'flex', alignItems: 'center', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '8px', padding: '8px 10px' }}>
                    <span style={{ color: '#047857', fontWeight: 700, marginRight: '6px' }}>₹</span>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={lot.price}
                      onChange={(e) => {
                        const val = e.target.value;
                        setStockLots(stockLots.map((l) => (l.id === lot.id ? { ...l, price: val } : l)));
                      }}
                      style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', fontWeight: 700, fontSize: '14.5px', color: '#065F46', textAlign: 'right' }}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: '#64748B', fontWeight: 600, display: 'block', marginBottom: '5px' }}>Quantity</label>
                  <div style={{ display: 'flex', alignItems: 'center', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '8px', padding: '8px 10px' }}>
                    <span style={{ color: '#0369A1', fontWeight: 700, marginRight: '6px', fontSize: '12px' }}>Qty</span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={lot.qty}
                      onChange={(e) => {
                        const val = e.target.value;
                        setStockLots(stockLots.map((l) => (l.id === lot.id ? { ...l, qty: val } : l)));
                      }}
                      style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', fontWeight: 700, fontSize: '14.5px', color: '#0369A1', textAlign: 'right' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px' }}>
          <button
            type="button"
            onClick={() => setStockLots([...stockLots, { id: Date.now(), price: '', qty: '' }])}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#FFFFFF',
              border: '1.5px solid #CBD5E1',
              borderRadius: '10px',
              padding: '8px 16px',
              fontSize: '13.5px',
              fontWeight: 700,
              color: '#0A1628',
              cursor: 'pointer',
            }}
          >
            Add More <Plus size={15} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#64748B' }}>Current Price (Optional):</label>
            <input
              type="number"
              placeholder="₹ CMP"
              value={stockCmp}
              onChange={(e) => setStockCmp(e.target.value)}
              style={{
                width: '100px',
                padding: '6px 10px',
                borderRadius: '8px',
                border: '1px solid #CBD5E1',
                fontSize: '13px',
                fontWeight: 600,
              }}
            />
          </div>
        </div>

        <div style={{ borderTop: '1px dashed #CBD5E1', paddingTop: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', color: '#475569' }}>
            <span>Total Shares</span>
            <strong style={{ color: '#0A1628', fontSize: '16px' }}>{s.totalShares.toLocaleString('en-IN')}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', color: '#475569' }}>
            <span>Total Amount</span>
            <strong style={{ color: '#0A1628', fontSize: '16px' }}>{formatINR(s.totalAmount)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', background: '#EFF6FF', padding: '12px 14px', borderRadius: '10px', border: '1px solid #BFDBFE' }}>
            <span style={{ fontWeight: 700, color: '#0369A1' }}>Average Price</span>
            <strong style={{ color: '#008AD8', fontSize: '19px', fontWeight: 800 }}>₹{s.avgPrice.toFixed(2)}</strong>
          </div>
          {s.hasCmp && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14.5px', padding: '8px 14px', borderRadius: '8px', background: s.pnl >= 0 ? '#ECFDF5' : '#FEF2F2' }}>
              <span style={{ fontWeight: 600, color: s.pnl >= 0 ? '#065F46' : '#991B1B' }}>Unrealized P&L</span>
              <strong style={{ color: s.pnl >= 0 ? '#059669' : '#DC2626' }}>
                {s.pnl >= 0 ? '+' : ''}{formatINR(s.pnl)} ({s.totalAmount > 0 ? ((s.pnl / s.totalAmount) * 100).toFixed(2) : '0.00'}%)
              </strong>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Render Specialized XIRR Calculator
  if (slug === 'xirr-calculator') {
    const x = output.xirrStats || { xirrVal: null, totalInv: 0, totalOut: 0, netGain: 0 };
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
            Cashflow Transactions (Investments & Valuation)
          </span>
          <button
            type="button"
            onClick={resetDefaults}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              background: '#F1F5F9',
              border: '1px solid #CBD5E1',
              borderRadius: '8px',
              padding: '5px 10px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#475569',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={12} /> Reset Sample
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
          {xirrRows.map((row) => (
            <div
              key={row.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1.2fr 1.2fr auto',
                gap: '8px',
                alignItems: 'center',
                background: '#F8FAFC',
                padding: '10px',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
              }}
              className="xirr-row-grid"
            >
              <input
                type="date"
                value={row.date}
                onChange={(e) => setXirrRows(xirrRows.map((r) => (r.id === row.id ? { ...r, date: e.target.value } : r)))}
                style={{ padding: '7px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 600 }}
              />
              <select
                value={row.type}
                onChange={(e) => setXirrRows(xirrRows.map((r) => (r.id === row.id ? { ...r, type: e.target.value } : r)))}
                style={{ padding: '7px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 600, background: '#FFFFFF' }}
              >
                <option value="invest">Invest (-)</option>
                <option value="withdraw">Withdraw / Value (+)</option>
              </select>
              <input
                type="number"
                min="0"
                value={row.amount}
                onChange={(e) => setXirrRows(xirrRows.map((r) => (r.id === row.id ? { ...r, amount: e.target.value } : r)))}
                placeholder="₹ Amount"
                style={{ padding: '7px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', fontWeight: 700, textAlign: 'right' }}
              />
              {xirrRows.length > 2 ? (
                <button
                  type="button"
                  onClick={() => setXirrRows(xirrRows.filter((r) => r.id !== row.id))}
                  style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '4px' }}
                >
                  <Trash2 size={15} />
                </button>
              ) : (
                <div style={{ width: '23px' }} />
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setXirrRows([...xirrRows, { id: Date.now(), date: '2026-06-01', type: 'invest', amount: '25000' }])}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: '#FFFFFF',
            border: '1.5px solid #CBD5E1',
            borderRadius: '10px',
            padding: '8px 16px',
            fontSize: '13px',
            fontWeight: 700,
            color: '#0A1628',
            cursor: 'pointer',
            marginBottom: '20px',
          }}
        >
          <Plus size={14} /> Add Transaction Row
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
          <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>Total Invested</div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#0A1628' }}>{formatINR(x.totalInv)}</div>
          </div>
          <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>Total Value / Payout</div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#059669' }}>{formatINR(x.totalOut)}</div>
          </div>
          <div style={{ background: '#EFF6FF', border: '1.5px solid #93C5FD', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12px', color: '#0369A1', fontWeight: 700 }}>Annualized XIRR</div>
            <div style={{ fontSize: '22px', fontWeight: 800, color: '#008AD8' }}>
              {x.xirrVal !== null ? `${x.xirrVal.toFixed(2)}% p.a.` : 'Need ± Cashflows'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header Bar with Preset/Reset */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '22px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EFF6FF', color: '#0369A1', padding: '5px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 700 }}>
          <TrendingUp size={13} /> Drag sliders or type exact numbers to recalculate live
        </div>
        <button
          type="button"
          onClick={resetDefaults}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            background: '#F1F5F9',
            border: '1px solid #CBD5E1',
            borderRadius: '8px',
            padding: '5px 10px',
            fontSize: '12px',
            fontWeight: 600,
            color: '#475569',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={12} /> Reset Defaults
        </button>
      </div>

      {/* Category Presets / Toggles where useful */}
      {slug === 'mutual-fund-returns-calculator' && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            {[
              { id: 'sip', label: 'Monthly SIP' },
              { id: 'lumpsum', label: 'One-Time Lumpsum' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMfMode(m.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '999px',
                  border: mfMode === m.id ? 'none' : '1px solid #CBD5E1',
                  background: mfMode === m.id ? '#008AD8' : '#FFFFFF',
                  color: mfMode === m.id ? '#FFFFFF' : '#475569',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { name: 'Large Cap (11.5%)', r: 11.5 },
              { name: 'Flexi Cap (13%)', r: 13 },
              { name: 'Mid Cap (15%)', r: 15 },
              { name: 'Hybrid BAF (10%)', r: 10 },
              { name: 'Debt Fund (7.5%)', r: 7.5 },
            ].map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setRate(p.r)}
                style={{
                  padding: '5px 11px',
                  borderRadius: '8px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  background: rate === p.r ? '#FFF1EB' : '#F8FAFC',
                  border: rate === p.r ? '1px solid #FF6A13' : '1px solid #E2E8F0',
                  color: rate === p.r ? '#C2410C' : '#475569',
                  cursor: 'pointer',
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {slug === 'emi-calculator' && (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {[
            { name: 'Home Loan (8.75%)', amt: 3000000, r: 8.75, y: 20 },
            { name: 'Car Loan (9.2%)', amt: 1000000, r: 9.2, y: 5 },
            { name: 'Personal Loan (11.5%)', amt: 500000, r: 11.5, y: 3 },
          ].map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => { setLoanAmt(p.amt); setRate(p.r); setYears(p.y); }}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 700,
                background: rate === p.r ? '#EFF6FF' : '#F8FAFC',
                border: rate === p.r ? '1px solid #008AD8' : '1px solid #E2E8F0',
                color: rate === p.r ? '#0369A1' : '#475569',
                cursor: 'pointer',
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
      )}

      {slug === 'gst-calculator' && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            {[
              { id: 'exclusive', label: 'GST Exclusive (Add GST)' },
              { id: 'inclusive', label: 'GST Inclusive (Remove GST)' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setGstMode(m.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: gstMode === m.id ? 'none' : '1px solid #CBD5E1',
                  background: gstMode === m.id ? '#008AD8' : '#FFFFFF',
                  color: gstMode === m.id ? '#FFFFFF' : '#475569',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[5, 12, 18, 28].map((slab) => (
              <button
                key={slab}
                type="button"
                onClick={() => setRate(slab)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  background: rate === slab ? '#FFF1EB' : '#F8FAFC',
                  border: rate === slab ? '1px solid #FF6A13' : '1px solid #E2E8F0',
                  color: rate === slab ? '#C2410C' : '#475569',
                  cursor: 'pointer',
                }}
              >
                {slab}% GST
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main 2-Column Layout inside Calculator Card: Left Inputs | Right Donut + Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '28px', alignItems: 'start' }} className="calc-inner-grid">
        <div>
          {(slug === 'sip-calculator' || (slug === 'mutual-fund-returns-calculator' && mfMode === 'sip')) && (
            <>
              <SliderField label="Monthly Investment" value={sipMonthly} onChange={setSipMonthly} min={500} max={200000} step={500} prefix="₹" />
              <SliderField label="Expected Return Rate (p.a.)" value={rate} onChange={setRate} min={4} max={25} step={0.5} suffix="%" hint="Default 12% = long-term equity MF average" />
              <SliderField label="Time Period" value={years} onChange={setYears} min={1} max={40} step={1} suffix=" Yr" />
            </>
          )}

          {(slug === 'lumpsum-calculator' || (slug === 'mutual-fund-returns-calculator' && mfMode === 'lumpsum')) && (
            <>
              <SliderField label="Total One-Time Investment" value={lumpsumAmt} onChange={setLumpsumAmt} min={5000} max={10000000} step={5000} prefix="₹" />
              <SliderField label="Expected Return Rate (p.a.)" value={rate} onChange={setRate} min={4} max={25} step={0.5} suffix="%" hint="Default 12% = historical equity CAGR average" />
              <SliderField label="Time Period" value={years} onChange={setYears} min={1} max={40} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'step-up-sip-calculator' && (
            <>
              <SliderField label="Monthly SIP (Year 1)" value={sipMonthly} onChange={setSipMonthly} min={500} max={200000} step={500} prefix="₹" />
              <SliderField label="Annual Step-Up %" value={stepUpPct} onChange={setStepUpPct} min={0} max={30} step={1} suffix="%" hint="Recommended 10% matching yearly hikes" />
              <SliderField label="Expected Return Rate (p.a.)" value={rate} onChange={setRate} min={5} max={25} step={0.5} suffix="%" />
              <SliderField label="Time Period" value={years} onChange={setYears} min={1} max={35} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'goal-sip-calculator' && (
            <>
              <SliderField label="Target Financial Goal" value={targetCorpus} onChange={setTargetCorpus} min={500000} max={100000000} step={500000} prefix="₹" />
              <SliderField label="Expected Return Rate (p.a.)" value={rate} onChange={setRate} min={5} max={22} step={0.5} suffix="%" />
              <SliderField label="Years to Reach Goal" value={years} onChange={setYears} min={1} max={35} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'swp-calculator' && (
            <>
              <SliderField label="Total Investment Corpus" value={swpCorpus} onChange={setSwpCorpus} min={500000} max={50000000} step={100000} prefix="₹" />
              <SliderField label="Monthly Withdrawal" value={swpWithdrawal} onChange={setSwpWithdrawal} min={5000} max={500000} step={2500} prefix="₹" />
              <SliderField label="Expected Portfolio Return" value={rate} onChange={setRate} min={5} max={16} step={0.5} suffix="%" hint="Default 8.5% = Balanced Advantage average" />
              <SliderField label="Withdrawal Period" value={years} onChange={setYears} min={1} max={35} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'ssy-calculator' && (
            <>
              <SliderField label="Yearly Investment" value={ssyYearly} onChange={setSsyYearly} min={250} max={150000} step={500} prefix="₹" hint="Max ₹1,50,000/year eligible u/s 80C" />
              <SliderField label="Girl's Current Age" value={ssyAge} onChange={setSsyAge} min={0} max={10} step={1} suffix=" Yr" />
              <SliderField label="SSY Interest Rate" value={rate} onChange={setRate} min={6} max={10} step={0.1} suffix="%" hint="Official Govt SSY Rate: 8.2% p.a." />
              <SliderField label="Start Year" value={ssyStartYear} onChange={setSsyStartYear} min={2020} max={2030} step={1} />
            </>
          )}

          {slug === 'ppf-calculator' && (
            <>
              <SliderField label="Yearly PPF Investment" value={ppfYearly} onChange={setPpfYearly} min={500} max={150000} step={500} prefix="₹" />
              <SliderField label="Time Period (Years)" value={years} onChange={setYears} min={15} max={35} step={1} suffix=" Yr" hint="15 Yr minimum lock-in" />
              <SliderField label="Interest Rate (p.a.)" value={rate} onChange={setRate} min={5} max={10} step={0.1} suffix="%" hint="Official Govt PPF Rate: 7.1% p.a." />
            </>
          )}

          {slug === 'epf-calculator' && (
            <>
              <SliderField label="Monthly Basic Salary + DA" value={epfBasic} onChange={setEpfBasic} min={10000} max={300000} step={2500} prefix="₹" />
              <SliderField label="Your Current Age" value={epfAge} onChange={setEpfAge} min={18} max={56} step={1} suffix=" Yr" />
              <SliderField label="Annual Salary Increase" value={epfHike} onChange={setEpfHike} min={0} max={20} step={1} suffix="%" />
              <SliderField label="Employee Contribution" value={epfEmpPct} onChange={setEpfEmpPct} min={12} max={30} step={1} suffix="%" />
              <SliderField label="EPFO Interest Rate" value={rate} onChange={setRate} min={6} max={11} step={0.05} suffix="%" hint="Official EPFO Rate: 8.25% p.a." />
            </>
          )}

          {slug === 'fd-calculator' && (
            <>
              <SliderField label="Total Fixed Deposit" value={principal} onChange={setPrincipal} min={5000} max={10000000} step={5000} prefix="₹" />
              <SliderField label="Interest Rate (p.a.)" value={rate} onChange={setRate} min={3} max={11} step={0.25} suffix="%" hint="Default 7.0% = Indian bank FD average" />
              <SliderField label="Time Period" value={years} onChange={setYears} min={1} max={15} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'rd-calculator' && (
            <>
              <SliderField label="Monthly RD Deposit" value={rdMonthly} onChange={setRdMonthly} min={500} max={200000} step={500} prefix="₹" />
              <SliderField label="Interest Rate (p.a.)" value={rate} onChange={setRate} min={3} max={10} step={0.25} suffix="%" hint="Default 6.75% = major bank RD average" />
              <SliderField label="Time Period" value={years} onChange={setYears} min={1} max={10} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'emi-calculator' && (
            <>
              <SliderField label="Loan Amount" value={loanAmt} onChange={setLoanAmt} min={50000} max={50000000} step={50000} prefix="₹" />
              <SliderField label="Rate of Interest (p.a.)" value={rate} onChange={setRate} min={5} max={24} step={0.25} suffix="%" />
              <SliderField label="Loan Tenure" value={years} onChange={setYears} min={1} max={30} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'gst-calculator' && (
            <>
              <SliderField label={gstMode === 'exclusive' ? 'Base Amount' : 'Total GST-Inclusive Amount'} value={gstAmt} onChange={setGstAmt} min={100} max={1000000} step={500} prefix="₹" />
              <SliderField label="GST Rate %" value={rate} onChange={setRate} min={0} max={28} step={1} suffix="%" />
            </>
          )}

          {slug === 'cagr-calculator' && (
            <>
              <SliderField label="Initial Investment" value={cagrInitial} onChange={setCagrInitial} min={1000} max={10000000} step={5000} prefix="₹" />
              <SliderField label="Final Maturity Value" value={cagrFinal} onChange={setCagrFinal} min={1000} max={50000000} step={5000} prefix="₹" />
              <SliderField label="Duration of Investment" value={cagrYears} onChange={setCagrYears} min={1} max={40} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'gratuity-calculator' && (
            <>
              <SliderField label="Last Drawn Monthly Salary (Basic + DA)" value={gratuitySalary} onChange={setGratuitySalary} min={5000} max={500000} step={2500} prefix="₹" />
              <SliderField label="Years of Continuous Service" value={gratuityYears} onChange={setGratuityYears} min={1} max={45} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'hra-calculator' && (
            <>
              <SliderField label="Annual Basic + DA Salary" value={hraBasic} onChange={setHraBasic} min={100000} max={5000000} step={25000} prefix="₹" />
              <SliderField label="Annual HRA Received" value={hraReceived} onChange={setHraReceived} min={0} max={2500000} step={10000} prefix="₹" />
              <SliderField label="Actual Annual Rent Paid" value={hraRentPaid} onChange={setHraRentPaid} min={0} max={2500000} step={10000} prefix="₹" />
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#1E293B' }}>Do you live in a Metro City (Delhi, Mumbai, Kolkata, Chennai)?</span>
                <button
                  type="button"
                  onClick={() => setHraIsMetro(!hraIsMetro)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '12.5px',
                    border: 'none',
                    cursor: 'pointer',
                    background: hraIsMetro ? '#008AD8' : '#E2E8F0',
                    color: hraIsMetro ? '#FFFFFF' : '#334155',
                  }}
                >
                  {hraIsMetro ? 'Yes (50%)' : 'No (40%)'}
                </button>
              </div>
            </>
          )}

          {slug === 'nps-calculator' && (
            <>
              <SliderField label="Monthly NPS Contribution" value={npsMonthly} onChange={setNpsMonthly} min={500} max={150000} step={500} prefix="₹" />
              <SliderField label="Your Current Age" value={npsAge} onChange={setNpsAge} min={18} max={58} step={1} suffix=" Yr" />
              <SliderField label="Expected Return on Investment" value={rate} onChange={setRate} min={6} max={15} step={0.5} suffix="%" hint="Default 10% = historical blended E+C+G" />
              <SliderField label="Annuity Allocation (%)" value={npsAnnuityPct} onChange={setNpsAnnuityPct} min={40} max={100} step={5} suffix="%" hint="Minimum 40% mandatory annuity" />
              <SliderField label="Expected Annuity Rate" value={npsAnnuityRate} onChange={setNpsAnnuityRate} min={4} max={10} step={0.5} suffix="%" />
            </>
          )}

          {slug === 'nsc-calculator' && (
            <>
              <SliderField label="Amount Invested" value={principal} onChange={setPrincipal} min={1000} max={5000000} step={1000} prefix="₹" />
              <SliderField label="NSC Interest Rate (p.a.)" value={rate} onChange={setRate} min={5} max={10} step={0.1} suffix="%" hint="Official Govt NSC Rate: 7.7% p.a. (5 Yrs fixed)" />
            </>
          )}

          {slug === 'simple-interest-calculator' && (
            <>
              <SliderField label="Principal Amount" value={principal} onChange={setPrincipal} min={1000} max={10000000} step={5000} prefix="₹" />
              <SliderField label="Rate of Interest (p.a.)" value={rate} onChange={setRate} min={1} max={30} step={0.5} suffix="%" />
              <SliderField label="Time Period" value={years} onChange={setYears} min={1} max={30} step={1} suffix=" Yr" />
            </>
          )}

          {slug === 'compound-interest-calculator' && (
            <>
              <SliderField label="Principal Amount" value={principal} onChange={setPrincipal} min={1000} max={10000000} step={5000} prefix="₹" />
              <SliderField label="Interest Rate (p.a.)" value={rate} onChange={setRate} min={1} max={30} step={0.5} suffix="%" />
              <SliderField label="Time Period" value={years} onChange={setYears} min={1} max={35} step={1} suffix=" Yr" />
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}>Compounding:</span>
                {[
                  { n: 1, l: 'Yearly' },
                  { n: 2, l: 'Half-Yearly' },
                  { n: 4, l: 'Quarterly' },
                  { n: 12, l: 'Monthly' },
                ].map((f) => (
                  <button
                    key={f.n}
                    type="button"
                    onClick={() => setCiFreq(f.n)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 700,
                      border: ciFreq === f.n ? 'none' : '1px solid #CBD5E1',
                      background: ciFreq === f.n ? '#008AD8' : '#FFFFFF',
                      color: ciFreq === f.n ? '#FFFFFF' : '#475569',
                      cursor: 'pointer',
                    }}
                  >
                    {f.l}
                  </button>
                ))}
              </div>
            </>
          )}

          {slug === 'apy-calculator' && (
            <>
              <SliderField label="Your Joining Age" value={apyAge} onChange={setApyAge} min={18} max={40} step={1} suffix=" Yr" hint="Eligibility: 18 to 40 years" />
              <div style={{ marginTop: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: 600, color: '#1E293B', display: 'block', marginBottom: '10px' }}>
                  Desired Guaranteed Monthly Pension (From Age 60)
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[1000, 2000, 3000, 4000, 5000].map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setApyPension(tier)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '10px',
                        fontSize: '13.5px',
                        fontWeight: 700,
                        border: apyPension === tier ? 'none' : '1px solid #CBD5E1',
                        background: apyPension === tier ? '#008AD8' : '#FFFFFF',
                        color: apyPension === tier ? '#FFFFFF' : '#334155',
                        cursor: 'pointer',
                      }}
                    >
                      ₹{tier.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {slug === 'retirement-calculator' && (
            <>
              <SliderField label="Current Age" value={retCurrentAge} onChange={(v) => setRetCurrentAge(Math.min(retAge - 1, v))} min={18} max={58} step={1} suffix=" Yr" />
              <SliderField label="Retirement Age" value={retAge} onChange={(v) => setRetAge(Math.max(retCurrentAge + 1, v))} min={40} max={70} step={1} suffix=" Yr" />
              <SliderField label="Life Expectancy" value={retLifeExp} onChange={(v) => setRetLifeExp(Math.max(retAge + 5, v))} min={65} max={100} step={1} suffix=" Yr" />
              <SliderField label="Current Monthly Household Expenses" value={retMonthlyExp} onChange={setRetMonthlyExp} min={10000} max={500000} step={5000} prefix="₹" />
              <SliderField label="Existing Retirement Savings" value={retExistingSavings} onChange={setRetExistingSavings} min={0} max={20000000} step={100000} prefix="₹" />
              <SliderField label="Expected Inflation Rate" value={retInflation} onChange={setRetInflation} min={3} max={10} step={0.5} suffix="%" hint="Default 6% CPI average" />
              <SliderField label="Pre-Retirement Return (Accumulation)" value={retPreReturn} onChange={setRetPreReturn} min={6} max={18} step={0.5} suffix="%" hint="Default 12% Equity MF SIP" />
              <SliderField label="Post-Retirement Return (SWP)" value={retPostReturn} onChange={setRetPostReturn} min={5} max={13} step={0.5} suffix="%" hint="Default 8% Hybrid Fund" />
            </>
          )}

          {slug === 'income-tax-calculator' && (
            <>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
                <button
                  type="button"
                  onClick={() => setTaxIsSalaried(!taxIsSalaried)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    background: taxIsSalaried ? '#008AD8' : '#F1F5F9',
                    color: taxIsSalaried ? '#FFFFFF' : '#475569',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Salaried (Std Deduction Included)
                </button>
                {[
                  { id: 'below60', l: 'Age < 60' },
                  { id: 'senior', l: '60 – 80 Yrs' },
                  { id: 'supersenior', l: '80+ Yrs' },
                ].map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setTaxAgeGroup(a.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 700,
                      background: taxAgeGroup === a.id ? '#FFF1EB' : '#F8FAFC',
                      border: taxAgeGroup === a.id ? '1px solid #FF6A13' : '1px solid #E2E8F0',
                      color: taxAgeGroup === a.id ? '#C2410C' : '#475569',
                      cursor: 'pointer',
                    }}
                  >
                    {a.l}
                  </button>
                ))}
              </div>
              <SliderField label="Gross Annual Income" value={taxIncome} onChange={setTaxIncome} min={300000} max={10000000} step={50000} prefix="₹" />
              <SliderField label="Old Regime: Sec 80C (ELSS / PPF / EPF)" value={tax80C} onChange={setTax80C} min={0} max={150000} step={5000} prefix="₹" />
              <SliderField label="Old Regime: Sec 80D Health Insurance" value={tax80D} onChange={setTax80D} min={0} max={100000} step={5000} prefix="₹" />
              <SliderField label="Old Regime: Exempt HRA / Home Loan Int." value={taxHRA} onChange={setTaxHRA} min={0} max={500000} step={10000} prefix="₹" />
              <SliderField label="Old Regime: NPS Sec 80CCD(1B)" value={taxNPS} onChange={setTaxNPS} min={0} max={50000} step={5000} prefix="₹" />
            </>
          )}

          {slug === 'elss-calculator' && (
            <>
              <SliderField label="Annual ELSS Investment" value={elssYearly} onChange={setElssYearly} min={5000} max={500000} step={5000} prefix="₹" hint="Up to ₹1,50,000 eligible under Sec 80C" />
              <div style={{ marginBottom: '18px' }}>
                <label style={{ fontSize: '13.5px', fontWeight: 600, color: '#1E293B', display: 'block', marginBottom: '8px' }}>Your Tax Slab (Old Regime)</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[5, 20, 30].map((slab) => (
                    <button
                      key={slab}
                      type="button"
                      onClick={() => setElssTaxSlab(slab)}
                      style={{
                        padding: '6px 16px',
                        borderRadius: '8px',
                        fontSize: '13px',
                        fontWeight: 700,
                        border: elssTaxSlab === slab ? 'none' : '1px solid #CBD5E1',
                        background: elssTaxSlab === slab ? '#008AD8' : '#FFFFFF',
                        color: elssTaxSlab === slab ? '#FFFFFF' : '#475569',
                        cursor: 'pointer',
                      }}
                    >
                      {slab}% Slab
                    </button>
                  ))}
                </div>
              </div>
              <SliderField label="Expected ELSS Return (p.a.)" value={rate} onChange={setRate} min={6} max={22} step={0.5} suffix="%" />
              <SliderField label="Investment Horizon" value={years} onChange={setYears} min={3} max={25} step={1} suffix=" Yr" hint="3-Year statutory ELSS lock-in" />
            </>
          )}

          {slug === 'inflation-calculator' && (
            <>
              <SliderField label="Current Cost / Expense" value={principal} onChange={setPrincipal} min={5000} max={10000000} step={5000} prefix="₹" />
              <SliderField label="Annual Inflation Rate" value={rate} onChange={setRate} min={2} max={15} step={0.5} suffix="%" hint="India historical CPI average ~6%" />
              <SliderField label="Time Horizon" value={years} onChange={setYears} min={1} max={35} step={1} suffix=" Yr" />
            </>
          )}
        </div>

        {/* Right Side Breakdown Panel */}
        <div
          style={{
            background: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            padding: '22px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {output.donut && (
            <BreakdownDonut
              primaryVal={output.donut[0]}
              secondaryVal={output.donut[1]}
              primaryLabel={output.donut[2]}
              secondaryLabel={output.donut[3]}
              secondaryColor={output.donutSecondaryColor || '#008AD8'}
            />
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {(output.metrics || []).map((m, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: m.primary ? '12px 14px' : '8px 4px',
                  borderRadius: m.primary ? '10px' : '0',
                  background: m.primary ? '#EFF6FF' : 'transparent',
                  border: m.primary ? '1px solid #BFDBFE' : 'none',
                  borderBottom: !m.primary ? '1px solid #E2E8F0' : undefined,
                }}
              >
                <span style={{ fontSize: '13.5px', fontWeight: m.primary ? 700 : 600, color: m.primary ? '#0369A1' : '#64748B' }}>
                  {m.label}
                </span>
                <span
                  style={{
                    fontSize: m.primary ? '18px' : '15px',
                    fontWeight: 800,
                    color: m.primary ? '#008AD8' : m.highlight || '#0A1628',
                    textAlign: 'right',
                  }}
                >
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', fontSize: '11.5px', color: '#64748B', lineHeight: 1.45 }}>
            <Info size={14} style={{ color: '#008AD8', flexShrink: 0, marginTop: '2px' }} />
            <span>Calculations are mathematical projections based on selected inputs. Mutual fund investments are subject to market risks.</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .calc-range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 3px solid #008AD8;
          box-shadow: 0 2px 6px rgba(0, 138, 216, 0.35);
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .calc-range-slider::-webkit-slider-thumb:hover {
          transform: scale(1.12);
        }
        .calc-range-slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 3px solid #008AD8;
          box-shadow: 0 2px 6px rgba(0, 138, 216, 0.35);
          cursor: pointer;
        }
        @media (max-width: 820px) {
          .calc-inner-grid {
            grid-template-columns: 1fr !important;
          }
          .xirr-row-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

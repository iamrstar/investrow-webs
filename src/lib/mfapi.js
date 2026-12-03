// Server & Client utility library for MFapi.in (https://www.mfapi.in/docs/)
// Uses official unauthenticated REST endpoints with Next.js caching

export const MFAPI_BASE_URL = 'https://api.mfapi.in';

export const FEATURED_SCHEMES = [
  {
    schemeCode: 122640,
    name: 'Parag Parikh Flexi Cap Fund',
    fullName: 'Parag Parikh Flexi Cap Fund - Regular Plan - Growth',
    category: 'Flexi Cap',
    amc: 'PPFAS Mutual Fund',
  },
  {
    schemeCode: 101762,
    name: 'HDFC Flexi Cap Fund',
    fullName: 'HDFC Flexi Cap Fund - Regular Plan - Growth Option',
    category: 'Flexi Cap',
    amc: 'HDFC Mutual Fund',
  },
  {
    schemeCode: 105758,
    name: 'HDFC Mid Cap Fund',
    fullName: 'HDFC Mid Cap Fund - Regular Plan - Growth Option',
    category: 'Mid Cap',
    amc: 'HDFC Mutual Fund',
  },
  {
    schemeCode: 113177,
    name: 'Nippon India Small Cap Fund',
    fullName: 'Nippon India Small Cap Fund - Regular Plan - Growth Option',
    category: 'Small Cap',
    amc: 'Nippon India Mutual Fund',
  },
  {
    schemeCode: 108466,
    name: 'ICICI Prudential Large Cap Fund',
    fullName: 'ICICI Prudential Large Cap Fund (erstwhile Bluechip Fund) - Regular Plan - Growth',
    category: 'Large Cap',
    amc: 'ICICI Prudential Mutual Fund',
  },
  {
    schemeCode: 104908,
    name: 'Kotak Mid Cap Fund',
    fullName: 'Kotak Mid Cap Fund - Regular Plan - Growth',
    category: 'Mid Cap',
    amc: 'Kotak Mahindra Mutual Fund',
  },
  {
    schemeCode: 112932,
    name: 'Mirae Asset Large & Midcap Fund',
    fullName: 'Mirae Asset Large & Midcap Fund - Regular Plan - Growth',
    category: 'Large & Mid Cap',
    amc: 'Mirae Asset Mutual Fund',
  },
  {
    schemeCode: 112323,
    name: 'Axis ELSS Tax Saver Fund',
    fullName: 'Axis ELSS- Tax Saver Fund - Regular Plan - Growth Option',
    category: 'ELSS (Tax Saver)',
    amc: 'Axis Mutual Fund',
  },
  {
    schemeCode: 100119,
    name: 'HDFC Balanced Advantage Fund',
    fullName: 'HDFC Balanced Advantage Fund - Regular Plan - Growth Option',
    category: 'Balanced Advantage',
    amc: 'HDFC Mutual Fund',
  },
];

// Parse MFapi "DD-MM-YYYY" into UTC midnight timestamp (ms)
export function parseMfDateMs(ddmmyyyy) {
  if (!ddmmyyyy || typeof ddmmyyyy !== 'string') return NaN;
  const parts = ddmmyyyy.split('-');
  if (parts.length !== 3) return NaN;
  const d = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10) - 1;
  const y = parseInt(parts[2], 10);
  return Date.UTC(y, m, d);
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatMfDateDisplay(ddmmyyyy) {
  if (!ddmmyyyy) return '-';
  const parts = ddmmyyyy.split('-');
  if (parts.length !== 3) return ddmmyyyy;
  const mIdx = parseInt(parts[1], 10) - 1;
  return `${parts[0]} ${MONTHS_SHORT[mIdx] || parts[1]} ${parts[2]}`;
}

export function mfDateToIso(ddmmyyyy) {
  if (!ddmmyyyy) return '';
  const parts = ddmmyyyy.split('-');
  if (parts.length !== 3) return '';
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

// Find entry whose timestamp is closest to targetMs (preferring <= targetMs within 15 days tolerance)
function findClosestEntry(ascPoints, targetMs) {
  if (!ascPoints || ascPoints.length === 0) return null;
  let lo = 0;
  let hi = ascPoints.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ascPoints[mid].ts <= targetMs) lo = mid;
    else hi = mid - 1;
  }
  const candidate = ascPoints[lo];
  // Check next point if candidate is more than 10 days earlier
  if (lo + 1 < ascPoints.length && targetMs - candidate.ts > 10 * 86400000) {
    const nextPt = ascPoints[lo + 1];
    if (Math.abs(nextPt.ts - targetMs) < Math.abs(targetMs - candidate.ts)) {
      return nextPt;
    }
  }
  // Ensure point isn't wildly far from requested lookback (must be before latest point & within 25 days if >= inception)
  if (targetMs < ascPoints[0].ts - 5 * 86400000) return null;
  return candidate;
}

// Compute returns table & chart analytics from raw MFapi history (newest first)
export function analyzeHistoricalNav(rawData = []) {
  if (!Array.isArray(rawData) || rawData.length === 0) {
    return null;
  }

  // Parse into chronological ascending array
  const asc = [];
  for (let i = rawData.length - 1; i >= 0; i--) {
    const row = rawData[i];
    const nav = parseFloat(row.nav);
    const ts = parseMfDateMs(row.date);
    if (!isNaN(nav) && nav > 0 && !isNaN(ts)) {
      asc.push({
        date: row.date,
        isoDate: mfDateToIso(row.date),
        displayDate: formatMfDateDisplay(row.date),
        nav,
        ts,
      });
    }
  }

  if (asc.length === 0) return null;

  // Deduplicate & keep sorted ascending by ts
  asc.sort((a, b) => a.ts - b.ts);

  const latest = asc[asc.length - 1];
  const prev = asc.length >= 2 ? asc[asc.length - 2] : null;
  const inception = asc[0];

  const dayChange = prev ? latest.nav - prev.nav : 0;
  const dayChangePct = prev && prev.nav > 0 ? (dayChange / prev.nav) * 100 : 0;

  // 52-Week High/Low & All-Time High/Low
  const oneYearAgoMs = latest.ts - 365 * 86400000;
  let high52w = { nav: latest.nav, date: latest.displayDate };
  let low52w = { nav: latest.nav, date: latest.displayDate };
  let ath = { nav: latest.nav, date: latest.displayDate };

  for (const pt of asc) {
    if (pt.nav > ath.nav) ath = { nav: pt.nav, date: pt.displayDate };
    if (pt.ts >= oneYearAgoMs) {
      if (pt.nav > high52w.nav) high52w = { nav: pt.nav, date: pt.displayDate };
      if (pt.nav < low52w.nav) low52w = { nav: pt.nav, date: pt.displayDate };
    }
  }

  // Trailing period returns (Absolute for <= 1Y, Annualized CAGR for > 1Y)
  const calcPeriodReturn = (yearsBack, monthsBack, label) => {
    const d = new Date(latest.ts);
    if (yearsBack) d.setUTCFullYear(d.getUTCFullYear() - yearsBack);
    if (monthsBack) d.setUTCMonth(d.getUTCMonth() - monthsBack);
    const targetMs = d.getTime();
    const base = findClosestEntry(asc, targetMs);
    if (!base || base.nav <= 0 || base.ts >= latest.ts) {
      return { label, absPct: null, cagrPct: null, baseDate: null, baseNav: null };
    }
    const elapsedYears = (latest.ts - base.ts) / (365.25 * 86400000);
    const absPct = ((latest.nav - base.nav) / base.nav) * 100;
    const cagrPct =
      elapsedYears >= 1.0
        ? (Math.pow(latest.nav / base.nav, 1 / elapsedYears) - 1) * 100
        : absPct;
    return {
      label,
      absPct: Number(absPct.toFixed(2)),
      cagrPct: Number(cagrPct.toFixed(2)),
      isAnnualized: elapsedYears >= 1.0,
      baseDate: base.displayDate,
      baseNav: base.nav,
    };
  };

  const inceptionYears = (latest.ts - inception.ts) / (365.25 * 86400000);
  const maxAbs = ((latest.nav - inception.nav) / inception.nav) * 100;
  const maxCagr =
    inceptionYears >= 1.0
      ? (Math.pow(latest.nav / inception.nav, 1 / inceptionYears) - 1) * 100
      : maxAbs;

  const returns = {
    '1M': calcPeriodReturn(0, 1, '1 Month'),
    '3M': calcPeriodReturn(0, 3, '3 Months'),
    '6M': calcPeriodReturn(0, 6, '6 Months'),
    '1Y': calcPeriodReturn(1, 0, '1 Year'),
    '3Y': calcPeriodReturn(3, 0, '3 Years'),
    '5Y': calcPeriodReturn(5, 0, '5 Years'),
    MAX: {
      label: 'Since Inception',
      absPct: Number(maxAbs.toFixed(2)),
      cagrPct: Number(maxCagr.toFixed(2)),
      isAnnualized: inceptionYears >= 1.0,
      baseDate: inception.displayDate,
      baseNav: inception.nav,
    },
  };

  return {
    latest,
    prev,
    inception,
    dayChange: Number(dayChange.toFixed(4)),
    dayChangePct: Number(dayChangePct.toFixed(2)),
    high52w,
    low52w,
    ath,
    returns,
    totalDataPoints: asc.length,
    ascPoints: asc,
  };
}

// Simulate actual historical monthly SIP using real historical NAV dates
export function simulateRealHistoricalSip(ascPoints, monthlyAmount = 10000, years = 3) {
  if (!ascPoints || ascPoints.length < 10) return null;
  const latest = ascPoints[ascPoints.length - 1];
  const startDate = new Date(latest.ts);
  startDate.setUTCFullYear(startDate.getUTCFullYear() - years);

  // If fund is younger than requested years, clamp to inception
  const startMs = Math.max(ascPoints[0].ts, startDate.getTime());
  const totalMonths = Math.round((latest.ts - startMs) / (30.4375 * 86400000));
  if (totalMonths < 2) return null;

  let totalInvested = 0;
  let totalUnits = 0;
  const cashflows = [];

  for (let m = 0; m < totalMonths; m++) {
    const instDate = new Date(startMs);
    instDate.setUTCMonth(instDate.getUTCMonth() + m);
    const instMs = instDate.getTime();
    if (instMs >= latest.ts - 3 * 86400000) break;

    const entry = findClosestEntry(ascPoints, instMs);
    if (entry && entry.nav > 0) {
      totalInvested += monthlyAmount;
      totalUnits += monthlyAmount / entry.nav;
      cashflows.push({ ts: entry.ts, amt: -monthlyAmount });
    }
  }

  if (totalInvested === 0 || totalUnits === 0) return null;

  const currentValue = totalUnits * latest.nav;
  const absoluteProfit = currentValue - totalInvested;
  const absolutePct = (absoluteProfit / totalInvested) * 100;

  // Approximate real historical XIRR via bisection
  cashflows.push({ ts: latest.ts, amt: currentValue });
  const t0 = cashflows[0].ts;
  const npv = (r) =>
    cashflows.reduce((sum, cf) => sum + cf.amt / Math.pow(1 + r, (cf.ts - t0) / (365 * 86400000)), 0);
  let lo = -0.9;
  let hi = 3.0;
  let xirr = 0;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (npv(mid) > 0) lo = mid;
    else hi = mid;
    xirr = mid;
  }

  return {
    actualMonths: cashflows.length - 1,
    startDate: formatMfDateDisplay(ascPoints.find((p) => p.ts >= startMs)?.date || ascPoints[0].date),
    totalInvested: Math.round(totalInvested),
    totalUnits: Number(totalUnits.toFixed(3)),
    currentValue: Math.round(currentValue),
    absoluteProfit: Math.round(absoluteProfit),
    absolutePct: Number(absolutePct.toFixed(2)),
    xirrPct: Number((xirr * 100).toFixed(2)),
  };
}

// Downsample ascending points for clean SVG plotting
export function downsamplePoints(points, maxPoints = 180) {
  if (!points || points.length <= maxPoints) return points || [];
  const step = (points.length - 1) / (maxPoints - 1);
  const out = [];
  for (let i = 0; i < maxPoints - 1; i++) {
    out.push(points[Math.round(i * step)]);
  }
  out.push(points[points.length - 1]);
  return out;
}

export async function fetchSchemeServer(schemeCode) {
  try {
    const res = await fetch(`${MFAPI_BASE_URL}/mf/${schemeCode}`, {
      next: { revalidate: 1800 }, // Refresh every 30 mins on server
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json || json.status !== 'SUCCESS' || !Array.isArray(json.data) || json.data.length === 0) {
      return null;
    }
    return json;
  } catch (err) {
    console.error('MFapi server fetch failed:', err);
    return null;
  }
}

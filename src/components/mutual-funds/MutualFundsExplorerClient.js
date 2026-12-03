'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConsultModal from '@/components/ConsultModal';
import AIChatAdvisor from '@/components/AIChatAdvisor';
import StickyMobileBar from '@/components/StickyMobileBar';
import {
  FEATURED_SCHEMES,
  analyzeHistoricalNav,
  simulateRealHistoricalSip,
  downsamplePoints,
} from '@/lib/mfapi';
import {
  Search,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Info,
  Loader2,
  ExternalLink,
} from 'lucide-react';

// Interactive SVG Historical NAV Chart with Crosshair Tooltip
function InteractiveNavChart({ points, positive = true }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const svgRef = useRef(null);

  const chartPoints = useMemo(() => downsamplePoints(points, 180), [points]);

  if (!chartPoints || chartPoints.length < 2) {
    return (
      <div style={{ height: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B', fontSize: '14px' }}>
        Not enough historical data points for selected range.
      </div>
    );
  }

  const width = 760;
  const height = 280;
  const padLeft = 58;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  let minNav = Infinity;
  let maxNav = -Infinity;
  for (const p of chartPoints) {
    if (p.nav < minNav) minNav = p.nav;
    if (p.nav > maxNav) maxNav = p.nav;
  }
  const navPad = (maxNav - minNav) * 0.08 || maxNav * 0.05 || 1;
  const yMin = Math.max(0, minNav - navPad);
  const yMax = maxNav + navPad;
  const yRange = yMax - yMin || 1;

  const getX = (idx) => padLeft + (idx / (chartPoints.length - 1)) * plotW;
  const getY = (nav) => padTop + ((yMax - nav) / yRange) * plotH;

  const lineCoords = chartPoints.map((p, idx) => `${getX(idx).toFixed(1)},${getY(p.nav).toFixed(1)}`);
  const linePath = `M ${lineCoords.join(' L ')}`;
  const areaPath = `${linePath} L ${getX(chartPoints.length - 1).toFixed(1)},${(padTop + plotH).toFixed(1)} L ${padLeft.toFixed(1)},${(padTop + plotH).toFixed(1)} Z`;

  const strokeColor = positive ? '#059669' : '#DC2626';
  const fillStart = positive ? 'rgba(16, 185, 129, 0.24)' : 'rgba(220, 38, 38, 0.22)';
  const fillEnd = positive ? 'rgba(16, 185, 129, 0.0)' : 'rgba(220, 38, 38, 0.0)';

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const val = yMin + t * yRange;
    return { val, y: getY(val) };
  });

  const xTickIndices = [0, Math.floor((chartPoints.length - 1) * 0.33), Math.floor((chartPoints.length - 1) * 0.66), chartPoints.length - 1];

  const handlePointer = (clientX) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * width;
    const clamped = Math.max(padLeft, Math.min(padLeft + plotW, relX));
    const idx = Math.round(((clamped - padLeft) / plotW) * (chartPoints.length - 1));
    setHoverIdx(Math.max(0, Math.min(chartPoints.length - 1, idx)));
  };

  const activePt = hoverIdx !== null ? chartPoints[hoverIdx] : null;
  const activeX = hoverIdx !== null ? getX(hoverIdx) : 0;
  const activeY = activePt ? getY(activePt.nav) : 0;

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'none', cursor: 'crosshair' }}
        onMouseMove={(e) => handlePointer(e.clientX)}
        onTouchMove={(e) => {
          if (e.touches[0]) handlePointer(e.touches[0].clientX);
        }}
        onMouseLeave={() => setHoverIdx(null)}
        onTouchEnd={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id={`navGrad-${positive ? 'up' : 'dn'}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fillStart} />
            <stop offset="100%" stopColor={fillEnd} />
          </linearGradient>
        </defs>

        {/* Horizontal Grid Lines & Y-Axis Labels */}
        {yTicks.map((t, i) => (
          <g key={i}>
            <line
              x1={padLeft}
              y1={t.y}
              x2={padLeft + plotW}
              y2={t.y}
              stroke="#E2E8F0"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <text
              x={padLeft - 8}
              y={t.y + 4}
              textAnchor="end"
              fill="#64748B"
              fontSize="11"
              fontWeight="600"
            >
              ₹{t.val >= 1000 ? t.val.toFixed(0) : t.val.toFixed(1)}
            </text>
          </g>
        ))}

        {/* X-Axis Labels */}
        {xTickIndices.map((idx, i) => (
          <text
            key={i}
            x={getX(idx)}
            y={height - 10}
            textAnchor={i === 0 ? 'start' : i === xTickIndices.length - 1 ? 'end' : 'middle'}
            fill="#64748B"
            fontSize="11"
            fontWeight="600"
          >
            {chartPoints[idx]?.displayDate}
          </text>
        ))}

        {/* Area & Line */}
        <path d={areaPath} fill={`url(#navGrad-${positive ? 'up' : 'dn'})`} />
        <path d={linePath} fill="none" stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />

        {/* Hover Crosshair & Tooltip */}
        {activePt && (
          <g>
            <line
              x1={activeX}
              y1={padTop}
              x2={activeX}
              y2={padTop + plotH}
              stroke="#0F172A"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <circle cx={activeX} cy={activeY} r="5.5" fill={strokeColor} stroke="#FFFFFF" strokeWidth="2" />
            <g transform={`translate(${activeX > width * 0.68 ? activeX - 148 : activeX + 12}, ${Math.max(padTop, Math.min(padTop + plotH - 52, activeY - 26))})`}>
              <rect width="136" height="46" rx="8" fill="#0A1628" opacity="0.94" />
              <text x="10" y="18" fill="#94A3B8" fontSize="10.5" fontWeight="600">
                {activePt.displayDate}
              </text>
              <text x="10" y="36" fill="#FFFFFF" fontSize="13.5" fontWeight="800">
                NAV: ₹{activePt.nav.toFixed(4)}
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

export default function MutualFundsExplorerClient({ initialSchemeData = null, initialSchemeCode = 122640 }) {
  const [consultOpen, setConsultOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Mutual Fund Portfolio Review');

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [planFilter, setPlanFilter] = useState('regular'); // 'all' | 'regular' | 'direct'
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Active Scheme state
  const [activeCode, setActiveCode] = useState(initialSchemeCode);
  const [schemePayload, setSchemePayload] = useState(initialSchemeData);
  const [loadingScheme, setLoadingScheme] = useState(!initialSchemeData);
  const [schemeError, setSchemeError] = useState('');

  // Chart & Filter state
  const [timeframe, setTimeframe] = useState('3Y'); // '1M' | '3M' | '6M' | '1Y' | '3Y' | '5Y' | 'MAX' | 'CUSTOM'
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  // Historical SIP Backtester state
  const [backtestSipAmt, setBacktestSipAmt] = useState(10000);
  const [backtestYears, setBacktestYears] = useState(3);

  // Historical Data Table Pagination state
  const [tablePage, setTablePage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(15);
  const [tableDateFilter, setTableDateFilter] = useState('');

  const handleOpenConsult = (service = 'Mutual Fund Selection') => {
    setSelectedService(service);
    setConsultOpen(true);
  };

  // Debounced live search against /api/mf/search
  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/mf/search?q=${encodeURIComponent(q)}&plan=${planFilter}`);
        const json = await res.json();
        setSearchResults(json.results || []);
        setDropdownOpen(true);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setSearching(false);
      }
    }, 280);

    return () => clearTimeout(timer);
  }, [searchQuery, planFilter]);

  // Load scheme full history when activeCode changes (unless initialSchemeData already matches)
  useEffect(() => {
    if (initialSchemeData && String(initialSchemeData?.meta?.scheme_code) === String(activeCode) && schemePayload === initialSchemeData) {
      return;
    }

    let cancelled = false;
    async function load() {
      setLoadingScheme(true);
      setSchemeError('');
      setTablePage(1);
      try {
        const res = await fetch(`/api/mf/${activeCode}`);
        const json = await res.json();
        if (!res.ok || json.error) {
          throw new Error(json.error || 'Could not load scheme NAV history');
        }
        if (!cancelled) {
          setSchemePayload(json);
        }
      } catch (err) {
        if (!cancelled) {
          setSchemeError(err.message || 'Failed to fetch historical data from MFapi.in');
        }
      } finally {
        if (!cancelled) {
          setLoadingScheme(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [activeCode]);

  const analysis = useMemo(() => {
    if (!schemePayload?.data) return null;
    return analyzeHistoricalNav(schemePayload.data);
  }, [schemePayload]);

  // Filtered chart points by selected timeframe / custom range
  const filteredChartPoints = useMemo(() => {
    if (!analysis?.ascPoints) return [];
    const asc = analysis.ascPoints;
    const latestTs = analysis.latest.ts;

    if (timeframe === 'CUSTOM') {
      const sMs = customStart ? Date.parse(customStart) : asc[0].ts;
      const eMs = customEnd ? Date.parse(customEnd) + 86400000 : latestTs;
      return asc.filter((p) => p.ts >= sMs && p.ts <= eMs);
    }

    if (timeframe === 'MAX') return asc;

    const d = new Date(latestTs);
    if (timeframe === '1M') d.setUTCMonth(d.getUTCMonth() - 1);
    else if (timeframe === '3M') d.setUTCMonth(d.getUTCMonth() - 3);
    else if (timeframe === '6M') d.setUTCMonth(d.getUTCMonth() - 6);
    else if (timeframe === '1Y') d.setUTCFullYear(d.getUTCFullYear() - 1);
    else if (timeframe === '3Y') d.setUTCFullYear(d.getUTCFullYear() - 3);
    else if (timeframe === '5Y') d.setUTCFullYear(d.getUTCFullYear() - 5);

    const cutoff = d.getTime();
    const sliced = asc.filter((p) => p.ts >= cutoff);
    return sliced.length >= 2 ? sliced : asc;
  }, [analysis, timeframe, customStart, customEnd]);

  // Initialize custom date bounds when scheme changes
  useEffect(() => {
    if (analysis?.latest && analysis?.inception) {
      if (!customEnd) setCustomEnd(analysis.latest.isoDate);
      if (!customStart) {
        const d = new Date(analysis.latest.ts);
        d.setUTCFullYear(d.getUTCFullYear() - 1);
        setCustomStart(d.toISOString().slice(0, 10));
      }
    }
  }, [analysis]);

  const periodStats = useMemo(() => {
    if (!filteredChartPoints || filteredChartPoints.length < 2) return null;
    const first = filteredChartPoints[0];
    const last = filteredChartPoints[filteredChartPoints.length - 1];
    const changeAbs = last.nav - first.nav;
    const changePct = (changeAbs / first.nav) * 100;
    const elapsedYears = (last.ts - first.ts) / (365.25 * 86400000);
    const cagrPct = elapsedYears >= 1.0 ? (Math.pow(last.nav / first.nav, 1 / elapsedYears) - 1) * 100 : null;
    let hi = -Infinity;
    let lo = Infinity;
    for (const p of filteredChartPoints) {
      if (p.nav > hi) hi = p.nav;
      if (p.nav < lo) lo = p.nav;
    }
    return { first, last, changeAbs, changePct, cagrPct, hi, lo };
  }, [filteredChartPoints]);

  // Real Historical SIP Backtest
  const sipBacktest = useMemo(() => {
    if (!analysis?.ascPoints) return null;
    return simulateRealHistoricalSip(analysis.ascPoints, backtestSipAmt, backtestYears);
  }, [analysis, backtestSipAmt, backtestYears]);

  // Historical Table rows (newest first, with daily change)
  const tableRows = useMemo(() => {
    if (!analysis?.ascPoints) return [];
    const asc = analysis.ascPoints;
    const desc = [];
    for (let i = asc.length - 1; i >= 0; i--) {
      const cur = asc[i];
      const prev = i > 0 ? asc[i - 1] : null;
      const diff = prev ? cur.nav - prev.nav : 0;
      const pct = prev && prev.nav > 0 ? (diff / prev.nav) * 100 : 0;
      if (
        tableDateFilter &&
        !cur.date.includes(tableDateFilter) &&
        !cur.isoDate.includes(tableDateFilter) &&
        !cur.displayDate.toLowerCase().includes(tableDateFilter.toLowerCase())
      ) {
        continue;
      }
      desc.push({ ...cur, diff, pct });
    }
    return desc;
  }, [analysis, tableDateFilter]);

  const totalTablePages = Math.max(1, Math.ceil(tableRows.length / rowsPerPage));
  const pagedRows = tableRows.slice((tablePage - 1) * rowsPerPage, tablePage * rowsPerPage);

  // CSV Export of Historical NAV
  const handleDownloadCsv = () => {
    if (!tableRows.length || !schemePayload?.meta) return;
    const header = 'Date,ISO_Date,NAV_INR,Daily_Change_INR,Daily_Change_Pct\n';
    const body = tableRows
      .map((r) => `${r.date},${r.isoDate},${r.nav.toFixed(4)},${r.diff.toFixed(4)},${r.pct.toFixed(2)}%`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `investrow-nav-${schemePayload.meta.scheme_code}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const meta = schemePayload?.meta || {};

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
      <Header onOpenConsultModal={handleOpenConsult} />

      {/* Top Hero & Search Header */}
      <section
        style={{
          paddingTop: 'clamp(120px, 15vw, 144px)',
          paddingBottom: '40px',
          background: 'linear-gradient(135deg, #060E1A 0%, #0A1628 55%, #0F2342 100%)',
          color: '#FFFFFF',
          position: 'relative',
        }}
      >
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div style={{ textAlign: 'center', marginBottom: '26px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(0, 138, 216, 0.16)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                color: '#38BDF8',
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: 700,
                marginBottom: '14px',
              }}
            >
              <BarChart3 size={14} /> Live AMFI Mutual Fund NAV &amp; Historical Performance Explorer
            </div>

            <h1 style={{ fontSize: 'clamp(26px, 4.2vw, 40px)', fontWeight: 800, lineHeight: 1.18, marginBottom: '10px', letterSpacing: '-0.02em' }}>
              Mutual Fund <span className="gradient-text-orange">Historical NAV</span> &amp; Returns Lookup
            </h1>
            <p style={{ fontSize: '14.5px', color: '#94A3B8', maxWidth: '720px', margin: '0 auto', lineHeight: 1.6 }}>
              Search 40,000+ Indian mutual fund schemes powered by MFapi live feeds. Analyze historical NAV charts, rolling 1Y/3Y/5Y CAGR, backtest real SIP returns, and download historical NAV tables.
            </p>
          </div>

          {/* Live Search Bar + Plan Filter */}
          <div style={{ maxWidth: '780px', margin: '0 auto', position: 'relative' }}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '14px',
                padding: '6px 8px 6px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.28)',
                flexWrap: 'wrap',
              }}
            >
              <Search size={18} style={{ color: '#64748B', flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search any mutual fund (e.g., HDFC Mid Cap, Parag Parikh, SBI Small Cap, Nippon)..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim().length >= 2) setDropdownOpen(true);
                }}
                onFocus={() => {
                  if (searchResults.length > 0) setDropdownOpen(true);
                }}
                aria-label="Search mutual fund scheme"
                style={{
                  flex: 1,
                  minWidth: '200px',
                  border: 'none',
                  outline: 'none',
                  fontSize: '14.5px',
                  color: '#0A1628',
                  padding: '8px 0',
                  background: 'transparent',
                }}
              />

              {/* Plan Switch */}
              <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '10px' }}>
                {[
                  { id: 'regular', label: 'Regular' },
                  { id: 'direct', label: 'Direct' },
                  { id: 'all', label: 'All' },
                ].map((pf) => (
                  <button
                    key={pf.id}
                    type="button"
                    onClick={() => setPlanFilter(pf.id)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '7px',
                      border: 'none',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: planFilter === pf.id ? '#008AD8' : 'transparent',
                      color: planFilter === pf.id ? '#FFFFFF' : '#475569',
                    }}
                  >
                    {pf.label}
                  </button>
                ))}
              </div>

              {searching && <Loader2 size={18} style={{ color: '#008AD8', animation: 'spin 1s linear infinite' }} />}
            </div>

            {/* Search Dropdown Results */}
            {dropdownOpen && searchQuery.trim().length >= 2 && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  left: 0,
                  right: 0,
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  border: '1px solid #CBD5E1',
                  boxShadow: '0 24px 54px rgba(10, 22, 40, 0.3)',
                  maxHeight: '360px',
                  overflowY: 'auto',
                  zIndex: 60,
                }}
              >
                <div style={{ padding: '8px 14px', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#64748B', fontWeight: 600 }}>
                  <span>{searching ? 'Searching AMFI database...' : `${searchResults.length} matching schemes found`}</span>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(false)}
                    style={{ background: 'none', border: 'none', color: '#008AD8', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Close
                  </button>
                </div>

                {searchResults.length === 0 && !searching ? (
                  <div style={{ padding: '20px', textAlign: 'center', fontSize: '13.5px', color: '#64748B' }}>
                    No schemes found for &ldquo;{searchQuery}&rdquo;. Try switching plan filter to &ldquo;All&rdquo;.
                  </div>
                ) : (
                  searchResults.map((item) => (
                    <button
                      key={item.schemeCode}
                      type="button"
                      onClick={() => {
                        setActiveCode(item.schemeCode);
                        setDropdownOpen(false);
                        setSearchQuery('');
                      }}
                      style={{
                        width: '100%',
                        padding: '11px 16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '12px',
                        background: String(activeCode) === String(item.schemeCode) ? '#EFF6FF' : '#FFFFFF',
                        border: 'none',
                        borderBottom: '1px solid #F1F5F9',
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#0A1628' }}>{item.schemeName}</span>
                      <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#0369A1', background: '#EFF6FF', padding: '2px 8px', borderRadius: '6px', flexShrink: 0 }}>
                        #{item.schemeCode}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Curated Flagship Scheme Quick Chips */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '18px' }}>
            {FEATURED_SCHEMES.map((s) => {
              const active = String(activeCode) === String(s.schemeCode);
              return (
                <button
                  key={s.schemeCode}
                  type="button"
                  onClick={() => {
                    setActiveCode(s.schemeCode);
                    setDropdownOpen(false);
                  }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: 700,
                    border: active ? 'none' : '1px solid rgba(255, 255, 255, 0.16)',
                    background: active ? '#FF6A13' : 'rgba(255, 255, 255, 0.07)',
                    color: active ? '#FFFFFF' : '#CBD5E1',
                    cursor: 'pointer',
                  }}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ padding: '32px 0 64px', flex: 1 }}>
        <div className="container" style={{ maxWidth: '1120px' }}>
          {loadingScheme ? (
            <div style={{ background: '#FFFFFF', borderRadius: '18px', border: '1px solid #E2E8F0', padding: '64px 24px', textAlign: 'center' }}>
              <Loader2 size={32} style={{ color: '#008AD8', margin: '0 auto 12px', animation: 'spin 1s linear infinite' }} />
              <p style={{ fontSize: '15px', fontWeight: 700, color: '#0A1628', margin: 0 }}>
                Loading complete historical NAV data for Scheme #{activeCode}...
              </p>
            </div>
          ) : schemeError || !analysis ? (
            <div style={{ background: '#FFFFFF', borderRadius: '18px', border: '1px solid #FECACA', padding: '48px 24px', textAlign: 'center' }}>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#991B1B', marginBottom: '12px' }}>
                {schemeError || 'Unable to load scheme historical NAV data right now.'}
              </p>
              <button
                type="button"
                onClick={() => setActiveCode(122640)}
                className="btn-orange"
                style={{ padding: '10px 20px', fontSize: '13.5px' }}
              >
                Load Parag Parikh Flexi Cap Fund
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
              {/* 1. Scheme Header & Live NAV Card */}
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1px solid #E2E8F0',
                  padding: 'clamp(20px, 3.5vw, 28px)',
                  boxShadow: '0 8px 28px rgba(10, 22, 40, 0.05)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
                  <div style={{ flex: '1 1 460px' }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                      {meta.fund_house && (
                        <span style={{ fontSize: '11.5px', fontWeight: 700, background: '#EFF6FF', color: '#0369A1', padding: '3px 10px', borderRadius: '999px' }}>
                          {meta.fund_house}
                        </span>
                      )}
                      {meta.scheme_category && (
                        <span style={{ fontSize: '11.5px', fontWeight: 700, background: '#F1F5F9', color: '#475569', padding: '3px 10px', borderRadius: '999px' }}>
                          {meta.scheme_category}
                        </span>
                      )}
                      <span style={{ fontSize: '11.5px', fontWeight: 700, background: '#FFF1EB', color: '#C2410C', padding: '3px 10px', borderRadius: '999px' }}>
                        Code: {meta.scheme_code}
                      </span>
                      {meta.isin_growth && (
                        <span style={{ fontSize: '11.5px', fontWeight: 600, background: '#ECFDF5', color: '#047857', padding: '3px 10px', borderRadius: '999px' }}>
                          ISIN: {meta.isin_growth}
                        </span>
                      )}
                    </div>

                    <h2 style={{ fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 800, color: '#0A1628', lineHeight: 1.25, marginBottom: '10px' }}>
                      {meta.scheme_name}
                    </h2>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={() => handleOpenConsult(`SIP / Portfolio Inquiry: ${meta.scheme_name}`)}
                        className="btn-orange"
                        style={{ padding: '9px 18px', fontSize: '13px' }}
                      >
                        <Sparkles size={14} /> Start SIP in This Fund
                      </button>
                      <Link
                        href={`/mutual-funds/${meta.scheme_code}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '12.5px',
                          fontWeight: 700,
                          color: '#008AD8',
                          textDecoration: 'none',
                          padding: '8px 12px',
                          borderRadius: '8px',
                          background: '#EFF6FF',
                        }}
                      >
                        Dedicated Fund Page <ExternalLink size={12} />
                      </Link>
                    </div>
                  </div>

                  {/* Live Latest NAV Readout */}
                  <div
                    style={{
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '14px',
                      padding: '16px 22px',
                      minWidth: '220px',
                      textAlign: 'right',
                    }}
                  >
                    <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '4px' }}>
                      Latest NAV ({analysis.latest.displayDate})
                    </div>
                    <div style={{ fontSize: '30px', fontWeight: 800, color: '#0A1628', lineHeight: 1.15 }}>
                      ₹{analysis.latest.nav.toFixed(4)}
                    </div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        marginTop: '6px',
                        fontSize: '13px',
                        fontWeight: 700,
                        color: analysis.dayChange >= 0 ? '#059669' : '#DC2626',
                      }}
                    >
                      {analysis.dayChange >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      <span>
                        {analysis.dayChange >= 0 ? '+' : ''}₹{analysis.dayChange.toFixed(4)} ({analysis.dayChangePct >= 0 ? '+' : ''}{analysis.dayChangePct}%) 1D
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Interactive Historical NAV Chart & Period Controls */}
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1px solid #E2E8F0',
                  padding: 'clamp(18px, 3.5vw, 28px)',
                  boxShadow: '0 6px 22px rgba(10, 22, 40, 0.04)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', marginBottom: '18px' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0A1628', margin: '0 0 4px' }}>
                      Historical NAV Chart ({analysis.totalDataPoints.toLocaleString('en-IN')} Trading Days)
                    </h3>
                    {periodStats && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', fontSize: '13px' }}>
                        <span style={{ fontWeight: 800, color: periodStats.changePct >= 0 ? '#059669' : '#DC2626' }}>
                          {periodStats.changePct >= 0 ? '+' : ''}{periodStats.changePct.toFixed(2)}% ({timeframe === 'CUSTOM' ? 'Custom Range' : `${timeframe} Return`})
                        </span>
                        {periodStats.cagrPct !== null && (
                          <span style={{ fontWeight: 700, color: '#008AD8', background: '#EFF6FF', padding: '2px 8px', borderRadius: '6px' }}>
                            CAGR: {periodStats.cagrPct >= 0 ? '+' : ''}{periodStats.cagrPct.toFixed(2)}% p.a.
                          </span>
                        )}
                        <span style={{ color: '#64748B' }}>
                          Range: ₹{periodStats.lo.toFixed(2)} – ₹{periodStats.hi.toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Timeframe Selector */}
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {['1M', '3M', '6M', '1Y', '3Y', '5Y', 'MAX', 'CUSTOM'].map((tf) => {
                      const active = timeframe === tf;
                      return (
                        <button
                          key={tf}
                          type="button"
                          onClick={() => setTimeframe(tf)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            fontWeight: 700,
                            border: active ? 'none' : '1px solid #E2E8F0',
                            background: active ? '#008AD8' : '#F8FAFC',
                            color: active ? '#FFFFFF' : '#475569',
                            cursor: 'pointer',
                          }}
                        >
                          {tf === 'CUSTOM' ? 'Custom' : tf}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Date Range Inputs */}
                {timeframe === 'CUSTOM' && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      flexWrap: 'wrap',
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      marginBottom: '16px',
                    }}
                  >
                    <Calendar size={15} style={{ color: '#008AD8' }} />
                    <label style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      From:
                      <input
                        type="date"
                        value={customStart}
                        min={analysis.inception.isoDate}
                        max={customEnd || analysis.latest.isoDate}
                        onChange={(e) => setCustomStart(e.target.value)}
                        style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12.5px' }}
                      />
                    </label>
                    <label style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      To:
                      <input
                        type="date"
                        value={customEnd}
                        min={customStart || analysis.inception.isoDate}
                        max={analysis.latest.isoDate}
                        onChange={(e) => setCustomEnd(e.target.value)}
                        style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12.5px' }}
                      />
                    </label>
                  </div>
                )}

                <InteractiveNavChart
                  points={filteredChartPoints}
                  positive={!periodStats || periodStats.changePct >= 0}
                />

                {/* Key Milestones Strip */}
                <div
                  style={{
                    marginTop: '18px',
                    paddingTop: '16px',
                    borderTop: '1px solid #F1F5F9',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                    gap: '12px',
                  }}
                >
                  <div style={{ background: '#F8FAFC', padding: '10px 14px', borderRadius: '10px' }}>
                    <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>52-Week High</div>
                    <div style={{ fontSize: '15px', fontWeight: 800, color: '#059669' }}>₹{analysis.high52w.nav.toFixed(2)}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8' }}>{analysis.high52w.date}</div>
                  </div>
                  <div style={{ background: '#F8FAFC', padding: '10px 14px', borderRadius: '10px' }}>
                    <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>52-Week Low</div>
                    <div style={{ fontSize: '15px', fontWeight: 800, color: '#DC2626' }}>₹{analysis.low52w.nav.toFixed(2)}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8' }}>{analysis.low52w.date}</div>
                  </div>
                  <div style={{ background: '#F8FAFC', padding: '10px 14px', borderRadius: '10px' }}>
                    <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>All-Time High NAV</div>
                    <div style={{ fontSize: '15px', fontWeight: 800, color: '#0A1628' }}>₹{analysis.ath.nav.toFixed(2)}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8' }}>{analysis.ath.date}</div>
                  </div>
                  <div style={{ background: '#F8FAFC', padding: '10px 14px', borderRadius: '10px' }}>
                    <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>Inception Data Start</div>
                    <div style={{ fontSize: '15px', fontWeight: 800, color: '#008AD8' }}>₹{analysis.inception.nav.toFixed(2)}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8' }}>{analysis.inception.displayDate}</div>
                  </div>
                </div>
              </div>

              {/* 3. Trailing Returns Matrix & Real Historical SIP Backtester */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '24px' }} className="mf-split-grid">
                {/* Trailing Returns */}
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '18px',
                    border: '1px solid #E2E8F0',
                    padding: '24px',
                    boxShadow: '0 4px 16px rgba(10, 22, 40, 0.03)',
                  }}
                >
                  <h3 style={{ fontSize: '17.5px', fontWeight: 800, color: '#0A1628', marginBottom: '6px' }}>
                    Historical Returns Breakdown
                  </h3>
                  <p style={{ fontSize: '12.5px', color: '#64748B', marginBottom: '16px' }}>
                    Point-to-point NAV returns computed directly from MFapi historical records (CAGR shown for ≥ 1 Year).
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(135px, 1fr))', gap: '10px' }}>
                    {Object.entries(analysis.returns).map(([key, item]) => (
                      <div
                        key={key}
                        style={{
                          border: '1px solid #E2E8F0',
                          borderRadius: '12px',
                          padding: '12px',
                          background: '#F8FAFC',
                        }}
                      >
                        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748B', marginBottom: '4px' }}>
                          {item.label}
                        </div>
                        {item.cagrPct !== null ? (
                          <>
                            <div
                              style={{
                                fontSize: '18px',
                                fontWeight: 800,
                                color: item.cagrPct >= 0 ? '#059669' : '#DC2626',
                              }}
                            >
                              {item.cagrPct >= 0 ? '+' : ''}{item.cagrPct}%
                            </div>
                            <div style={{ fontSize: '10.5px', color: '#64748B', marginTop: '2px' }}>
                              {item.isAnnualized ? `Abs: ${item.absPct}%` : 'Absolute'}
                            </div>
                          </>
                        ) : (
                          <div style={{ fontSize: '13px', fontWeight: 600, color: '#94A3B8' }}>N/A</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real Historical SIP Backtester */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, #0A1628 0%, #162B4D 100%)',
                    color: '#FFFFFF',
                    borderRadius: '18px',
                    padding: '24px',
                    boxShadow: '0 14px 36px rgba(10, 22, 40, 0.18)',
                  }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 106, 19, 0.2)', color: '#FF8A3D', fontSize: '11px', fontWeight: 800, padding: '3px 10px', borderRadius: '999px', marginBottom: '8px' }}>
                    REAL HISTORICAL NAV BACKTEST
                  </div>
                  <h3 style={{ fontSize: '17.5px', fontWeight: 800, marginBottom: '12px' }}>
                    If You Had Started a Monthly SIP Here
                  </h3>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
                    <div>
                      <label style={{ fontSize: '11.5px', color: '#94A3B8', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                        Monthly SIP (₹)
                      </label>
                      <select
                        value={backtestSipAmt}
                        onChange={(e) => setBacktestSipAmt(Number(e.target.value))}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', fontWeight: 700, fontSize: '13px' }}
                      >
                        {[2000, 5000, 10000, 25000, 50000].map((v) => (
                          <option key={v} value={v} style={{ color: '#0A1628' }}>₹{v.toLocaleString('en-IN')}/mo</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '11.5px', color: '#94A3B8', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                        Past Duration
                      </label>
                      <select
                        value={backtestYears}
                        onChange={(e) => setBacktestYears(Number(e.target.value))}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', fontWeight: 700, fontSize: '13px' }}
                      >
                        {[1, 3, 5, 10].map((y) => (
                          <option key={y} value={y} style={{ color: '#0A1628' }}>Past {y} {y === 1 ? 'Year' : 'Years'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {sipBacktest ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '14px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#CBD5E1' }}>
                        <span>Total Invested ({sipBacktest.actualMonths} installments from {sipBacktest.startDate})</span>
                        <strong>₹{sipBacktest.totalInvested.toLocaleString('en-IN')}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#CBD5E1' }}>
                        <span>Real Units Accumulated</span>
                        <strong>{sipBacktest.totalUnits.toLocaleString('en-IN')} units</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', paddingTop: '6px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <span style={{ color: '#38BDF8', fontWeight: 700 }}>Current Portfolio Value</span>
                        <strong style={{ color: '#4ADE80', fontSize: '18px' }}>₹{sipBacktest.currentValue.toLocaleString('en-IN')}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', color: '#94A3B8' }}>
                        <span>Actual Historical XIRR</span>
                        <strong style={{ color: sipBacktest.xirrPct >= 0 ? '#4ADE80' : '#F87171' }}>
                          {sipBacktest.xirrPct >= 0 ? '+' : ''}{sipBacktest.xirrPct}% p.a. (Gain: {sipBacktest.absolutePct}%)
                        </strong>
                      </div>
                    </div>
                  ) : (
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Insufficient historical dates to backtest this duration.</div>
                  )}
                </div>
              </div>

              {/* 4. Historical Daily NAV Data Table + CSV Download */}
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1px solid #E2E8F0',
                  padding: '24px',
                  boxShadow: '0 4px 16px rgba(10, 22, 40, 0.03)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0A1628', margin: '0 0 3px' }}>
                      Day-by-Day Historical NAV Ledger
                    </h3>
                    <span style={{ fontSize: '12.5px', color: '#64748B' }}>
                      Showing {pagedRows.length} of {tableRows.length.toLocaleString('en-IN')} historical NAV records
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      type="text"
                      placeholder="Filter date (e.g. 2025 or Dec)..."
                      value={tableDateFilter}
                      onChange={(e) => {
                        setTableDateFilter(e.target.value);
                        setTablePage(1);
                      }}
                      style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12.5px', width: '190px' }}
                    />
                    <select
                      value={rowsPerPage}
                      onChange={(e) => {
                        setRowsPerPage(Number(e.target.value));
                        setTablePage(1);
                      }}
                      style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 600 }}
                    >
                      <option value={15}>15 rows</option>
                      <option value={30}>30 rows</option>
                      <option value={50}>50 rows</option>
                    </select>
                    <button
                      type="button"
                      onClick={handleDownloadCsv}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 14px',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#0A1628',
                        color: '#FFFFFF',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      <Download size={14} /> Export CSV
                    </button>
                  </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
                    <thead>
                      <tr style={{ background: '#F8FAFC', borderBottom: '2px solid #E2E8F0', textAlign: 'left' }}>
                        <th style={{ padding: '10px 14px', color: '#475569', fontWeight: 700 }}>NAV Date</th>
                        <th style={{ padding: '10px 14px', color: '#475569', fontWeight: 700, textAlign: 'right' }}>Net Asset Value (NAV)</th>
                        <th style={{ padding: '10px 14px', color: '#475569', fontWeight: 700, textAlign: 'right' }}>Daily Change (₹)</th>
                        <th style={{ padding: '10px 14px', color: '#475569', fontWeight: 700, textAlign: 'right' }}>Daily Change (%)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pagedRows.map((row) => (
                        <tr key={row.date} style={{ borderBottom: '1px solid #F1F5F9' }}>
                          <td style={{ padding: '10px 14px', fontWeight: 600, color: '#0A1628' }}>{row.displayDate}</td>
                          <td style={{ padding: '10px 14px', fontWeight: 700, color: '#0A1628', textAlign: 'right' }}>₹{row.nav.toFixed(4)}</td>
                          <td style={{ padding: '10px 14px', fontWeight: 600, color: row.diff >= 0 ? '#059669' : '#DC2626', textAlign: 'right' }}>
                            {row.diff >= 0 ? '+' : ''}₹{row.diff.toFixed(4)}
                          </td>
                          <td style={{ padding: '10px 14px', fontWeight: 700, color: row.pct >= 0 ? '#059669' : '#DC2626', textAlign: 'right' }}>
                            {row.pct >= 0 ? '+' : ''}{row.pct.toFixed(2)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', flexWrap: 'wrap', gap: '10px' }}>
                  <span style={{ fontSize: '12.5px', color: '#64748B', fontWeight: 600 }}>
                    Page {tablePage} of {totalTablePages}
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      disabled={tablePage <= 1}
                      onClick={() => setTablePage((p) => Math.max(1, p - 1))}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '6px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        background: tablePage <= 1 ? '#F1F5F9' : '#FFFFFF',
                        color: tablePage <= 1 ? '#94A3B8' : '#0A1628',
                        fontWeight: 700,
                        fontSize: '12.5px',
                        cursor: tablePage <= 1 ? 'not-allowed' : 'pointer',
                      }}
                    >
                      <ChevronLeft size={14} /> Prev
                    </button>
                    <button
                      type="button"
                      disabled={tablePage >= totalTablePages}
                      onClick={() => setTablePage((p) => Math.min(totalTablePages, p + 1))}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '6px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        background: tablePage >= totalTablePages ? '#F1F5F9' : '#FFFFFF',
                        color: tablePage >= totalTablePages ? '#94A3B8' : '#0A1628',
                        fontWeight: 700,
                        fontSize: '12.5px',
                        cursor: tablePage >= totalTablePages ? 'not-allowed' : 'pointer',
                      }}
                    >
                      Next <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Regulatory & Attribution Notice */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '12px', color: '#64748B', background: '#FFFFFF', border: '1px solid #E2E8F0', padding: '14px 18px', borderRadius: '12px', lineHeight: 1.55 }}>
                <Info size={16} style={{ color: '#008AD8', flexShrink: 0, marginTop: '2px' }} />
                <span>
                  Historical NAV data is sourced via MFapi.in (AMFI public NAV repository). Past performance is not indicative of future results. Investrow Financial Services Pvt. Ltd. (AMFI Registered Mutual Fund Distributor ARN-194720) facilitates Regular Plan mutual fund transactions at ₹0 platform fee.
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <AIChatAdvisor onLeadSubmitted={() => {}} />
      <ConsultModal
        isOpen={consultOpen}
        initialService={selectedService}
        onClose={() => setConsultOpen(false)}
        onLeadSubmitted={() => {}}
      />
      <StickyMobileBar onOpenCallbackModal={() => handleOpenConsult('Mobile Live NAV Call')} />

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 880px) {
          .mf-split-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}

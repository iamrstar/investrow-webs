'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConsultModal from '@/components/ConsultModal';
import AIChatAdvisor from '@/components/AIChatAdvisor';
import StickyMobileBar from '@/components/StickyMobileBar';
import { CALCULATORS_LIST, CALCULATOR_CATEGORIES } from '@/data/calculatorsData';
import {
  Calculator,
  Search,
  ArrowRight,
  TrendingUp,
  Landmark,
  Receipt,
  Building2,
  LineChart,
  ShieldCheck,
  Sparkles,
  Phone,
} from 'lucide-react';

const CATEGORY_ICONS = {
  'mutual-funds': TrendingUp,
  'retirement-govt': Landmark,
  'tax-salary': Receipt,
  'loans-banking': Building2,
  'stocks-returns': LineChart,
};

export default function CalculatorsHubClient() {
  const [consultOpen, setConsultOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Financial & SIP Planning');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const handleOpenConsult = (service = 'Financial & SIP Planning') => {
    setSelectedService(service);
    setConsultOpen(true);
  };

  const filteredCalculators = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return CALCULATORS_LIST.filter((c) => {
      const catMatch = activeCategory === 'all' || c.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q) ||
        c.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [searchTerm, activeCategory]);

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
      <Header onOpenConsultModal={handleOpenConsult} />

      {/* Hero Section */}
      <section
        style={{
          paddingTop: 'clamp(124px, 16vw, 150px)',
          paddingBottom: '48px',
          background: 'linear-gradient(135deg, #060E1A 0%, #0A1628 55%, #0F2342 100%)',
          color: '#FFFFFF',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-60px',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 138, 216, 0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '880px' }}>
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
              fontSize: '12.5px',
              fontWeight: 700,
              marginBottom: '18px',
            }}
          >
            <Calculator size={14} /> 27 Free Indian Wealth, Tax & Investment Calculators
          </div>

          <h1
            style={{
              fontSize: 'clamp(28px, 4.5vw, 44px)',
              fontWeight: 800,
              lineHeight: 1.18,
              marginBottom: '14px',
              letterSpacing: '-0.02em',
            }}
          >
            Smart Financial <span className="gradient-text-orange">Calculators</span> for Every Goal
          </h1>

          <p
            style={{
              fontSize: 'clamp(14.5px, 2vw, 16.5px)',
              color: '#94A3B8',
              lineHeight: 1.6,
              marginBottom: '28px',
            }}
          >
            Pre-loaded with realistic average Indian market &amp; Government interest rates (12% Equity SIP, 8.2% SSY, 8.25% EPF, 7.1% PPF, 8.75% EMI). Drag sliders anytime to test your own scenario.
          </p>

          {/* Search Bar */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '14px',
              padding: '6px 8px 6px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              maxWidth: '620px',
              margin: '0 auto 24px',
              boxShadow: '0 16px 36px rgba(0, 0, 0, 0.25)',
            }}
          >
            <Search size={18} style={{ color: '#64748B', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search calculator (e.g., Retirement, SIP, PPF, SSY, Stock Average, Income Tax)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search calculators"
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: '14.5px',
                color: '#0A1628',
                padding: '8px 0',
                background: 'transparent',
              }}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                style={{
                  background: '#F1F5F9',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#475569',
                  cursor: 'pointer',
                }}
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {CALCULATOR_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '999px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    border: active ? 'none' : '1px solid rgba(255, 255, 255, 0.16)',
                    background: active ? '#FF6A13' : 'rgba(255, 255, 255, 0.06)',
                    color: active ? '#FFFFFF' : '#CBD5E1',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calculators Grid */}
      <section style={{ padding: '44px 0 64px', flex: 1 }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0A1628', margin: 0 }}>
              {activeCategory === 'all' ? 'All Financial Calculators' : CALCULATOR_CATEGORIES.find((c) => c.id === activeCategory)?.label} ({filteredCalculators.length})
            </h2>
            <span style={{ fontSize: '13px', color: '#64748B', fontWeight: 500 }}>
              AMFI Registered MFD (ARN-194720) • Free Unlimited Calculations
            </span>
          </div>

          {filteredCalculators.length === 0 ? (
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '48px 24px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#0A1628', marginBottom: '8px' }}>
                No calculator matched &ldquo;{searchTerm}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
                className="btn-orange"
                style={{ padding: '10px 20px', fontSize: '13.5px' }}
              >
                Show All {CALCULATORS_LIST.length} Calculators
              </button>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 310px), 1fr))',
                gap: '20px',
              }}
            >
              {filteredCalculators.map((calc) => {
                const IconComp = CATEGORY_ICONS[calc.category] || Calculator;
                return (
                  <Link
                    key={calc.slug}
                    href={`/calculator/${calc.slug}`}
                    className="calc-hub-card"
                    style={{
                      background: '#FFFFFF',
                      borderRadius: '16px',
                      border: '1px solid #E2E8F0',
                      padding: '22px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(10, 22, 40, 0.04)',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '14px' }}>
                        <div
                          style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '12px',
                            background: 'rgba(0, 138, 216, 0.1)',
                            color: '#008AD8',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <IconComp size={20} />
                        </div>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 700,
                            background: '#F1F5F9',
                            color: '#475569',
                            padding: '4px 9px',
                            borderRadius: '999px',
                          }}
                        >
                          {calc.categoryLabel}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '17.5px', fontWeight: 800, color: '#0A1628', marginBottom: '8px', lineHeight: 1.3 }}>
                        {calc.name}
                      </h3>
                      <p style={{ fontSize: '13.5px', color: '#64748B', lineHeight: 1.55, marginBottom: '14px' }}>
                        {calc.tagline}
                      </p>
                    </div>

                    <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#059669', background: '#ECFDF5', padding: '3px 8px', borderRadius: '6px' }}>
                        {calc.defaultRate}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: 700, color: '#008AD8' }}>
                        Calculate <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Bottom MFD CTA Card */}
          <div
            style={{
              marginTop: '48px',
              background: 'linear-gradient(135deg, #0A1628 0%, #152C50 100%)',
              borderRadius: '20px',
              padding: 'clamp(24px, 4vw, 36px)',
              color: '#FFFFFF',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px',
              boxShadow: '0 20px 44px rgba(10, 22, 40, 0.2)',
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#38BDF8', fontSize: '12px', fontWeight: 700, marginBottom: '8px' }}>
                <ShieldCheck size={14} /> AMFI Registered Mutual Fund Distributor (ARN-194720)
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '6px' }}>
                Need Help Selecting Top Mutual Fund Schemes for Your Calculation?
              </h3>
              <p style={{ fontSize: '14px', color: '#94A3B8', margin: 0, lineHeight: 1.55 }}>
                Speak directly with our Dhanbad &amp; Pan-India distribution desk for complimentary goal mapping, SIP setup, and portfolio review at ₹0 distributor fee.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => handleOpenConsult('Calculators Hub Consultation')}
                className="btn-orange"
                style={{ padding: '12px 24px', fontSize: '14px' }}
              >
                <Sparkles size={15} /> Book Free Portfolio Call
              </button>
              <a
                href="tel:+919102070777"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.22)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  fontSize: '13.5px',
                  fontWeight: 700,
                }}
              >
                <Phone size={14} /> +91 91020 70777
              </a>
            </div>
          </div>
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
      <StickyMobileBar onOpenCallbackModal={() => handleOpenConsult('Mobile Calculators Call')} />

      <style jsx global>{`
        .calc-hub-card:hover {
          transform: translateY(-4px);
          border-color: #93C5FD !important;
          box-shadow: 0 14px 32px rgba(0, 138, 216, 0.12) !important;
        }
      `}</style>
    </main>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConsultModal from '@/components/ConsultModal';
import AIChatAdvisor from '@/components/AIChatAdvisor';
import StickyMobileBar from '@/components/StickyMobileBar';
import CalculatorEngine from '@/components/calculators/CalculatorEngine';
import { getPopularCalculators, getMoreCalculators } from '@/data/calculatorsData';
import {
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Calculator,
  Info,
  MessageSquare,
} from 'lucide-react';

export default function CalculatorDetailClient({ calc }) {
  const [consultOpen, setConsultOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(calc.name);
  const [openFaq, setOpenFaq] = useState(0);

  const popularCalcs = getPopularCalculators();
  const moreCalcs = getMoreCalculators().filter((c) => !c.popular);

  const handleOpenConsult = (service = calc.name) => {
    setSelectedService(service);
    setConsultOpen(true);
  };

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
      <Header onOpenConsultModal={handleOpenConsult} />

      <section style={{ paddingTop: 'clamp(116px, 14vw, 136px)', paddingBottom: '64px', flex: 1 }}>
        <div className="container">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '6px',
              fontSize: '12.5px',
              color: '#64748B',
              marginBottom: '16px',
            }}
          >
            <Link href="/" style={{ color: '#64748B', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
            <ChevronRight size={13} />
            <Link href="/calculators" style={{ color: '#64748B', textDecoration: 'none', fontWeight: 600 }}>Calculators</Link>
            <ChevronRight size={13} />
            <span style={{ color: '#0A1628', fontWeight: 700 }}>{calc.name}</span>
          </nav>

          {/* Title & Default Assumption Pill */}
          <div style={{ marginBottom: '26px' }}>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  background: '#EFF6FF',
                  color: '#0369A1',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  border: '1px solid #BFDBFE',
                }}
              >
                {calc.categoryLabel}
              </span>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  background: '#ECFDF5',
                  color: '#047857',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  border: '1px solid #A7F3D0',
                }}
              >
                Default: {calc.defaultRate}
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(26px, 4vw, 34px)',
                fontWeight: 800,
                color: '#0A1628',
                lineHeight: 1.2,
                marginBottom: '8px',
                letterSpacing: '-0.02em',
              }}
            >
              {calc.name}
            </h1>
            <p style={{ fontSize: '15px', color: '#475569', margin: 0, maxWidth: '780px', lineHeight: 1.55 }}>
              {calc.tagline}
            </p>
          </div>

          {/* Main 2-Column Layout: Left Calculator + SEO Content | Right CTA + Popular & More Calculators */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 330px',
              gap: '28px',
              alignItems: 'start',
            }}
            className="calc-page-layout"
          >
            {/* LEFT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {/* Interactive Calculator Box */}
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1px solid #E2E8F0',
                  padding: 'clamp(18px, 3.5vw, 28px)',
                  boxShadow: '0 8px 28px rgba(10, 22, 40, 0.05)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    background: '#FFFBEB',
                    border: '1px solid #FDE68A',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    marginBottom: '22px',
                    fontSize: '12.5px',
                    color: '#92400E',
                    lineHeight: 1.45,
                  }}
                >
                  <Info size={15} style={{ flexShrink: 0, marginTop: '2px', color: '#D97706' }} />
                  <span>{calc.defaultRateNote}</span>
                </div>

                <CalculatorEngine slug={calc.slug} />

                {/* Inline Action Banner inside Calculator Card */}
                <div
                  style={{
                    marginTop: '24px',
                    paddingTop: '18px',
                    borderTop: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>
                    Want a personalized scheme shortlist for these goals?
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenConsult(`${calc.name} Goal Plan`)}
                    className="btn-orange"
                    style={{ padding: '10px 20px', fontSize: '13.5px' }}
                  >
                    Start This Plan With Investrow <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* SEO Content Card */}
              <article
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1px solid #E2E8F0',
                  padding: 'clamp(20px, 4vw, 32px)',
                  boxShadow: '0 4px 16px rgba(10, 22, 40, 0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                }}
              >
                <div>
                  <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0A1628', marginBottom: '10px' }}>
                    What is the {calc.name}?
                  </h2>
                  <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.7, margin: 0 }}>
                    {calc.whatIs}
                  </p>
                </div>

                <div>
                  <h2 style={{ fontSize: '19px', fontWeight: 800, color: '#0A1628', marginBottom: '10px' }}>
                    How to Use Investrow’s {calc.shortName}
                  </h2>
                  <ul style={{ margin: 0, paddingLeft: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {calc.howItWorks.map((step, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14.5px', color: '#334155', lineHeight: 1.55 }}>
                        <CheckCircle2 size={16} style={{ color: '#008AD8', flexShrink: 0, marginTop: '3px' }} />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 style={{ fontSize: '19px', fontWeight: 800, color: '#0A1628', marginBottom: '8px' }}>
                    {calc.example.title}
                  </h2>
                  <p style={{ fontSize: '14.5px', color: '#475569', marginBottom: '10px', lineHeight: 1.6 }}>
                    {calc.example.summary}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14.5px', color: '#1E293B', lineHeight: 1.55 }}>
                    {calc.example.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>

                {/* FAQs */}
                <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '20px' }}>
                  <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0A1628', marginBottom: '14px' }}>
                    Frequently Asked Questions (FAQs)
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {calc.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div
                          key={idx}
                          style={{
                            border: '1px solid #E2E8F0',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            background: isOpen ? '#F8FAFC' : '#FFFFFF',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '12px',
                              background: 'transparent',
                              border: 'none',
                              textAlign: 'left',
                              fontSize: '14.5px',
                              fontWeight: 700,
                              color: '#0A1628',
                              cursor: 'pointer',
                            }}
                          >
                            <span>{faq.q}</span>
                            {isOpen ? <ChevronUp size={16} style={{ color: '#008AD8', flexShrink: 0 }} /> : <ChevronDown size={16} style={{ color: '#64748B', flexShrink: 0 }} />}
                          </button>
                          {isOpen && (
                            <div style={{ padding: '0 16px 14px', fontSize: '14px', color: '#475569', lineHeight: 1.65 }}>
                              {faq.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            </div>

            {/* RIGHT SIDEBAR (Matches Groww reference layout + Investrow Brand) */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Top Branded CTA Card */}
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '22px 20px',
                  textAlign: 'center',
                  boxShadow: '0 6px 20px rgba(10, 22, 40, 0.04)',
                }}
              >
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #0A1628 0%, #1E3A8A 100%)',
                    color: '#38BDF8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 14px',
                  }}
                >
                  <ShieldCheck size={28} />
                </div>

                <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#0A1628', marginBottom: '6px' }}>
                  Invest With an AMFI Certified MFD
                </h3>
                <p style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5, marginBottom: '16px' }}>
                  Start goal-aligned SIPs across 40+ Mutual Fund Houses with ARN-194720. Zero platform fees.
                </p>

                <button
                  type="button"
                  onClick={() => handleOpenConsult(`Sidebar CTA - ${calc.name}`)}
                  className="btn-orange"
                  style={{ width: '100%', padding: '11px 16px', fontSize: '13.5px', marginBottom: '10px' }}
                >
                  <Sparkles size={14} /> Book Free Portfolio Call
                </button>

                <a
                  href={`https://wa.me/919102070777?text=${encodeURIComponent(`Hello Investrow, I just used your ${calc.name} and would like to discuss mutual fund options.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    width: '100%',
                    padding: '9px 14px',
                    borderRadius: '10px',
                    border: '1px solid #CBD5E1',
                    color: '#0F172A',
                    textDecoration: 'none',
                    fontSize: '12.5px',
                    fontWeight: 700,
                  }}
                >
                  <MessageSquare size={14} style={{ color: '#16A34A' }} /> Chat on WhatsApp
                </a>
              </div>

              {/* Popular Calculators Sidebar Table */}
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(10, 22, 40, 0.03)',
                }}
              >
                <div
                  style={{
                    padding: '14px 18px',
                    borderBottom: '1px solid #E2E8F0',
                    background: '#F8FAFC',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 800, color: '#0A1628' }}>Popular Calculators</span>
                  <Link href="/calculators" style={{ fontSize: '12px', fontWeight: 700, color: '#008AD8', textDecoration: 'none' }}>
                    View All
                  </Link>
                </div>
                <div>
                  {popularCalcs.map((item, idx) => {
                    const isActive = item.slug === calc.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/calculator/${item.slug}`}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '11px 18px',
                          fontSize: '13.5px',
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? '#008AD8' : '#334155',
                          background: isActive ? '#EFF6FF' : 'transparent',
                          textDecoration: 'none',
                          borderBottom: idx < popularCalcs.length - 1 ? '1px solid #F1F5F9' : 'none',
                        }}
                      >
                        <span>{item.name}</span>
                        {isActive && <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#008AD8' }} />}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* More Calculators Sidebar Table */}
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(10, 22, 40, 0.03)',
                }}
              >
                <div
                  style={{
                    padding: '14px 18px',
                    borderBottom: '1px solid #E2E8F0',
                    background: '#F8FAFC',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                  }}
                >
                  <Calculator size={15} style={{ color: '#008AD8' }} />
                  <span style={{ fontSize: '14px', fontWeight: 800, color: '#0A1628' }}>More Calculators</span>
                </div>
                <div>
                  {moreCalcs.map((item, idx) => {
                    const isActive = item.slug === calc.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/calculator/${item.slug}`}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '11px 18px',
                          fontSize: '13.5px',
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? '#008AD8' : '#334155',
                          background: isActive ? '#EFF6FF' : 'transparent',
                          textDecoration: 'none',
                          borderBottom: idx < moreCalcs.length - 1 ? '1px solid #F1F5F9' : 'none',
                        }}
                      >
                        <span>{item.name}</span>
                        {isActive && <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#008AD8' }} />}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </aside>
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
      <StickyMobileBar onOpenCallbackModal={() => handleOpenConsult(calc.name)} />

      <style jsx>{`
        @media (max-width: 960px) {
          .calc-page-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}

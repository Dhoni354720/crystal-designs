import React, { useState, useEffect } from 'react';
import {
  ArrowRight, ChevronLeft, ChevronRight, ShieldCheck,
  Sparkles, Clock, CheckCircle, Award, MapPin
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface HeroCarouselProps {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate?: (route: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onOpenConsultation,
  onOpenEstimator,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      id: 1,
      indexLabel: '01',
      badge: 'HOMES, CRAFTED CLEAR',
      headlineLead: 'Architectural calm,',
      headlineAccent: 'delivered on the dot.',
      subheadline:
        'Zero surprise costs, fixed itemized BOQ, and German factory-calibrated modular joinery delivered in 45 days with contractual certainty.',
      ctaPrimaryText: 'Book Free Consultation',
      ctaPrimaryAction: onOpenConsultation,
      ctaSecondaryText: 'Explore Design Ideas',
      ctaSecondaryHref: '#ideas',
      image: '/images/hero/hero_ivory_sanctuary.jpg',
      highlightTitle: '45-Day Move-in Guarantee',
      highlightDetail: '₹2,500/day penalty pledge backed in writing',
      metricValue: '98.4%',
      metricLabel: 'On-Time Handover Rate'
    },
    {
      id: 2,
      indexLabel: '02',
      badge: 'INSTANT KITCHEN & HOME ESTIMATOR',
      headlineLead: 'Know every rupee',
      headlineAccent: 'before work begins.',
      subheadline:
        'Calculate modular kitchen and full-home interior budgets in 60 seconds with itemized CenturyPly IS:710 and German Hettich specs.',
      ctaPrimaryText: 'Launch Price Calculator',
      ctaPrimaryAction: onOpenEstimator,
      ctaSecondaryText: 'Inspect Transparent BOQ',
      ctaSecondaryHref: '#boq-demo',
      image: '/images/hero/hero_kitchen_estimate.jpg',
      highlightTitle: 'Zero-Surprise Itemized BOQ',
      highlightDetail: 'Fixed OEM rates • Zero unapproved cost creep',
      metricValue: '0.4%',
      metricLabel: 'Average Budget Variance'
    },
    {
      id: 3,
      indexLabel: '03',
      badge: 'INSTITUTIONAL QUALITY GUARANTEE',
      headlineLead: '10-Year Warranty.',
      headlineAccent: '146 Quality Audits.',
      subheadline:
        'Pre-fabricated on German Homag CNCs inside our 18,000 sq.ft dust-free facility. Protected by our digital registry and 24-hour SLA.',
      ctaPrimaryText: 'Check Warranty Registry',
      ctaPrimaryAction: () => {
        const el = document.getElementById('warranty');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      ctaSecondaryText: 'Tour In-House Factory',
      ctaSecondaryHref: '#facility',
      image: '/images/hero/hero_warranty_pledge.jpg',
      highlightTitle: 'Century IS:710 Marine Core',
      highlightDetail: '200°C PUR edge-banding + lifetime OEM hinges',
      metricValue: '10 Yrs',
      metricLabel: 'Structural Warranty'
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const active = slides[currentSlide];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        position: 'relative',
        paddingTop: '12px',
        paddingBottom: '36px',
        width: '100%',
      }}
    >
      <div className="container">
        <div className="hero-stage-full">
          {/* Background Architectural Photography */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${active.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transition: 'background-image 0.8s ease-in-out',
              transform: 'scale(1.02)',
              zIndex: 1,
            }}
          />

          {/* Editorial Asymmetric Navy Gradient Scrim */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(108deg, rgba(7, 20, 38, 0.90) 0%, rgba(11, 31, 58, 0.68) 48%, rgba(11, 31, 58, 0.28) 100%)',
              zIndex: 2,
            }}
          />

          {/* Subtle Top Architectural Micro-Bar */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              padding: '20px 36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              letterSpacing: '0.16em',
              color: 'rgba(250, 247, 242, 0.78)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--color-teal-light)',
                  boxShadow: '0 0 10px var(--color-teal-light)',
                }}
              />
              <span>TURNKEY ARCHITECTURAL INTERIORS</span>
            </div>

            <div className="hidden-mobile-desc" style={{ color: 'var(--color-gold-light)', fontWeight: 700 }}>
              {SITE_CONFIG.metrics.citiesCount} EXPERIENCE CENTRES PAN-INDIA
            </div>

            <div>
              SLIDE <span style={{ color: '#FFF', fontWeight: 700 }}>{active.indexLabel}</span> / 0{slides.length}
            </div>
          </div>

          {/* Main Asymmetric Editorial Content */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              padding: '48px 44px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '40px',
              alignItems: 'end',
              flex: 1,
            }}
          >
            {/* Left Editorial Typography */}
            <div style={{ maxWidth: '680px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 16px',
                  borderRadius: '9999px',
                  background: 'rgba(250, 247, 242, 0.12)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(201, 166, 107, 0.45)',
                  color: 'var(--color-gold-light)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  marginBottom: '22px',
                  fontWeight: 700,
                }}
              >
                <Sparkles size={13} color="var(--color-gold-light)" />
                <span>{active.badge}</span>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.85rem, 5.4vw, 4.9rem)',
                  fontWeight: 500,
                  lineHeight: 1.04,
                  color: '#FAF7F2',
                  letterSpacing: '-0.025em',
                  marginBottom: '20px',
                }}
              >
                {active.headlineLead}{' '}
                <span style={{ fontStyle: 'italic', color: 'var(--color-gold-light)' }}>
                  {active.headlineAccent}
                </span>
              </h1>

              <div
                style={{
                  width: '64px',
                  height: '2px',
                  background: 'linear-gradient(90deg, var(--color-teal-light), var(--color-gold-light))',
                  marginBottom: '20px',
                }}
              />

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1rem, 1.25vw, 1.15rem)',
                  color: 'rgba(250, 247, 242, 0.88)',
                  maxWidth: '580px',
                  lineHeight: 1.65,
                  fontWeight: 400,
                  marginBottom: '32px',
                }}
              >
                {active.subheadline}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <button
                  onClick={active.ctaPrimaryAction}
                  className="btn-primary"
                  style={{ padding: '15px 30px', fontSize: '14px' }}
                >
                  <span>{active.ctaPrimaryText}</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href={active.ctaSecondaryHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '14px 26px',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: 600,
                    background: 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#FFFFFF',
                    backdropFilter: 'blur(10px)',
                    textDecoration: 'none',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <span>{active.ctaSecondaryText}</span>
                </a>
              </div>
            </div>

            {/* Right Floating Certainty Dossier Card */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '370px',
                  background: 'rgba(250, 247, 242, 0.94)',
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                  borderRadius: '22px',
                  border: '1px solid rgba(201, 166, 107, 0.45)',
                  padding: '26px',
                  boxShadow: '0 24px 60px rgba(7, 20, 38, 0.35)',
                  color: '#0B1F3A',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.14em', color: '#1A8E89', fontWeight: 700 }}>
                    EXECUTION BENCHMARK
                  </span>
                  <Award size={18} color="#9A763B" />
                </div>

                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 600, color: '#0B1F3A', lineHeight: 1 }}>
                  {active.metricValue}
                </div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#58687D', marginTop: '4px', marginBottom: '18px' }}>
                  {active.metricLabel}
                </div>

                <div
                  style={{
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(11, 31, 58, 0.1)',
                    marginBottom: '18px',
                  }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 800, color: '#0B1F3A' }}>
                    {active.highlightTitle}
                  </div>
                  <div style={{ fontSize: '12px', color: '#58687D', marginTop: '3px', lineHeight: 1.45 }}>
                    {active.highlightDetail}
                  </div>
                </div>

                {/* Slide Selector Controls */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => setCurrentSlide(idx)}
                        style={{
                          width: idx === currentSlide ? '28px' : '10px',
                          height: '6px',
                          borderRadius: '9999px',
                          background: idx === currentSlide ? '#2BB6B0' : 'rgba(11, 31, 58, 0.18)',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                        }}
                        aria-label={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: '#FFFFFF',
                        border: '1px solid rgba(11, 31, 58, 0.14)',
                        color: '#0B1F3A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <button
                      onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: '#0B1F3A',
                        border: 'none',
                        color: '#FAF7F2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                      aria-label="Next slide"
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Trust Bar */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              padding: '18px 36px',
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'rgba(7, 20, 38, 0.78)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px 32px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FAF7F2', fontSize: '13px' }}>
              <CheckCircle size={16} color="var(--color-teal-light)" />
              <span><b>{SITE_CONFIG.metrics.happyHomesCount}</b> Homes Delivered</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FAF7F2', fontSize: '13px' }}>
              <Clock size={16} color="var(--color-gold-light)" />
              <span><b>{SITE_CONFIG.metrics.moveInGuaranteeDays}-Day</b> Move-in Guarantee</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FAF7F2', fontSize: '13px' }}>
              <ShieldCheck size={16} color="var(--color-teal-light)" />
              <span><b>{SITE_CONFIG.metrics.coreWarrantyYears}-Year</b> Core Warranty</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FAF7F2', fontSize: '13px' }}>
              <MapPin size={16} color="var(--color-gold-light)" />
              <span><b>{SITE_CONFIG.metrics.citiesCount} Cities</b> Pan-India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

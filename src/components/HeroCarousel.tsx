import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Calculator, ShieldCheck, Sparkles, Clock, CheckCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface HeroCarouselProps {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate?: (route: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onOpenConsultation, onOpenEstimator, onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      id: 1,
      badge: "HOMES, CRAFTED CLEAR",
      headline: "Home to beautiful, transparent interiors.",
      subheadline: "Zero surprise costs, fixed itemized BOQ, and German factory-calibrated modular joinery delivered in 45 days with contractor certainty.",
      ctaPrimaryText: "Book Free Consultation",
      ctaPrimaryAction: onOpenConsultation,
      ctaSecondaryText: "Explore Design Ideas",
      ctaSecondaryHref: "#ideas",
      image: "/images/hero/hero_ivory_sanctuary.jpg",
      highlightPill: "45-Day Move-in Guarantee • ₹2,500/day delay pledge"
    },
    {
      id: 2,
      badge: "INSTANT KITCHEN & HOME ESTIMATOR",
      headline: "Know your exact numbers before you spend a rupee.",
      subheadline: "Calculate modular kitchen and full-home interior budgets in 60 seconds with itemized CenturyPly and German Hettich material specs.",
      ctaPrimaryText: "Launch Price Calculator",
      ctaPrimaryAction: onOpenEstimator,
      ctaSecondaryText: "View Transparent BOQ",
      ctaSecondaryHref: "#boq-demo",
      image: "/images/hero/hero_kitchen_estimate.jpg",
      highlightPill: "Transparent pricing • Zero unapproved cost creep"
    },
    {
      id: 3,
      badge: "INSTITUTIONAL QUALITY GUARANTEE",
      headline: "10-Year Warranty. 146 Quality Checks.",
      subheadline: "Pre-fabricated on German Homag CNCs in our 18,000 sq.ft facility. Backed by our digital warranty registry and 24-hour technician SLA.",
      ctaPrimaryText: "Check Warranty Registry",
      ctaPrimaryAction: () => {
        const el = document.getElementById('warranty');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      ctaSecondaryText: "Tour In-House Factory",
      ctaSecondaryHref: "#facility",
      image: "/images/hero/hero_warranty_pledge.jpg",
      highlightPill: "IS:710 Marine BWP Plywood • Lifetime OEM Hinges"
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
        paddingTop: '80px',
        paddingBottom: '40px',
        width: '100%',
        minHeight: '88vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <div style={{ width: '100%', padding: '0 24px', boxSizing: 'border-box' }}>
        {/* Full-bleed Hero Stage in Warm Ivory Light Theme */}
        <div className="hero-stage-full" style={{ position: 'relative', minHeight: '740px' }}>
          {/* Background Image with warm overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${active.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(0.85) contrast(1.05)',
              transition: 'background-image 0.8s ease-in-out',
              zIndex: 1,
            }}
          />

          {/* Warm Ivory gradient overlay to ensure crisp contrast on light text/elements */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to right, rgba(11, 31, 58, 0.85) 0%, rgba(11, 31, 58, 0.55) 50%, rgba(11, 31, 58, 0.82) 100%)',
              zIndex: 2,
            }}
          />

          {/* Top CAD Ruler */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              height: '36px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 32px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'rgba(255, 255, 255, 0.7)',
              letterSpacing: '0.12em',
              background: 'rgba(11, 31, 58, 0.5)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <span>[000]</span>
            <span>150</span>
            <span style={{ color: 'var(--color-teal-light)', fontWeight: 700 }}>
              [{active.highlightPill.toUpperCase()}]
            </span>
            <span>500</span>
            <span style={{ color: 'var(--color-gold-light)' }}>
              HOMES CRAFTED CLEAR
            </span>
            <span>[750 MAX]</span>
          </div>

          {/* Main Slide Content */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              padding: '70px 48px 40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              maxWidth: '1060px',
              margin: '0 auto',
            }}
          >
            {/* Tag Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 20px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(43, 182, 176, 0.5)',
                color: '#48D1CB',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: '24px',
                fontWeight: 700,
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Sparkles size={14} color="#48D1CB" />
              <span>{active.badge}</span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.6rem, 5.5vw, 4.85rem)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                textShadow: '0 4px 30px rgba(0, 0, 0, 0.7)',
                marginBottom: '20px',
              }}
            >
              {active.headline}
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.05rem, 1.35vw, 1.25rem)',
                color: 'rgba(250, 247, 242, 0.92)',
                maxWidth: '780px',
                lineHeight: 1.6,
                fontWeight: 300,
                marginBottom: '36px',
              }}
            >
              {active.subheadline}
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
              <button
                onClick={active.ctaPrimaryAction}
                className="btn-primary"
                style={{ padding: '15px 32px', fontSize: '15px', background: 'var(--color-teal)' }}
              >
                <span>{active.ctaPrimaryText}</span>
                <ArrowRight size={16} />
              </button>

              <a
                href={active.ctaSecondaryHref}
                className="btn-secondary"
                style={{
                  padding: '15px 28px',
                  fontSize: '15px',
                  background: 'rgba(255, 255, 255, 0.12)',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: '#FFFFFF',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <span>{active.ctaSecondaryText}</span>
              </a>
            </div>
          </div>

          {/* Bottom Bar: Slide Indicators & Metric Callouts */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              padding: '18px 36px',
              borderTop: '1px solid rgba(255, 255, 255, 0.15)',
              background: 'rgba(11, 31, 58, 0.85)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            {/* Slide Navigation Toggles */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>

              <div style={{ display: 'flex', gap: '8px' }}>
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentSlide(idx)}
                    style={{
                      width: idx === currentSlide ? '28px' : '10px',
                      height: '8px',
                      borderRadius: '4px',
                      background: idx === currentSlide ? 'var(--color-teal)' : 'rgba(255, 255, 255, 0.3)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Quick Metrics from Config */}
            <div style={{ display: 'flex', gap: '28px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFF', fontSize: '13px' }}>
                <CheckCircle size={16} color="var(--color-teal-light)" />
                <span><b>{SITE_CONFIG.metrics.happyHomesCount}</b> Homes Delivered</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFF', fontSize: '13px' }}>
                <Clock size={16} color="var(--color-gold-light)" />
                <span><b>{SITE_CONFIG.metrics.moveInGuaranteeDays}-Day</b> Move-in Guarantee</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFF', fontSize: '13px' }}>
                <ShieldCheck size={16} color="var(--color-teal-light)" />
                <span><b>{SITE_CONFIG.metrics.coreWarrantyYears}-Year</b> Core Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ShieldCheck, Clock, CheckCircle2, Home, MapPin, Users, BookOpen, Calculator, ArrowRight, Layers, Ruler } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface WhyChooseUsProps {
  onNavigate: (route: string) => void;
  onOpenEstimator: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onNavigate, onOpenEstimator }) => {
  const stats = [
    { label: "Move-in Guarantee", value: `${SITE_CONFIG.metrics.moveInGuaranteeDays} Days`, sub: "₹2,500/day penalty clause", icon: <Clock size={20} color="var(--color-teal)" /> },
    { label: "Quality Checks", value: `${SITE_CONFIG.metrics.qualityChecksCount} Points`, sub: "Laser straightness & hydro tests", icon: <CheckCircle2 size={20} color="var(--color-teal)" /> },
    { label: "Core Warranty", value: `${SITE_CONFIG.metrics.coreWarrantyYears} Years`, sub: "IS:710 Marine Calibrated Core", icon: <ShieldCheck size={20} color="var(--color-gold)" /> },
    { label: "Happy Indian Homes", value: SITE_CONFIG.metrics.happyHomesCount, sub: "4.9★ verified Google rating", icon: <Home size={20} color="var(--color-teal)" /> },
    { label: "Operational Hubs", value: `${SITE_CONFIG.metrics.citiesCount} Cities`, sub: "Experience centres pan-India", icon: <MapPin size={20} color="var(--color-teal)" /> },
    { label: "Interior Designers", value: SITE_CONFIG.metrics.designersCount, sub: "Trained in Vastu & ergonomics", icon: <Users size={20} color="var(--color-gold)" /> },
    { label: "Design Catalogue", value: SITE_CONFIG.metrics.catalogueSize, sub: "Modular components & finishes", icon: <BookOpen size={20} color="var(--color-teal)" /> },
  ];

  return (
    <section style={{ padding: '70px 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', width: '100%' }}>
      <div className="container">
        {/* Why Choose Us Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-badge">
            <span>UNCOMPROMISING CONTRACTING PILLARS</span>
          </div>
          <h2 className="section-title">
            Why India Trusts Crystal Designs
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            We removed the uncertainty, sub-contractor finger-pointing, and timeline slippage from home renovations.
          </p>
        </div>

        {/* 7 Stats Horizontal Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '60px',
          }}
        >
          {stats.map((s, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '20px',
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid rgba(11, 31, 58, 0.08)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: 'var(--color-teal-tint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '10px',
                }}
              >
                {s.icon}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '22px', fontWeight: 800, color: 'var(--color-navy)' }}>
                {s.value}
              </div>
              <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--text-body)', marginTop: '2px' }}>
                {s.label}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {s.sub}
              </div>
            </div>
          ))}
        </div>

        {/* 3 Quick Estimator Widgets linking to calculators */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: 'var(--color-navy)' }}>
            Instant Price Estimator Widgets
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
            Get accurate, data-backed turnkey quotes before your initial design consultation.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {/* Widget 1: Full Home Interior */}
          <div
            className="glass-card"
            style={{
              padding: '32px',
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1.5px solid rgba(43, 182, 176, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-subtle)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'var(--color-teal-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Home size={20} color="var(--color-teal)" />
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                    FULL HOME INTERIOR
                  </div>
                  <h4 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-navy)' }}>
                    BHK Cost Calculator
                  </h4>
                </div>
              </div>

              <p style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: 1.5, marginBottom: '20px' }}>
                Select your apartment configuration (1BHK to Villa), carpet area, and desired finish tier to see an itemized room-by-room breakdown.
              </p>

              <div style={{ background: 'var(--bg-secondary)', padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontSize: '12.5px', color: 'var(--color-navy)' }}>
                • Indicative 2BHK: <b>₹5.99L – ₹8.49L</b><br />
                • Indicative 3BHK: <b>₹8.49L – ₹12.99L</b>
              </div>
            </div>

            <button
              onClick={() => onNavigate('tool-home-calc')}
              className="btn-primary"
              style={{ width: '100%', padding: '13px' }}
            >
              <Calculator size={16} />
              <span>Launch Full Home Calculator</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Widget 2: Kitchen Calculator */}
          <div
            className="glass-card"
            style={{
              padding: '32px',
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1.5px solid rgba(201, 166, 107, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-subtle)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'var(--color-gold-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Layers size={20} color="var(--color-gold-dark)" />
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-gold-dark)', fontWeight: 700 }}>
                    MODULAR KITCHEN
                  </div>
                  <h4 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-navy)' }}>
                    Kitchen Layout Estimator
                  </h4>
                </div>
              </div>

              <p style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: 1.5, marginBottom: '20px' }}>
                Calculate budgets based on L-Shape, Parallel, U-Shape, or Island configurations, countertop quartz options, and soft-close tandem boxes.
              </p>

              <div style={{ background: 'var(--bg-secondary)', padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontSize: '12.5px', color: 'var(--color-navy)' }}>
                • L-Shaped Kitchen: Starting at <b>₹1.85 Lakhs</b><br />
                • Parallel Kitchen: Starting at <b>₹2.20 Lakhs</b>
              </div>
            </div>

            <button
              onClick={() => onNavigate('tool-kitchen-calc')}
              className="btn-gold"
              style={{ width: '100%', padding: '13px' }}
            >
              <Calculator size={16} />
              <span>Launch Kitchen Calculator</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Widget 3: Wardrobe Calculator */}
          <div
            className="glass-card"
            style={{
              padding: '32px',
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1.5px solid rgba(43, 182, 176, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-subtle)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'var(--color-teal-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ruler size={20} color="var(--color-teal)" />
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                    CUSTOM WARDROBE
                  </div>
                  <h4 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-navy)' }}>
                    Wardrobe Pricing Tool
                  </h4>
                </div>
              </div>

              <p style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: 1.5, marginBottom: '20px' }}>
                Compare sliding versus hinged swing shutters, internal organizers, acrylic versus lacquer finishes, and sensor LED channels in 5 quick questions.
              </p>

              <div style={{ background: 'var(--bg-secondary)', padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontSize: '12.5px', color: 'var(--color-navy)' }}>
                • 3-Door Hinged: Starting at <b>₹75,000</b><br />
                • 8x9 ft Sliding: Starting at <b>₹1.25 Lakhs</b>
              </div>
            </div>

            <button
              onClick={() => onNavigate('tool-wardrobe-calc')}
              className="btn-primary"
              style={{ width: '100%', padding: '13px' }}
            >
              <Calculator size={16} />
              <span>Launch Wardrobe Calculator</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

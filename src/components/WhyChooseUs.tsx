import React from 'react';
import {
  ShieldCheck, Clock, CheckCircle2, Home, MapPin, Users,
  BookOpen, Calculator, ArrowRight, Layers, Ruler
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface WhyChooseUsProps {
  onNavigate: (route: string) => void;
  onOpenEstimator: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onNavigate }) => {
  const stats = [
    { label: 'Move-in Guarantee', value: `${SITE_CONFIG.metrics.moveInGuaranteeDays} Days`, sub: '₹2,500/day penalty clause', icon: <Clock size={18} color="var(--color-teal-dark)" /> },
    { label: 'Quality Checks', value: `${SITE_CONFIG.metrics.qualityChecksCount} Points`, sub: 'Laser & hydro tested', icon: <CheckCircle2 size={18} color="var(--color-teal-dark)" /> },
    { label: 'Core Warranty', value: `${SITE_CONFIG.metrics.coreWarrantyYears} Years`, sub: 'IS:710 Marine Core', icon: <ShieldCheck size={18} color="var(--color-gold-dark)" /> },
    { label: 'Happy Indian Homes', value: SITE_CONFIG.metrics.happyHomesCount, sub: '4.9★ verified rating', icon: <Home size={18} color="var(--color-teal-dark)" /> },
    { label: 'Operational Hubs', value: `${SITE_CONFIG.metrics.citiesCount} Cities`, sub: 'Experience centres pan-India', icon: <MapPin size={18} color="var(--color-teal-dark)" /> },
    { label: 'Interior Architects', value: SITE_CONFIG.metrics.designersCount, sub: 'Vastu & ergonomics', icon: <Users size={18} color="var(--color-gold-dark)" /> },
    { label: 'Design Catalogue', value: SITE_CONFIG.metrics.catalogueSize, sub: 'Modular SKUs & finishes', icon: <BookOpen size={18} color="var(--color-teal-dark)" /> },
  ];

  const calculators = [
    {
      route: 'tool-home-calc',
      eyebrow: 'FULL HOME INTERIOR',
      title: 'BHK Cost Calculator',
      desc: 'Select your apartment configuration (1BHK to Villa), carpet area, and desired finish tier for an itemized room-by-room breakdown.',
      icon: <Home size={20} color="var(--color-teal-dark)" />,
      iconBg: 'var(--color-teal-tint)',
      borderAccent: 'var(--border-teal)',
      btnClass: 'btn-primary',
      cta: 'Launch Full Home Calculator',
      benchmarks: [
        { label: 'Indicative 2BHK', val: '₹5.99L – ₹8.49L' },
        { label: 'Indicative 3BHK', val: '₹8.49L – ₹12.99L' },
      ]
    },
    {
      route: 'tool-kitchen-calc',
      eyebrow: 'MODULAR KITCHEN',
      title: 'Kitchen Layout Estimator',
      desc: 'Calculate budgets based on L-Shape, Parallel, U-Shape, or Island configurations, quartz countertops, and soft-close tandem drawers.',
      icon: <Layers size={20} color="var(--color-gold-dark)" />,
      iconBg: 'var(--color-gold-tint)',
      borderAccent: 'var(--border-gold)',
      btnClass: 'btn-gold',
      cta: 'Launch Kitchen Calculator',
      benchmarks: [
        { label: 'L-Shaped Kitchen', val: 'From ₹1.85 Lakhs' },
        { label: 'Parallel Kitchen', val: 'From ₹2.20 Lakhs' },
      ]
    },
    {
      route: 'tool-wardrobe-calc',
      eyebrow: 'CUSTOM WARDROBE',
      title: 'Wardrobe Pricing Tool',
      desc: 'Compare sliding versus hinged swing shutters, internal organizers, acrylic versus lacquer finishes, and sensor LED rails in 5 quick steps.',
      icon: <Ruler size={20} color="var(--color-teal-dark)" />,
      iconBg: 'var(--color-teal-tint)',
      borderAccent: 'var(--border-teal)',
      btnClass: 'btn-primary',
      cta: 'Launch Wardrobe Calculator',
      benchmarks: [
        { label: '3-Door Hinged', val: 'From ₹75,000' },
        { label: '8×9 ft Sliding', val: 'From ₹1.25 Lakhs' },
      ]
    },
  ];

  return (
    <section style={{ padding: '84px 0', background: 'var(--bg-primary)', width: '100%' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="section-badge">
            <span>UNCOMPROMISING CONTRACTING PILLARS</span>
          </div>
          <h2 className="section-title">
            Why India Trusts Crystal Designs
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            We removed sub-contractor finger-pointing, hidden markups, and timeline slippage from residential architecture.
          </p>
        </div>

        {/* Architectural Stats Ledger */}
        <div
          className="card-luxury"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            overflow: 'hidden',
            marginBottom: '64px',
          }}
        >
          {stats.map((s, idx) => (
            <div
              key={idx}
              style={{
                padding: '24px 20px',
                borderRight: '1px solid var(--border-light)',
                borderBottom: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  {s.label}
                </span>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'var(--bg-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {s.icon}
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '30px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.05 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {s.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Quick Estimator Launchers */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)', fontWeight: 500, color: 'var(--text-primary)' }}>
            Instant Price Estimator Suite
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>
            Generate accurate, data-backed turnkey quotes before your first design consultation.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '24px' }}>
          {calculators.map((calc) => (
            <div
              key={calc.route}
              className="card-luxury"
              style={{
                padding: '30px',
                border: `1px solid ${calc.borderAccent}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: calc.iconBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {calc.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: 'var(--color-teal-dark)', fontWeight: 700, letterSpacing: '0.1em' }}>
                      {calc.eyebrow}
                    </div>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '23px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.15 }}>
                      {calc.title}
                    </h4>
                  </div>
                </div>

                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                  {calc.desc}
                </p>

                <div
                  style={{
                    background: 'var(--bg-secondary)',
                    padding: '14px 16px',
                    borderRadius: '12px',
                    marginBottom: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  {calc.benchmarks.map((b, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{b.label}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }}>{b.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onNavigate(calc.route)}
                className={calc.btnClass}
                style={{ width: '100%', padding: '13px 20px' }}
              >
                <Calculator size={15} />
                <span>{calc.cta}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

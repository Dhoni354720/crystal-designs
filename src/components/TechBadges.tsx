import React, { useState } from 'react';
import { ShieldCheck, Layers, Droplets, X, Check, Award, ArrowUpRight } from 'lucide-react';

interface TechBadge {
  id: string;
  index: string;
  name: string;
  tagline: string;
  icon: React.ReactNode;
  accentColor: string;
  summary: string;
  features: string[];
  testStandard: string;
  comparison: string;
}

export const TECH_BADGES: TechBadge[] = [
  {
    id: 'strong-joinery',
    index: '01',
    name: 'StrongJoinery™',
    tagline: 'Zero-Sag Mechanical Interlock System',
    icon: <Layers size={22} color="var(--color-teal-dark)" />,
    accentColor: 'var(--color-teal)',
    summary:
      'Our proprietary 32mm computer-bored interlocking dowel and cam-lock joinery system engineered on German CNC rigs. Eliminates carcass sagging and screw stripping over decades of heavy usage.',
    features: [
      'Industrial-grade zinc alloy eccentric cam fasteners',
      'Dual fluted beechwood dowels pressed under pneumatic pressure',
      'Tested to withstand 85kg dynamic downward load per shelf',
      'Zero drywall screw hacking into raw plywood core'
    ],
    testStandard: 'EN 14749 Level 3 Structural Rigidity & Durability Certified',
    comparison:
      'Local carpenters drive uncalibrated drywall screws directly into hollow plywood cores, which strip and sag within 18 months.'
  },
  {
    id: 'micro-air',
    index: '02',
    name: 'MicroAir™',
    tagline: '200°C PUR Bubble-Free Edge Fusion',
    icon: <ShieldCheck size={22} color="var(--color-gold-dark)" />,
    accentColor: 'var(--color-gold)',
    summary:
      'Automated polyurethane reactive (PUR) edge banding applied at 200°C under 6-bar pressure on German Homag machines. Creates a microscopic, airtight hermetic seal with zero visible glue lines.',
    features: [
      'Moisture-curing polyurethane adhesive creates an irreversible cross-linked bond',
      'Hairline 0.05mm glue line — virtually invisible to the eye',
      'Thermal tolerance from -20°C up to +120°C (resists boiling kitchen steam)',
      '100% peel-proof under coastal air-conditioning cycles'
    ],
    testStandard: 'DIN 68861-1 Adhesion & Hydrothermal Resistance Standard',
    comparison:
      'Traditional carpenters use manual contact cement which deteriorates under air-conditioning humidity, causing yellowing and edge peeling.'
  },
  {
    id: 'hydro-shield',
    index: '03',
    name: 'HydroShield™',
    tagline: '72-Hour Calibrated BWP Core Matrix',
    icon: <Droplets size={22} color="var(--color-teal-dark)" />,
    accentColor: 'var(--color-teal)',
    summary:
      '100% gapless boiling-water-proof (IS:710) marine core impregnated with unextended synthetic phenol-formaldehyde resin and treated with organic micro-biocides against termites and borers.',
    features: [
      'Passed 72-hour continuous boiling water immersion with 0% delamination',
      'Calibrated on automated thickness planers for uniform 0.1mm flatness',
      'Nano-infused anti-termite and borer barrier throughout all internal veneers',
      'Eco-friendly low formaldehyde emission (E1 compliant)'
    ],
    testStandard: 'IS:710 Marine Grade Bureau of Indian Standards (BIS) Certified',
    comparison:
      'Cheap commercial and MR-grade plywood absorbs moisture, swells by up to 25%, and develops irreversible termite and borer cavities.'
  }
];

export const TechBadges: React.FC = () => {
  const [activeModal, setActiveModal] = useState<TechBadge | null>(null);

  return (
    <section
      style={{
        padding: '64px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10.5px',
                color: 'var(--color-teal-dark)',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              PROPRIETARY MANUFACTURING INNOVATIONS
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
                color: 'var(--text-primary)',
                fontWeight: 500,
                marginTop: '4px',
              }}
            >
              The Crystal Engineering Triple-Shield
            </h3>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '400px' }}>
            Click any engineering standard below to inspect lab test certifications and failure prevention specs.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '20px' }}>
          {TECH_BADGES.map((badge) => (
            <div
              key={badge.id}
              onClick={() => setActiveModal(badge)}
              className="card-luxury"
              style={{
                padding: '26px 28px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderTop: `3px solid ${badge.accentColor}`,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {badge.icon}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)', fontWeight: 700 }}>
                    SPEC {badge.index}
                  </span>
                </div>

                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.15 }}>
                  {badge.name}
                </div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-gold-dark)', marginTop: '4px' }}>
                  {badge.tagline}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.55 }}>
                  {badge.summary.substring(0, 118)}...
                </p>
              </div>

              <div
                style={{
                  marginTop: '18px',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '11.5px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--color-teal-dark)',
                  fontWeight: 700,
                }}
              >
                <span>INSPECT LAB SPEC</span>
                <ArrowUpRight size={15} />
              </div>
            </div>
          ))}
        </div>

        {/* Explainer Modal */}
        {activeModal && (
          <div className="modal-overlay" onClick={() => setActiveModal(null)}>
            <div
              className="card-luxury"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '640px',
                width: '100%',
                borderRadius: '24px',
                padding: '36px',
                position: 'relative',
                boxShadow: 'var(--shadow-elevation)',
              }}
            >
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {activeModal.icon}
                </div>
                <div>
                  <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: 'var(--color-teal-dark)', fontWeight: 700, letterSpacing: '0.12em' }}>
                    CRYSTAL PROPRIETARY TECHNOLOGY • {activeModal.index}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                    {activeModal.name}
                  </h3>
                  <div style={{ fontSize: '13px', color: 'var(--color-gold-dark)', fontWeight: 600 }}>
                    {activeModal.tagline}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.65, marginBottom: '20px' }}>
                {activeModal.summary}
              </p>

              <div style={{ background: 'var(--bg-secondary)', padding: '20px', borderRadius: '16px', marginBottom: '18px', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '12px', letterSpacing: '0.1em' }}>
                  ENGINEERING SPECIFICATIONS
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  {activeModal.features.map((feat, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px', color: 'var(--text-body)' }}>
                      <Check size={15} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(220, 38, 38, 0.06)',
                  border: '1px solid rgba(220, 38, 38, 0.2)',
                  borderRadius: '14px',
                  padding: '14px 18px',
                  marginBottom: '22px',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#DC2626', marginBottom: '4px' }}>
                  The Traditional Carpenter Failure
                </div>
                <p style={{ fontSize: '12.5px', color: 'var(--text-body)', lineHeight: 1.5 }}>
                  {activeModal.comparison}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-light)', paddingTop: '16px', gap: '12px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={15} color="var(--color-teal)" />
                  <span style={{ fontWeight: 600 }}>{activeModal.testStandard}</span>
                </div>
                <button onClick={() => setActiveModal(null)} className="btn-primary" style={{ padding: '9px 20px', fontSize: '12.5px' }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { ShieldCheck, Layers, Droplets, X, Check, Award } from 'lucide-react';

interface TechBadge {
  id: string;
  name: string;
  tagline: string;
  icon: React.ReactNode;
  summary: string;
  features: string[];
  testStandard: string;
  comparison: string;
}

export const TECH_BADGES: TechBadge[] = [
  {
    id: 'strong-joinery',
    name: 'StrongJoinery™',
    tagline: 'Zero-Sag Mechanical Interlock System',
    icon: <Layers size={24} color="var(--color-teal)" />,
    summary: 'Our proprietary 32mm computer-bored interlocking dowel and cam-lock joinery system engineered on German CNC rigs. Eliminates carcass sagging and screw stripping over decades of heavy usage.',
    features: [
      'Industrial-grade zinc alloy eccentric cam fasteners',
      'Dual fluted beechwood dowels pressed under pneumatic pressure',
      'Tested to withstand 85kg dynamic downward load per shelf',
      'Zero drywall screw hacking into raw plywood core'
    ],
    testStandard: 'EN 14749 Level 3 Structural Rigidity & Durability Certified',
    comparison: 'Local carpenters use uncalibrated drywall screws directly into hollow plywood cores, which strip and sag within 18 months.'
  },
  {
    id: 'micro-air',
    name: 'MicroAir™',
    tagline: '200°C PUR Bubble-Free Edge Fusion',
    icon: <ShieldCheck size={24} color="var(--color-gold)" />,
    summary: 'Automated polyurethane reactive (PUR) edge banding applied at 200°C under 6-bar pressure on German Homag machines. Creates a microscopic, airtight hermetic seal with zero visible glue lines.',
    features: [
      'Moisture-curing polyurethane adhesive creates an irreversible cross-linked bond',
      'Hairline 0.05mm glue line — virtually invisible to the eye',
      'Thermal tolerance from -20°C up to +120°C (resists boiling kitchen steam)',
      '100% peel-proof under coastal air-conditioning cycles'
    ],
    testStandard: 'DIN 68861-1 Adhesion & Hydrothermal Resistance Standard',
    comparison: 'Traditional carpenters use manual rubber contact cement (Fevicol/SR) which deteriorates under air conditioning humidity, causing yellowing and edge peeling.'
  },
  {
    id: 'hydro-shield',
    name: 'HydroShield™',
    tagline: '72-Hour Calibrated BWP Core Matrix',
    icon: <Droplets size={24} color="var(--color-teal)" />,
    summary: '100% gapless boiling-water-proof (IS:710) marine core impregnated with unextended synthetic phenol-formaldehyde resin and treated with organic micro-biocides against termites and borers.',
    features: [
      'Passed 72-hour continuous boiling water immersion with 0% delamination',
      'Calibrated on automated thickness planers for uniform 0.1mm flatness',
      'Nano-infused anti-termite and borer barrier throughout all internal veneers',
      'Eco-friendly low formaldehyde emission (E1 compliant)'
    ],
    testStandard: 'IS:710 Marine Grade Bureau of Indian Standards (BIS) Certified',
    comparison: 'Cheap commercial and MR-grade plywood absorbs moisture, swells by up to 25%, and develops irreversible termite and borer cavities.'
  }
];

export const TechBadges: React.FC = () => {
  const [activeModal, setActiveModal] = useState<TechBadge | null>(null);

  return (
    <section style={{ padding: '40px 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-teal-dark)', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700 }}>
            PROPRIETARY MANUFACTURING INNOVATIONS
          </span>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', marginTop: '4px' }}>
            The Crystal Engineering Triple-Shield
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {TECH_BADGES.map((badge) => (
            <div
              key={badge.id}
              onClick={() => setActiveModal(badge)}
              className="glass-card"
              style={{
                padding: '24px 28px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '18px',
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid rgba(11, 31, 58, 0.08)',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: 'var(--color-teal-tint)',
                  border: '1px solid rgba(43, 182, 176, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {badge.icon}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontWeight: 800, fontSize: '17px', color: 'var(--color-navy)', letterSpacing: '-0.01em' }}>
                    {badge.name}
                  </div>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                    EXPLORE →
                  </span>
                </div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-gold-dark)', marginTop: '2px' }}>
                  {badge.tagline}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.45 }}>
                  {badge.summary.substring(0, 110)}...
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Explainer Modal */}
        {activeModal && (
          <div className="modal-overlay" onClick={() => setActiveModal(null)}>
            <div
              className="glass-card"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '620px',
                width: '100%',
                background: '#FFFFFF',
                borderRadius: '24px',
                padding: '36px',
                position: 'relative',
                boxShadow: '0 25px 70px rgba(11, 31, 58, 0.2)',
              }}
            >
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: 'var(--color-teal-tint)',
                    border: '1px solid rgba(43, 182, 176, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {activeModal.icon}
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                    CRYSTAL PROPRIETARY TECHNOLOGY
                  </div>
                  <h3 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-navy)' }}>
                    {activeModal.name}
                  </h3>
                  <div style={{ fontSize: '13px', color: 'var(--color-gold-dark)', fontWeight: 600 }}>
                    {activeModal.tagline}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '20px' }}>
                {activeModal.summary}
              </p>

              <div style={{ background: 'var(--bg-secondary)', padding: '18px', borderRadius: '14px', marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--color-navy)', fontWeight: 700, marginBottom: '10px' }}>
                  ENGINEERING SPECIFICATIONS:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {activeModal.features.map((feat, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: 'var(--text-body)' }}>
                      <Check size={16} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.05)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  marginBottom: '20px',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#DC2626', marginBottom: '4px' }}>
                  The Traditional Carpenter Failure:
                </div>
                <p style={{ fontSize: '12.5px', color: 'var(--text-body)', lineHeight: 1.45 }}>
                  {activeModal.comparison}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={15} color="var(--color-teal)" />
                  <span style={{ fontWeight: 600 }}>{activeModal.testStandard}</span>
                </div>
                <button onClick={() => setActiveModal(null)} className="btn-primary" style={{ padding: '8px 18px', fontSize: '12px' }}>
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

import React from 'react';
import { Hammer, Ruler, Lightbulb, Sparkles, ShieldCheck, Check } from 'lucide-react';

export const TurnkeyServices: React.FC = () => {
  const services = [
    {
      num: '01',
      title: 'Complete Civil & Structural Alterations',
      desc: 'Precision laser-guided RCC slab core cutting, partition wall removal with structural propping, sound-dampening sub-screeds, and 10-year warranted waterproofing.',
      icon: <Hammer size={21} color="var(--color-teal-dark)" />,
      deliverables: [
        'Non-destructive load-bearing wall validation',
        'Laser-level screed with self-leveling compounds',
        'Polymer-modified chemical waterproofing barriers',
        'Daily authorized municipal debris clearance',
      ],
    },
    {
      num: '02',
      title: 'In-House Custom Joinery & Modular Units',
      desc: 'Precision fabrication at our 18,000 sq.ft facility. Computer-driven Homag beam saws, PUR hot-melt edge banders, and gapless IS:710 calibrated marine plywood.',
      icon: <Ruler size={21} color="var(--color-gold-dark)" />,
      deliverables: [
        'IS:710 Marine BWP plywood carcass calibration',
        '2.0mm high-temperature PUR edge banding',
        'German 100,000-cycle soft-close hardware (Hettich/Hafele)',
        'Zero-dust, fast 3-day on-site assembly',
      ],
    },
    {
      num: '03',
      title: 'MEP, False Ceiling & Lighting Architecture',
      desc: 'End-to-end mechanical, electrical, and plumbing engineering. Concealed acoustic plumbing, fire-retardant low-smoke copper conduits, and museum-grade 48V magnetic tracks.',
      icon: <Lightbulb size={21} color="var(--color-teal-dark)" />,
      deliverables: [
        '10-Bar hydro-pressure plumbing line testing',
        'Polycab FRLS-H fire-retardant wiring with RCBOs',
        'Saint-Gobain Gyproc heavy-gauge GI ceiling grid',
        'Anti-glare CRI 95+ warm cove & spot architectural lighting',
      ],
    },
    {
      num: '04',
      title: 'Luxury Finishes & Master Handover',
      desc: 'Master artisans for imported Italian marble dry-laying, 7-stage diamond crystallization polish, bookmatched natural veneer pressing, and level-5 surface coatings.',
      icon: <Sparkles size={21} color="var(--color-gold-dark)" />,
      deliverables: [
        'Calacatta/Statuario paper-joint marble laying',
        'ICA Italian Polyurethane (PU) anti-yellowing coats',
        'CNC custom acoustic fluted timber paneling',
        'Rigorous 146-Point handover audit before key handover',
      ],
    },
  ];

  return (
    <section id="services" style={{ padding: '88px 0', background: 'var(--bg-primary)', position: 'relative', width: '100%' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <ShieldCheck size={13} />
            <span>CONTRACTING SCOPE DELINEATION</span>
          </div>
          <h2 className="section-title">
            End-to-End Turnkey Build Capabilities
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Unlike design studios that sub-contract execution to random carpenters, Crystal Designs owns the entire contracting lifecycle from civil demolition to the final coat of Italian PU.
          </p>
        </div>

        {/* 2x2 / Responsive Service Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '24px',
          }}
        >
          {services.map((s, idx) => {
            const isTeal = idx % 2 === 0;
            return (
              <div
                key={s.num}
                className="card-luxury"
                style={{
                  padding: '32px 28px',
                  borderTop: `3px solid ${isTeal ? 'var(--color-teal)' : 'var(--color-gold)'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '14px',
                        background: isTeal ? 'var(--color-teal-tint)' : 'var(--color-gold-tint)',
                        border: '1px solid',
                        borderColor: isTeal ? 'var(--border-teal)' : 'var(--border-gold)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {s.icon}
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '30px',
                        fontWeight: 600,
                        color: isTeal ? 'var(--color-teal-dark)' : 'var(--color-gold-dark)',
                        opacity: 0.75,
                      }}
                    >
                      {s.num}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '23px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px', lineHeight: 1.2 }}>
                    {s.title}
                  </h3>

                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '22px' }}>
                    {s.desc}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '18px',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '9px',
                  }}
                >
                  {s.deliverables.map((d, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12.5px' }}>
                      <Check size={14} color={isTeal ? 'var(--color-teal-dark)' : 'var(--color-gold-dark)'} style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span style={{ color: 'var(--text-body)' }}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

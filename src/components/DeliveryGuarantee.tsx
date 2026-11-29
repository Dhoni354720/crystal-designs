import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

export const DeliveryGuarantee: React.FC = () => {
  const [hypotheticalDelayDays, setHypotheticalDelayDays] = useState<number>(0);

  const penaltyRate = 2500;
  const penaltyPledgeAmount = hypotheticalDelayDays * penaltyRate;

  const milestones = [
    {
      dayRange: 'Days 01 – 07',
      phase: 'Phase 01: Laser Survey & 3D Freeze',
      description: '3D laser floor-level mapping, structural non-destructive checks, and zero-compromise BOQ finalization.',
      status: 'On Schedule',
    },
    {
      dayRange: 'Days 08 – 18',
      phase: 'Phase 02: Civil Demolition & MEP Rough-in',
      description: 'Concealed FRLS conduits, 10-bar hydro plumbing pressure test, and screed leveling.',
      status: 'On Schedule',
    },
    {
      dayRange: 'Days 15 – 30 (Parallel)',
      phase: 'Phase 03: In-House Factory Joinery',
      description: 'Homag CNC computer beam-saw cutting and PUR hot-melt 2mm edge banding at our 18,000 sq.ft facility.',
      status: 'Parallel Track',
    },
    {
      dayRange: 'Days 31 – 40',
      phase: 'Phase 04: On-Site Modular Assembly & Ceiling',
      description: 'Zero-dust carcass assembly, Saint-Gobain false ceiling framing, and level-5 primer application.',
      status: 'On Schedule',
    },
    {
      dayRange: 'Days 41 – 45',
      phase: 'Phase 05: Luxury Handover & 146-Point Audit',
      description: 'Italian marble diamond puck finish, deep chemical site sanitation, and formal warranty registry handover.',
      status: 'Guaranteed Handover',
    },
  ];

  return (
    <section
      id="guarantee"
      style={{
        padding: '88px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
        position: 'relative',
        width: '100%',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <ShieldAlert size={13} />
            <span>CONTRACTUAL TIME PLEDGE</span>
          </div>
          <h2 className="section-title">
            The 45-Day Move-in Guarantee & Delay Penalty
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Local contractors make verbal promises; we put liquidated damages in writing. Every contract includes an automatic per-day deduction clause if delivery slips past the agreed date.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '28px',
          }}
        >
          {/* Left: Formal Contractual Guarantee Plaque (Deep Navy & Gold) */}
          <div
            style={{
              padding: '36px',
              borderRadius: '22px',
              background: 'linear-gradient(155deg, #0B1F3A 0%, #071426 100%)',
              color: '#FAF7F2',
              border: '1px solid rgba(201, 166, 107, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-elevation)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(201, 166, 107, 0.14)',
                  color: '#DFC493',
                  border: '1px solid rgba(201, 166, 107, 0.4)',
                  padding: '5px 14px',
                  borderRadius: '9999px',
                  fontSize: '10.5px',
                  fontFamily: 'var(--font-mono)',
                  marginBottom: '18px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                }}
              >
                LEGAL CONTRACT CLAUSE #14.2
              </div>

              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '30px', fontWeight: 500, color: '#FAF7F2', marginBottom: '14px', lineHeight: 1.15 }}>
                ₹2,500 / Day Delay Compensation Pledge
              </h3>

              <p style={{ color: 'rgba(250, 247, 242, 0.78)', fontSize: '14px', lineHeight: 1.65, marginBottom: '26px', fontStyle: 'italic' }}>
                "In the event of contractor-caused delays beyond the agreed handover milestone, Crystal Designs irrevocably deducts ₹2,500 per calendar day from the client's final invoice, with zero arbitration hurdles."
              </p>

              {/* Interactive Delay Simulator */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  padding: '24px',
                  borderRadius: '16px',
                  border: '1px solid rgba(250, 247, 242, 0.12)',
                  marginBottom: '22px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '10px' }}>
                  <span style={{ color: 'rgba(250, 247, 242, 0.75)' }}>Simulate Contractor Delay:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#48D1CB' }}>
                    {hypotheticalDelayDays} Days
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="15"
                  step="1"
                  value={hypotheticalDelayDays}
                  onChange={(e) => setHypotheticalDelayDays(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#2BB6B0', cursor: 'pointer' }}
                />

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '18px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(250, 247, 242, 0.12)',
                  }}
                >
                  <span style={{ fontSize: '12px', color: 'rgba(250, 247, 242, 0.65)' }}>
                    Immediate Invoice Deduction:
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '22px',
                      fontWeight: 800,
                      color: hypotheticalDelayDays > 0 ? '#FCA5A5' : '#48D1CB',
                    }}
                  >
                    ₹{penaltyPledgeAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 20px',
                background: 'rgba(43, 182, 176, 0.12)',
                border: '1px solid rgba(43, 182, 176, 0.35)',
                borderRadius: '14px',
              }}
            >
              <CheckCircle2 size={20} color="#48D1CB" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '13px', color: '#FAF7F2', lineHeight: 1.5 }}>
                <b>Historical Track Record:</b> 98.4% of all 142 sites handed over strictly on or before contracted schedule.
              </div>
            </div>
          </div>

          {/* Right: 45-Day Phased Milestone System */}
          <div
            className="card-luxury"
            style={{
              padding: '36px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
              The Crystal 45-Day Phased Milestone System
            </h3>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '26px', lineHeight: 1.55 }}>
              How we beat standard 6-month carpenter timelines: parallel off-site fabrication in our automated factory while civil teams prep your shell.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {milestones.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'flex-start',
                    borderLeft: '2.5px solid var(--color-teal)',
                    paddingLeft: '18px',
                    paddingBottom: idx < milestones.length - 1 ? '6px' : '0',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          color: 'var(--color-teal-dark)',
                          letterSpacing: '0.08em',
                          fontWeight: 700,
                        }}
                      >
                        {m.dayRange}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10px',
                          color: 'var(--color-gold-dark)',
                          background: 'var(--color-gold-tint)',
                          border: '1px solid var(--border-gold)',
                          padding: '2px 9px',
                          borderRadius: '9999px',
                          fontWeight: 700,
                        }}
                      >
                        {m.status}
                      </span>
                    </div>

                    <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)', marginTop: '4px' }}>
                      {m.phase}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '3px', lineHeight: 1.5 }}>
                      {m.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

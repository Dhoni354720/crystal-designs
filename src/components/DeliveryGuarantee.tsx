import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

export const DeliveryGuarantee: React.FC = () => {
  const [hypotheticalDelayDays, setHypotheticalDelayDays] = useState<number>(0);

  const penaltyRate = 2500;
  const penaltyPledgeAmount = hypotheticalDelayDays * penaltyRate;

  const milestones = [
    {
      dayRange: 'Days 01 - 07',
      phase: 'Phase 01: Laser Survey & 3D Freeze',
      description: '3D laser floor-level mapping, structural non-destructive checks, and zero-compromise BOQ finalization.',
      status: 'Target: 100% on schedule',
    },
    {
      dayRange: 'Days 08 - 18',
      phase: 'Phase 02: Civil Demolition & MEP Rough-in',
      description: 'Concealed FRLS conduits, 10-bar hydro plumbing pressure test, and screed leveling.',
      status: 'Target: 100% on schedule',
    },
    {
      dayRange: 'Days 15 - 30 (Parallel)',
      phase: 'Phase 03: In-House Factory Joinery',
      description: 'Homag CNC computer beam-saw cutting and PUR hot-melt 2mm edge banding at our 18,000 sq.ft facility.',
      status: 'Off-site parallel track',
    },
    {
      dayRange: 'Days 31 - 40',
      phase: 'Phase 04: On-Site Modular Assembly & Ceiling',
      description: 'Zero-dust carcass assembly, Saint-Gobain false ceiling framing, and level-5 primer application.',
      status: 'Target: 100% on schedule',
    },
    {
      dayRange: 'Days 41 - 45',
      phase: 'Phase 05: Luxury Handover & 94-Point Audit',
      description: 'Italian marble diamond puck finish, deep chemical site sanitation, and formal warranty registry handover.',
      status: 'Guaranteed Handover',
    },
  ];

  return (
    <section id="guarantee" style={{ padding: '80px 0', position: 'relative', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <ShieldAlert size={13} />
            <span>CONTRACTUAL TIME PLEDGE</span>
          </div>
          <h2 className="section-title">
            The 45-Day Move-in Guarantee & Delay Penalty
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Local contractors make verbal promises; we put liquidated damages in writing.
            Every contract includes an automatic per-day penalty deduction clause if your turnkey delivery slips past the agreed date.
          </p>
        </div>

        {/* 2-Column Guarantee Breakdown */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '32px',
            marginBottom: '48px',
          }}
        >
          {/* Left: The Formal Contractual Guarantee Card */}
          <div
            className="glass-card"
            style={{
              padding: '36px',
              background: 'linear-gradient(145deg, rgba(14, 19, 28, 0.98), rgba(9, 12, 18, 0.98))',
              border: '1px solid rgba(0, 210, 196, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 0 30px rgba(0, 210, 196, 0.08)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(0, 210, 196, 0.1)',
                  color: 'var(--accent-cyan)',
                  border: '1px solid rgba(0, 210, 196, 0.35)',
                  padding: '4px 14px',
                  borderRadius: '9999px',
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  marginBottom: '16px',
                  fontWeight: 700,
                }}
              >
                LEGAL CONTRACT CLAUSE #14.2
              </div>

              <h3 style={{ fontSize: '26px', fontWeight: 600, color: '#FFF', marginBottom: '14px' }}>
                ₹2,500 / Day Delay Compensation Pledge
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, marginBottom: '24px' }}>
                "In the event of contractor-caused delays beyond the agreed handover milestone, Crystal Designs irrevocably deducts ₹2,500 per calendar day from the client's final invoice, with zero arbitration hurdles."
              </p>

              {/* Interactive Delay Simulator Slider */}
              <div
                style={{
                  background: 'rgba(9, 12, 18, 0.85)',
                  padding: '24px',
                  borderRadius: '14px',
                  border: '1px solid rgba(0, 210, 196, 0.2)',
                  marginBottom: '20px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Simulate Contractor Delay:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-cyan)' }}>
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
                  style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
                />

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '16px',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border-light)',
                  }}
                >
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Immediate Client Invoice Deduction:
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '20px',
                      fontWeight: 800,
                      color: hypotheticalDelayDays > 0 ? '#FF6B6B' : 'var(--accent-cyan)',
                    }}
                  >
                    ₹{penaltyPledgeAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Historical Adherence Stat */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 20px',
                background: 'rgba(0, 210, 196, 0.08)',
                border: '1px solid rgba(0, 210, 196, 0.25)',
                borderRadius: '12px',
              }}
            >
              <CheckCircle2 size={22} color="var(--accent-cyan)" />
              <div style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
                <b>Historical Track Record:</b> 98.4% of all 142 sites handed over strictly on or before contracted schedule.
              </div>
            </div>
          </div>

          {/* Right: The Crystal "No-Surprise" 5-Phase Timeline Schedule */}
          <div
            className="glass-card"
            style={{
              padding: '36px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-light)',
            }}
          >
            <h3 style={{ fontSize: '22px', fontWeight: 600, color: '#FFF', marginBottom: '8px' }}>
              The Crystal 45-Day Phased Milestone System
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              How we beat standard 6-month carpenter timelines: Parallel off-site fabrication at our automated factory while civil teams prep the shell.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {milestones.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'flex-start',
                    borderLeft: '2px solid var(--accent-cyan)',
                    paddingLeft: '18px',
                    position: 'relative',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          color: 'var(--accent-cyan)',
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
                          color: 'var(--accent-gold)',
                          background: 'rgba(212, 175, 55, 0.1)',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontWeight: 600,
                        }}
                      >
                        {m.status}
                      </span>
                    </div>

                    <div style={{ fontWeight: 600, fontSize: '15px', color: '#FFF', marginTop: '2px' }}>
                      {m.phase}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.45 }}>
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

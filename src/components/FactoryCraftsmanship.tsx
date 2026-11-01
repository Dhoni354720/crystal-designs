import React from 'react';
import { Factory, Cog, Wrench, ShieldCheck } from 'lucide-react';

export const FactoryCraftsmanship: React.FC = () => {
  return (
    <section id="facility" style={{ padding: '80px 0', background: 'var(--bg-surface)', position: 'relative', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Factory size={13} />
            <span>IN-HOUSE MANUFACTURING FACILITY</span>
          </div>
          <h2 className="section-title">
            18,000 Sq.Ft German-Engineered Workshop
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            We don't assemble wardrobes using hand saws in your living room. 90% of all carpentry is pre-fabricated on German Homag CNCs in our dust-controlled industrial facility.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '36px',
            alignItems: 'center',
          }}
        >
          {/* Left: Facility Image */}
          <div
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1px solid rgba(0, 210, 196, 0.3)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7), 0 0 25px rgba(0, 210, 196, 0.1)',
              aspectRatio: '16 / 10',
            }}
          >
            <img
              src="/images/factory_craftsmanship.jpg"
              alt="Crystal Designs In-House Joinery Factory"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {/* Gradient badge overlay */}
            <div
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                right: '20px',
                background: 'rgba(9, 12, 18, 0.9)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(0, 210, 196, 0.25)',
                borderRadius: '12px',
                padding: '16px 22px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFF' }}>
                  Crystal Manufacturing Hub • Bhiwandi Industrial Zone
                </div>
                <div style={{ fontSize: '11px', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                  Homag Centateq CNC • Brandt PUR Edge-Bander
                </div>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  background: 'rgba(0, 210, 196, 0.15)',
                  color: 'var(--accent-cyan)',
                  border: '1px solid rgba(0, 210, 196, 0.3)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  fontWeight: 700,
                }}
              >
                ISO 9001:2015
              </div>
            </div>
          </div>

          {/* Right: Technical Capability & Leadership Points */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div
                className="glass-card"
                style={{
                  padding: '22px',
                  background: 'rgba(9, 12, 18, 0.75)',
                  border: '1px solid rgba(0, 210, 196, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <Cog size={18} color="var(--accent-cyan)" />
                  <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#FFF' }}>
                    0.1mm CNC Tolerance & 32mm System Drilling
                  </h4>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Every shelf pin hole and hinge cup is drilled by computerized multi-spindle boring rigs, ensuring 100% level alignment without unorganized chisel hacking.
                </p>
              </div>

              <div
                className="glass-card"
                style={{
                  padding: '22px',
                  background: 'rgba(9, 12, 18, 0.75)',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <Wrench size={18} color="var(--accent-gold)" />
                  <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#FFF' }}>
                    PUR Moisture-Curing Edge Banding (200°C)
                  </h4>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Unlike manual contact adhesive which peels under air-conditioning humidity, our automated PUR technology creates an airtight, zero-glue-line moisture barrier.
                </p>
              </div>

              <div
                className="glass-card"
                style={{
                  padding: '22px',
                  background: 'rgba(9, 12, 18, 0.75)',
                  border: '1px solid rgba(0, 210, 196, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <ShieldCheck size={18} color="var(--accent-cyan)" />
                  <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#FFF' }}>
                    Dry-Fit Pre-Assembly Before Site Dispatch
                  </h4>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Every modular wardrobe and kitchen is fully assembled in our factory for QA inspection before flat-packing, reducing on-site noise and dust by 80%.
                </p>
              </div>
            </div>

            {/* OEM Official Vendor Logos */}
            <div style={{ marginTop: '28px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                DIRECT OEM CERTIFIED PARTNERSHIPS:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {['CenturyPly IS:710', 'Hettich Germany', 'Hafele Architectural', 'Greenlam Laminates', 'Rehau Edge Systems', 'Asian Paints Royale'].map((partner, i) => (
                  <span
                    key={i}
                    style={{
                      background: 'rgba(0, 210, 196, 0.06)',
                      border: '1px solid rgba(0, 210, 196, 0.2)',
                      padding: '6px 14px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

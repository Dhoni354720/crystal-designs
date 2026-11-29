import React from 'react';
import { Factory, Cog, Wrench, ShieldCheck } from 'lucide-react';

export const FactoryCraftsmanship: React.FC = () => {
  const capabilities = [
    {
      icon: <Cog size={18} color="var(--color-teal-dark)" />,
      title: '0.1mm CNC Tolerance & 32mm System Drilling',
      desc: 'Every shelf pin hole and hinge cup is drilled by computerized multi-spindle boring rigs, ensuring 100% level alignment without unorganized chisel hacking.',
      accent: 'var(--border-teal)',
    },
    {
      icon: <Wrench size={18} color="var(--color-gold-dark)" />,
      title: 'PUR Moisture-Curing Edge Banding (200°C)',
      desc: 'Unlike manual contact adhesive which peels under air-conditioning humidity, our automated PUR technology creates an airtight, zero-glue-line moisture barrier.',
      accent: 'var(--border-gold)',
    },
    {
      icon: <ShieldCheck size={18} color="var(--color-teal-dark)" />,
      title: 'Dry-Fit Pre-Assembly Before Site Dispatch',
      desc: 'Every modular wardrobe and kitchen is fully assembled in our factory for QA inspection before flat-packing, reducing on-site noise and dust by 80%.',
      accent: 'var(--border-teal)',
    },
  ];

  return (
    <section
      id="facility"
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
            <Factory size={13} />
            <span>IN-HOUSE MANUFACTURING FACILITY</span>
          </div>
          <h2 className="section-title">
            18,000 Sq.Ft German-Engineered Workshop
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            We never build wardrobes using hand saws in your living room. 90% of all carpentry is pre-fabricated on German Homag CNCs in our dust-controlled industrial facility.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '36px',
            alignItems: 'center',
          }}
        >
          {/* Left: Facility Photo */}
          <div
            className="card-luxury"
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              aspectRatio: '16 / 10',
            }}
          >
            <img
              src="/images/factory_craftsmanship.jpg"
              alt="Crystal Designs In-House Joinery Factory"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            <div
              style={{
                position: 'absolute',
                bottom: '18px',
                left: '18px',
                right: '18px',
                background: 'rgba(11, 31, 58, 0.88)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(201, 166, 107, 0.35)',
                borderRadius: '14px',
                padding: '15px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#FAF7F2' }}>
                  Crystal Manufacturing Hub • Bhiwandi Industrial Zone
                </div>
                <div style={{ fontSize: '11px', color: '#48D1CB', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                  Homag Centateq CNC • Brandt PUR Edge-Bander
                </div>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  background: 'rgba(43, 182, 176, 0.2)',
                  color: '#48D1CB',
                  border: '1px solid rgba(72, 209, 203, 0.4)',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  fontWeight: 700,
                }}
              >
                ISO 9001:2015
              </div>
            </div>
          </div>

          {/* Right: Capability Cards + Certified Partners */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="card-luxury"
                  style={{
                    padding: '22px 24px',
                    borderLeft: `3px solid ${cap.accent === 'var(--border-gold)' ? 'var(--color-gold)' : 'var(--color-teal)'}`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    {cap.icon}
                    <h4 style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {cap.title}
                    </h4>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '26px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '0.1em', fontWeight: 700 }}>
                DIRECT OEM CERTIFIED PARTNERSHIPS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['CenturyPly IS:710', 'Hettich Germany', 'Hafele Architectural', 'Greenlam Laminates', 'Rehau Edge Systems', 'Asian Paints Royale'].map((partner, i) => (
                  <span
                    key={i}
                    style={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-medium)',
                      padding: '6px 13px',
                      borderRadius: '9999px',
                      fontSize: '11.5px',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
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

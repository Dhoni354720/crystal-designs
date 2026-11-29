import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, Cpu } from 'lucide-react';
import { ANATOMY_HOTSPOTS } from '../data/mockData';
import { AnatomyHotspot } from '../types';

export const MaterialAnatomy: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<AnatomyHotspot>(ANATOMY_HOTSPOTS[0]);

  return (
    <section id="anatomy" style={{ padding: '88px 0', background: 'var(--bg-primary)', width: '100%' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Cpu size={13} />
            <span>THE SPEC SHEET</span>
          </div>
          <h2 className="section-title">
            The "Material Anatomy" Visual Inspector
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Unorganized carpenters hide particle board and 0.8mm tape behind fancy veneers. Tap the interactive hotspots on our calibrated carcass cutaway to inspect every engineered layer.
          </p>
        </div>

        {/* Main Interactive Stage */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          {/* Left: Cutaway Image with Hotspots */}
          <div
            className="card-luxury"
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1px solid var(--border-medium)',
              aspectRatio: '16 / 10',
            }}
          >
            <img
              src="/images/cabinet_anatomy.jpg"
              alt="Luxury Bespoke Joinery Cutaway Anatomy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(11, 31, 58, 0.55) 0%, transparent 55%)',
                pointerEvents: 'none',
              }}
            />

            {ANATOMY_HOTSPOTS.map((hotspot) => {
              const isActive = selectedHotspot.id === hotspot.id;
              return (
                <div
                  key={hotspot.id}
                  className={`hotspot-point ${isActive ? 'active' : ''}`}
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  onClick={() => setSelectedHotspot(hotspot)}
                  title={hotspot.title}
                >
                  <div className="hotspot-pulse" />
                  <div className="hotspot-dot" />
                </div>
              );
            })}

            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(250, 247, 242, 0.94)',
                backdropFilter: 'blur(10px)',
                padding: '7px 18px',
                borderRadius: '9999px',
                fontFamily: 'var(--font-mono)',
                fontSize: '10.5px',
                fontWeight: 700,
                color: '#0B1F3A',
                border: '1px solid rgba(201, 166, 107, 0.45)',
                boxShadow: '0 6px 20px rgba(11, 31, 58, 0.2)',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
              }}
            >
              CLICK PULSING PINS TO INSPECT LAYERS
            </div>
          </div>

          {/* Right: Technical Inspector Dossier Card */}
          <div
            className="card-luxury"
            style={{
              padding: '34px',
              borderTop: '3px solid var(--color-teal)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  color: 'var(--color-teal-dark)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                LAYER SPEC ID: {selectedHotspot.id.toUpperCase()}
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  background: 'var(--color-teal-tint)',
                  border: '1px solid var(--border-teal)',
                  color: 'var(--color-teal-dark)',
                  fontSize: '10.5px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                }}
              >
                <ShieldCheck size={13} />
                LAB TESTED
              </div>
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '30px',
                color: 'var(--text-primary)',
                marginBottom: '10px',
                fontWeight: 600,
                lineHeight: 1.15,
              }}
            >
              {selectedHotspot.title}
            </h3>

            <p style={{ color: 'var(--text-body)', fontSize: '14px', lineHeight: 1.65, marginBottom: '22px' }}>
              {selectedHotspot.technicalSpec}
            </p>

            {/* Spec breakdown box */}
            <div
              style={{
                background: 'var(--bg-secondary)',
                borderRadius: '14px',
                padding: '16px 20px',
                border: '1px solid var(--border-light)',
                marginBottom: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Authorized OEM Partner</span>
                <span style={{ fontWeight: 700, color: 'var(--color-gold-dark)' }}>{selectedHotspot.oemBrand}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Testing Rigor</span>
                <span style={{ color: 'var(--color-teal-dark)', fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: 700 }}>
                  {selectedHotspot.testingStandard}
                </span>
              </div>
            </div>

            {/* Carpenter Failure Contrast Callout */}
            <div
              style={{
                background: 'rgba(220, 38, 38, 0.05)',
                border: '1px solid rgba(220, 38, 38, 0.2)',
                borderRadius: '14px',
                padding: '16px 20px',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#DC2626',
                  fontWeight: 700,
                  fontSize: '13px',
                  marginBottom: '4px',
                }}
              >
                <AlertTriangle size={15} />
                <span>The Carpenter Failure Risk</span>
              </div>
              <p style={{ fontSize: '12.5px', color: 'var(--text-body)', lineHeight: 1.55 }}>
                {selectedHotspot.failureRiskWithoutThis}
              </p>
            </div>

            {/* Hotspot Selector Switchers */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {ANATOMY_HOTSPOTS.map((item) => {
                const active = selectedHotspot.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedHotspot(item)}
                    style={{
                      padding: '8px 15px',
                      borderRadius: '9999px',
                      border: '1px solid',
                      borderColor: active ? 'var(--color-teal)' : 'var(--border-medium)',
                      background: active ? 'var(--color-teal)' : 'var(--bg-primary)',
                      color: active ? '#FFFFFF' : 'var(--text-body)',
                      fontWeight: active ? 700 : 600,
                      fontSize: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {item.title.split(' ').slice(0, 2).join(' ')}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

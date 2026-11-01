import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, Cpu } from 'lucide-react';
import { ANATOMY_HOTSPOTS } from '../data/mockData';
import { AnatomyHotspot } from '../types';

export const MaterialAnatomy: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<AnatomyHotspot>(ANATOMY_HOTSPOTS[0]);

  return (
    <section id="anatomy" style={{ padding: '80px 0', background: 'rgba(14, 19, 28, 0.65)', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Cpu size={13} />
            <span>THE SPEC SHEET</span>
          </div>
          <h2 className="section-title">
            The "Material Anatomy" Visual Inspector
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Unorganized carpenters hide substandard particle board and peeling 0.8mm tape behind fancy veneers.
            Click the interactive hotspots on our calibrated carcass cutaway to inspect the institutional engineering inside.
          </p>
        </div>

        {/* Main Interactive Stage */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '36px',
            alignItems: 'center',
          }}
        >
          {/* Left: Cutaway Image with Clickable Hotspots */}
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
              src="/images/cabinet_anatomy.jpg"
              alt="Luxury Bespoke Joinery Cutaway Anatomy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {/* Dark gradient overlay for readability */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(9, 12, 18, 0.6) 0%, transparent 60%)',
                pointerEvents: 'none',
              }}
            />

            {/* Hotspots */}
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

            {/* Instruction pill at bottom */}
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(9, 12, 18, 0.9)',
                backdropFilter: 'blur(10px)',
                padding: '6px 18px',
                borderRadius: '9999px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'var(--accent-cyan)',
                border: '1px solid rgba(0, 210, 196, 0.4)',
                boxShadow: '0 0 15px rgba(0, 210, 196, 0.2)',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
              }}
            >
              CLICK PULSING PINS TO INSPECT LAYERS
            </div>
          </div>

          {/* Right: Technical Inspector Deep Dive Card */}
          <div
            className="glass-card"
            style={{
              padding: '36px',
              background: 'var(--bg-surface)',
              border: '1px solid rgba(0, 210, 196, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: 'var(--accent-cyan)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                LAYER SPECIFICATION ID: {selectedHotspot.id.toUpperCase()}
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  background: 'rgba(0, 210, 196, 0.12)',
                  border: '1px solid rgba(0, 210, 196, 0.3)',
                  color: 'var(--accent-cyan)',
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                }}
              >
                <ShieldCheck size={14} />
                LAB TESTED
              </div>
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '26px',
                color: '#FFF',
                marginBottom: '10px',
                fontWeight: 500,
              }}
            >
              {selectedHotspot.title}
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, marginBottom: '20px' }}>
              {selectedHotspot.technicalSpec}
            </p>

            {/* Spec breakdown box */}
            <div
              style={{
                background: 'rgba(9, 12, 18, 0.7)',
                borderRadius: '12px',
                padding: '16px 20px',
                border: '1px solid var(--border-light)',
                marginBottom: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Authorized OEM Partner:</span>
                <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>{selectedHotspot.oemBrand}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Testing Rigor:</span>
                <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                  {selectedHotspot.testingStandard}
                </span>
              </div>
            </div>

            {/* Contractor Failure Contrast Callout */}
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.08)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '12px',
                padding: '16px 20px',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#FF6B6B',
                  fontWeight: 600,
                  fontSize: '13px',
                  marginBottom: '4px',
                }}
              >
                <AlertTriangle size={15} />
                <span>The Carpenter Failure Risk:</span>
              </div>
              <p style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.5 }}>
                {selectedHotspot.failureRiskWithoutThis}
              </p>
            </div>

            {/* Hotspot Selector Switchers */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {ANATOMY_HOTSPOTS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedHotspot(item)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '9999px',
                    border: '1px solid',
                    borderColor: selectedHotspot.id === item.id ? 'var(--accent-cyan)' : 'var(--border-light)',
                    background: selectedHotspot.id === item.id ? 'rgba(0, 210, 196, 0.18)' : 'rgba(255, 255, 255, 0.03)',
                    color: selectedHotspot.id === item.id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                    fontWeight: selectedHotspot.id === item.id ? 700 : 500,
                    fontSize: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {item.title.split(' ')[0]} {item.title.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

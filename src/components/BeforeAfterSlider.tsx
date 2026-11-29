import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ArrowLeftRight, Wrench } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <section id="transformation" style={{ padding: '88px 0', background: 'var(--bg-primary)', position: 'relative', width: '100%' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Wrench size={13} />
            <span>EXECUTION CERTAINTY PROOF</span>
          </div>
          <h2 className="section-title">
            Split-Screen Before vs. Handover
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            We never hide behind styled 3D renders. Drag the architectural divider to inspect our true transformation from bare concrete slab to calibrated Italian luxury.
          </p>
        </div>

        {/* Interactive Comparison Slider */}
        <div
          ref={containerRef}
          className="slider-container"
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
          style={{ cursor: isDragging ? 'ew-resize' : 'grab' }}
        >
          {/* Base Layer: AFTER */}
          <img
            src="/images/after_luxury_penthouse.jpg"
            alt="Handover State - Luxury Penthouse Living Room"
            className="slider-img"
          />

          {/* Top Layer: BEFORE */}
          <div
            className="slider-after-container"
            style={{ width: `${sliderPosition}%` }}
          >
            <img
              src="/images/before_raw_concrete.jpg"
              alt="Raw Concrete Shell - Day 1 Demolition"
              className="slider-img"
              style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%', maxWidth: 'none' }}
            />
          </div>

          {/* Left Tag */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              zIndex: 15,
              background: 'rgba(11, 31, 58, 0.88)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(250, 247, 242, 0.25)',
              padding: '7px 15px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              color: '#FAF7F2',
              letterSpacing: '0.1em',
              pointerEvents: 'none',
            }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#F87171' }} />
            RAW BARE SHELL (DAY 01)
          </div>

          {/* Right Tag */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              zIndex: 15,
              background: 'rgba(250, 247, 242, 0.94)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(43, 182, 176, 0.45)',
              padding: '7px 15px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              color: '#0B1F3A',
              fontWeight: 700,
              letterSpacing: '0.1em',
              pointerEvents: 'none',
              boxShadow: '0 6px 20px rgba(11, 31, 58, 0.16)',
            }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#2BB6B0' }} />
            COMPLETED HANDOVER (DAY 52)
          </div>

          {/* Draggable Line & Handle */}
          <div
            className="slider-handle"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="slider-handle-button" aria-label="Drag comparison slider">
              <ArrowLeftRight size={18} />
            </div>
          </div>
        </div>

        {/* Quick Position Jump Buttons & Readout */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '20px',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
              QUICK VIEW:
            </span>
            {[
              { pos: 100, label: '100% Raw Site' },
              { pos: 50, label: '50 / 50 Split' },
              { pos: 0, label: '100% Handover' },
            ].map((btn) => {
              const active = Math.round(sliderPosition) === btn.pos;
              return (
                <button
                  key={btn.pos}
                  onClick={() => setSliderPosition(btn.pos)}
                  style={{
                    background: active ? 'var(--color-teal)' : 'var(--bg-surface)',
                    border: '1px solid',
                    borderColor: active ? 'var(--color-teal)' : 'var(--border-medium)',
                    color: active ? '#FFFFFF' : 'var(--text-primary)',
                    padding: '7px 15px',
                    borderRadius: '9999px',
                    fontSize: '12px',
                    fontWeight: active ? 700 : 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
              color: 'var(--color-teal-dark)',
              fontWeight: 700,
              background: 'var(--color-teal-tint)',
              padding: '6px 14px',
              borderRadius: '9999px',
            }}
          >
            SPLIT: {Math.round(sliderPosition)}% RAW / {100 - Math.round(sliderPosition)}% FINISHED
          </div>
        </div>

        {/* Project Audit Sheet Beneath Slider */}
        <div
          className="card-luxury"
          style={{
            marginTop: '28px',
            padding: '28px 34px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            borderTop: '3px solid var(--color-gold)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
              PROJECT & LOCATION
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '21px', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>
              The Horizon Penthouse
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Worli Sea Face, High-Rise Residence
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
              CARPET AREA & TIMELINE
            </div>
            <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--color-teal-dark)', marginTop: '6px' }}>
              3,850 sq.ft • 52 Days
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Delivered 3 Days Ahead of 55-Day Contract
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
              BOQ COST ADHERENCE
            </div>
            <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--color-gold-dark)', marginTop: '6px' }}>
              0.4% Cost Variance
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Zero Unapproved Surprises or Hidden Markups
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
              KEY CIVIL & JOINERY SCOPE
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-body)', marginTop: '6px', lineHeight: 1.55 }}>
              • Full RCC wall relocation & sound-damped MEP<br />
              • Calacatta Gold 7-stage diamond polish<br />
              • Fluted walnut panels on BWP Marine core
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

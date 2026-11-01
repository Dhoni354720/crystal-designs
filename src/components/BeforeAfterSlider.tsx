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
    <section id="transformation" style={{ padding: '80px 0', position: 'relative', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Wrench size={13} />
            <span>EXECUTION CERTAINTY PROOF</span>
          </div>
          <h2 className="section-title">
            Split-Screen Before vs. Handover
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            We don't hide behind styled renderings. Drag the interactive divider to witness the true structural transformation from bare concrete slab to Italian-calibrated luxury handover.
          </p>
        </div>

        {/* Interactive Comparison Slider */}
        <div
          ref={containerRef}
          className="slider-container"
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
          style={{ cursor: isDragging ? 'ew-resize' : 'default' }}
        >
          {/* Base Layer: AFTER (Handover State) */}
          <img
            src="/images/after_luxury_penthouse.jpg"
            alt="Handover State - Luxury Penthouse Living Room"
            className="slider-img"
          />

          {/* Top Layer: BEFORE (Raw Concrete Shell) clipped */}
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

          {/* Left Tag: Day 1 Raw State */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              zIndex: 15,
              background: 'rgba(9, 12, 18, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              padding: '8px 16px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: '#FF6B6B',
              letterSpacing: '0.1em',
              pointerEvents: 'none',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FF6B6B' }} />
            RAW BARE SHELL (DAY 01)
          </div>

          {/* Right Tag: Day 52 Handover State with Logo Cyan */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              zIndex: 15,
              background: 'rgba(9, 12, 18, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 210, 196, 0.5)',
              padding: '8px 16px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'var(--accent-cyan)',
              letterSpacing: '0.1em',
              pointerEvents: 'none',
              boxShadow: '0 0 20px rgba(0, 210, 196, 0.25)',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-cyan)' }} />
            COMPLETED HANDOVER (DAY 52)
          </div>

          {/* Center Draggable Line and Handle */}
          <div
            className="slider-handle"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="slider-handle-button" aria-label="Drag comparison slider">
              <ArrowLeftRight size={18} />
            </div>
          </div>
        </div>

        {/* Quick Position Jump Buttons & Percentage Readout */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '18px',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)' }}>
              QUICK VIEW:
            </span>
            <button
              onClick={() => setSliderPosition(100)}
              style={{
                background: sliderPosition === 100 ? 'rgba(0, 210, 196, 0.2)' : 'rgba(255,255,255,0.04)',
                border: '1px solid',
                borderColor: sliderPosition === 100 ? 'var(--accent-cyan)' : 'var(--border-light)',
                color: sliderPosition === 100 ? 'var(--accent-cyan)' : 'var(--text-primary)',
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              100% Raw Site
            </button>
            <button
              onClick={() => setSliderPosition(50)}
              style={{
                background: sliderPosition === 50 ? 'rgba(0, 210, 196, 0.2)' : 'rgba(255,255,255,0.04)',
                border: '1px solid',
                borderColor: sliderPosition === 50 ? 'var(--accent-cyan)' : 'var(--border-light)',
                color: sliderPosition === 50 ? 'var(--accent-cyan)' : 'var(--text-primary)',
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              50 / 50 Split
            </button>
            <button
              onClick={() => setSliderPosition(0)}
              style={{
                background: sliderPosition === 0 ? 'rgba(0, 210, 196, 0.2)' : 'rgba(255,255,255,0.04)',
                border: '1px solid',
                borderColor: sliderPosition === 0 ? 'var(--accent-cyan)' : 'var(--border-light)',
                color: sliderPosition === 0 ? 'var(--accent-cyan)' : 'var(--text-primary)',
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              100% Handover
            </button>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--accent-cyan)',
              fontWeight: 600,
            }}
          >
            SPLIT: {Math.round(sliderPosition)}% RAW / {100 - Math.round(sliderPosition)}% FINISHED
          </div>
        </div>

        {/* Project Audit Sheet Beneath Slider */}
        <div
          className="glass-card"
          style={{
            marginTop: '28px',
            padding: '28px 36px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            border: '1px solid rgba(0, 210, 196, 0.2)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
              PROJECT & LOCATION
            </div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: '#FFF', marginTop: '4px' }}>
              The Horizon Penthouse
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Worli Sea Face, High-Rise Residence
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
              CARPET AREA & TIMELINE
            </div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--accent-cyan)', marginTop: '4px' }}>
              3,850 sq.ft • 52 Days
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Delivered 3 Days Ahead of 55-Day Contract
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
              BOQ COST ADHERENCE
            </div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--accent-gold)', marginTop: '4px' }}>
              0.4% Cost Variance
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Zero Unapproved Surprises or Hidden Markups
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
              KEY CIVIL & JOINERY SCOPE
            </div>
            <div style={{ fontSize: '13px', color: '#FFF', marginTop: '4px', lineHeight: 1.45 }}>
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

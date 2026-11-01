import React from 'react';
import { ArrowRight, Play, CheckCircle2, Shield, Clock, Calculator, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenEstimator: () => void;
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEstimator, onOpenConsultation }) => {
  return (
    <section
      style={{
        position: 'relative',
        paddingTop: '90px',
        paddingBottom: '50px',
        width: '100%',
        minHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Full-bleed fluid wrapper */}
      <div
        style={{
          width: '100%',
          maxWidth: '100%',
          padding: '0 24px',
          margin: '0 auto',
          position: 'relative',
          boxSizing: 'border-box',
        }}
      >
        {/* Main Architectural Hero Stage inspired by Tailor Dribbble design */}
        <div className="hero-stage-full">
          {/* Architectural Background Image */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'url(/images/hero_sanctuary.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center 40%',
              filter: 'brightness(0.68) contrast(1.12)',
              zIndex: 1,
            }}
          />

          {/* Deep Navy Slate Vignette matching Logo Dark Aesthetic */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 35%, rgba(9, 12, 18, 0.15) 0%, rgba(9, 12, 18, 0.75) 70%, rgba(9, 12, 18, 0.96) 100%)',
              zIndex: 2,
            }}
          />

          {/* Top CAD Millimeter Ruler spanning full width */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              height: '34px',
              borderBottom: '1px solid rgba(0, 210, 196, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 32px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'rgba(148, 163, 184, 0.6)',
              letterSpacing: '0.12em',
              background: 'rgba(9, 12, 18, 0.55)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <span>[000]</span>
            <span>150</span>
            <span>250</span>
            <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
              [375 CONTRACTING AXIS]
            </span>
            <span style={{ color: 'var(--accent-gold)' }}>500</span>
            <span>625</span>
            <span>[750 MAX]</span>
          </div>

          {/* Vertical and Horizontal CAD crosshair guidelines */}
          <div
            style={{
              position: 'absolute',
              top: '34px',
              bottom: 0,
              left: '30%',
              width: '1px',
              borderLeft: '1px dashed rgba(0, 210, 196, 0.12)',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '34px',
              bottom: 0,
              right: '30%',
              width: '1px',
              borderLeft: '1px dashed rgba(212, 175, 55, 0.15)',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          />

          {/* Center Stage Content */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              padding: '70px 32px 40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            {/* Capability Tag with Logo Cyan Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 18px',
                borderRadius: '9999px',
                background: 'rgba(9, 12, 18, 0.75)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(0, 210, 196, 0.4)',
                color: 'var(--accent-cyan)',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: '28px',
                boxShadow: '0 4px 25px rgba(0, 210, 196, 0.15)',
              }}
            >
              <Sparkles size={13} style={{ color: 'var(--accent-cyan)' }} />
              <span>ARCHITECTURAL EXECUTION & TURNKEY CONTRACTING</span>
            </div>

            {/* Main Headline */}
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.6rem, 5.8vw, 5.25rem)',
                fontWeight: 400,
                lineHeight: 1.08,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                maxWidth: '1100px',
                margin: '0 auto',
                textShadow: '0 4px 35px rgba(0, 0, 0, 0.9)',
              }}
            >
              Where great design <br />
              <span
                style={{
                  fontStyle: 'italic',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 400,
                  background: 'linear-gradient(135deg, #00D2C4 0%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                meets effortless execution.
              </span>
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1rem, 1.35vw, 1.25rem)',
                color: 'rgba(241, 245, 249, 0.88)',
                maxWidth: '760px',
                margin: '24px auto 36px',
                lineHeight: 1.6,
                fontWeight: 300,
              }}
            >
              Turnkey interior contracting built for uncompromising homeowners and commercial leaders.
              Fixed-price transparent BOQ, zero timeline slippage, and calibrated German in-house joinery.
            </p>

            {/* CTAs */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
              }}
            >
              <button
                onClick={onOpenEstimator}
                className="btn-primary"
                style={{ padding: '15px 32px', fontSize: '15px' }}
              >
                <Calculator size={18} />
                <span>Calculate Instant Estimate</span>
                <ArrowRight size={16} />
              </button>

              <a
                href="#transformation"
                className="btn-secondary"
                style={{ padding: '15px 28px', fontSize: '15px' }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: 'rgba(0, 210, 196, 0.2)',
                    border: '1px solid rgba(0, 210, 196, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)',
                  }}
                >
                  <Play size={11} fill="currentColor" />
                </div>
                <span>View Before / After Proof</span>
              </a>
            </div>
          </div>

          {/* Bottom Stage Panel: Project Cards & Scope Callout spanning full width */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              padding: '20px 36px',
              borderTop: '1px solid rgba(0, 210, 196, 0.12)',
              background: 'rgba(9, 12, 18, 0.75)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
            }}
          >
            {/* Gallery Mini Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: 'var(--accent-cyan)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                FEATURED WORK:
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <div
                  style={{
                    width: '64px',
                    height: '44px',
                    borderRadius: '8px',
                    backgroundImage: 'url(/images/after_luxury_penthouse.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '1px solid rgba(0, 210, 196, 0.35)',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
                  }}
                  title="Worli Penthouse"
                />
                <div
                  style={{
                    width: '64px',
                    height: '44px',
                    borderRadius: '8px',
                    backgroundImage: 'url(/images/project_villa.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '1px solid rgba(212, 175, 55, 0.35)',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
                  }}
                  title="Jubilee Hills Villa"
                />
                <div
                  style={{
                    width: '64px',
                    height: '44px',
                    borderRadius: '8px',
                    backgroundImage: 'url(/images/project_office.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
                  }}
                  title="BKC Financial Suite"
                />
              </div>
            </div>

            {/* Quick Scope Statement */}
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                color: 'rgba(241, 245, 249, 0.8)',
                maxWidth: '560px',
                textAlign: 'right',
                lineHeight: 1.5,
              }}
              className="hidden-mobile-desc"
            >
              Streamline your turnkey journey from bare-shell civil alterations to in-house German joinery fabrication with zero contractor excuses.
            </div>
          </div>
        </div>

        {/* 3 Pillars Trust Strip below Hero spanning full width */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
            marginTop: '20px',
          }}
        >
          <div
            className="glass-card"
            style={{
              padding: '22px 28px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '16px',
              border: '1px solid rgba(0, 210, 196, 0.2)',
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(0, 210, 196, 0.1)',
                border: '1px solid rgba(0, 210, 196, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)',
                flexShrink: 0,
              }}
            >
              <Clock size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: '#FFF' }}>
                45-Day Move-in Guarantee
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                ₹2,500/day penalty pledge clause built directly into our legal contract.
              </div>
            </div>
          </div>

          <div
            className="glass-card"
            style={{
              padding: '22px 28px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '16px',
              border: '1px solid rgba(212, 175, 55, 0.2)',
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(212, 175, 55, 0.1)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-gold)',
                flexShrink: 0,
              }}
            >
              <CheckCircle2 size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: '#FFF' }}>
                Zero-Surprise Transparent BOQ
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Line-item brand specs & fixed pricing with 0% unapproved cost creep.
              </div>
            </div>
          </div>

          <div
            className="glass-card"
            style={{
              padding: '22px 28px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '16px',
              border: '1px solid rgba(0, 210, 196, 0.2)',
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(0, 210, 196, 0.1)',
                border: '1px solid rgba(0, 210, 196, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)',
                flexShrink: 0,
              }}
            >
              <Shield size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: '#FFF' }}>
                10-Year In-House Warranty
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                18,000 sq.ft facility with calibrated Homag German joinery machinery.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile-desc {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};

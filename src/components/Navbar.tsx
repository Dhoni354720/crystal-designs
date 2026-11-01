import React, { useState, useEffect } from 'react';
import { PhoneCall, Calendar, Menu, X, Calculator } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenEstimator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: scrolled ? '10px 24px' : '18px 24px',
          transition: 'all 0.3s ease',
        }}
      >
        <div
          className="pill-navbar"
          style={{
            maxWidth: '1720px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 20px',
          }}
        >
          {/* Brand Logo with actual uploaded Crystal Designs Logo */}
          <a
            href="#"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              textDecoration: 'none',
              color: 'var(--text-primary)',
            }}
          >
            {/* Logo Image in diamond frame */}
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: 'rgba(14, 19, 28, 0.95)',
                border: '1px solid rgba(0, 210, 196, 0.4)',
                boxShadow: '0 0 15px rgba(0, 210, 196, 0.25)',
                padding: '2px',
              }}
            >
              <img
                src="/images/crystal_logo.png"
                alt="Crystal Designs Logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 900,
                    fontSize: '18px',
                    letterSpacing: '0.12em',
                    color: 'var(--accent-gold)',
                    textShadow: '0 0 12px rgba(212, 175, 55, 0.4)',
                  }}
                >
                  CRYSTAL
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 800,
                    fontSize: '18px',
                    letterSpacing: '0.12em',
                    color: '#FFF',
                  }}
                >
                  DESIGNS
                </span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '9px',
                  color: 'var(--accent-cyan)',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                }}
              >
                INTERIORS & CONTRACTING
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
            className="hidden-mobile"
          >
            <a href="#transformation" className="nav-link">
              Before / After
            </a>
            <a href="#boq-demo" className="nav-link">
              Transparent BOQ
            </a>
            <a href="#anatomy" className="nav-link">
              Material Anatomy
            </a>
            <a href="#site-portal" className="nav-link">
              Live Site Portal
            </a>
            <a href="#guarantee" className="nav-link">
              45-Day Pledge
            </a>
            <a href="#projects" className="nav-link">
              Projects
            </a>
            <a href="#warranty" className="nav-link">
              10-Yr Warranty
            </a>
          </nav>

          {/* Right Action buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <button
              onClick={onOpenEstimator}
              className="btn-secondary"
              style={{
                padding: '9px 18px',
                fontSize: '13px',
                borderColor: 'rgba(0, 210, 196, 0.3)',
                color: 'var(--accent-cyan)',
              }}
            >
              <Calculator size={14} />
              <span>Cost Estimator</span>
            </button>

            <button
              onClick={onOpenConsultation}
              className="btn-primary"
              style={{
                padding: '9px 20px',
                fontSize: '13px',
              }}
            >
              <Calendar size={15} />
              <span>Book Site Visit</span>
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                display: 'none',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                padding: '4px',
              }}
              className="mobile-toggle"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(9, 12, 18, 0.98)',
            backdropFilter: 'blur(20px)',
            zIndex: 49,
            padding: '100px 24px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <a
              href="#transformation"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '20px',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border-light)',
                paddingBottom: '12px',
              }}
            >
              01. Before vs Handover Slider
            </a>
            <a
              href="#boq-demo"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '20px',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border-light)',
                paddingBottom: '12px',
              }}
            >
              02. "Zero-Surprise" Transparent BOQ
            </a>
            <a
              href="#anatomy"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '20px',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border-light)',
                paddingBottom: '12px',
              }}
            >
              03. Material Anatomy Inspector
            </a>
            <a
              href="#site-portal"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '20px',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border-light)',
                paddingBottom: '12px',
              }}
            >
              04. Live Site Portal Teaser
            </a>
            <a
              href="#guarantee"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '20px',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border-light)',
                paddingBottom: '12px',
              }}
            >
              05. 45-Day Delivery Pledge
            </a>
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '20px',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border-light)',
                paddingBottom: '12px',
              }}
            >
              06. Selected Projects & Proof
            </a>
            <a
              href="#warranty"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '20px',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border-light)',
                paddingBottom: '12px',
              }}
            >
              07. 10-Year Warranty Registry
            </a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="btn-primary"
              style={{ width: '100%', padding: '14px' }}
            >
              Book Site Consultation
            </button>
            <a
              href="tel:+919820144820"
              className="btn-secondary"
              style={{ width: '100%', padding: '14px', justifyContent: 'center' }}
            >
              <PhoneCall size={16} />
              <span>Call Contractor: +91 98201 44820</span>
            </a>
          </div>
        </div>
      )}

      {/* Responsive CSS for navbar */}
      <style>{`
        @media (max-width: 1080px) {
          .hidden-mobile {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};

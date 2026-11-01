import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ChevronDown, Calculator, Calendar, MapPin, 
  BookOpen, Sparkles, Home, Layers, Sun, Moon, Wrench, Shield, ShoppingBag
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface HeaderProps {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate: (route: string) => void;
  currentRoute: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenConsultation, 
  onOpenEstimator, 
  onNavigate,
  currentRoute 
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLinkClick = (route: string) => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        padding: scrolled ? '10px 24px' : '16px 24px',
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(250, 247, 242, 0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-light)' : 'none',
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
          padding: '8px 24px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-medium)',
        }}
      >
        {/* Logo and Tagline */}
        <div
          onClick={() => handleLinkClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            cursor: 'pointer',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#0B1F3A',
              border: '1.5px solid var(--color-gold)',
              boxShadow: '0 4px 15px rgba(11, 31, 58, 0.15)',
              overflow: 'hidden',
              padding: '2px',
            }}
          >
            <img
              src="/images/crystal_logo.png"
              alt="Crystal Designs Logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 900,
                  fontSize: '18px',
                  letterSpacing: '0.1em',
                  color: 'var(--color-navy)',
                }}
              >
                CRYSTAL
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '18px',
                  letterSpacing: '0.1em',
                  color: 'var(--color-teal)',
                }}
              >
                DESIGNS
              </span>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '11px',
                color: 'var(--color-gold-dark)',
                letterSpacing: '0.04em',
                fontWeight: 600,
              }}
            >
              "Homes, crafted clear."
            </div>
          </div>
        </div>

        {/* Desktop Mega-Menu Nav Items */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
          className="hidden-mobile"
        >
          {/* Offerings Dropdown */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setActiveMenu('offerings')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className={`nav-link ${currentRoute.startsWith('offerings') ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <span>Offerings</span>
              <ChevronDown size={14} />
            </button>

            {activeMenu === 'offerings' && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '-40px',
                  width: '380px',
                  background: 'var(--bg-surface)',
                  borderRadius: '16px',
                  border: '1px solid var(--border-medium)',
                  boxShadow: '0 20px 50px rgba(11, 31, 58, 0.15)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  zIndex: 60,
                }}
              >
                <div
                  onClick={() => handleLinkClick('offerings-modular')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-navy)', fontSize: '14px' }}>
                    Crystal Core — Modular Interiors
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    Kitchens, wardrobes, TV units & smart storage with 45-day move-in guarantee.
                  </div>
                </div>

                <div
                  onClick={() => handleLinkClick('offerings-full-home')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-navy)', fontSize: '14px' }}>
                    Crystal Complete — Full Home Turnkey
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    End-to-end civil, MEP, custom false ceiling, and dedicated project manager.
                  </div>
                </div>

                <div
                  onClick={() => handleLinkClick('offerings-luxury')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-gold-dark)', fontSize: '14px' }}>
                    Crystal Atelier — Luxury Bespoke
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    Italian Calacatta marble, bookmatched veneers, Senosan acrylics & smart homes.
                  </div>
                </div>

                <div
                  onClick={() => handleLinkClick('offerings-value')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-teal-dark)', fontSize: '14px' }}>
                    Crystal Essentials — Value Packages
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    High-quality fixed 1BHK, 2BHK and 3BHK packages starting at ₹3.49 Lakhs.
                  </div>
                </div>

                <div
                  onClick={() => handleLinkClick('offerings-renovation')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-navy)', fontSize: '14px' }}>
                    Complete Coordinated Renovation
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    False ceiling, electrical, plumbing, tiling, and painting as one service.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Kitchen & Wardrobe Hubs */}
          <button
            onClick={() => handleLinkClick('kitchen')}
            className={`nav-link ${currentRoute === 'kitchen' ? 'active' : ''}`}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            Kitchen Hub
          </button>

          <button
            onClick={() => handleLinkClick('wardrobe')}
            className={`nav-link ${currentRoute === 'wardrobe' ? 'active' : ''}`}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            Wardrobe Hub
          </button>

          {/* Design Ideas */}
          <button
            onClick={() => handleLinkClick('design-ideas')}
            className={`nav-link ${currentRoute === 'design-ideas' ? 'active' : ''}`}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            Design Ideas (27)
          </button>

          {/* Projects */}
          <button
            onClick={() => handleLinkClick('projects')}
            className={`nav-link ${currentRoute === 'projects' ? 'active' : ''}`}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            Projects
          </button>

          {/* Cities Dropdown */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setActiveMenu('cities')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className={`nav-link ${currentRoute.startsWith('interiors') ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <MapPin size={13} color="var(--color-teal)" />
              <span>Cities ({SITE_CONFIG.cities.length})</span>
              <ChevronDown size={14} />
            </button>

            {activeMenu === 'cities' && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '-120px',
                  width: '520px',
                  background: 'var(--bg-surface)',
                  borderRadius: '16px',
                  border: '1px solid var(--border-medium)',
                  boxShadow: '0 20px 50px rgba(11, 31, 58, 0.15)',
                  padding: '20px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: '8px',
                  zIndex: 60,
                }}
              >
                {SITE_CONFIG.cities.map((city) => (
                  <div
                    key={city.slug}
                    onClick={() => handleLinkClick(`city-${city.slug}`)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: 'var(--color-navy)',
                      fontWeight: 600,
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    {city.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tools Dropdown */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setActiveMenu('tools')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className="nav-link"
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <span>Tools</span>
              <ChevronDown size={14} />
            </button>

            {activeMenu === 'tools' && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: '0',
                  width: '320px',
                  background: 'var(--bg-surface)',
                  borderRadius: '16px',
                  border: '1px solid var(--border-medium)',
                  boxShadow: '0 20px 50px rgba(11, 31, 58, 0.15)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  zIndex: 60,
                }}
              >
                <div
                  onClick={() => handleLinkClick('tool-home-calc')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-navy)', fontSize: '13.5px' }}>
                    Full Home Cost Calculator
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                    Itemized room-by-room wizard with printable PDF.
                  </div>
                </div>

                <div
                  onClick={() => handleLinkClick('tool-kitchen-calc')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-navy)', fontSize: '13.5px' }}>
                    Modular Kitchen Estimator
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                    L, U, Straight, Parallel and Island layout pricing.
                  </div>
                </div>

                <div
                  onClick={() => handleLinkClick('tool-wardrobe-calc')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-navy)', fontSize: '13.5px' }}>
                    Wardrobe Pricing Tool
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                    Swing vs Sliding door cost comparison in 5 steps.
                  </div>
                </div>

                <div
                  onClick={() => handleLinkClick('project-tracker')}
                  style={{ padding: '10px 14px', borderRadius: '10px', cursor: 'pointer' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--color-teal-dark)', fontSize: '13.5px' }}>
                    Live Project Tracker Demo
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                    4-stage milestone dashboard with daily WhatsApp logs.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Magazine */}
          <button
            onClick={() => handleLinkClick('magazine')}
            className={`nav-link ${currentRoute === 'magazine' ? 'active' : ''}`}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            Magazine
          </button>

          {/* Furnishings Shop */}
          <button
            onClick={() => handleLinkClick('shop')}
            className={`nav-link ${currentRoute === 'shop' ? 'active' : ''}`}
            style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <ShoppingBag size={14} color="var(--color-teal)" />
            <span>Shop</span>
          </button>
        </nav>

        {/* Right Action CTAs & Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Theme toggle (Light / Dark) */}
          <button
            onClick={toggleTheme}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              color: 'var(--color-navy)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Get Estimate Button */}
          <button
            onClick={onOpenEstimator}
            className="btn-secondary hidden-tablet"
            style={{ padding: '8px 18px', fontSize: '13px' }}
          >
            <Calculator size={14} color="var(--color-teal)" />
            <span>Get Estimate</span>
          </button>

          {/* Book Free Consultation Button */}
          <button
            onClick={onOpenConsultation}
            className="btn-primary"
            style={{ padding: '9px 20px', fontSize: '13px' }}
          >
            <Calendar size={15} />
            <span>Book Free Consultation</span>
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: 'var(--color-navy)',
              cursor: 'pointer',
              padding: '6px',
            }}
            className="mobile-toggle"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--bg-primary)',
            zIndex: 100,
            padding: '80px 24px 30px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              onClick={() => handleLinkClick('home')}
              style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Home
            </div>
            <div
              onClick={() => handleLinkClick('offerings-modular')}
              style={{ fontSize: '16px', color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Modular Interiors (Crystal Core)
            </div>
            <div
              onClick={() => handleLinkClick('kitchen')}
              style={{ fontSize: '16px', color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Kitchen Hub
            </div>
            <div
              onClick={() => handleLinkClick('wardrobe')}
              style={{ fontSize: '16px', color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Wardrobe Hub
            </div>
            <div
              onClick={() => handleLinkClick('design-ideas')}
              style={{ fontSize: '16px', color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              27 Design Ideas Categories
            </div>
            <div
              onClick={() => handleLinkClick('projects')}
              style={{ fontSize: '16px', color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Delivered Projects & Proof
            </div>
            <div
              onClick={() => handleLinkClick('tool-home-calc')}
              style={{ fontSize: '16px', color: 'var(--color-teal-dark)', fontWeight: 700, borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Calculators & Estimators
            </div>
            <div
              onClick={() => handleLinkClick('magazine')}
              style={{ fontSize: '16px', color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Crystal Magazine
            </div>
            <div
              onClick={() => handleLinkClick('shop')}
              style={{ fontSize: '16px', color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Furnishings Shop (24 Products)
            </div>
            <div
              onClick={() => handleLinkClick('project-tracker')}
              style={{ fontSize: '16px', color: 'var(--color-navy)', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}
            >
              Live Project Tracker Demo
            </div>
            <div
              onClick={() => handleLinkClick('admin')}
              style={{ fontSize: '14px', color: 'var(--text-muted)' }}
            >
              Admin Portal
            </div>
          </div>

          <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="btn-primary"
              style={{ width: '100%', padding: '14px' }}
            >
              Book Free Site Consultation
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimator();
              }}
              className="btn-secondary"
              style={{ width: '100%', padding: '14px' }}
            >
              Calculate Project Estimate
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1180px) {
          .hidden-mobile {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
        @media (max-width: 768px) {
          .hidden-tablet {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

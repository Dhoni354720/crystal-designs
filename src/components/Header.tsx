import React, { useState, useEffect } from 'react';
import {
  Menu, X, ChevronDown, Calculator, Calendar, MapPin,
  Sun, Moon, ShoppingBag, Layers, Home, Crown, Tag, Wrench,
  Activity, ArrowUpRight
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
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    if (next) {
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

  const offeringItems = [
    {
      route: 'offerings-modular',
      title: 'Crystal Core — Modular Interiors',
      desc: 'Kitchens, wardrobes & storage with 45-day guarantee.',
      icon: <Layers size={16} color="var(--color-teal)" />,
      accent: 'var(--text-primary)'
    },
    {
      route: 'offerings-full-home',
      title: 'Crystal Complete — Full Home Turnkey',
      desc: 'End-to-end civil, MEP, ceiling & dedicated project lead.',
      icon: <Home size={16} color="var(--color-teal)" />,
      accent: 'var(--text-primary)'
    },
    {
      route: 'offerings-luxury',
      title: 'Crystal Atelier — Luxury Bespoke',
      desc: 'Italian Calacatta marble, walnut veneers & automation.',
      icon: <Crown size={16} color="var(--color-gold)" />,
      accent: 'var(--color-gold-dark)'
    },
    {
      route: 'offerings-value',
      title: 'Crystal Essentials — Value Packages',
      desc: 'Curated 1BHK, 2BHK & 3BHK packages from ₹3.49 Lakhs.',
      icon: <Tag size={16} color="var(--color-teal)" />,
      accent: 'var(--color-teal-dark)'
    },
    {
      route: 'offerings-renovation',
      title: 'Complete Coordinated Renovation',
      desc: 'Civil, electrical, plumbing, tiling & finishing as one service.',
      icon: <Wrench size={16} color="var(--color-navy)" />,
      accent: 'var(--text-primary)'
    }
  ];

  const toolItems = [
    {
      route: 'tool-home-calc',
      title: 'Full Home Cost Calculator',
      desc: 'Itemized room-by-room wizard with instant BOQ.',
      icon: <Calculator size={16} color="var(--color-teal)" />
    },
    {
      route: 'tool-kitchen-calc',
      title: 'Modular Kitchen Estimator',
      desc: 'L, U, Straight, Parallel & Island layout pricing.',
      icon: <Layers size={16} color="var(--color-gold)" />
    },
    {
      route: 'tool-wardrobe-calc',
      title: 'Wardrobe Pricing Tool',
      desc: 'Swing vs. sliding shutter comparison in 5 steps.',
      icon: <Home size={16} color="var(--color-teal)" />
    },
    {
      route: 'project-tracker',
      title: 'Live Project Tracker Demo',
      desc: '4-stage milestone dashboard with daily WhatsApp logs.',
      icon: <Activity size={16} color="var(--color-teal-dark)" />,
      highlight: true
    }
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 60,
        width: '100%',
        padding: scrolled ? '10px 24px' : '16px 24px',
        transition: 'padding 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        className="pill-navbar"
        style={{
          maxWidth: '1520px',
          width: '100%',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: scrolled ? '8px 20px' : '10px 24px',
          boxShadow: scrolled
            ? '0 16px 40px -12px rgba(11, 31, 58, 0.14)'
            : '0 8px 28px -10px rgba(11, 31, 58, 0.08)',
        }}
      >
        {/* Brand Monogram & Wordmark */}
        <div
          onClick={() => handleLinkClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '13px',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#0B1F3A',
              border: '1.5px solid var(--color-gold)',
              boxShadow: '0 4px 14px rgba(11, 31, 58, 0.16)',
              overflow: 'hidden',
              padding: '3px',
            }}
          >
            <img
              src="/images/crystal_logo.png"
              alt="Crystal Designs Logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', lineHeight: 1.1 }}>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 900,
                  fontSize: '16.5px',
                  letterSpacing: '0.12em',
                  color: 'var(--text-primary)',
                }}
              >
                CRYSTAL
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '16.5px',
                  letterSpacing: '0.12em',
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
                fontSize: '11.5px',
                color: 'var(--color-gold-dark)',
                letterSpacing: '0.04em',
                fontWeight: 600,
                marginTop: '1px',
              }}
            >
              Homes, crafted clear.
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
          }}
          className="hidden-mobile"
        >
          {/* Offerings Mega Dropdown */}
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
              <ChevronDown size={13} style={{ opacity: 0.7 }} />
            </button>

            {activeMenu === 'offerings' && (
              <div style={{ position: 'absolute', top: '100%', left: '-24px', paddingTop: '10px', zIndex: 70 }}>
                <div
                  style={{
                    width: '400px',
                    background: 'var(--bg-surface)',
                    borderRadius: '20px',
                    border: '1px solid var(--border-medium)',
                    boxShadow: 'var(--shadow-elevation)',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  {offeringItems.map((item) => (
                    <div
                      key={item.route}
                      onClick={() => handleLinkClick(item.route)}
                      style={{
                        padding: '11px 14px',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        transition: 'background 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '9px',
                          background: 'var(--bg-primary)',
                          border: '1px solid var(--border-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        {item.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, color: item.accent, fontSize: '13.5px' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.45, marginTop: '2px' }}>
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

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

          <button
            onClick={() => handleLinkClick('design-ideas')}
            className={`nav-link ${currentRoute === 'design-ideas' ? 'active' : ''}`}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            Design Ideas
          </button>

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
              className={`nav-link ${currentRoute.startsWith('city-') ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <MapPin size={13} color="var(--color-teal)" />
              <span>Cities ({SITE_CONFIG.cities.length})</span>
              <ChevronDown size={13} style={{ opacity: 0.7 }} />
            </button>

            {activeMenu === 'cities' && (
              <div style={{ position: 'absolute', top: '100%', left: '-140px', paddingTop: '10px', zIndex: 70 }}>
                <div
                  style={{
                    width: '540px',
                    background: 'var(--bg-surface)',
                    borderRadius: '20px',
                    border: '1px solid var(--border-medium)',
                    boxShadow: 'var(--shadow-elevation)',
                    padding: '18px',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.14em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px', paddingLeft: '10px' }}>
                    Experience Centres Across India
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px' }}>
                    {SITE_CONFIG.cities.map((city) => (
                      <div
                        key={city.slug}
                        onClick={() => handleLinkClick(`city-${city.slug}`)}
                        style={{
                          padding: '8px 10px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontSize: '12.5px',
                          color: 'var(--text-primary)',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          transition: 'background 0.18s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                      >
                        <span>{city.name}</span>
                        <ArrowUpRight size={12} color="var(--text-muted)" />
                      </div>
                    ))}
                  </div>
                </div>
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
              className={`nav-link ${currentRoute.startsWith('tool-') || currentRoute === 'project-tracker' ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <span>Tools</span>
              <ChevronDown size={13} style={{ opacity: 0.7 }} />
            </button>

            {activeMenu === 'tools' && (
              <div style={{ position: 'absolute', top: '100%', right: 0, paddingTop: '10px', zIndex: 70 }}>
                <div
                  style={{
                    width: '340px',
                    background: 'var(--bg-surface)',
                    borderRadius: '20px',
                    border: '1px solid var(--border-medium)',
                    boxShadow: 'var(--shadow-elevation)',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  {toolItems.map((tool) => (
                    <div
                      key={tool.route}
                      onClick={() => handleLinkClick(tool.route)}
                      style={{
                        padding: '11px 14px',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '9px',
                          background: 'var(--bg-primary)',
                          border: '1px solid var(--border-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        {tool.icon}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, color: tool.highlight ? 'var(--color-teal-dark)' : 'var(--text-primary)', fontSize: '13.5px' }}>
                          {tool.title}
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                          {tool.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => handleLinkClick('magazine')}
            className={`nav-link ${currentRoute === 'magazine' ? 'active' : ''}`}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            Magazine
          </button>

          <button
            onClick={() => handleLinkClick('shop')}
            className={`nav-link ${currentRoute === 'shop' ? 'active' : ''}`}
            style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <ShoppingBag size={13} color="var(--color-teal)" />
            <span>Shop</span>
          </button>
        </nav>

        {/* Right Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            onClick={toggleTheme}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            title={isDarkMode ? 'Switch to Warm Ivory Light Theme' : 'Switch to Evening Dark Theme'}
            aria-label="Toggle color theme"
          >
            {isDarkMode ? <Sun size={15} color="var(--color-gold)" /> : <Moon size={15} />}
          </button>

          <button
            onClick={onOpenEstimator}
            className="btn-secondary hidden-tablet"
            style={{ padding: '9px 18px', fontSize: '12.5px' }}
          >
            <Calculator size={14} color="var(--color-teal)" />
            <span>Get Estimate</span>
          </button>

          <button
            onClick={onOpenConsultation}
            className="btn-primary hidden-mobile-cta"
            style={{ padding: '9px 20px', fontSize: '12.5px' }}
          >
            <Calendar size={14} />
            <span>Book Free Consultation</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            className="mobile-toggle"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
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
            zIndex: 110,
            padding: '88px 24px 32px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <button
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'fixed',
              top: '20px',
              right: '24px',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            aria-label="Close Menu"
          >
            <X size={20} />
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {[
              { route: 'home', label: 'Home' },
              { route: 'offerings-modular', label: 'Modular Interiors (Crystal Core)' },
              { route: 'offerings-full-home', label: 'Full Home Turnkey (Crystal Complete)' },
              { route: 'offerings-luxury', label: 'Luxury Bespoke (Crystal Atelier)' },
              { route: 'kitchen', label: 'Kitchen Hub' },
              { route: 'wardrobe', label: 'Wardrobe Hub' },
              { route: 'design-ideas', label: '27 Design Categories' },
              { route: 'projects', label: 'Delivered Projects & Proof' },
              { route: 'tool-home-calc', label: 'Calculators & Estimators', accent: true },
              { route: 'magazine', label: 'Crystal Magazine' },
              { route: 'shop', label: 'Furnishings Shop (24 Products)' },
              { route: 'project-tracker', label: 'Live Project Tracker Demo' },
              { route: 'admin', label: 'Staff Admin Portal', muted: true },
            ].map((link) => (
              <div
                key={link.route}
                onClick={() => handleLinkClick(link.route)}
                style={{
                  fontSize: link.muted ? '14px' : '16px',
                  fontWeight: link.accent ? 700 : 600,
                  color: link.accent ? 'var(--color-teal-dark)' : link.muted ? 'var(--text-muted)' : 'var(--text-primary)',
                  borderBottom: '1px solid var(--border-light)',
                  padding: '13px 4px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={15} color="var(--text-muted)" />
              </div>
            ))}
          </div>

          <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
            display: flex !important;
          }
        }
        @media (max-width: 820px) {
          .hidden-tablet {
            display: none !important;
          }
        }
        @media (max-width: 520px) {
          .hidden-mobile-cta {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

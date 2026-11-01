import React from 'react';
import { 
  ShieldCheck, MapPin, Phone, Mail, Award, ArrowUp, 
  Sparkles, CheckCircle2, MessageSquare, Download
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onNavigate?: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (route: string) => {
    if (onNavigate) {
      onNavigate(route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        background: '#0B1F3A',
        color: '#FAF7F2',
        borderTop: '2px solid var(--color-teal)',
        padding: '70px 0 30px',
        position: 'relative',
        zIndex: 10,
        width: '100%',
      }}
    >
      <div className="container">
        {/* Top Confidence Badges */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
            paddingBottom: '40px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            marginBottom: '48px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(201, 166, 107, 0.15)',
                border: '1px solid var(--color-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-gold)',
              }}
            >
              <Award size={22} />
            </div>
            <div>
              <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#FFF' }}>
                45-Day Move-In Guarantee
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.7)' }}>
                ₹2,500/day penalty pledge per contract
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(43, 182, 176, 0.15)',
                border: '1px solid var(--color-teal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-teal)',
              }}
            >
              <ShieldCheck size={22} />
            </div>
            <div>
              <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#FFF' }}>
                10-Year Structural Warranty
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.7)' }}>
                Century IS:710 Marine Calibrated Plywood
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(43, 182, 176, 0.15)',
                border: '1px solid var(--color-teal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-teal)',
              }}
            >
              <CheckCircle2 size={22} />
            </div>
            <div>
              <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#FFF' }}>
                146 Optical Quality Audits
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.7)' }}>
                German Homag automated precision joinery
              </div>
            </div>
          </div>
        </div>

        {/* 5-Column Navigation Links */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '36px',
            marginBottom: '50px',
          }}
        >
          {/* Brand Info */}
          <div style={{ maxWidth: '320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', cursor: 'pointer' }} onClick={() => handleNav('home')}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: '#FFF',
                  padding: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1.5px solid var(--color-gold)',
                }}
              >
                <img
                  src="/images/crystal_logo.png"
                  alt="Crystal Designs"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <div style={{ fontWeight: 900, fontSize: '18px', letterSpacing: '0.1em', color: '#FFF' }}>
                  CRYSTAL <span style={{ color: 'var(--color-teal)' }}>DESIGNS</span>
                </div>
                <div style={{ fontStyle: 'italic', fontSize: '11px', color: 'var(--color-gold)', fontFamily: 'var(--font-serif)' }}>
                  "Homes, crafted clear."
                </div>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.6, marginBottom: '20px' }}>
              Institutional turnkey interior design & contracting firm for modern Indian residences. Factory pre-engineered modular kitchens, wardrobes, and complete renovations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <a href={`tel:${SITE_CONFIG.phone}`} style={{ color: '#FFF', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} color="var(--color-teal)" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: '#FFF', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} color="var(--color-teal)" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>

          {/* Offerings */}
          <div>
            <div style={{ fontSize: '12px', color: 'var(--color-gold)', letterSpacing: '0.12em', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px' }}>
              OFFERINGS & TIERS
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('offerings-modular')}>Crystal Core (Modular)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('offerings-full-home')}>Crystal Complete (Turnkey)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('offerings-luxury')}>Crystal Atelier (Luxury)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('offerings-value')}>Crystal Essentials (Value)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('offerings-renovation')}>Turnkey Renovation & Civil</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('offerings-how-it-works')}>45-Day How It Works</span></li>
            </ul>
          </div>

          {/* Kitchen & Wardrobes */}
          <div>
            <div style={{ fontSize: '12px', color: 'var(--color-teal)', letterSpacing: '0.12em', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px' }}>
              HUBS & TOOLS
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('kitchen')}>Kitchen Hub (Know Your Kitchen)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('wardrobe')}>Wardrobe Hub (Know Your Wardrobe)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('tool-home-calc')}>Full Home Cost Calculator</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('tool-kitchen-calc')}>Modular Kitchen Estimator</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('tool-wardrobe-calc')}>Wardrobe Pricing Tool</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('project-tracker')}>Live Project Tracker Demo</span></li>
            </ul>
          </div>

          {/* Ideas & Magazine */}
          <div>
            <div style={{ fontSize: '12px', color: 'var(--color-gold)', letterSpacing: '0.12em', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px' }}>
              INSPIRATION & GROWTH
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('design-ideas')}>27 Design Categories</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('projects')}>Delivered Projects Portfolio</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('magazine')}>Crystal Magazine (12 Articles)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('tv')}>Crystal TV Video Hub</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('shop')}>Furnishings Shop (24 Items)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('refer')}>Refer a Friend (₹15,000)</span></li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <div style={{ fontSize: '12px', color: 'var(--color-teal)', letterSpacing: '0.12em', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px' }}>
              COMPANY & POLICIES
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('about')}>About Us & Craft Story</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('careers')}>Careers (Open Roles)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('reviews')}>Client Reviews (4.9★)</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('franchise')}>Franchise Opportunities</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('policies')}>10-Year Warranty Policy</span></li>
              <li><span style={{ cursor: 'pointer', color: 'rgba(255, 255, 255, 0.8)' }} onClick={() => handleNav('admin')}>Staff Admin Portal</span></li>
            </ul>
          </div>
        </div>

        {/* 19 Cities Links Block */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '28px', marginBottom: '32px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-gold)', textTransform: 'uppercase', marginBottom: '12px' }}>
            EXPERIENCE CENTRES ACROSS 19 CITIES:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 16px', fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.7)' }}>
            {SITE_CONFIG.cities.map((city) => (
              <span
                key={city.slug}
                onClick={() => handleNav(`city-${city.slug}`)}
                style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-teal)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)')}
              >
                Interiors in {city.name}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div
          style={{
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            fontSize: '12px',
            color: 'rgba(255, 255, 255, 0.5)',
          }}
        >
          <div>
            © {new Date().getFullYear()} Crystal Designs Infrastructure Pvt. Ltd. "Homes, crafted clear." All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span>GSTIN: 27AABCC8841F1ZV</span>
            <span>RERA: MAHARERA/PRJ/2024/0914</span>
            <button
              onClick={scrollToTop}
              style={{
                background: 'rgba(43, 182, 176, 0.2)',
                border: '1px solid var(--color-teal)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-teal)',
                cursor: 'pointer',
              }}
              title="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

import React from 'react';
import {
  ShieldCheck, Phone, Mail, Award, ArrowUp, CheckCircle2, ArrowUpRight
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
        borderTop: '2px solid var(--color-gold)',
        padding: '72px 0 32px',
        position: 'relative',
        zIndex: 10,
        width: '100%',
      }}
    >
      <div className="container">
        {/* Top Institutional Assurance Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
            paddingBottom: '44px',
            borderBottom: '1px solid rgba(250, 247, 242, 0.1)',
            marginBottom: '52px',
          }}
        >
          {[
            {
              icon: <Award size={20} color="#DFC493" />,
              border: 'rgba(201, 166, 107, 0.45)',
              bg: 'rgba(201, 166, 107, 0.12)',
              title: '45-Day Move-In Guarantee',
              sub: '₹2,500/day penalty pledge per contract',
            },
            {
              icon: <ShieldCheck size={20} color="#48D1CB" />,
              border: 'rgba(43, 182, 176, 0.45)',
              bg: 'rgba(43, 182, 176, 0.12)',
              title: '10-Year Structural Warranty',
              sub: 'Century IS:710 Marine Calibrated Plywood',
            },
            {
              icon: <CheckCircle2 size={20} color="#48D1CB" />,
              border: 'rgba(43, 182, 176, 0.45)',
              bg: 'rgba(43, 182, 176, 0.12)',
              title: '146 Optical Quality Audits',
              sub: 'German Homag automated precision joinery',
            },
          ].map((badge, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '18px 22px',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(250, 247, 242, 0.08)',
              }}
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: badge.bg,
                  border: `1px solid ${badge.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {badge.icon}
              </div>
              <div>
                <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#FAF7F2' }}>
                  {badge.title}
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(250, 247, 242, 0.68)', marginTop: '2px' }}>
                  {badge.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 5-Column Navigation Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
            gap: '36px',
            marginBottom: '52px',
          }}
        >
          {/* Brand Info */}
          <div style={{ maxWidth: '300px' }}>
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px', cursor: 'pointer' }}
              onClick={() => handleNav('home')}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: '#FAF7F2',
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
                <div style={{ fontWeight: 900, fontSize: '17px', letterSpacing: '0.12em', color: '#FAF7F2' }}>
                  CRYSTAL <span style={{ color: 'var(--color-teal-light)' }}>DESIGNS</span>
                </div>
                <div style={{ fontStyle: 'italic', fontSize: '11.5px', color: 'var(--color-gold-light)', fontFamily: 'var(--font-serif)' }}>
                  "Homes, crafted clear."
                </div>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: 'rgba(250, 247, 242, 0.72)', lineHeight: 1.65, marginBottom: '20px' }}>
              Institutional turnkey interior design & contracting firm for modern Indian residences. Factory pre-engineered modular kitchens, wardrobes, and complete renovations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <a href={`tel:${SITE_CONFIG.phone}`} style={{ color: '#FAF7F2', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} color="var(--color-teal-light)" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: '#FAF7F2', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} color="var(--color-teal-light)" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>

          {/* Offerings */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-light)', letterSpacing: '0.14em', fontWeight: 700, textTransform: 'uppercase', marginBottom: '16px' }}>
              Offerings & Tiers
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              {[
                { route: 'offerings-modular', label: 'Crystal Core (Modular)' },
                { route: 'offerings-full-home', label: 'Crystal Complete (Turnkey)' },
                { route: 'offerings-luxury', label: 'Crystal Atelier (Luxury)' },
                { route: 'offerings-value', label: 'Crystal Essentials (Value)' },
                { route: 'offerings-renovation', label: 'Turnkey Renovation & Civil' },
                { route: 'offerings-how-it-works', label: '45-Day How It Works' },
              ].map((item) => (
                <li key={item.route}>
                  <span
                    style={{ cursor: 'pointer', color: 'rgba(250, 247, 242, 0.78)', transition: 'color 0.2s' }}
                    onClick={() => handleNav(item.route)}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#48D1CB')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(250, 247, 242, 0.78)')}
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Hubs & Tools */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-teal-light)', letterSpacing: '0.14em', fontWeight: 700, textTransform: 'uppercase', marginBottom: '16px' }}>
              Hubs & Tools
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              {[
                { route: 'kitchen', label: 'Kitchen Hub (Know Your Kitchen)' },
                { route: 'wardrobe', label: 'Wardrobe Hub (Know Your Wardrobe)' },
                { route: 'tool-home-calc', label: 'Full Home Cost Calculator' },
                { route: 'tool-kitchen-calc', label: 'Modular Kitchen Estimator' },
                { route: 'tool-wardrobe-calc', label: 'Wardrobe Pricing Tool' },
                { route: 'project-tracker', label: 'Live Project Tracker Demo' },
              ].map((item) => (
                <li key={item.route}>
                  <span
                    style={{ cursor: 'pointer', color: 'rgba(250, 247, 242, 0.78)', transition: 'color 0.2s' }}
                    onClick={() => handleNav(item.route)}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#48D1CB')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(250, 247, 242, 0.78)')}
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Inspiration & Growth */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-light)', letterSpacing: '0.14em', fontWeight: 700, textTransform: 'uppercase', marginBottom: '16px' }}>
              Inspiration & Growth
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              {[
                { route: 'design-ideas', label: '27 Design Categories' },
                { route: 'projects', label: 'Delivered Projects Portfolio' },
                { route: 'magazine', label: 'Crystal Magazine (12 Articles)' },
                { route: 'tv', label: 'Crystal TV Video Hub' },
                { route: 'shop', label: 'Furnishings Shop (24 Items)' },
                { route: 'refer', label: 'Refer a Friend (₹15,000)' },
              ].map((item) => (
                <li key={item.route}>
                  <span
                    style={{ cursor: 'pointer', color: 'rgba(250, 247, 242, 0.78)', transition: 'color 0.2s' }}
                    onClick={() => handleNav(item.route)}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#DFC493')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(250, 247, 242, 0.78)')}
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-teal-light)', letterSpacing: '0.14em', fontWeight: 700, textTransform: 'uppercase', marginBottom: '16px' }}>
              Company & Policies
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              {[
                { route: 'about', label: 'About Us & Craft Story' },
                { route: 'careers', label: 'Careers (Open Roles)' },
                { route: 'reviews', label: 'Client Reviews (4.9★)' },
                { route: 'franchise', label: 'Franchise Opportunities' },
                { route: 'policies', label: '10-Year Warranty Policy' },
                { route: 'admin', label: 'Staff Admin Portal' },
              ].map((item) => (
                <li key={item.route}>
                  <span
                    style={{ cursor: 'pointer', color: 'rgba(250, 247, 242, 0.78)', transition: 'color 0.2s' }}
                    onClick={() => handleNav(item.route)}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#48D1CB')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(250, 247, 242, 0.78)')}
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 19 Cities Experience Centres Block */}
        <div style={{ borderTop: '1px solid rgba(250, 247, 242, 0.1)', paddingTop: '28px', marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', color: 'var(--color-gold-light)', textTransform: 'uppercase', marginBottom: '14px' }}>
            Experience Centres Across 19 Cities
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SITE_CONFIG.cities.map((city) => (
              <span
                key={city.slug}
                onClick={() => handleNav(`city-${city.slug}`)}
                style={{
                  cursor: 'pointer',
                  fontSize: '12px',
                  color: 'rgba(250, 247, 242, 0.75)',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(250, 247, 242, 0.1)',
                  padding: '5px 12px',
                  borderRadius: '9999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#48D1CB';
                  e.currentTarget.style.borderColor = 'rgba(72, 209, 203, 0.45)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(250, 247, 242, 0.75)';
                  e.currentTarget.style.borderColor = 'rgba(250, 247, 242, 0.1)';
                }}
              >
                <span>{city.name}</span>
                <ArrowUpRight size={11} />
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div
          style={{
            paddingTop: '24px',
            borderTop: '1px solid rgba(250, 247, 242, 0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            fontSize: '12px',
            color: 'rgba(250, 247, 242, 0.55)',
          }}
        >
          <div>
            © {new Date().getFullYear()} Crystal Designs Infrastructure Pvt. Ltd. "Homes, crafted clear." All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>GSTIN: 27AABCC8841F1ZV</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>RERA: MAHARERA/PRJ/2024/0914</span>
            <button
              onClick={scrollToTop}
              style={{
                background: 'rgba(43, 182, 176, 0.18)',
                border: '1px solid var(--color-teal)',
                borderRadius: '50%',
                width: '38px',
                height: '38px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-teal-light)',
                cursor: 'pointer',
              }}
              title="Back to top"
              aria-label="Scroll to top"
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

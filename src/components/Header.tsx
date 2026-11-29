import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Bookmark, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useShortlist } from '../context/useShortlist';

interface HeaderProps {
  onOpenConsultation: () => void;
  onOpenShortlist: () => void;
}

const NAV_LINKS = [
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/estimate', label: 'Cost Estimator' },
  { to: '/warranty', label: 'Warranty' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  onOpenConsultation,
  onOpenShortlist,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items } = useShortlist();

  return (
    <header className="site-header">
      <div
        className="container"
        style={{
          height: '74px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
        }}
      >
        {/* Brand Identity */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'var(--color-navy)',
              border: '1px solid var(--color-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px',
            }}
          >
            <img
              src="/images/crystal_logo.png"
              alt="Crystal Designs"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '14.5px',
                letterSpacing: '0.14em',
                color: 'var(--color-navy)',
                lineHeight: 1.15,
              }}
            >
              CRYSTAL <span style={{ color: 'var(--color-teal-dark)' }}>DESIGNS</span>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '12px',
                color: 'var(--color-gold-dark)',
                lineHeight: 1.1,
              }}
            >
              {SITE_CONFIG.tagline}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav
          className="desktop-only"
          aria-label="Primary Navigation"
          style={{ alignItems: 'center', gap: '28px' }}
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="desktop-only" style={{ alignItems: 'center', gap: '10px' }}>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onOpenShortlist}
              className="btn btn-surface btn-sm"
              aria-label={`Open saved shortlist (${items.length})`}
            >
              <Bookmark size={14} color="var(--color-teal-dark)" />
              <span>Saved ({items.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenConsultation}
            className="btn btn-navy btn-sm"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="mobile-only" style={{ alignItems: 'center', gap: '8px' }}>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onOpenShortlist}
              className="btn btn-surface btn-sm"
              style={{ padding: '8px 12px' }}
              aria-label={`Open saved shortlist (${items.length})`}
            >
              <Bookmark size={14} color="var(--color-teal-dark)" />
              <span>{items.length}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-surface btn-sm"
            style={{ padding: '8px 10px' }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          style={{
            borderTop: '1px solid var(--border-light)',
            background: 'var(--bg-primary)',
            padding: '18px 18px 24px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                style={({ isActive }) => ({
                  padding: '11px 14px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontSize: '15px',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--color-teal-dark)' : 'var(--color-navy)',
                  background: isActive ? 'var(--bg-surface)' : 'transparent',
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation();
              }}
              className="btn btn-navy"
              style={{ width: '100%' }}
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

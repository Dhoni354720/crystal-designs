import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'var(--color-navy)',
        color: '#FAF7F2',
        borderTop: '1px solid var(--color-gold)',
        padding: '64px 0 32px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid rgba(250, 247, 242, 0.12)',
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <img
                src="/images/crystal_logo.png"
                alt="Crystal Designs"
                style={{ width: '32px', height: '32px', objectFit: 'contain' }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: '14px', letterSpacing: '0.14em' }}>
                  CRYSTAL <span style={{ color: 'var(--color-teal-light)' }}>DESIGNS</span>
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '12px', color: 'var(--color-gold-light)' }}>
                  {SITE_CONFIG.tagline}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '13.5px', color: 'rgba(250, 247, 242, 0.72)', lineHeight: 1.7, maxWidth: '300px' }}>
              {SITE_CONFIG.description}
            </p>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="btn btn-teal btn-sm"
              style={{ marginTop: '20px' }}
            >
              Schedule a Consultation
            </button>
          </div>

          {/* Navigation */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold-light)', marginBottom: '16px' }}>
              Explore
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { to: '/services', label: 'Services & Materials' },
                { to: '/projects', label: 'Selected Projects' },
                { to: '/estimate', label: 'Cost & BOQ Estimator' },
                { to: '/warranty', label: 'Warranty & Aftercare' },
                { to: '/contact', label: 'Contact & Studio' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    style={{
                      color: 'rgba(250, 247, 242, 0.78)',
                      textDecoration: 'none',
                      fontSize: '13.5px',
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Regions */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold-light)', marginBottom: '16px' }}>
              Service Regions
            </div>
            <p style={{ fontSize: '13.5px', color: 'rgba(250, 247, 242, 0.75)', lineHeight: 1.8 }}>
              {SITE_CONFIG.serviceCities.join(' · ')}
            </p>
            <p style={{ fontSize: '12px', color: 'rgba(250, 247, 242, 0.52)', marginTop: '12px' }}>
              {SITE_CONFIG.contact.hours}
            </p>
          </div>

          {/* Studio Contact */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold-light)', marginBottom: '16px' }}>
              Studio
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13.5px', color: 'rgba(250, 247, 242, 0.78)' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={15} color="var(--color-teal-light)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <span>
                  {SITE_CONFIG.studio.addressLine1}, {SITE_CONFIG.studio.addressLine2}
                </span>
              </div>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                style={{ display: 'flex', gap: '10px', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}
              >
                <Phone size={15} color="var(--color-teal-light)" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                style={{ display: 'flex', gap: '10px', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}
              >
                <Mail size={15} color="var(--color-teal-light)" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', gap: '6px', alignItems: 'center', color: 'var(--color-teal-light)', textDecoration: 'none', fontWeight: 600 }}
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '12.5px',
            color: 'rgba(250, 247, 242, 0.58)',
          }}
        >
          <span>© {year} {SITE_CONFIG.legalEntity}. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <Link to="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>
              Terms & Warranty Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

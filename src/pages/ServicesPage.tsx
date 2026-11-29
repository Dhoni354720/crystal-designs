import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { formatINR, TIER_CONFIG } from '../config/pricing';
import { SITE_CONFIG } from '../config/site';
import { MATERIAL_STANDARDS } from '../data/catalog';
import { TierKey } from '../types';

interface ServicesPageProps {
  onOpenConsultation: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenConsultation }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* Intro */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '680px', marginBottom: '40px' }}>
            <span className="eyebrow">Services & Craftsmanship</span>
            <h1 className="heading-lg" style={{ marginTop: '10px' }}>
              Designed for Daily Living. Engineered to Last.
            </h1>
            <p className="lead-copy" style={{ marginTop: '12px' }}>
              Whether you need a modular kitchen & wardrobe suite or a full bare-shell civil
              renovation, every engagement follows one documented specification and milestone schedule.
            </p>
          </div>

          <div className="grid-2" style={{ gap: '28px' }}>
            {SITE_CONFIG.offerings.map((item) => (
              <div key={item.id} className="panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ aspectRatio: '16 / 9', borderRadius: '10px', overflow: 'hidden' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                  {item.tag} · {item.startingText}
                </div>
                <h2 className="heading-md">{item.title}</h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  {item.summary}
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                  {item.includes.map((inc) => (
                    <li key={inc} style={{ display: 'flex', gap: '8px', fontSize: '13.5px' }}>
                      <Check size={15} color="var(--color-teal-dark)" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tier Comparison */}
      <section className="section section-muted">
        <div className="container">
          <div style={{ maxWidth: '620px', marginBottom: '32px' }}>
            <span className="eyebrow">Specification Tiers</span>
            <h2 className="heading-lg" style={{ marginTop: '10px' }}>
              Three Transparent Material Standards
            </h2>
          </div>

          <div className="grid-3">
            {(Object.keys(TIER_CONFIG) as TierKey[]).map((key) => {
              const cfg = TIER_CONFIG[key];
              const featured = key === 'complete';
              return (
                <div
                  key={key}
                  className="panel"
                  style={{
                    padding: '28px',
                    borderTop: featured ? '3px solid var(--color-teal-dark)' : '1px solid var(--border-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-dark)' }}>
                      {cfg.warrantyYears}-YEAR CORE WARRANTY
                    </div>
                    <h3 className="heading-md" style={{ marginTop: '6px' }}>{cfg.name}</h3>
                    <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      {cfg.subtitle}
                    </p>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700, color: 'var(--color-navy)', margin: '18px 0' }}>
                      {formatINR(cfg.joineryRatePerSqFt)} <span style={{ fontSize: '12px', fontWeight: 400, color: 'var(--text-secondary)' }}>/ sq.ft joinery</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', paddingTop: '14px', borderTop: '1px solid var(--border-light)' }}>
                      <div><strong>Core:</strong> {cfg.coreSpec}</div>
                      <div><strong>Finish:</strong> {cfg.finishSpec}</div>
                      <div><strong>Hardware:</strong> {cfg.hardwareSpec}</div>
                    </div>
                  </div>

                  <Link to="/estimate" className="btn btn-outline btn-sm" style={{ marginTop: '22px' }}>
                    <span>Calculate With {cfg.name}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Material Anatomy Standards */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '40px' }}>
            <div>
              <span className="eyebrow">Material Standard</span>
              <h2 className="heading-lg" style={{ marginTop: '10px' }}>
                What Goes Inside Every Cabinet
              </h2>
              <p className="lead-copy" style={{ marginTop: '10px', marginBottom: '24px' }}>
                Laminates look similar on day one. Longevity comes from core plywood density,
                moisture-cured edge sealing, and tested hardware.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {MATERIAL_STANDARDS.map((mat) => (
                  <div key={mat.id} className="panel" style={{ padding: '18px 20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                      <strong style={{ color: 'var(--color-navy)', fontSize: '15px' }}>{mat.title}</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-teal-dark)' }}>
                        {mat.brand}
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.6 }}>
                      {mat.whyItMatters}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                <img
                  src="/images/cabinet_anatomy.jpg"
                  alt="Cabinet joinery cross-section showing calibrated plywood and soft-close hinge"
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                <img
                  src="/images/factory_craftsmanship.jpg"
                  alt="Precision CNC panel cutting and quality check"
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section section-muted">
        <div className="container" style={{ maxWidth: '860px' }}>
          <span className="eyebrow">Frequently Asked Questions</span>
          <h2 className="heading-lg" style={{ marginTop: '10px', marginBottom: '28px' }}>
            Before You Begin
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SITE_CONFIG.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="panel" style={{ overflow: 'hidden' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '18px 22px',
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'left',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '16px',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '15px',
                      color: 'var(--color-navy)',
                    }}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={16}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 22px 18px', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '36px', textAlign: 'center' }}>
            <button type="button" onClick={onOpenConsultation} className="btn btn-navy">
              Speak With Our Design Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

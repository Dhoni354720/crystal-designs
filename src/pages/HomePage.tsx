import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Calculator, Check, ShieldCheck } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { formatINR, TIER_CONFIG } from '../config/pricing';
import { SITE_CONFIG } from '../config/site';
import { useShortlist } from '../context/useShortlist';
import { PROJECTS, SAMPLE_BOQ_ITEMS, TRANSFORMATION_PAIR } from '../data/catalog';
import { TierKey } from '../types';

interface HomePageProps {
  onOpenConsultation: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenConsultation }) => {
  const [selectedTier, setSelectedTier] = useState<TierKey>('complete');
  const { isSaved, toggleItem } = useShortlist();

  const boqTotal = SAMPLE_BOQ_ITEMS.reduce(
    (sum, row) => sum + row.quantity * row.rates[selectedTier],
    0
  );

  return (
    <div>
      {/* 1. Minimal Editorial Hero */}
      <section className="section" style={{ paddingTop: 'clamp(36px, 5vw, 68px)' }}>
        <div className="container">
          <div
            className="grid-2"
            style={{
              alignItems: 'center',
              gap: 'clamp(28px, 4vw, 56px)',
            }}
          >
            <div>
              <span className="eyebrow">Turnkey Residential Interiors</span>
              <h1 className="heading-xl" style={{ marginTop: '16px' }}>
                Calm, enduring homes built with{' '}
                <span style={{ color: 'var(--color-teal-dark)', fontStyle: 'italic' }}>
                  itemized clarity.
                </span>
              </h1>
              <p className="lead-copy" style={{ marginTop: '18px' }}>
                We design, engineer, and deliver modular kitchens, wardrobes, and complete home
                interiors with transparent line-item BOQs and dependable timelines.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px' }}>
                <button type="button" onClick={onOpenConsultation} className="btn btn-navy">
                  <span>Book Consultation</span>
                  <ArrowRight size={15} />
                </button>
                <Link to="/estimate" className="btn btn-outline">
                  <Calculator size={15} color="var(--color-teal-dark)" />
                  <span>Estimate Your Cost</span>
                </Link>
              </div>

              {/* Quiet Trust Metrics */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '16px',
                  marginTop: '36px',
                  paddingTop: '24px',
                  borderTop: '1px solid var(--border-light)',
                }}
              >
                {SITE_CONFIG.metrics.map((m) => (
                  <div key={m.label}>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.35rem, 2vw, 1.75rem)',
                        fontWeight: 600,
                        color: 'var(--color-navy)',
                        lineHeight: 1.15,
                      }}
                    >
                      {m.value}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Framed Architectural Image */}
            <div
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-secondary)',
                aspectRatio: '4 / 3',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <img
                src="/images/hero/hero_ivory_sanctuary.jpg"
                alt="Minimal warm ivory living room designed by Crystal Designs"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Offerings */}
      <section className="section section-muted">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '20px',
              marginBottom: '40px',
            }}
          >
            <div>
              <span className="eyebrow">What We Do</span>
              <h2 className="heading-lg" style={{ marginTop: '10px' }}>
                Four Focused Disciplines
              </h2>
            </div>
            <Link to="/services" className="btn btn-surface btn-sm">
              <span>Explore Materials & Process</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-2" style={{ gap: '24px' }}>
            {SITE_CONFIG.offerings.map((offering) => (
              <div
                key={offering.id}
                className="panel-interactive"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', background: 'var(--bg-tertiary)' }}>
                  <img
                    src={offering.image}
                    alt={offering.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    loading="lazy"
                  />
                </div>
                <div style={{ padding: '26px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10.5px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--color-teal-dark)',
                        fontWeight: 700,
                      }}
                    >
                      {offering.tag}
                    </div>
                    <h3 className="heading-md" style={{ marginTop: '6px' }}>
                      {offering.title}
                    </h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.65 }}>
                      {offering.summary}
                    </p>
                  </div>

                  <ul style={{ listStyle: 'none', marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {offering.includes.map((point) => (
                      <li key={point} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-body)' }}>
                        <Check size={14} color="var(--color-teal-dark)" style={{ flexShrink: 0 }} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Selected Work + Transformation Slider */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '20px',
              marginBottom: '36px',
            }}
          >
            <div>
              <span className="eyebrow">Portfolio</span>
              <h2 className="heading-lg" style={{ marginTop: '10px' }}>
                Selected Completed Spaces
              </h2>
            </div>
            <Link to="/projects" className="btn btn-outline btn-sm">
              <span>View All Projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-3" style={{ marginBottom: '56px' }}>
            {PROJECTS.slice(0, 3).map((project) => {
              const saved = isSaved(project.id);
              return (
                <article key={project.id} className="panel-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden' }}>
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      loading="lazy"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        toggleItem({
                          id: project.id,
                          title: project.title,
                          subtitle: `${project.location} · ${project.carpetArea}`,
                          image: project.coverImage,
                          route: `/projects/${project.slug}`,
                        })
                      }
                      aria-label={saved ? `Remove ${project.title} from shortlist` : `Save ${project.title} to shortlist`}
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        border: '1px solid var(--border-light)',
                        background: saved ? 'var(--color-navy)' : 'rgba(255, 255, 255, 0.92)',
                        color: saved ? '#FAF7F2' : 'var(--color-navy)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div style={{ padding: '22px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-dark)' }}>
                        {project.location} · {project.carpetArea}
                      </div>
                      <h3 className="heading-md" style={{ marginTop: '6px' }}>
                        {project.title}
                      </h3>
                      <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
                        {project.summary}
                      </p>
                    </div>

                    <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--color-navy)' }}>
                        {project.duration}
                      </span>
                      <Link
                        to={`/projects/${project.slug}`}
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: 'var(--color-teal-dark)',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <span>Case Study</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Before / After Comparison */}
          <div className="panel" style={{ padding: 'clamp(20px, 3vw, 36px)' }}>
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="eyebrow">Turnkey Execution</span>
                <h3 className="heading-md" style={{ marginTop: '6px' }}>
                  {TRANSFORMATION_PAIR.title}
                </h3>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                {TRANSFORMATION_PAIR.subtitle}
              </span>
            </div>

            <BeforeAfterSlider
              beforeImage={TRANSFORMATION_PAIR.beforeImage}
              afterImage={TRANSFORMATION_PAIR.afterImage}
              caption="Drag the slider to compare the bare structural shell with the finished turnkey handover."
            />
          </div>
        </div>
      </section>

      {/* 4. Process & Itemized BOQ Preview */}
      <section className="section section-muted">
        <div className="container">
          <div style={{ maxWidth: '640px', marginBottom: '36px' }}>
            <span className="eyebrow">Clarity By Design</span>
            <h2 className="heading-lg" style={{ marginTop: '10px' }}>
              Four Clear Stages. Zero Hidden Rates.
            </h2>
            <p className="lead-copy" style={{ marginTop: '10px' }}>
              Every square foot, board grade, and hardware brand is specified in your Bill of
              Quantities before fabrication starts.
            </p>
          </div>

          {/* 4-Step Process */}
          <div className="grid-4" style={{ marginBottom: '48px' }}>
            {SITE_CONFIG.processSteps.map((step) => (
              <div key={step.step} className="panel" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--color-teal-dark)' }}>
                    STEP {step.step}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    {step.timeline}
                  </span>
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-navy)' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
                  {step.summary}
                </p>
                <div style={{ marginTop: '14px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-dark)' }}>
                  {step.percentage}% Milestone Payment
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Sample BOQ Comparison */}
          <div className="panel" style={{ padding: 'clamp(20px, 3vw, 34px)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
              <div>
                <h3 className="heading-md">Sample Itemized BOQ Preview</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Switch finish tiers to inspect real line-item specification & indicative rates.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {(Object.keys(TIER_CONFIG) as TierKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedTier(key)}
                    className={`btn btn-sm ${selectedTier === key ? 'btn-navy' : 'btn-outline'}`}
                  >
                    {TIER_CONFIG[key].name}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '640px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-medium)', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    <th style={{ padding: '12px 10px' }}>Item & Spec</th>
                    <th style={{ padding: '12px 10px' }}>Approved Brand</th>
                    <th style={{ padding: '12px 10px' }}>Qty</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>Rate</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_BOQ_ITEMS.map((row) => {
                    const rate = row.rates[selectedTier];
                    return (
                      <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '14px 10px' }}>
                          <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--color-navy)' }}>
                            {row.item}
                          </div>
                          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                            {row.specification}
                          </div>
                        </td>
                        <td style={{ padding: '14px 10px', fontSize: '13px', color: 'var(--text-body)' }}>
                          {row.brand}
                        </td>
                        <td style={{ padding: '14px 10px', fontFamily: 'var(--font-mono)', fontSize: '12.5px' }}>
                          {row.quantity} {row.unit}
                        </td>
                        <td style={{ padding: '14px 10px', fontFamily: 'var(--font-mono)', fontSize: '12.5px', textAlign: 'right' }}>
                          {formatINR(rate)}
                        </td>
                        <td style={{ padding: '14px 10px', fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)', textAlign: 'right' }}>
                          {formatINR(rate * row.quantity)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div
              style={{
                marginTop: '20px',
                paddingTop: '18px',
                borderTop: '1px solid var(--border-light)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <ShieldCheck size={16} color="var(--color-teal-dark)" />
                <span>
                  Includes {TIER_CONFIG[selectedTier].warrantyYears}-year core warranty · {TIER_CONFIG[selectedTier].hardwareSpec}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)', marginRight: '8px' }}>
                    Sample Total (Ex-GST):
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 700, color: 'var(--color-navy)' }}>
                    {formatINR(boqTotal)}
                  </span>
                </div>
                <Link to="/estimate" className="btn btn-teal btn-sm">
                  Build Custom Estimate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Calm Consultation CTA */}
      <section className="section">
        <div className="container">
          <div
            style={{
              background: 'var(--color-navy)',
              color: '#FAF7F2',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(32px, 5vw, 56px)',
              border: '1px solid rgba(201, 166, 107, 0.35)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '24px',
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <span className="eyebrow" style={{ color: 'var(--color-gold-light)' }}>
                Start Your Project
              </span>
              <h2 className="heading-lg" style={{ color: '#FAF7F2', marginTop: '10px' }}>
                Ready for a clear floor-plan review & realistic budget?
              </h2>
              <p style={{ color: 'rgba(250, 247, 242, 0.78)', marginTop: '12px', fontSize: '15px', lineHeight: 1.7 }}>
                Share your floor plan or property details. Our principal design team will prepare
                an itemized scope tailored to your timeline.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button type="button" onClick={onOpenConsultation} className="btn btn-teal">
                Book Site Consultation
              </button>
              <Link
                to="/estimate"
                className="btn"
                style={{
                  background: 'transparent',
                  color: '#FAF7F2',
                  borderColor: 'rgba(250, 247, 242, 0.3)',
                }}
              >
                Open Cost Estimator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

export const LegalPage: React.FC<{ mode: 'privacy' | 'terms' }> = ({ mode }) => {
  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '820px' }}>
        <span className="eyebrow">Legal & Governance</span>
        <h1 className="heading-lg" style={{ marginTop: '10px', marginBottom: '24px' }}>
          {mode === 'privacy' ? 'Privacy Policy' : 'Terms & Warranty Policy'}
        </h1>

        <div className="panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '18px', fontSize: '14.5px', lineHeight: 1.75, color: 'var(--text-body)' }}>
          {mode === 'privacy' ? (
            <>
              <p>
                <strong>{SITE_CONFIG.legalEntity}</strong> collects contact information (such as your
                name, phone number, city, and project scope) solely to prepare interior estimates,
                schedule consultations, and provide aftercare support.
              </p>
              <p>
                We do not sell or rent client contact details to third-party telemarketers. Estimate
                calculations and shortlisted references are stored locally in your browser until you
                choose to clear them or submit a request.
              </p>
              <p>
                For data removal or corrections, write to{' '}
                <a href={`mailto:${SITE_CONFIG.contact.email}`} style={{ color: 'var(--color-teal-dark)' }}>
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>1. Estimates vs. Final BOQ:</strong> Online cost calculations are indicative
                ranges excluding applicable GST. Final pricing is governed solely by the signed
                itemized Bill of Quantities (BOQ) issued after physical site survey and finish freeze.
              </p>
              <p>
                <strong>2. Payment Schedule:</strong> Project milestones typically follow 10% at
                booking, 40% at design & material freeze, 45% prior to factory dispatch, and 5% at
                snag-free handover.
              </p>
              <p>
                <strong>3. Warranty Coverage:</strong> Structural core warranties cover manufacturing
                defects in specified BWP/BWR plywood carcasses under normal residential use. Physical
                impact, unauthorized site alterations, or water flooding are excluded. OEM hardware
                warranties are fulfilled per manufacturer terms.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC = () => {
  return (
    <div className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: '520px', padding: '48px 0' }}>
        <span className="eyebrow">404</span>
        <h1 className="heading-lg" style={{ marginTop: '10px' }}>Page Not Found</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '10px', marginBottom: '24px' }}>
          The page you requested could not be found. Return to the main studio overview or open the
          cost estimator.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-navy">Back to Home</Link>
          <Link to="/estimate" className="btn btn-outline">Cost Estimator</Link>
        </div>
      </div>
    </div>
  );
};

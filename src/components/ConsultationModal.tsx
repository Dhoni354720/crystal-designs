import React, { useState } from 'react';
import { Calendar, X, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    spaceType: '3BHK Penthouse / Residence',
    carpetArea: '1800',
    preferredDate: '',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 4500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="card-luxury"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '580px',
          width: '100%',
          borderRadius: '24px',
          padding: '36px',
          position: 'relative',
          maxHeight: '92vh',
          overflowY: 'auto',
          borderTop: '3px solid var(--color-gold)',
          boxShadow: 'var(--shadow-elevation)',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '14px',
                  background: '#0B1F3A',
                  border: '1.5px solid var(--color-gold)',
                  color: 'var(--color-gold-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Calendar size={20} />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                  Book Site Consultation
                </h3>
                <p style={{ fontSize: '12.5px', color: 'var(--color-teal-dark)', fontWeight: 600, marginTop: '2px' }}>
                  On-site engineering inspection with 3D laser level assessment
                </p>
              </div>
            </div>

            <div
              style={{
                background: 'var(--color-teal-tint)',
                border: '1px solid var(--border-teal)',
                borderRadius: '12px',
                padding: '12px 16px',
                margin: '16px 0 22px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '12.5px',
                color: 'var(--text-primary)',
                fontWeight: 500,
              }}
            >
              <ShieldCheck size={18} color="var(--color-teal-dark)" style={{ flexShrink: 0 }} />
              <span>Includes zero-obligation laser site survey & sample itemized BOQ.</span>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikramaditya Mehta"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-luxury"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98200 XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="input-luxury"
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                    Site Location / Neighborhood
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Worli / Bandra West"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="input-luxury"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                    Carpet Area (sq.ft)
                  </label>
                  <input
                    type="number"
                    placeholder="1800"
                    value={formData.carpetArea}
                    onChange={(e) => setFormData({ ...formData, carpetArea: e.target.value })}
                    className="input-luxury"
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="input-luxury"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                  Specific Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="Need complete civil demolition, BWP joinery, and 45-day move-in..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="input-luxury"
                  style={{ resize: 'none' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '14px', marginTop: '6px' }}>
                Confirm Site Consultation
              </button>
            </form>

            <div style={{ marginTop: '18px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
              Or speak immediately with our Lead Site Contractor:{' '}
              <a href="tel:+919820144820" style={{ color: 'var(--color-teal-dark)', textDecoration: 'none', fontWeight: 700 }}>
                +91 98201 44820
              </a>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div
              style={{
                width: '66px',
                height: '66px',
                borderRadius: '50%',
                background: 'var(--color-teal-tint)',
                border: '1.5px solid var(--color-teal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-teal-dark)',
                margin: '0 auto 18px',
              }}
            >
              <CheckCircle2 size={34} />
            </div>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
              Site Visit Confirmed!
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', maxWidth: '430px', margin: '0 auto', lineHeight: 1.65 }}>
              Thank you <b>{formData.name}</b>. Our Senior Project Engineer will arrive with our laser survey kit for your property at <b>{formData.location}</b>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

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
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '580px',
          width: '100%',
          background: '#0E131C',
          border: '1px solid rgba(0, 210, 196, 0.35)',
          borderRadius: '24px',
          padding: '38px',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 30px rgba(0, 210, 196, 0.12)',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #00D2C4 0%, #D4AF37 100%)',
                  color: '#080B10',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Calendar size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '22px', fontWeight: 600, color: '#FFF' }}>
                  Book Site Consultation
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--accent-cyan)' }}>
                  On-site engineering inspection with 3D laser level assessment
                </p>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(0, 210, 196, 0.08)',
                border: '1px solid rgba(0, 210, 196, 0.25)',
                borderRadius: '8px',
                padding: '12px 16px',
                margin: '18px 0 22px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '12px',
                color: 'var(--text-primary)',
              }}
            >
              <ShieldCheck size={18} color="var(--accent-cyan)" />
              <span>Includes zero-obligation laser site survey & sample itemized BOQ.</span>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikramaditya Mehta"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    background: '#090C12',
                    border: '1px solid rgba(0, 210, 196, 0.25)',
                    borderRadius: '8px',
                    color: '#FFF',
                    fontSize: '13px',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98200 XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      background: '#090C12',
                      border: '1px solid rgba(0, 210, 196, 0.25)',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '13px',
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Site Location / Neighborhood
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Worli / Bandra West"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      background: '#090C12',
                      border: '1px solid rgba(0, 210, 196, 0.25)',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '13px',
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Carpet Area (sq.ft)
                  </label>
                  <input
                    type="number"
                    placeholder="1800"
                    value={formData.carpetArea}
                    onChange={(e) => setFormData({ ...formData, carpetArea: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      background: '#090C12',
                      border: '1px solid rgba(0, 210, 196, 0.25)',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '13px',
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      background: '#090C12',
                      border: '1px solid rgba(0, 210, 196, 0.25)',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '13px',
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Specific Requirements / Existing Contractor Issues
                </label>
                <textarea
                  rows={2}
                  placeholder="Need complete civil demolition, BWP joinery, and 45-day move-in..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    background: '#090C12',
                    border: '1px solid rgba(0, 210, 196, 0.25)',
                    borderRadius: '8px',
                    color: '#FFF',
                    fontSize: '13px',
                    resize: 'none',
                  }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '15px', marginTop: '6px' }}>
                Confirm Site Consultation
              </button>
            </form>

            <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
              Or speak immediately with our Lead Site Contractor:{' '}
              <a href="tel:+919820144820" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: 700 }}>
                +91 98201 44820
              </a>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(0, 210, 196, 0.15)',
                border: '1px solid var(--accent-cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)',
                margin: '0 auto 16px',
                boxShadow: '0 0 25px rgba(0, 210, 196, 0.4)',
              }}
            >
              <CheckCircle2 size={36} />
            </div>

            <h3 style={{ fontSize: '24px', fontWeight: 600, color: '#FFF', marginBottom: '8px' }}>
              Site Visit Confirmed!
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', maxWidth: '440px', margin: '0 auto' }}>
              Thank you {formData.name}. Our Senior Project Engineer will arrive with our laser survey kit for your property at {formData.location}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

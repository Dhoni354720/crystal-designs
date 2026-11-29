import React, { useState } from 'react';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useShortlist } from '../context/useShortlist';
import { submitLead, validateIndianPhone } from '../services/leads';
import { LeadReceipt } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const { items } = useShortlist();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(SITE_CONFIG.serviceCities[0]);
  const [propertyType, setPropertyType] = useState('3 BHK Residence');
  const [carpetArea, setCarpetArea] = useState('1400');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<LeadReceipt | null>(null);

  if (!isOpen) return null;

  const handleClose = () => {
    setError('');
    setReceipt(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!validateIndianPhone(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitLead({
        kind: 'consultation',
        name: name.trim(),
        phone: phone.trim(),
        city,
        propertyType,
        carpetAreaSqFt: Number(carpetArea) || undefined,
        preferredDate: preferredDate || undefined,
        shortlistedTitles: items.map((i) => i.title),
        notes: notes.trim() || undefined,
      });
      setReceipt(result);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleClose} role="dialog" aria-modal="true" aria-labelledby="consult-modal-title">
      <div
        className="panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '540px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '32px',
          position: 'relative',
          boxShadow: 'var(--shadow-modal)',
        }}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close consultation modal"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            border: '1px solid var(--border-light)',
            background: 'var(--bg-primary)',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        {!receipt ? (
          <div>
            <span className="eyebrow">Design Consultation</span>
            <h2 id="consult-modal-title" className="heading-md" style={{ marginTop: '8px' }}>
              Book a Site Visit or Studio Brief
            </h2>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '6px', marginBottom: '22px' }}>
              Includes floor-plan review, material discussion, and an indicative itemized budget.
            </p>

            {items.length > 0 && (
              <div
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  fontSize: '12.5px',
                  color: 'var(--color-navy)',
                  marginBottom: '18px',
                }}
              >
                Attaching <strong>{items.length} saved project reference{items.length > 1 ? 's' : ''}</strong> to your brief.
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label className="field-label" htmlFor="modal-name">Full Name</label>
                <input
                  id="modal-name"
                  type="text"
                  className="field-input"
                  placeholder="e.g. Rohan Deshmukh"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="grid-2" style={{ gap: '12px' }}>
                <div>
                  <label className="field-label" htmlFor="modal-phone">Mobile / WhatsApp</label>
                  <input
                    id="modal-phone"
                    type="tel"
                    className="field-input"
                    placeholder="+91 98201 XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="modal-city">City</label>
                  <select
                    id="modal-city"
                    className="field-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    {SITE_CONFIG.serviceCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                    <option value="Other">Other City</option>
                  </select>
                </div>
              </div>

              <div className="grid-2" style={{ gap: '12px' }}>
                <div>
                  <label className="field-label" htmlFor="modal-type">Property Type</label>
                  <select
                    id="modal-type"
                    className="field-input"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                  >
                    <option value="1 BHK / Studio">1 BHK / Studio</option>
                    <option value="2 BHK Residence">2 BHK Residence</option>
                    <option value="3 BHK Residence">3 BHK Residence</option>
                    <option value="4 BHK / Penthouse">4 BHK / Penthouse</option>
                    <option value="Independent Villa">Independent Villa</option>
                    <option value="Modular Kitchen / Wardrobe Only">Modular Kitchen / Wardrobe Only</option>
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="modal-area">Approx. Carpet Area (sq.ft)</label>
                  <input
                    id="modal-area"
                    type="number"
                    min={200}
                    max={15000}
                    className="field-input"
                    value={carpetArea}
                    onChange={(e) => setCarpetArea(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="modal-date">Preferred Call / Visit Date (Optional)</label>
                <input
                  id="modal-date"
                  type="date"
                  className="field-input"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="modal-notes">Requirements / Possession Timeline</label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  className="field-input"
                  placeholder="Share possession status, rooms to prioritize, or budget comfort..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {error && <p className="field-error">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-navy"
                style={{ width: '100%', marginTop: '6px' }}
              >
                {submitting ? 'Submitting Request...' : 'Confirm Consultation Request'}
              </button>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '12px 4px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: 'var(--color-teal-tint)',
                color: 'var(--color-teal-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              <CheckCircle2 size={26} />
            </div>
            <h3 className="heading-md">Consultation Logged</h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-gold-dark)', marginTop: '6px' }}>
              Reference: {receipt.referenceId}
            </p>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.65 }}>
              {receipt.deliveredViaWebhook
                ? 'Your request has been sent to our design team. We will call you within one business day.'
                : 'Your brief is saved with your reference ID. Send it directly on WhatsApp below for an immediate designer callback.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '22px' }}>
              <a
                href={receipt.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-teal"
              >
                <MessageSquare size={16} />
                <span>Send Brief on WhatsApp</span>
              </a>
              <button type="button" onClick={handleClose} className="btn btn-outline">
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

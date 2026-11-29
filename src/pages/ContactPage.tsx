import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { getSavedSubmissions, submitLead, validateIndianPhone } from '../services/leads';
import { LeadReceipt } from '../types';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(SITE_CONFIG.serviceCities[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<LeadReceipt | null>(null);
  const [recentReceipts, setRecentReceipts] = useState<LeadReceipt[]>(() => getSavedSubmissions());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!validateIndianPhone(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitLead({
        kind: 'contact',
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        city,
        notes: notes.trim() || undefined,
      });
      setReceipt(result);
      setRecentReceipts(getSavedSubmissions());
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="container">
        <div style={{ maxWidth: '640px', marginBottom: '36px' }}>
          <span className="eyebrow">Contact</span>
          <h1 className="heading-lg" style={{ marginTop: '10px' }}>
            Visit Our Studio or Share Your Brief
          </h1>
          <p className="lead-copy" style={{ marginTop: '10px' }}>
            Walk in to inspect core plywood, acrylic, veneer, and hardware samples in person, or
            request a site consultation.
          </p>
        </div>

        <div className="grid-2" style={{ gap: '28px', alignItems: 'start' }}>
          {/* Studio Information */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="panel" style={{ overflow: 'hidden' }}>
              <div style={{ aspectRatio: '16 / 9', overflow: 'hidden' }}>
                <img
                  src={SITE_CONFIG.studio.image}
                  alt={SITE_CONFIG.studio.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <h2 className="heading-md">{SITE_CONFIG.studio.name}</h2>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', color: 'var(--text-body)' }}>
                  <MapPin size={16} color="var(--color-teal-dark)" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <span>
                    {SITE_CONFIG.studio.addressLine1}, {SITE_CONFIG.studio.addressLine2}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '14px' }}>
                  <Phone size={16} color="var(--color-teal-dark)" />
                  <a href={SITE_CONFIG.contact.phoneHref} style={{ color: 'var(--color-navy)', textDecoration: 'none', fontWeight: 600 }}>
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '14px' }}>
                  <Mail size={16} color="var(--color-teal-dark)" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} style={{ color: 'var(--color-navy)', textDecoration: 'none', fontWeight: 600 }}>
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                  <Clock size={16} color="var(--color-gold-dark)" />
                  <span>{SITE_CONFIG.contact.hours}</span>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingTop: '8px' }}>
                  <a href={SITE_CONFIG.studio.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                    <span>Open in Maps</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a href={`https://wa.me/${SITE_CONFIG.contact.whatsappDigits}`} target="_blank" rel="noopener noreferrer" className="btn btn-teal btn-sm">
                    <MessageSquare size={14} />
                    <span>WhatsApp Studio</span>
                  </a>
                </div>
              </div>
            </div>

            {recentReceipts.length > 0 && (
              <div className="panel" style={{ padding: '22px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-dark)', textTransform: 'uppercase', marginBottom: '10px' }}>
                  Your Recent Enquiries (Saved on This Device)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {recentReceipts.slice(0, 3).map((r) => (
                    <div key={r.referenceId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', padding: '8px 10px', background: 'var(--bg-primary)', borderRadius: '8px' }}>
                      <div>
                        <strong style={{ color: 'var(--color-navy)' }}>{r.referenceId}</strong> · {r.payload.kind}
                      </div>
                      <a href={r.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-teal-dark)', fontWeight: 600, textDecoration: 'none' }}>
                        WhatsApp →
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact Form */}
          <div className="panel" style={{ padding: '30px' }}>
            {!receipt ? (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <h2 className="heading-md">Send an Enquiry</h2>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                  Tell us about your home, location, and target move-in window.
                </p>

                <div>
                  <label className="field-label" htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="field-input"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div>
                    <label className="field-label" htmlFor="contact-phone">Mobile / WhatsApp</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className="field-input"
                      placeholder="+91 98201 XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="contact-email">Email (Optional)</label>
                    <input
                      id="contact-email"
                      type="email"
                      className="field-input"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label" htmlFor="contact-city">City</label>
                  <select id="contact-city" className="field-input" value={city} onChange={(e) => setCity(e.target.value)}>
                    {SITE_CONFIG.serviceCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                    <option value="Other">Other City</option>
                  </select>
                </div>

                <div>
                  <label className="field-label" htmlFor="contact-notes">Project Brief</label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    className="field-input"
                    placeholder="Property configuration (e.g. 3 BHK), possession month, or specific requirements..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {error && <p className="field-error">{error}</p>}

                <button type="submit" disabled={submitting} className="btn btn-navy" style={{ marginTop: '6px' }}>
                  {submitting ? 'Sending...' : 'Submit Enquiry'}
                </button>
              </form>
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                  <CheckCircle2 size={20} />
                  <span>Enquiry Recorded ({receipt.referenceId})</span>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.65 }}>
                  Thank you, {receipt.payload.name}. Your enquiry reference is{' '}
                  <strong>{receipt.referenceId}</strong>. Reach our studio directly on WhatsApp below
                  to share your floor plan right away.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '18px' }}>
                  <a href={receipt.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-teal btn-sm">
                    <MessageSquare size={14} />
                    <span>Send Brief on WhatsApp</span>
                  </a>
                  <button type="button" onClick={() => setReceipt(null)} className="btn btn-outline btn-sm">
                    Send Another Message
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

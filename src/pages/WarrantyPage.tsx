import React, { useState } from 'react';
import { CheckCircle2, MessageSquare, Search, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WARRANTY_REGISTRY } from '../data/catalog';
import { submitLead, validateIndianPhone } from '../services/leads';
import { LeadReceipt, WarrantyRecord } from '../types';

export const WarrantyPage: React.FC = () => {
  const [query, setQuery] = useState('CD-2025-8841');
  const [searched, setSearched] = useState(false);
  const [matchedRecord, setMatchedRecord] = useState<WarrantyRecord | null>(WARRANTY_REGISTRY[0]);

  // Service Claim Form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serial, setSerial] = useState('');
  const [city, setCity] = useState(SITE_CONFIG.serviceCities[0]);
  const [issue, setIssue] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<LeadReceipt | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = query.trim().toUpperCase();
    const found = WARRANTY_REGISTRY.find((r) => r.serialNumber.toUpperCase() === normalized) ?? null;
    setMatchedRecord(found);
    setSearched(true);
  };

  const handleClaimSubmit = async (e: React.FormEvent) => {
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
    if (issue.trim().length < 8) {
      setError('Please briefly describe the service requirement.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitLead({
        kind: 'warranty-claim',
        name: name.trim(),
        phone: phone.trim(),
        city,
        warrantySerial: serial.trim() || undefined,
        notes: issue.trim(),
      });
      setReceipt(result);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="container">
        <div style={{ maxWidth: '660px', marginBottom: '36px' }}>
          <span className="eyebrow">Aftercare & Assurance</span>
          <h1 className="heading-lg" style={{ marginTop: '10px' }}>
            10-Year Warranty & Service Support
          </h1>
          <p className="lead-copy" style={{ marginTop: '10px' }}>
            Verify your handover warranty certificate or submit an aftercare technician request for
            hinge alignment, plumbing, or joinery inspection.
          </p>
        </div>

        {/* Coverage Cards */}
        <div className="grid-3" style={{ marginBottom: '44px' }}>
          {[
            {
              term: 'Up to 10 Years',
              title: 'Core Plywood Integrity',
              desc: 'Covers manufacturing delamination and borer resistance on IS:710 BWP marine joinery.',
            },
            {
              term: '5 Years',
              title: 'Carcass & Edge Sealing',
              desc: 'Covers structural alignment and factory PUR edge-banding adhesion under normal domestic use.',
            },
            {
              term: 'OEM Backed',
              title: 'Hardware Replacement',
              desc: 'Soft-close hinges and drawer runners supported through authorized Hettich, Hafele & Blum channels.',
            },
          ].map((c) => (
            <div key={c.title} className="panel" style={{ padding: '24px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                {c.term}
              </div>
              <h2 className="heading-md" style={{ marginTop: '6px' }}>{c.title}</h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.65 }}>
                {c.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid-2" style={{ gap: '28px', alignItems: 'start' }}>
          {/* Certificate Lookup */}
          <div className="panel" style={{ padding: '28px' }}>
            <h2 className="heading-md">Verify Handover Certificate</h2>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '6px', marginBottom: '18px' }}>
              Enter your handover certificate serial (sample: <code>CD-2025-8841</code> or <code>CD-2025-7729</code>).
            </p>

            <form onSubmit={handleLookup} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <input
                type="text"
                className="field-input"
                style={{ flex: 1, minWidth: '180px' }}
                placeholder="CD-2025-XXXX"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-navy btn-sm">
                <Search size={14} />
                <span>Verify</span>
              </button>
            </form>

            {matchedRecord ? (
              <div
                style={{
                  marginTop: '20px',
                  padding: '20px',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--color-teal-dark)' }}>
                    {matchedRecord.serialNumber}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: 'var(--color-navy)' }}>
                    <ShieldCheck size={14} color="var(--color-teal-dark)" />
                    {matchedRecord.status}
                  </span>
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--color-navy)', marginTop: '8px' }}>
                  {matchedRecord.projectName}
                </h3>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  {matchedRecord.clientName} · {matchedRecord.location} ({matchedRecord.carpetAreaSqFt} sq.ft)
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-body)', marginTop: '12px' }}>
                  <strong>Handover:</strong> {matchedRecord.handoverDate} · <strong>Valid Until:</strong> {matchedRecord.warrantyExpiry}
                </div>
                <ul style={{ marginTop: '10px', paddingLeft: '18px', fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                  {matchedRecord.materialsCovered.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ) : searched ? (
              <div style={{ marginTop: '20px', padding: '16px', borderRadius: '10px', background: 'var(--bg-secondary)', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                No record matched <strong>{query}</strong>. If your project was handed over prior to digital indexing, please submit a service request on the right with your handover date.
              </div>
            ) : null}
          </div>

          {/* Service Claim Form */}
          <div className="panel" style={{ padding: '28px' }}>
            {!receipt ? (
              <form onSubmit={handleClaimSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <h2 className="heading-md">Request Maintenance / Claim</h2>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                  Log a technician visit for shutter adjustment, hardware replacement, or inspection.
                </p>

                <input
                  type="text"
                  className="field-input"
                  placeholder="Client Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <div className="grid-2" style={{ gap: '10px' }}>
                  <input
                    type="tel"
                    className="field-input"
                    placeholder="Mobile / WhatsApp"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                  <select className="field-input" value={city} onChange={(e) => setCity(e.target.value)}>
                    {SITE_CONFIG.serviceCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  className="field-input"
                  placeholder="Warranty Serial (optional, e.g. CD-2025-8841)"
                  value={serial}
                  onChange={(e) => setSerial(e.target.value)}
                />
                <textarea
                  rows={3}
                  className="field-input"
                  placeholder="Describe the room and adjustment or issue needed..."
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  required
                />

                {error && <p className="field-error">{error}</p>}

                <button type="submit" disabled={submitting} className="btn btn-teal">
                  {submitting ? 'Logging Ticket...' : 'Submit Service Request'}
                </button>
              </form>
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                  <CheckCircle2 size={20} />
                  <span>Service Ticket Logged ({receipt.referenceId})</span>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.65 }}>
                  Keep reference <strong>{receipt.referenceId}</strong> handy. You can also message our support team directly on WhatsApp with your details pre-filled.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '18px' }}>
                  <a href={receipt.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-navy btn-sm">
                    <MessageSquare size={14} />
                    <span>Open Support WhatsApp</span>
                  </a>
                  <button type="button" onClick={() => setReceipt(null)} className="btn btn-outline btn-sm">
                    Log Another Ticket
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

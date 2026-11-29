import React, { useState } from 'react';
import { Award, ShieldCheck, Search, CheckCircle2, Wrench, X } from 'lucide-react';
import { WARRANTY_RECORDS } from '../data/mockData';
import { WarrantyRecord } from '../types';

export const WarrantyRegistry: React.FC = () => {
  const [searchSerial, setSearchSerial] = useState('CD-2024-8841');
  const [foundRecord, setFoundRecord] = useState<WarrantyRecord | null>(WARRANTY_RECORDS[0]);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [claimSubmitted, setClaimSubmitted] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchSerial.trim().toUpperCase();
    const match = WARRANTY_RECORDS.find((r) => r.serialNumber.toUpperCase() === query);
    setFoundRecord(match || null);
  };

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setClaimSubmitted(true);
    setTimeout(() => {
      setClaimSubmitted(false);
      setClaimModalOpen(false);
    }, 4000);
  };

  return (
    <section
      id="warranty"
      style={{
        padding: '88px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-light)',
        width: '100%',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Award size={13} />
            <span>INSTITUTIONAL AFTERCARE</span>
          </div>
          <h2 className="section-title">
            10-Year Structural & Hardware Warranty Registry
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Local contractors disappear after final payment. Crystal Designs archives every delivered home into a verifiable digital registry backed by a 24-hour technician SLA.
          </p>
        </div>

        {/* 4 Warranty Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          {[
            {
              years: '10 Years',
              title: 'Core Plywood Guarantee',
              desc: '100% replacement warranty against termite, borer infestation, and structural core delamination on all CenturyPly IS:710 joinery.',
            },
            {
              years: '5 Years',
              title: 'Factory Carcass Integrity',
              desc: 'Zero-sag guarantee on all modular wardrobes, base cabinets, and wall units machined on German Homag CNCs.',
            },
            {
              years: 'Lifetime',
              title: 'OEM Hardware Replacement',
              desc: 'Free hinge damper and runner replacements via authorized Hettich, Hafele, and Blum OEM contractor partnerships.',
            },
            {
              years: '24-Hour',
              title: 'Technician Dispatch SLA',
              desc: 'Service requests logged via our portal receive on-site master technician inspection within 24 hours in all metro zones.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="card-luxury"
              style={{
                padding: '26px',
                borderTop: `3px solid ${idx % 2 === 0 ? 'var(--color-teal)' : 'var(--color-gold)'}`,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '34px',
                  fontWeight: 600,
                  color: idx % 2 === 0 ? 'var(--color-teal-dark)' : 'var(--color-gold-dark)',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                {item.years}
              </div>
              <div style={{ fontWeight: 700, fontSize: '15.5px', color: 'var(--text-primary)', marginBottom: '6px' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Warranty Search & Certificate */}
        <div
          className="card-luxury"
          style={{
            maxWidth: '980px',
            margin: '0 auto',
            padding: '38px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '26px' }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 600, color: 'var(--text-primary)' }}>
                Verify Project Warranty Certificate
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '3px' }}>
                Enter the serial number stamped on your handover certificate or cabinet carcass.
              </p>
            </div>

            <button
              onClick={() => setClaimModalOpen(true)}
              className="btn-secondary"
              style={{ padding: '10px 20px', fontSize: '12.5px', borderColor: 'var(--border-teal)', color: 'var(--color-teal-dark)' }}
            >
              <Wrench size={14} />
              <span>Request Service / Maintenance</span>
            </button>
          </div>

          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <div
              style={{
                flex: 1,
                minWidth: '250px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-medium)',
                borderRadius: '9999px',
                padding: '12px 18px',
              }}
            >
              <Search size={16} color="var(--color-teal-dark)" />
              <input
                type="text"
                placeholder="Try CD-2024-8841 or CD-2024-7729"
                value={searchSerial}
                onChange={(e) => setSearchSerial(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '13.5px',
                  width: '100%',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '12px 26px', fontSize: '13px' }}>
              Verify Serial
            </button>
          </form>

          {/* Quick Demo Buttons */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
              DEMO CERTIFICATES:
            </span>
            <button
              onClick={() => {
                setSearchSerial('CD-2024-8841');
                setFoundRecord(WARRANTY_RECORDS[0]);
              }}
              style={{
                background: 'var(--color-teal-tint)',
                border: '1px solid var(--border-teal)',
                color: 'var(--color-teal-dark)',
                padding: '5px 13px',
                borderRadius: '9999px',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              #CD-2024-8841 (Worli Penthouse)
            </button>
            <button
              onClick={() => {
                setSearchSerial('CD-2024-7729');
                setFoundRecord(WARRANTY_RECORDS[1]);
              }}
              style={{
                background: 'var(--color-gold-tint)',
                border: '1px solid var(--border-gold)',
                color: 'var(--color-gold-dark)',
                padding: '5px 13px',
                borderRadius: '9999px',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              #CD-2024-7729 (Alibaug Villa)
            </button>
          </div>

          {/* Digital Certificate Card */}
          {foundRecord ? (
            <div
              style={{
                background: 'var(--bg-primary)',
                borderRadius: '18px',
                border: '1.5px solid var(--border-gold)',
                padding: '30px',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--color-teal-dark)', letterSpacing: '0.12em', fontWeight: 700 }}>
                    CERTIFICATE OF TURNKEY WARRANTY & SPECIFICATION
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>
                    {foundRecord.projectName}
                  </h4>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Client: {foundRecord.clientName} • {foundRecord.location} ({foundRecord.squareFeet} sq.ft)
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    background: 'var(--color-teal-tint)',
                    border: '1px solid var(--border-teal)',
                    color: 'var(--color-teal-dark)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  <ShieldCheck size={15} />
                  <span>{foundRecord.status}</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px', marginBottom: '22px' }}>
                <div style={{ background: 'var(--bg-surface)', padding: '14px 18px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>SERIAL NUMBER</div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-teal-dark)', marginTop: '3px', fontFamily: 'var(--font-mono)' }}>
                    {foundRecord.serialNumber}
                  </div>
                </div>

                <div style={{ background: 'var(--bg-surface)', padding: '14px 18px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>HANDOVER DATE</div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '3px' }}>
                    {foundRecord.handoverDate}
                  </div>
                </div>

                <div style={{ background: 'var(--bg-surface)', padding: '14px 18px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>WARRANTY VALIDITY</div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-gold-dark)', marginTop: '3px' }}>
                    {foundRecord.warrantyExpiry}
                  </div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '10px', fontWeight: 700 }}>
                  COVERED CORE MATERIALS & OEM CERTIFICATIONS
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {foundRecord.materialsCovered.map((m, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-medium)',
                        color: 'var(--text-primary)',
                        fontSize: '12px',
                        fontWeight: 600,
                        padding: '5px 12px',
                        borderRadius: '9999px',
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  marginTop: '22px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <span>Audit Status: {foundRecord.lastInspectionDate}</span>
                <span style={{ color: 'var(--color-gold-dark)', fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                  Crystal QA Seal: #IS9001-VERIFIED
                </span>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px', color: 'var(--text-secondary)' }}>
              No record found for this serial number. Please check the serial code on your handover handbook or contact support.
            </div>
          )}
        </div>

        {/* Service Request Modal */}
        {claimModalOpen && (
          <div className="modal-overlay" onClick={() => setClaimModalOpen(false)}>
            <div
              className="card-luxury"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '520px',
                width: '100%',
                borderRadius: '24px',
                padding: '34px',
                position: 'relative',
              }}
            >
              <button
                onClick={() => setClaimModalOpen(false)}
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              {!claimSubmitted ? (
                <form onSubmit={handleClaimSubmit}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: 'var(--color-teal-tint)',
                        border: '1px solid var(--border-teal)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-teal-dark)',
                      }}
                    >
                      <Wrench size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                        Service / Maintenance Ticket
                      </h4>
                      <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                        24-Hour On-Site Master Technician SLA
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '22px' }}>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                        Warranty Serial / Project Name
                      </label>
                      <input
                        type="text"
                        required
                        defaultValue={foundRecord ? foundRecord.serialNumber : ''}
                        placeholder="e.g. CD-2024-8841"
                        className="input-luxury"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                        Phone / Contact Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98200 XXXXX"
                        className="input-luxury"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                        Nature of Issue
                      </label>
                      <select className="input-luxury">
                        <option>Hinge / Runner alignment or soft-close damping</option>
                        <option>Shutter / Carcass adjustment</option>
                        <option>Electrical / Lighting driver check</option>
                        <option>Plumbing / Hydro check</option>
                        <option>Annual Scheduled Preventive Maintenance</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '5px' }}>
                        Description
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Describe what needs attention..."
                        className="input-luxury"
                        style={{ resize: 'none' }}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px' }}>
                    Dispatch Service Ticket
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <CheckCircle2 size={44} color="var(--color-teal)" style={{ margin: '0 auto 14px' }} />
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Service Ticket Dispatched!
                  </h4>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
                    Ticket #TK-{Math.floor(10000 + Math.random() * 90000)} created. Our mobile service team will visit within 24 hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

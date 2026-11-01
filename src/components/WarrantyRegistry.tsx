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
    <section id="warranty" style={{ padding: '80px 0', background: 'rgba(14, 19, 28, 0.65)', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Award size={13} />
            <span>INSTITUTIONAL AFTERCARE</span>
          </div>
          <h2 className="section-title">
            10-Year Structural & Hardware Warranty Registry
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Local contractors vanish after the final check clears.
            Crystal Designs archives every delivered project into a searchable warranty registry with a 24-hour technician dispatch commitment.
          </p>
        </div>

        {/* 4 Warranty Coverage Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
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
              className="glass-card"
              style={{
                padding: '26px',
                background: 'var(--bg-surface)',
                border: '1px solid rgba(0, 210, 196, 0.2)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '26px',
                  fontWeight: 800,
                  color: 'var(--accent-cyan)',
                  marginBottom: '6px',
                  textShadow: '0 0 15px rgba(0, 210, 196, 0.25)',
                }}
              >
                {item.years}
              </div>
              <div style={{ fontWeight: 600, fontSize: '15px', color: '#FFF', marginBottom: '6px' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Warranty Search Box & Certificate Card */}
        <div
          className="glass-card"
          style={{
            maxWidth: '980px',
            margin: '0 auto',
            padding: '40px',
            background: 'rgba(9, 12, 18, 0.95)',
            border: '1px solid rgba(0, 210, 196, 0.3)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 210, 196, 0.08)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#FFF' }}>
                Verify Project Warranty Certificate
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Enter the serial number stamped on your handover certificate or cabinet carcass.
              </p>
            </div>

            <button
              onClick={() => setClaimModalOpen(true)}
              className="btn-secondary"
              style={{ padding: '9px 20px', fontSize: '13px', borderColor: 'rgba(0, 210, 196, 0.3)', color: 'var(--accent-cyan)' }}
            >
              <Wrench size={14} />
              <span>Request Service / Maintenance</span>
            </button>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <div
              style={{
                flex: 1,
                minWidth: '260px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(9, 12, 18, 0.9)',
                border: '1px solid rgba(0, 210, 196, 0.25)',
                borderRadius: '8px',
                padding: '12px 16px',
              }}
            >
              <Search size={16} color="var(--accent-cyan)" />
              <input
                type="text"
                placeholder="Try CD-2024-8841 or CD-2024-7729"
                value={searchSerial}
                onChange={(e) => setSearchSerial(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#FFF',
                  fontSize: '13px',
                  width: '100%',
                  fontFamily: 'var(--font-mono)',
                }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '12px 24px', fontSize: '13px' }}>
              Verify Serial
            </button>
          </form>

          {/* Quick Demo Buttons */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              CLICK DEMO CERTIFICATES:
            </span>
            <button
              onClick={() => {
                setSearchSerial('CD-2024-8841');
                setFoundRecord(WARRANTY_RECORDS[0]);
              }}
              style={{
                background: 'rgba(0, 210, 196, 0.1)',
                border: '1px solid rgba(0, 210, 196, 0.3)',
                color: 'var(--accent-cyan)',
                padding: '5px 12px',
                borderRadius: '6px',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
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
                background: 'rgba(212, 175, 55, 0.1)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                color: 'var(--accent-gold)',
                padding: '5px 12px',
                borderRadius: '6px',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                cursor: 'pointer',
              }}
            >
              #CD-2024-7729 (Alibaug Villa)
            </button>
          </div>

          {/* Digital Certificate Display Card */}
          {foundRecord ? (
            <div
              style={{
                background: 'rgba(9, 12, 18, 0.9)',
                borderRadius: '16px',
                border: '1px solid rgba(0, 210, 196, 0.35)',
                padding: '32px',
                position: 'relative',
                boxShadow: '0 0 25px rgba(0, 210, 196, 0.1)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-cyan)', letterSpacing: '0.12em', fontWeight: 700 }}>
                    CERTIFICATE OF TURNKEY WARRANTY & SPECIFICATION
                  </div>
                  <h4 style={{ fontSize: '22px', fontWeight: 700, color: '#FFF', marginTop: '4px' }}>
                    {foundRecord.projectName}
                  </h4>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    Client: {foundRecord.clientName} • {foundRecord.location} ({foundRecord.squareFeet} sq.ft)
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    background: 'rgba(0, 210, 196, 0.12)',
                    border: '1px solid rgba(0, 210, 196, 0.4)',
                    color: 'var(--accent-cyan)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    fontWeight: 700,
                  }}
                >
                  <ShieldCheck size={16} />
                  <span>{foundRecord.status}</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '22px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px 18px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>SERIAL NUMBER</div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent-cyan)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                    {foundRecord.serialNumber}
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px 18px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>HANDOVER DATE</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#FFF', marginTop: '2px' }}>
                    {foundRecord.handoverDate}
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px 18px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>WARRANTY VALIDITY</div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent-gold)', marginTop: '2px' }}>
                    {foundRecord.warrantyExpiry}
                  </div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  COVERED CORE MATERIALS & OEM CERTIFICATIONS:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {foundRecord.materialsCovered.map((m, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: 'rgba(0, 210, 196, 0.08)',
                        border: '1px solid rgba(0, 210, 196, 0.25)',
                        color: 'var(--accent-cyan)',
                        fontSize: '12px',
                        padding: '5px 12px',
                        borderRadius: '6px',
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
                  paddingTop: '18px',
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
                <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>Crystal QA Seal: #IS9001-VERIFIED</span>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px', color: 'var(--text-secondary)' }}>
              No record found for this serial number. Please check the serial code on your handover handbook or contact support.
            </div>
          )}
        </div>

        {/* Modal: Warranty Service Request */}
        {claimModalOpen && (
          <div className="modal-overlay">
            <div
              className="glass-card"
              style={{
                maxWidth: '520px',
                width: '100%',
                background: '#0E131C',
                border: '1px solid rgba(0, 210, 196, 0.3)',
                padding: '36px',
                position: 'relative',
              }}
            >
              <button
                onClick={() => setClaimModalOpen(false)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>

              {!claimSubmitted ? (
                <form onSubmit={handleClaimSubmit}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'rgba(0, 210, 196, 0.15)',
                        border: '1px solid rgba(0, 210, 196, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      <Wrench size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '18px', fontWeight: 600, color: '#FFF' }}>
                        Service / Maintenance Ticket
                      </h4>
                      <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                        24-Hour On-Site Master Technician SLA
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                    <div>
                      <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                        Warranty Serial / Project Name
                      </label>
                      <input
                        type="text"
                        required
                        defaultValue={foundRecord ? foundRecord.serialNumber : ''}
                        placeholder="e.g. CD-2024-8841"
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
                        Phone / Contact Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98200 XXXXX"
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
                        Nature of Issue
                      </label>
                      <select
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          background: '#090C12',
                          border: '1px solid rgba(0, 210, 196, 0.25)',
                          borderRadius: '8px',
                          color: '#FFF',
                          fontSize: '13px',
                        }}
                      >
                        <option>Hinge / Runner alignment or soft-close damping</option>
                        <option>Shutter / Carcass adjustment</option>
                        <option>Electrical / Lighting driver check</option>
                        <option>Plumbing / Hydro check</option>
                        <option>Annual Scheduled Preventive Maintenance</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                        Description
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Describe what needs attention..."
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
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px' }}>
                    Dispatch Service Ticket
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <CheckCircle2 size={44} color="var(--accent-cyan)" style={{ margin: '0 auto 14px' }} />
                  <h4 style={{ fontSize: '20px', fontWeight: 600, color: '#FFF' }}>
                    Service Ticket Dispatched!
                  </h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>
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

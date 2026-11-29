import React, { useState } from 'react';
import { Smartphone, CheckCircle, ShieldCheck, Camera, BellRing, MessageSquare } from 'lucide-react';
import { LIVE_SITE_LOGS, QA_CHECKLIST } from '../data/mockData';

export const LiveSitePortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'qa' | 'whatsapp'>('timeline');
  const [sentAlert, setSentAlert] = useState(false);

  const handleSimulateAlert = () => {
    setSentAlert(true);
    setTimeout(() => setSentAlert(false), 5000);
  };

  return (
    <section
      id="site-portal"
      style={{
        padding: '88px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
        position: 'relative',
        width: '100%',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Smartphone size={13} />
            <span>REMOTE CONTRACTING MASTERY</span>
          </div>
          <h2 className="section-title">
            The "Live Site Portal" Client Teaser
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Never step onto a dusty job site during office hours. Homeowners track laser-verified milestones, daily photo logs, and 94-point QA audits right from their phone.
          </p>
        </div>

        {/* Executive Portal Window */}
        <div
          className="card-luxury"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-elevation)',
          }}
        >
          {/* Portal Header Bar (Deep Navy Anchor) */}
          <div
            style={{
              padding: '18px 28px',
              background: '#0B1F3A',
              color: '#FAF7F2',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#48D1CB',
                  boxShadow: '0 0 12px #48D1CB',
                }}
              />
              <div>
                <span style={{ fontWeight: 700, fontSize: '15px', color: '#FAF7F2' }}>
                  The Altamount Villa • Site Tracker #CD-904
                </span>
                <span
                  style={{
                    marginLeft: '10px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: '#48D1CB',
                  }}
                >
                  [PHASE 4 OF 5: ON-SITE JOINERY]
                </span>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {[
                { id: 'timeline' as const, label: 'Daily Photo Log', icon: <Camera size={13} /> },
                { id: 'qa' as const, label: '94-Point QA Audit', icon: <ShieldCheck size={13} /> },
                { id: 'whatsapp' as const, label: 'WhatsApp Sync', icon: <MessageSquare size={13} /> },
              ].map((t) => {
                const active = activeTab === t.id;
                const isWa = t.id === 'whatsapp';
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '9999px',
                      border: '1px solid',
                      borderColor: active
                        ? (isWa ? '#25D366' : '#48D1CB')
                        : 'rgba(250, 247, 242, 0.16)',
                      background: active
                        ? (isWa ? 'rgba(37, 211, 102, 0.18)' : 'rgba(43, 182, 176, 0.2)')
                        : 'transparent',
                      color: active ? (isWa ? '#4ADE80' : '#48D1CB') : 'rgba(250, 247, 242, 0.72)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    {t.icon}
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Simulated Toast */}
          {sentAlert && (
            <div
              style={{
                background: 'var(--color-teal-tint)',
                borderBottom: '1px solid var(--border-teal)',
                color: 'var(--text-primary)',
                padding: '12px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '13px',
                animation: 'fadeIn 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <CheckCircle size={16} color="var(--color-teal-dark)" />
                <span>[SIMULATION] Instant WhatsApp alert dispatched to client with high-res photo audit & laser report!</span>
              </div>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                Just now
              </span>
            </div>
          )}

          {/* Tab 1: Daily Photo Timeline */}
          {activeTab === 'timeline' && (
            <div style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                  Continuous audit stream updated by your dedicated on-site Project Lead every 4 hours.
                </div>
                <button
                  onClick={handleSimulateAlert}
                  className="btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '12px', borderColor: 'var(--border-teal)', color: 'var(--color-teal-dark)' }}
                >
                  <BellRing size={13} />
                  <span>Simulate Real-Time Push Alert</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {LIVE_SITE_LOGS.map((log, index) => (
                  <div
                    key={log.id}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '22px',
                      padding: '22px',
                      borderRadius: '16px',
                      background: index === 0 ? 'var(--color-teal-tint)' : 'var(--bg-primary)',
                      border: '1px solid',
                      borderColor: index === 0 ? 'var(--border-teal)' : 'var(--border-light)',
                    }}
                  >
                    <div style={{ minWidth: '130px' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {log.date}
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-teal-dark)', marginTop: '2px', fontWeight: 700 }}>
                        {log.time}
                      </div>
                      <div
                        style={{
                          marginTop: '10px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '3px 9px',
                          borderRadius: '9999px',
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-teal)',
                          color: 'var(--color-teal-dark)',
                          fontSize: '10px',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                        }}
                      >
                        <ShieldCheck size={11} />
                        VERIFIED
                      </div>
                    </div>

                    <div style={{ flex: 1, minWidth: '240px' }}>
                      <span
                        style={{
                          fontSize: '10.5px',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--color-gold-dark)',
                          textTransform: 'uppercase',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                        }}
                      >
                        {log.phase}
                      </span>
                      <h4 style={{ fontSize: '16.5px', fontWeight: 700, color: 'var(--text-primary)', margin: '4px 0 6px' }}>
                        {log.title}
                      </h4>
                      <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        {log.details}
                      </p>
                      <div
                        style={{
                          marginTop: '12px',
                          fontSize: '11px',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        Signed off by: <b style={{ color: 'var(--text-primary)' }}>{log.inspectorName}</b>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: 94-Point Digital QA Audit */}
          {activeTab === 'qa' && (
            <div style={{ padding: '32px' }}>
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Institutional 94-Point Handover Audit Protocol
                </h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Every Crystal site passes laser tolerances, electrical Megger insulation checks, and 10-Bar plumbing pressure testing before handover.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {QA_CHECKLIST.map((sec, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '24px',
                      borderRadius: '16px',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-light)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)' }}>
                        {sec.category}
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10.5px',
                          color: 'var(--color-teal-dark)',
                          background: 'var(--color-teal-tint)',
                          border: '1px solid var(--border-teal)',
                          padding: '3px 9px',
                          borderRadius: '9999px',
                          fontWeight: 700,
                        }}
                      >
                        {sec.passed}/{sec.total} PASSED
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {sec.items.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12.5px' }}>
                          <CheckCircle size={15} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ color: 'var(--text-body)' }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: WhatsApp Sync Preview */}
          {activeTab === 'whatsapp' && (
            <div style={{ padding: '36px', display: 'flex', justifyContent: 'center', background: 'var(--bg-primary)' }}>
              <div
                style={{
                  maxWidth: '440px',
                  width: '100%',
                  background: '#0B141A',
                  borderRadius: '24px',
                  border: '1px solid var(--border-medium)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-elevation)',
                }}
              >
                <div
                  style={{
                    background: '#202C33',
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--gradient-brand)',
                      color: '#0B1F3A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '13px',
                    }}
                  >
                    CD
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#E9EDEF' }}>
                      Crystal Designs • Site Bot
                    </div>
                    <div style={{ fontSize: '11px', color: '#8696A0' }}>
                      Official Contracting Verified • +91 98201 44820
                    </div>
                  </div>
                </div>

                <div style={{ padding: '24px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      maxWidth: '92%',
                      background: '#202C33',
                      borderRadius: '12px 12px 12px 0',
                      padding: '12px 14px',
                      color: '#E9EDEF',
                      fontSize: '12.5px',
                      lineHeight: 1.55,
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#48D1CB', marginBottom: '6px' }}>
                      DAILY SITE MILESTONE SUMMARY
                    </div>
                    Good evening, Dr. Singhania. Here is your daily site update for <b>The Altamount Villa</b>:
                    <br /><br />
                    ✓ Master wardrobe carcasses edge-banded (Homag 200°C PUR melt).<br />
                    ✓ Bosch laser level inspection passed with 0.0mm deflection.<br />
                    ✓ Tomorrow: Italian Calacatta 3rd-stage hone crystallization.
                    <br /><br />
                    <span style={{ fontSize: '10px', color: '#8696A0', float: 'right' }}>06:30 PM • Read</span>
                  </div>

                  <div
                    style={{
                      alignSelf: 'flex-end',
                      maxWidth: '82%',
                      background: '#005C4B',
                      borderRadius: '12px 12px 0 12px',
                      padding: '10px 14px',
                      color: '#E9EDEF',
                      fontSize: '12.5px',
                    }}
                  >
                    Thank you Rajesh, finish looks exceptionally crisp! No site visit needed from my end tomorrow.
                    <br />
                    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.65)', float: 'right' }}>06:34 PM • Sent</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

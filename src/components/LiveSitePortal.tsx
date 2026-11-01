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
    <section id="site-portal" style={{ padding: '80px 0', position: 'relative', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <Smartphone size={13} />
            <span>REMOTE CONTRACTING MASTERY</span>
          </div>
          <h2 className="section-title">
            The "Live Site Portal" Client Teaser
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Never step onto a dusty job site during office hours. Our active homeowners track laser-verified milestones, daily photo logs, and 94-point QA checklists right from their phone.
          </p>
        </div>

        {/* Dashboard Mockup Container */}
        <div
          className="glass-card"
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            border: '1px solid rgba(0, 210, 196, 0.25)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.75), 0 0 30px rgba(0, 210, 196, 0.08)',
            overflow: 'hidden',
          }}
        >
          {/* Dashboard Header Bar */}
          <div
            style={{
              padding: '16px 28px',
              background: 'rgba(9, 12, 18, 0.98)',
              borderBottom: '1px solid var(--border-light)',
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
                  background: 'var(--accent-cyan)',
                  boxShadow: '0 0 12px var(--accent-cyan)',
                }}
              />
              <div>
                <span style={{ fontWeight: 700, fontSize: '15px', color: '#FFF' }}>
                  The Altamount Villa • Site Tracker #CD-904
                </span>
                <span
                  style={{
                    marginLeft: '8px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--accent-cyan)',
                  }}
                >
                  [PHASE 4 OF 5: ON-SITE JOINERY]
                </span>
              </div>
            </div>

            {/* Dashboard Tabs */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setActiveTab('timeline')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1px solid',
                  borderColor: activeTab === 'timeline' ? 'var(--accent-cyan)' : 'transparent',
                  background: activeTab === 'timeline' ? 'rgba(0, 210, 196, 0.15)' : 'transparent',
                  color: activeTab === 'timeline' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Camera size={13} />
                <span>Daily Photo Log</span>
              </button>

              <button
                onClick={() => setActiveTab('qa')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1px solid',
                  borderColor: activeTab === 'qa' ? 'var(--accent-cyan)' : 'transparent',
                  background: activeTab === 'qa' ? 'rgba(0, 210, 196, 0.15)' : 'transparent',
                  color: activeTab === 'qa' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ShieldCheck size={13} />
                <span>94-Point QA Audit</span>
              </button>

              <button
                onClick={() => setActiveTab('whatsapp')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1px solid',
                  borderColor: activeTab === 'whatsapp' ? '#25D366' : 'transparent',
                  background: activeTab === 'whatsapp' ? 'rgba(37, 211, 102, 0.15)' : 'transparent',
                  color: activeTab === 'whatsapp' ? '#25D366' : 'var(--text-secondary)',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <MessageSquare size={13} />
                <span>WhatsApp Sync</span>
              </button>
            </div>
          </div>

          {/* Simulated Toast Notification */}
          {sentAlert && (
            <div
              style={{
                background: 'rgba(0, 210, 196, 0.15)',
                borderBottom: '1px solid var(--accent-cyan)',
                color: '#FFF',
                padding: '12px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '13px',
                animation: 'fadeIn 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="var(--accent-cyan)" />
                <span>[SIMULATION] Instant WhatsApp alert dispatched to client with high-res photo audit & laser report!</span>
              </div>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>Just now</span>
            </div>
          )}

          {/* Tab 1: Daily Photo Timeline */}
          {activeTab === 'timeline' && (
            <div style={{ padding: '36px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                  Continuous audit stream updated by on-site Project Lead every 4 hours.
                </div>
                <button
                  onClick={handleSimulateAlert}
                  className="btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '12px', borderColor: 'rgba(0, 210, 196, 0.3)', color: 'var(--accent-cyan)' }}
                >
                  <BellRing size={13} />
                  <span>Simulate Real-time Push Alert</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {LIVE_SITE_LOGS.map((log, index) => (
                  <div
                    key={log.id}
                    style={{
                      display: 'flex',
                      gap: '24px',
                      padding: '22px',
                      borderRadius: '12px',
                      background: index === 0 ? 'rgba(0, 210, 196, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid',
                      borderColor: index === 0 ? 'rgba(0, 210, 196, 0.35)' : 'var(--border-light)',
                    }}
                  >
                    {/* Timestamp column */}
                    <div style={{ minWidth: '120px' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 700, color: '#FFF' }}>
                        {log.date}
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-cyan)', marginTop: '2px' }}>
                        {log.time}
                      </div>
                      <div
                        style={{
                          marginTop: '10px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          background: 'rgba(0, 210, 196, 0.12)',
                          color: 'var(--accent-cyan)',
                          fontSize: '10px',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                        }}
                      >
                        <ShieldCheck size={11} />
                        VERIFIED
                      </div>
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span
                          style={{
                            fontSize: '11px',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--text-muted)',
                            textTransform: 'uppercase',
                          }}
                        >
                          {log.phase}
                        </span>
                      </div>
                      <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#FFF', marginBottom: '6px' }}>
                        {log.title}
                      </h4>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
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
                        Signed off by: {log.inspectorName}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: 94-Point Digital QA Audit */}
          {activeTab === 'qa' && (
            <div style={{ padding: '36px' }}>
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#FFF' }}>
                  Institutional 94-Point Handover Audit Protocol
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Every Crystal site passes rigorous laser tolerances, electrical insulation Megger checks, and 10-Bar plumbing pressure testing before homeowner move-in.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {QA_CHECKLIST.map((sec, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '24px',
                      borderRadius: '14px',
                      background: 'rgba(9, 12, 18, 0.7)',
                      border: '1px solid rgba(0, 210, 196, 0.2)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--accent-cyan)' }}>
                        {sec.category}
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          color: 'var(--accent-cyan)',
                          background: 'rgba(0, 210, 196, 0.1)',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontWeight: 700,
                        }}
                      >
                        {sec.passed}/{sec.total} PASSED
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {sec.items.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px' }}>
                          <CheckCircle size={15} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ color: 'var(--text-primary)' }}>{item}</span>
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
            <div style={{ padding: '36px', display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  maxWidth: '440px',
                  width: '100%',
                  background: '#0B141A',
                  borderRadius: '24px',
                  border: '1px solid rgba(0, 210, 196, 0.25)',
                  overflow: 'hidden',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 25px rgba(0, 210, 196, 0.1)',
                }}
              >
                {/* Simulated WhatsApp Header */}
                <div
                  style={{
                    background: '#202C33',
                    padding: '12px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--gradient-brand)',
                      color: '#080B10',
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

                {/* Simulated WhatsApp Message Bubbles */}
                <div style={{ padding: '24px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      maxWidth: '92%',
                      background: '#202C33',
                      borderRadius: '10px 10px 10px 0',
                      padding: '12px 14px',
                      color: '#E9EDEF',
                      fontSize: '12.5px',
                      lineHeight: 1.5,
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '4px' }}>
                      📢 DAILY SITE MILESTONE SUMMARY
                    </div>
                    Good evening, Dr. Singhania. Here is your daily site update for <b>The Altamount Villa</b>:
                    <br /><br />
                    ✅ Master wardrobe carcasses edge-banded (Homag 200°C PUR melt).<br />
                    ✅ Bosch laser level inspection passed with 0.0mm deflection.<br />
                    ✅ Tomorrow's task: Italian Calacatta 3rd-stage hone crystallization.
                    <br /><br />
                    <span style={{ fontSize: '10px', color: '#8696A0', float: 'right' }}>06:30 PM • Read</span>
                  </div>

                  <div
                    style={{
                      alignSelf: 'flex-end',
                      maxWidth: '82%',
                      background: '#005C4B',
                      borderRadius: '10px 10px 0 10px',
                      padding: '10px 14px',
                      color: '#E9EDEF',
                      fontSize: '12.5px',
                    }}
                  >
                    Thank you Rajesh, finish looks exceptionally crisp! No site visit needed from my end tomorrow. 👍
                    <br />
                    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', float: 'right' }}>06:34 PM • Sent</span>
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

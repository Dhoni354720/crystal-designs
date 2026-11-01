import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle2, Clock, ShieldCheck, AlertCircle, 
  Phone, MessageSquare, Camera, Download, FileText, ChevronRight, 
  Calendar, Layers, User, Hammer, Wrench
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface ProjectTrackerPageProps {
  onOpenConsultation: () => void;
  onNavigate: (route: string) => void;
}

export const ProjectTrackerPage: React.FC<ProjectTrackerPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'payments' | 'team' | 'logs'>('timeline');

  // Milestone Stages
  const TIMELINE_STAGES = [
    {
      num: 1,
      title: 'Design Freeze & 3D Engineering Signoff',
      status: 'completed',
      completionDate: 'October 12, 2025',
      duration: 'Day 1 - 10',
      description: 'Laser dimension capture completed (0.5mm precision), 3D VR walkthrough approved, and locked BOQ signed with zero cost variation.',
      tasks: [
        'Site 3D Laser Scanning & As-Built Drawing (Passed)',
        'Modular Kitchen & Wardrobe Carcass Shop Drawings (Approved)',
        'Material & Finish Hardware Swatch Freeze (Confirmed)'
      ]
    },
    {
      num: 2,
      title: 'Robotic Factory CNC Manufacturing & Edge Banding',
      status: 'in-progress',
      completionDate: 'Target: October 28, 2025',
      duration: 'Day 11 - 28',
      progressPercent: 78,
      description: 'Carcasses being cut on German Homag CNC routers. MicroAir™ PUR hot-melt edge banding running at 190°C. 146-point optical flatness audit in progress.',
      tasks: [
        'Century IS:710 Marine BWP Plywood Ingestion (Completed)',
        'Automated CNC Panel Sizing & Grooving (Completed)',
        'PUR Hot-Melt Zero-Joint Edge Banding (In Progress - 85%)',
        'Hardware Runner Pre-Fit on Optical Granite Bed (Pending)'
      ]
    },
    {
      num: 3,
      title: 'Site MEP, Civil Leveling & False Ceiling Prep',
      status: 'upcoming',
      completionDate: 'Target: November 05, 2025',
      duration: 'Day 29 - 36',
      description: 'Simultaneous site preparation: CPVC plumbing relocation, Finolex FRLS electrical conduits, Saint-Gobain Gyproc ceiling grid, and primer painting.',
      tasks: [
        'Electrical 16A appliance point conduits laying',
        'Kitchen plumbing trap leveling and pressure test',
        'Moisture-resistant false ceiling framing'
      ]
    },
    {
      num: 4,
      title: 'White-Glove Modular Assembly & 45-Day Handover',
      status: 'upcoming',
      completionDate: 'Target: November 15, 2025',
      duration: 'Day 37 - 45',
      description: 'On-site dust-free module docking, built-in appliance commissioning, deep professional clean-up, and issuance of 10-Year Warranty Serial.',
      tasks: [
        'Cabinet carcass leveling and laser plumb check',
        'Shutter alignment & soft-close damper fine-tuning',
        'Deep chemical cleaning & keys handover'
      ]
    }
  ];

  // Daily Site Logs
  const DAILY_LOGS = [
    {
      date: 'Today, 11:30 AM',
      author: 'Vikramaditya Rathore (Site Ops Lead)',
      badge: 'Factory Milestone Passed',
      text: 'Batch #CD-8842 (Kitchen Wall & Base Units) completed 190°C PUR edge banding. Optical laser inspection verified 0.2mm edge tolerance.',
      image: '/images/factory_craftsmanship.jpg'
    },
    {
      date: 'Yesterday, 04:15 PM',
      author: 'Sameer Khan (Civil Supervisor)',
      badge: 'Site Civil Verified',
      text: 'Concealed copper electrical conduits installed for Master Bedroom TV wall and ambient cove LEDs. Mega-ohm insulation resistance test passed.',
      image: '/images/before_raw_concrete.jpg'
    }
  ];

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Client Project Tracker Demo (/my-project)</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ padding: '4px 10px', background: 'var(--color-teal-tint)', color: 'var(--color-teal-dark)', borderRadius: '6px', fontSize: '12px', fontWeight: 800 }}>
                  LIVE DEMO PROJECT #CD-7729
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Oberoi Exquisite, Goregaon East, Mumbai (3BHK Turnkey)
                </span>
              </div>
              <h1 className="section-title" style={{ fontSize: '32px' }}>
                Client Execution Portal & Daily Milestone Dashboard
              </h1>
            </div>

            {/* Delay Penalty Guarantee Box */}
            <div style={{ background: 'var(--bg-surface)', border: '1.5px solid var(--color-teal)', padding: '16px 22px', borderRadius: '16px', boxShadow: 'var(--shadow-subtle)', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <Clock size={28} color="var(--color-teal)" />
              <div>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700 }}>45-Day Delivery Assurance</div>
                <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--color-navy)' }}>On Schedule (Day 24 of 45)</div>
                <div style={{ fontSize: '11px', color: 'var(--color-gold-dark)', fontWeight: 600 }}>₹2,500/day delay penalty pledge active</div>
              </div>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
            {[
              { id: 'timeline', label: '4-Stage Master Timeline' },
              { id: 'payments', label: 'Payment Milestones (10/40/45/5)' },
              { id: 'team', label: 'Assigned Project Team' },
              { id: 'logs', label: 'Daily Live Photo Logs' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  border: activeTab === t.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                  background: activeTab === t.id ? 'var(--bg-surface)' : 'rgba(255,255,255,0.6)',
                  color: activeTab === t.id ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: activeTab === t.id ? 800 : 600,
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Tab Content */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          {/* TAB 1: MASTER TIMELINE */}
          {activeTab === 'timeline' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {TIMELINE_STAGES.map((stg) => (
                <div
                  key={stg.num}
                  className="card-luxury"
                  style={{
                    padding: '32px',
                    borderRadius: '20px',
                    borderLeft: `6px solid ${stg.status === 'completed' ? 'var(--color-teal)' : stg.status === 'in-progress' ? 'var(--color-gold)' : 'var(--border-medium)'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '14px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-navy)', background: 'var(--bg-secondary)', padding: '2px 8px', borderRadius: '4px' }}>
                          STAGE {stg.num}
                        </span>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: stg.status === 'completed' ? 'var(--color-teal-dark)' : stg.status === 'in-progress' ? 'var(--color-gold-dark)' : 'var(--text-muted)' }}>
                          {stg.status === 'completed' ? '✓ Completed on Schedule' : stg.status === 'in-progress' ? '⚡ Active In-Progress (78%)' : '⏳ Scheduled'}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)' }}>
                        {stg.title}
                      </h3>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{stg.duration}</span>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{stg.completionDate}</div>
                    </div>
                  </div>

                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                    {stg.description}
                  </p>

                  {/* Task checklist */}
                  <div style={{ background: 'var(--bg-secondary)', padding: '16px 20px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {stg.tasks.map((task, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--color-navy)', fontWeight: 600 }}>
                        <CheckCircle2 size={16} color={stg.status === 'completed' ? 'var(--color-teal)' : 'var(--text-muted)'} />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: PAYMENT MILESTONES */}
          {activeTab === 'payments' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {SITE_CONFIG.paymentMilestones.map((p, idx) => (
                <div key={idx} className="card-luxury" style={{ padding: '30px', borderRadius: '18px', borderTop: `4px solid ${idx === 0 ? 'var(--color-teal)' : idx === 1 ? 'var(--color-gold)' : 'var(--color-navy)'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Milestone {idx + 1}</span>
                    <span style={{ fontSize: '20px', fontWeight: 900, color: 'var(--color-teal-dark)' }}>{p.percentage}%</span>
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '10px' }}>{p.phase}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{p.description}</p>
                  <div style={{ marginTop: '20px', padding: '10px', borderRadius: '8px', background: 'var(--bg-secondary)', fontSize: '12px', fontWeight: 700, color: idx < 2 ? 'var(--color-teal-dark)' : 'var(--text-muted)' }}>
                    {idx === 0 ? '✓ Paid & Confirmed' : idx === 1 ? '✓ Advance Released' : '⏳ Escrow Locked'}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: ASSIGNED TEAM */}
          {activeTab === 'team' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
              {[
                { name: 'Ananya Deshmukh', role: 'Lead Interior Architect', phone: '+91 98201 44820', email: 'ananya@crystaldesigns.in', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80' },
                { name: 'Vikramaditya Rathore', role: 'Turnkey Project Execution Lead', phone: '+91 98201 44821', email: 'vikram@crystaldesigns.in', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80' },
                { name: 'Suresh Patil', role: 'Senior Quality Inspector (146 Checks)', phone: '+91 98201 44822', email: 'suresh.qa@crystaldesigns.in', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80' }
              ].map((m, idx) => (
                <div key={idx} className="card-luxury" style={{ padding: '28px', borderRadius: '18px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                  <img src={m.avatar} alt={m.name} style={{ width: '80px', height: '80px', borderRadius: '14px', objectFit: 'cover', border: '2px solid var(--color-teal)' }} />
                  <div>
                    <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--color-navy)' }}>{m.name}</h3>
                    <div style={{ fontSize: '12.5px', color: 'var(--color-teal-dark)', fontWeight: 700, marginBottom: '8px' }}>{m.role}</div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <a href={`tel:${m.phone}`} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Phone size={12} /> Call
                      </a>
                      <button onClick={() => alert(`Connecting with ${m.name} via WhatsApp simulation...`)} className="btn-primary" style={{ padding: '6px 12px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <MessageSquare size={12} /> Chat
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: DAILY LOGS */}
          {activeTab === 'logs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '850px', margin: '0 auto' }}>
              {DAILY_LOGS.map((log, idx) => (
                <div key={idx} className="card-luxury" style={{ padding: '28px', borderRadius: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', background: 'var(--color-teal-tint)', padding: '4px 10px', borderRadius: '6px' }}>
                      {log.badge}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{log.date}</span>
                  </div>

                  <p style={{ fontSize: '14.5px', color: 'var(--text-navy)', fontWeight: 600, lineHeight: 1.6, marginBottom: '16px' }}>
                    {log.text}
                  </p>

                  <div style={{ height: '240px', borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
                    <img src={log.image} alt="Site Audit Log" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>

                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Logged by: <strong>{log.author}</strong> • Digital Timestamp Verified
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
export default ProjectTrackerPage;

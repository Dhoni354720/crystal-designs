import React, { useState } from 'react';
import { 
  Building2, Users, Briefcase, Award, Share2, HelpCircle, 
  MapPin, Phone, Mail, Clock, ShieldCheck, ChevronRight, CheckCircle2,
  FileText, Upload, Star, Send, X
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface CompanyPagesProps {
  initialView?: 'about' | 'careers' | 'refer' | 'franchise' | 'contact' | 'reviews' | 'policies';
  onOpenConsultation: () => void;
  onNavigate: (route: string) => void;
}

export const CompanyPages: React.FC<CompanyPagesProps> = ({
  initialView = 'about',
  onOpenConsultation,
  onNavigate
}) => {
  const [currentView, setCurrentView] = useState<string>(initialView);
  const [referralName, setReferralName] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [storeSearch, setStoreSearch] = useState('');

  const generateReferral = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = referralName.toUpperCase().replace(/\s+/g, '').slice(0, 5);
    setGeneratedCode(`CRYSTAL-${cleanName}-15K`);
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setResumeUploaded(true);
    }
  };

  const REVIEWS_DATA = [
    { name: 'Dr. Kunal Singhania', city: 'Mumbai (Worli)', rating: 5, date: 'October 2025', text: 'Delivered our 4BHK 4 days ahead of the 55-day schedule. The 0% BOQ variance promise was 100% genuine. The Italian marble installation is laser-straight.', project: '4BHK The Horizon Penthouse' },
    { name: 'Meera & Rajesh Nambiar', city: 'Bengaluru (Indiranagar)', rating: 5, date: 'September 2025', text: 'The island kitchen with Senosan acrylic and Kesseböhmer pantry pullouts has transformed how we host friends. Zero carpenter mess in our apartment because everything arrived pre-cut from their factory.', project: '3BHK Indiranagar Residence' },
    { name: 'Rohit Aggarwal', city: 'Gurugram (DLF Crest)', rating: 5, date: 'August 2025', text: 'The daily WhatsApp site photo logs gave us total peace of mind. Their civil team handled structural demolition and Finolex electrical rewiring with absolute precision.', project: '3BHK DLF Crest' },
    { name: 'Siddharth Rao', city: 'Hyderabad (Jubilee Hills)', rating: 5, date: 'July 2025', text: 'The HydroShield core plywood survived the monsoon without a whisper of warping. Crystal Designs is the gold standard of Indian interior contracting.', project: 'Villa Sanctuary' }
  ];

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Company & Growth Hub</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge">
                <Building2 size={14} />
                THE CRYSTAL STORY & POLICIES
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Engineering Trust in Indian Interior Design
              </h1>
              <p className="section-subtitle">
                Learn about our factory-prefabrication philosophy, career opportunities, franchise network, and transparent client guarantee policies.
              </p>
            </div>

            <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 26px', fontSize: '14px' }}>
              Book Free Site Consultation
            </button>
          </div>

          {/* Sub Navigation */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '30px', overflowX: 'auto', paddingBottom: '8px' }}>
            {[
              { id: 'about', label: 'About Us & Story' },
              { id: 'careers', label: 'Careers (Open Roles)' },
              { id: 'reviews', label: 'Client Reviews (4.9★)' },
              { id: 'refer', label: 'Refer a Friend (₹15,000)' },
              { id: 'franchise', label: 'Franchise & Partners' },
              { id: 'contact', label: 'Store Locator & Contact' },
              { id: 'policies', label: 'Policies & Guarantees' }
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => setCurrentView(v.id)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  border: currentView === v.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                  background: currentView === v.id ? 'var(--bg-surface)' : 'rgba(255,255,255,0.6)',
                  color: currentView === v.id ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: currentView === v.id ? 800 : 600,
                  fontSize: '13px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          {/* 1. ABOUT US */}
          {currentView === 'about' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center' }}>
                <div>
                  <span className="section-badge">OUR FOUNDATIONAL STORY</span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', color: 'var(--color-navy)', margin: '8px 0 16px' }}>
                    Born from a Frustration with Contractor Delays & Cost Creep
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '15.5px', lineHeight: 1.7, marginBottom: '20px' }}>
                    In 2018, our founders—veteran civil engineers and architects—watched countless families suffer through traditional home renovations: open-ended contractor budgets that ballooned by 30%, months of dust-filled apartment delays, and peeling woodwork after the first monsoon.
                  </p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '15.5px', lineHeight: 1.7, marginBottom: '24px' }}>
                    Crystal Designs was founded on a simple pledge: <strong>"Homes, crafted clear."</strong> By investing in German Homag automated CNC prefabrication and strict IS:710 Marine Calibrated plywood, we replaced chaotic site guesswork with millimeter industrial certainty.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                    <div style={{ padding: '16px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
                      <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--color-teal)' }}>{SITE_CONFIG.metrics.happyHomesCount}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Delivered Residences</div>
                    </div>
                    <div style={{ padding: '16px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
                      <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--color-gold-dark)' }}>{SITE_CONFIG.metrics.qualityChecksCount} Points</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pre-Handover Optical Audits</div>
                    </div>
                    <div style={{ padding: '16px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
                      <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--color-navy)' }}>{SITE_CONFIG.metrics.moveInGuaranteeDays} Days</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Guaranteed Move-In Clock</div>
                    </div>
                  </div>
                </div>

                <div>
                  <img
                    src="/images/factory_craftsmanship.jpg"
                    alt="Crystal Designs Automated Manufacturing"
                    style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: '24px', boxShadow: 'var(--shadow-elevation)' }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 2. CAREERS */}
          {currentView === 'careers' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'start' }}>
              <div>
                <span className="section-badge">JOIN THE CRYSTAL REVOLUTION</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--color-navy)', margin: '8px 0 16px' }}>
                  Current Career Openings Across 19 Cities
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, marginBottom: '30px' }}>
                  We are hiring visionary interior architects, MEP civil site managers, parametric CAD engineers, and regional experience studio managers.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { role: 'Senior Interior Architect', loc: 'Mumbai & Bengaluru', exp: '4-8 Years', type: 'Full Time' },
                    { role: 'Turnkey Civil Project Execution Lead', loc: 'Delhi NCR & Hyderabad', exp: '5-10 Years', type: 'Full Time' },
                    { role: 'Parametric CNC Joinery Drafter (Homag CAD)', loc: 'Central Manufacturing Plant', exp: '3-6 Years', type: 'Full Time' },
                    { role: 'Experience Centre Design Consultant', loc: 'Pune & Ahmedabad', exp: '2-5 Years', type: 'Full Time' }
                  ].map((job, idx) => (
                    <div key={idx} className="card-luxury" style={{ padding: '24px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--color-navy)' }}>{job.role}</h3>
                        <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                          📍 {job.loc} • {job.exp} • {job.type}
                        </div>
                      </div>
                      <button onClick={() => window.scrollTo({ top: 600, behavior: 'smooth' })} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '12px' }}>
                        Apply Now
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Job Application Form */}
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '24px', background: 'var(--bg-surface)', border: '1.5px solid var(--color-teal)' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '8px' }}>
                  Quick Application Form
                </h3>
                <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                  Upload your CV & design portfolio to connect with our talent team.
                </p>

                {!applicationSubmitted ? (
                  <form onSubmit={(e) => { e.preventDefault(); setApplicationSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <input type="text" placeholder="Full Name" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                    <input type="email" placeholder="Email Address" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                    <input type="tel" placeholder="Phone Number" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                    <select style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }}>
                      <option>Senior Interior Architect</option>
                      <option>Turnkey Civil Project Lead</option>
                      <option>Parametric CNC Joinery Drafter</option>
                      <option>Experience Centre Consultant</option>
                    </select>

                    {/* Resume File Upload */}
                    <div style={{ border: '2px dashed var(--border-medium)', borderRadius: '12px', padding: '20px', textAlign: 'center', background: 'var(--bg-secondary)', cursor: 'pointer' }}>
                      <Upload size={24} color="var(--color-teal)" style={{ margin: '0 auto 8px' }} />
                      <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>
                        {resumeUploaded ? '✓ Resume Attached (PDF)' : 'Upload Resume / Portfolio (PDF up to 15MB)'}
                      </div>
                      <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} style={{ marginTop: '8px', fontSize: '11px' }} />
                    </div>

                    <button type="submit" className="btn-primary" style={{ padding: '12px' }}>
                      Submit Application
                    </button>
                  </form>
                ) : (
                  <div style={{ padding: '20px', background: 'var(--color-teal-tint)', borderRadius: '14px', textAlign: 'center' }}>
                    <CheckCircle2 size={36} color="var(--color-teal)" style={{ margin: '0 auto 10px' }} />
                    <h4 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-navy)' }}>Application Received!</h4>
                    <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Our talent acquisition lead will review your profile and reach out within 48 business hours.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. REVIEWS */}
          {currentView === 'reviews' && (
            <div>
              <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
                <span className="section-badge">TESTIMONIALS & PROOF</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '34px', color: 'var(--color-navy)' }}>
                  Verified Reviews from Homeowners Across India
                </h2>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
                  <div style={{ display: 'flex', color: 'var(--color-gold)' }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <strong style={{ fontSize: '16px', color: 'var(--color-navy)' }}>4.92 Out of 5.0</strong>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>(8,450+ verified homes)</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                {REVIEWS_DATA.map((rev, idx) => (
                  <div key={idx} className="card-luxury" style={{ padding: '28px', borderRadius: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <div style={{ display: 'flex', color: 'var(--color-gold)' }}>
                          {[...Array(rev.rating)].map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
                        </div>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rev.date}</span>
                      </div>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '18px' }}>
                        "{rev.text}"
                      </p>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '14px' }}>
                      <strong style={{ fontSize: '14.5px', color: 'var(--color-navy)', display: 'block' }}>{rev.name}</strong>
                      <div style={{ fontSize: '12px', color: 'var(--color-teal-dark)', fontWeight: 600 }}>{rev.city} • {rev.project}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. REFER A FRIEND */}
          {currentView === 'refer' && (
            <div style={{ maxWidth: '750px', margin: '0 auto', textAlign: 'center' }}>
              <span className="section-badge">CRYSTAL REWARDS PROGRAM</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '34px', color: 'var(--color-navy)', margin: '8px 0 16px' }}>
                Refer a Friend & Earn ₹15,000 Cash Reward
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.7, marginBottom: '32px' }}>
                Know someone taking possession of their new apartment or planning an interior renovation? Share your unique referral link. When they book with Crystal Designs, you receive a flat ₹15,000 cash transfer directly to your bank account, and your friend receives a complimentary ₹25,000 lighting upgrade voucher!
              </p>

              <div className="card-luxury" style={{ padding: '36px', borderRadius: '24px', background: 'var(--bg-surface)' }}>
                <form onSubmit={generateReferral} style={{ display: 'flex', gap: '12px', maxWidth: '520px', margin: '0 auto 20px' }}>
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={referralName}
                    onChange={(e) => setReferralName(e.target.value)}
                    required
                    style={{ flex: 1, padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border-medium)', fontSize: '14px' }}
                  />
                  <button type="submit" className="btn-primary" style={{ padding: '12px 24px', whiteSpace: 'nowrap' }}>
                    Generate My Link
                  </button>
                </form>

                {generatedCode && (
                  <div style={{ padding: '18px', background: 'var(--color-teal-tint)', borderRadius: '12px', border: '1.5px dashed var(--color-teal)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Your Exclusive Referral Code:</div>
                      <div style={{ fontSize: '20px', fontWeight: 900, color: 'var(--color-navy)', letterSpacing: '0.05em' }}>{generatedCode}</div>
                    </div>
                    <button onClick={() => alert(`Copied link: https://crystaldesigns.in/book?ref=${generatedCode}`)} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '12px' }}>
                      Copy Referral Link
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 5. FRANCHISE & PARTNERS */}
          {currentView === 'franchise' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'start' }}>
              <div>
                <span className="section-badge">EXPANSION PARTNERSHIP</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--color-navy)', margin: '8px 0 16px' }}>
                  Open a Crystal Experience Studio Franchise
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.7, marginBottom: '24px' }}>
                  We are expanding our retail Experience Studio footprint to 50+ Tier-1 and Tier-2 Indian cities. As a franchise partner, you operate a high-converting showroom while our centralized German automated factory handles 100% of manufacturing, logistics, and on-site engineering support.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                  <div style={{ padding: '14px 18px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                    <strong>Showroom Space Required:</strong> 1,500 - 3,500 sq.ft prime commercial high-street
                  </div>
                  <div style={{ padding: '14px 18px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                    <strong>Total Capital Investment:</strong> ₹45 Lakhs - ₹75 Lakhs (Fit-out & Display Models)
                  </div>
                  <div style={{ padding: '14px 18px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                    <strong>Estimated Payback Horizon:</strong> 14 - 18 Months with 22-28% Operating Margin
                  </div>
                </div>
              </div>

              {/* Franchise Enquiry Form */}
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '24px', background: 'var(--bg-surface)' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '14px' }}>
                  Franchise Expression of Interest
                </h3>
                <form onSubmit={(e) => { e.preventDefault(); alert('Franchise application submitted! Our business development director will contact you.'); }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input type="text" placeholder="Investor / Partner Name" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                  <input type="email" placeholder="Business Email" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                  <input type="tel" placeholder="Mobile Number" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                  <input type="text" placeholder="Proposed City & Location" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                  <button type="submit" className="btn-primary" style={{ padding: '12px', marginTop: '6px' }}>
                    Submit Franchise Dossier
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* 6. CONTACT & STORE LOCATOR */}
          {currentView === 'contact' && (
            <div>
              <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
                <span className="section-badge">GET IN TOUCH</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '34px', color: 'var(--color-navy)' }}>
                  Experience Studios & Head Office Support
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '8px' }}>
                  Call our central client concierge at {SITE_CONFIG.phone} or visit any of our studios across India.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                {SITE_CONFIG.cities.slice(0, 6).map((c) => (
                  <div key={c.slug} className="card-luxury" style={{ padding: '28px', borderRadius: '18px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>{c.state}</div>
                    <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)', margin: '4px 0 10px' }}>{c.name} Studio</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>{c.experienceCentre.address}</p>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      <strong>Phone:</strong> {c.experienceCentre.phone}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. POLICIES & GUARANTEES */}
          {currentView === 'policies' && (
            <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '24px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                  CRYSTAL CONTRACT GUARANTEE
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', margin: '6px 0 14px' }}>
                  1. The 45-Day Move-In Guarantee & Delay Compensation Policy
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
                  Upon completion of Day 14 (3D signoff and material freeze), the legally binding 45-day execution clock begins. If Crystal Designs fails to complete the handover on or before Day 45 (excluding force majeure), the client is entitled to a liquidated delay compensation penalty of <strong>₹2,500 per day</strong> credited automatically against the final signoff milestone.
                </p>
              </div>

              <div className="card-luxury" style={{ padding: '36px', borderRadius: '24px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-gold-dark)', textTransform: 'uppercase' }}>
                  STRUCTURAL INTEGRITY
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', margin: '6px 0 14px' }}>
                  2. 10-Year Transferable Structural Warranty
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
                  All modular kitchen and wardrobe carcasses built with IS:710 Marine Calibrated Plywood and MicroAir™ PUR hot-melt edge banding are warranted against termite infestation, core delamination, and fungal decay for a full 10 years. German hardware (Hettich Sensys / Blum) carries original manufacturer replacement coverage.
                </p>
              </div>

              <div className="card-luxury" style={{ padding: '36px', borderRadius: '24px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: '#DC2626', textTransform: 'uppercase' }}>
                  TRANSPARENT REVERSALS
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', margin: '6px 0 14px' }}>
                  3. Tiered Cancellation & Refund Timeline
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '14px' }}>
                  • <strong>Within 48 Hours of Booking Token:</strong> 100% full refund with zero deductions.<br />
                  • <strong>Prior to 3D Design Approval (Days 3 - 7):</strong> 80% refund (20% retained for site laser scanning & designer time).<br />
                  • <strong>Post Factory Production Ingestion (Day 15 onwards):</strong> Materials cut on automated CNC machines are customized to millimeter specifications and cannot be refunded once panels are processed.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
export default CompanyPages;

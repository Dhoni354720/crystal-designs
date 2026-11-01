import React, { useState } from 'react';
import { 
  CheckCircle2, Clock, Shield, Sparkles, ArrowRight, Layers, 
  Wrench, Hammer, Award, Users, ChevronRight, HelpCircle,
  FileText, Sliders, Box, Cpu, AlertTriangle
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface OfferingsPageProps {
  offeringType?: 'modular' | 'full-home' | 'luxury' | 'value' | 'renovation' | 'how-it-works';
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate: (route: string) => void;
}

export const OfferingsPage: React.FC<OfferingsPageProps> = ({
  offeringType = 'modular',
  onOpenConsultation,
  onOpenEstimator,
  onNavigate
}) => {
  const [selectedTab, setSelectedTab] = useState<'modular' | 'full-home' | 'luxury' | 'value' | 'renovation' | 'how-it-works'>(offeringType);
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Craft Process Stages
  const CRAFT_STAGES = [
    {
      num: '01',
      title: 'Digital Precision 3D & BIM Modeling',
      desc: 'Every millimetre of your floor plan is scanned with high-accuracy laser measurement tools. Our interior architects create CAD-accurate shop drawings down to 0.5mm tolerances.',
      icon: <Layers size={22} color="var(--color-teal)" />,
      deliverable: 'Millimeter-perfect 3D models & structural load analysis'
    },
    {
      num: '02',
      title: 'Certified Core Material Ingestion',
      desc: 'We strictly consume IS:710 Marine Calibrated BWP Plywood and E0-grade high-density panels. Every board undergoes 72-hour boiling water testing in our in-house lab before cutting.',
      icon: <Shield size={22} color="var(--color-gold)" />,
      deliverable: 'CenturyPly Club Prime certified batch barcodes'
    },
    {
      num: '03',
      title: 'Homag German Automated CNC Cutting',
      desc: 'Precision European CNC machinery cuts and grooves panels with zero human misalignment. Micro-chip extraction ensures flawless 90-degree square carcasses.',
      icon: <Cpu size={22} color="var(--color-teal)" />,
      deliverable: 'Zero-chipping edges and micro-dowel pin joints'
    },
    {
      num: '04',
      title: 'MicroAir™ PUR Hot-Melt Edge Banding',
      desc: 'Rehau 2.0mm impact-resistant edge banding fused with moisture-proof Polyurethane (PUR) reactive hot-melt glue at 190°C. Creates an invisible, waterproof seal around all sides.',
      icon: <Sparkles size={22} color="var(--color-gold)" />,
      deliverable: 'Bubble-free, moisture-impermeable joint line'
    },
    {
      num: '05',
      title: '146-Point Pre-Assembly Quality Audit',
      desc: 'Carcasses are dry-assembled and checked on flat optical granite tables. We verify hinge alignment, dynamic runner glide resistance, and diagonal squaring before packing.',
      icon: <CheckCircle2 size={22} color="var(--color-teal)" />,
      deliverable: 'Signed factory inspection certificate and hologram'
    },
    {
      num: '06',
      title: 'Multi-Layer Protective Armor & Installation',
      desc: 'Every module is wrapped in 5-layer corrugated sheets, foam edge guards, and vapor barrier shrink film. Certified Crystal technicians assemble on site with clean-room dust extraction.',
      icon: <Box size={22} color="var(--color-gold)" />,
      deliverable: 'White-glove dust-free installation & final handover'
    }
  ];

  // 4-Step Customer Journey
  const JOURNEY_STEPS = [
    {
      stage: 'Step 1',
      title: 'Discovery & Design Consultation',
      timeline: 'Days 1 - 7',
      payment: '10% Booking Token',
      details: 'Deep lifestyle interview, on-site laser dimension capture, mood board finalization, and preliminary 3D walkthrough with your dedicated Lead Designer.',
      output: 'Concept layout, preliminary BOQ, and dedicated team allocation'
    },
    {
      stage: 'Step 2',
      title: 'Detailed Engineering & Material Signoff',
      timeline: 'Days 8 - 14',
      payment: '40% Production Advance',
      details: 'Material selection in our Experience Centre (hardware touch & feel, quartz swatches, veneer bookmatching), 3D VR walkthrough, and locked BOQ with zero cost escalation.',
      output: 'Factory shop drawings, sample boards & procurement lock'
    },
    {
      stage: 'Step 3',
      title: 'Factory Manufacturing & Site Prep',
      timeline: 'Days 15 - 35',
      payment: '45% Dispatch Release',
      details: 'Simultaneous workflow: Automated robotic manufacturing in our German Homag plant while our site engineers complete MEP conduit laying, civil leveling, and false ceiling.',
      output: 'Factory quality report, daily WhatsApp logs, pre-dispatch video'
    },
    {
      stage: 'Step 4',
      title: 'Modular Assembly & Clean Handover',
      timeline: 'Days 36 - 45',
      payment: '5% Post-Handover Signoff',
      details: 'White-glove on-site assembly, appliance integration, 146-point quality audit, deep professional cleaning, and issuance of your 10-Year Warranty Certificate.',
      output: 'Move-in keys, digital warranty serial, post-handover support'
    }
  ];

  // Team Cards
  const TEAM_PROFILES = [
    {
      name: 'Ananya Deshmukh',
      role: 'Principal Interior Architect',
      experience: '12+ Years Experience',
      education: 'CEPT University, Ahmedabad',
      specialty: 'Contemporary Indian Ergonomics & Luxury Lighting',
      quote: '"We design homes that balance ancient Vastu harmony with the sleek functional demands of modern urban living."',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80'
    },
    {
      name: 'Vikramaditya Rathore',
      role: 'Head of Project Execution & QA',
      experience: '16+ Years Experience',
      education: 'IIT Roorkee (Civil Engineering)',
      specialty: 'Turnkey Site Operations, MEP & 45-Day Delivery Assurance',
      quote: '"Our 45-day guarantee is backed by military-grade scheduling and German automated factory prefabrication. We don\'t leave quality to chance."',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80'
    }
  ];

  // Specific FAQs
  const OFFERING_FAQS = [
    {
      q: 'How does the 45-day move-in guarantee work?',
      a: 'Once the 3D design and final material selections are signed off (Day 14), our 45-day clock starts. Because 85% of joinery is pre-engineered and manufactured off-site in our automated facility, on-site assembly takes just 10-12 days. If we delay handover past the promised date, we credit you ₹2,500 for every single day of delay directly into your bank account.'
    },
    {
      q: 'Can I customize the dimensions and internal configurations of cabinets?',
      a: 'Absolutely. Unlike mass-market catalog sellers who only provide fixed 300mm/600mm grid units, Crystal Designs uses CNC parametric modeling. We build cabinets to exact millimeter dimensions to eliminate clumsy filler pieces or dead corner spaces.'
    },
    {
      q: 'What materials are used for wet zones like kitchen sinks and bathrooms?',
      a: 'We use IS:710 Marine Calibrated Plywood (Club Prime grade) treated with water-resistant phenolic synthetic resins for all wet zones. Additionally, our HydroShield™ nanotechnology sealant prevents edge capillary seepage, ensuring zero warping even during intense monsoons.'
    },
    {
      q: 'What is included in the 10-Year Warranty?',
      a: 'Our warranty covers structural carcass delamination, termite attacks, bubbling of edge bands, and mechanical failures of Hettich/Blum hinges and drawer runners. Every client receives a unique serial number registered in our online warranty verification portal.'
    }
  ];

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Top Breadcrumb & Hero Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 60px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Offerings & Collections</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
            <div style={{ maxWidth: '850px' }}>
              <span className="section-badge">
                <Sparkles size={14} />
                THE CRYSTAL ARCHITECTURE SUITE
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Engineered for Certainty. Crafted for Life.
              </h1>
              <p className="section-subtitle">
                Explore our five distinct interior collections tailored for modern Indian homeowners. From precision modular kitchens to complete turnkey architectural renovations, every project is protected by our transparent BOQ, 45-day move-in guarantee, and 10-year warranty.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 28px', fontSize: '14px' }}>
                Book Free Consultation
              </button>
              <button onClick={onOpenEstimator} className="btn-secondary" style={{ padding: '14px 24px', fontSize: '14px' }}>
                Calculate Pricing
              </button>
            </div>
          </div>

          {/* Sub-Collection Navigation Tabs */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '40px', overflowX: 'auto', paddingBottom: '10px' }}>
            {[
              { id: 'modular', label: 'Crystal Core (Modular)', badge: 'Most Popular' },
              { id: 'full-home', label: 'Crystal Complete (Turnkey)', badge: 'Full Home' },
              { id: 'luxury', label: 'Crystal Atelier (Luxury)', badge: 'Bespoke' },
              { id: 'value', label: 'Crystal Essentials (Value)', badge: 'Fixed Packages' },
              { id: 'renovation', label: 'Renovation & Civil', badge: 'End-to-End' },
              { id: 'how-it-works', label: 'How It Works (Journey)', badge: '45-Day Flow' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                style={{
                  padding: '12px 20px',
                  borderRadius: '12px',
                  border: selectedTab === tab.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                  background: selectedTab === tab.id ? 'var(--bg-surface)' : 'rgba(255,255,255,0.6)',
                  color: selectedTab === tab.id ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: selectedTab === tab.id ? 800 : 600,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  whiteSpace: 'nowrap',
                  boxShadow: selectedTab === tab.id ? '0 8px 20px rgba(43, 182, 176, 0.15)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '10px', background: selectedTab === tab.id ? 'var(--color-teal-tint)' : 'var(--border-light)', color: selectedTab === tab.id ? 'var(--color-teal-dark)' : 'var(--text-muted)' }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Offering Content */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          {/* Active Tab Details */}
          {selectedTab === 'modular' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center', marginBottom: '60px' }}>
                <div>
                  <div style={{ display: 'inline-block', padding: '4px 12px', background: 'var(--color-teal-tint)', color: 'var(--color-teal-dark)', borderRadius: '6px', fontSize: '12px', fontWeight: 700, marginBottom: '12px' }}>
                    THE MODULAR INTERIOR LINE
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', color: 'var(--color-navy)', marginBottom: '16px' }}>
                    Crystal Core™: Kitchens, Wardrobes & Living Storage
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7, marginBottom: '24px' }}>
                    Built for homeowners who demand German-machined joinery, zero-airgap edge banding, and lifetime hardware reliability. From high-capacity tandem drawers that hold 40kg without sagging to ergonomic wardrobe corner carousels, Crystal Core delivers engineered serenity.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                    {[
                      'IS:710 Marine Calibrated Plywood (Century Club Prime)',
                      'MicroAir™ Zero-Joint 190°C Hot-Melt PUR Edge Banding',
                      'German Hettich Sensys soft-close hardware standard',
                      'Anti-bacterial 1.0mm interior carcass off-white liners',
                      '45-day move-in guarantee with delay penalty pledge',
                      '10-Year transferable structural warranty certificate'
                    ].map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <CheckCircle2 size={18} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontSize: '13.5px', color: 'var(--color-navy)', fontWeight: 600 }}>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '16px' }}>
                    <button onClick={() => onNavigate('kitchen')} className="btn-primary" style={{ padding: '12px 24px' }}>
                      Explore Kitchen Hub
                    </button>
                    <button onClick={() => onNavigate('wardrobe')} className="btn-secondary" style={{ padding: '12px 24px' }}>
                      Explore Wardrobe Hub
                    </button>
                  </div>
                </div>

                <div style={{ position: 'relative' }}>
                  <img
                    src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&auto=format&fit=crop&q=80"
                    alt="Crystal Core Modular Kitchen"
                    style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: '20px', boxShadow: 'var(--shadow-elevation)' }}
                  />
                  <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', padding: '14px 20px', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-teal-dark)', fontWeight: 700 }}>Starting Price</div>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)' }}>₹1.85 Lakhs (Straight Kitchen)</div>
                  </div>
                </div>
              </div>

              {/* Craft Process */}
              <div style={{ marginTop: '60px' }}>
                <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
                  <span className="section-badge">MANUFACTURING RIGOR</span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--color-navy)' }}>
                    Our 6-Stage Precision Craft Process
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '8px' }}>
                    How we turn raw certified timber panels into showroom-grade, zero-defect modular furniture.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                  {CRAFT_STAGES.map((stage) => (
                    <div key={stage.num} className="card-luxury" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '24px', fontWeight: 800, color: 'var(--color-teal)' }}>
                            {stage.num}
                          </span>
                          <div style={{ padding: '8px', borderRadius: '10px', background: 'var(--color-navy-tint)' }}>
                            {stage.icon}
                          </div>
                        </div>
                        <h4 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '10px' }}>
                          {stage.title}
                        </h4>
                        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '18px' }}>
                          {stage.desc}
                        </p>
                      </div>

                      <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '14px', fontSize: '12px', color: 'var(--color-gold-dark)', fontWeight: 600 }}>
                        ✓ {stage.deliverable}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Full Home Turnkey Tab */}
          {selectedTab === 'full-home' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center', marginBottom: '60px' }}>
                <div>
                  <div style={{ display: 'inline-block', padding: '4px 12px', background: 'var(--color-gold-tint)', color: 'var(--color-gold-dark)', borderRadius: '6px', fontSize: '12px', fontWeight: 700, marginBottom: '12px' }}>
                    COMPLETE TURNKEY ARCHITECTURE
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', color: 'var(--color-navy)', marginBottom: '16px' }}>
                    Crystal Complete™: End-to-End Home Transformation
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7, marginBottom: '24px' }}>
                    From raw developer bare-shell to magazine-ready turnkey move-in. We handle architectural space planning, civil modifications, MEP conduit rewiring, designer false ceilings, Italian stone laying, custom joinery, and premium wall finishes under one unified contract.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                    {[
                      'Single point of accountability with dedicated Project Manager',
                      'Transparent itemized BOQ with 0% hidden cost guarantee',
                      'Daily live site photo logs via WhatsApp and client portal',
                      'Architectural false ceiling with recessed anti-glare COB lights',
                      'Civil masonry, waterproofing & sanitary plumbing certified',
                      'Royale Luxury emulsion painting with automated airless sprayers'
                    ].map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <CheckCircle2 size={18} color="var(--color-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontSize: '13.5px', color: 'var(--color-navy)', fontWeight: 600 }}>{item}</span>
                      </div>
                    ))}
                  </div>

                  <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 28px' }}>
                    Book Full-Home Architectural Consultation
                  </button>
                </div>

                <div style={{ position: 'relative' }}>
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop&q=80"
                    alt="Crystal Complete Turnkey Living Room"
                    style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: '20px', boxShadow: 'var(--shadow-elevation)' }}
                  />
                  <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', padding: '14px 20px', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-gold-dark)', fontWeight: 700 }}>Starting Price</div>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)' }}>₹5.99 Lakhs (2BHK Complete)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Luxury Atelier Tab */}
          {selectedTab === 'luxury' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center', marginBottom: '60px' }}>
                <div>
                  <div style={{ display: 'inline-block', padding: '4px 12px', background: 'var(--color-navy-tint)', color: 'var(--color-navy)', borderRadius: '6px', fontSize: '12px', fontWeight: 700, marginBottom: '12px' }}>
                    BESPOKE HAUTE INTERIORS
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', color: 'var(--color-navy)', marginBottom: '16px' }}>
                    Crystal Atelier™: Ultra-Luxury Bespoke Residences
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7, marginBottom: '24px' }}>
                    For discerning homeowners who want zero compromises. Curated bookmatched Italian Statuario marble, natural smoked teak and walnut veneers, Austrian Blum Legrabox titanium hardware, smart home motorized automation, and bespoke architectural metalwork.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                    {[
                      'Private consultation with Principal Architect at your residence',
                      'Hand-selected Italian marble slabs with mirror bookmatching',
                      'Fluted glass and brushed brass metalwork dividers',
                      'Acoustic padded wall panels & suede fabric headboards',
                      'Lutron / KNX smart architectural lighting automation',
                      'Exclusive lifetime white-glove annual inspection service'
                    ].map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <CheckCircle2 size={18} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontSize: '13.5px', color: 'var(--color-navy)', fontWeight: 600 }}>{item}</span>
                      </div>
                    ))}
                  </div>

                  <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 28px', background: 'var(--gradient-brand)' }}>
                    Request Private Atelier Briefing
                  </button>
                </div>

                <div style={{ position: 'relative' }}>
                  <img
                    src="/images/after_luxury_penthouse.jpg"
                    alt="Crystal Atelier Penthouse"
                    style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: '20px', boxShadow: 'var(--shadow-elevation)' }}
                  />
                  <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', padding: '14px 20px', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-navy)', fontWeight: 700 }}>Starting Price</div>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)' }}>₹25 Lakhs+ (Custom Villa & Penthouse)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Value Essentials Tab */}
          {selectedTab === 'value' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center', marginBottom: '60px' }}>
                <div>
                  <div style={{ display: 'inline-block', padding: '4px 12px', background: 'var(--color-teal-tint)', color: 'var(--color-teal-dark)', borderRadius: '6px', fontSize: '12px', fontWeight: 700, marginBottom: '12px' }}>
                    FIXED-PRICE PRE-CONFIGURED PACKAGES
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', color: 'var(--color-navy)', marginBottom: '16px' }}>
                    Crystal Essentials™: Quality Interiors Made Accessible
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7, marginBottom: '24px' }}>
                    Pre-engineered design packages tailored for 1BHK, 2BHK, and 3BHK rental or first-home configurations. No hidden surprises, no open-ended cost revisions. Real Century plywood, soft-close hardware, and factory precision at honest fixed prices.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                    {[
                      '1BHK Complete Package: ₹3.49 Lakhs flat',
                      '2BHK Complete Package: ₹5.99 Lakhs flat',
                      '3BHK Complete Package: ₹8.49 Lakhs flat',
                      'Anti-termite treated commercial core plywood',
                      'High-gloss or suede laminate finishes in 40+ colors',
                      'Guaranteed 35-day fast-track move-in timeline'
                    ].map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <CheckCircle2 size={18} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontSize: '13.5px', color: 'var(--color-navy)', fontWeight: 600 }}>{item}</span>
                      </div>
                    ))}
                  </div>

                  <button onClick={() => onNavigate('tool-home-calc')} className="btn-primary" style={{ padding: '14px 28px' }}>
                    View Package Inclusions & Customize
                  </button>
                </div>

                <div style={{ position: 'relative' }}>
                  <img
                    src="https://images.unsplash.com/photo-1502005229762-ee1b2da97ba4?w=900&auto=format&fit=crop&q=80"
                    alt="Crystal Essentials Living Area"
                    style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: '20px', boxShadow: 'var(--shadow-elevation)' }}
                  />
                  <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', padding: '14px 20px', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-teal-dark)', fontWeight: 700 }}>Starting Price</div>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)' }}>₹3.49 Lakhs (1BHK Complete)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Renovation Tab */}
          {selectedTab === 'renovation' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center', marginBottom: '60px' }}>
                <div>
                  <div style={{ display: 'inline-block', padding: '4px 12px', background: 'rgba(239, 68, 68, 0.1)', color: '#DC2626', borderRadius: '6px', fontSize: '12px', fontWeight: 700, marginBottom: '12px' }}>
                    COORDINATED CIVIL & REMODELING
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', color: 'var(--color-navy)', marginBottom: '16px' }}>
                    Complete Coordinated Renovation Services
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7, marginBottom: '24px' }}>
                    Eliminate the nightmare of coordinating multiple independent contractors. We manage civil wall dismantling, Italian tile & marble relaying, concealed CPVC/UPVC plumbing, concealed copper electrical rewiring, waterproofing, and acoustic false ceiling under one synchronized project timeline.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                    {[
                      'Civil Demolition & Debris Disposal to designated municipal zones',
                      'Concealed Finolex FRLS electrical rewiring & Schneider MCB panels',
                      'Astral / Supreme CPVC anti-microbial plumbing line replacement',
                      'Polyurethane membrane 3-coat bathroom & balcony waterproofing',
                      'Gyproc Saint-Gobain moisture-resistant acoustic ceiling grid',
                      'Asian Paints Royale Aspira / Berger luxury low-VOC painting'
                    ].map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <CheckCircle2 size={18} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontSize: '13.5px', color: 'var(--color-navy)', fontWeight: 600 }}>{item}</span>
                      </div>
                    ))}
                  </div>

                  <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 28px' }}>
                    Schedule On-Site Renovation Audit
                  </button>
                </div>

                <div style={{ position: 'relative' }}>
                  <img
                    src="/images/before_raw_concrete.jpg"
                    alt="Renovation Civil Preparation"
                    style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: '20px', boxShadow: 'var(--shadow-elevation)' }}
                  />
                  <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', padding: '14px 20px', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#DC2626', fontWeight: 700 }}>Service Type</div>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)' }}>Turnkey Civil & Structural</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* How It Works Tab */}
          {(selectedTab === 'how-it-works' || selectedTab === 'modular' || selectedTab === 'full-home') && (
            <div style={{ marginTop: '70px', paddingTop: '60px', borderTop: '1px solid var(--border-medium)' }}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px' }}>
                <span className="section-badge">TRANSPARENT CLIENT JOURNEY</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '34px', color: 'var(--color-navy)' }}>
                  The 4-Step Journey to Your Dream Home
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '8px' }}>
                  Milestone-driven payments, daily transparency, and a legally binding 45-day move-in guarantee.
                </p>
              </div>

              {/* Journey Stepper */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '50px' }}>
                {JOURNEY_STEPS.map((step, idx) => (
                  <div
                    key={idx}
                    className="card-luxury"
                    style={{
                      padding: '28px',
                      borderTop: `4px solid ${idx === 0 ? 'var(--color-teal)' : idx === 1 ? 'var(--color-gold)' : idx === 2 ? 'var(--color-navy)' : 'var(--color-teal)'}`,
                      position: 'relative'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                      <span style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: 800, color: 'var(--color-teal-dark)', background: 'var(--color-teal-tint)', padding: '4px 10px', borderRadius: '6px' }}>
                        {step.stage}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)' }}>
                        {step.timeline}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '10px' }}>
                      {step.title}
                    </h4>

                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
                      {step.details}
                    </p>

                    <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-secondary)', marginBottom: '12px' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Payment Milestone</div>
                      <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--color-navy)' }}>{step.payment}</div>
                    </div>

                    <div style={{ fontSize: '11.5px', color: 'var(--color-teal-dark)', fontWeight: 600 }}>
                      ✓ {step.output}
                    </div>
                  </div>
                ))}
              </div>

              {/* 45-Day Move-In Guarantee Callout Box */}
              <div
                style={{
                  background: 'linear-gradient(135deg, rgba(43, 182, 176, 0.12) 0%, rgba(201, 166, 107, 0.15) 100%)',
                  border: '1.5px solid var(--color-teal)',
                  borderRadius: '20px',
                  padding: '36px 40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '24px',
                  boxShadow: 'var(--shadow-teal)'
                }}
              >
                <div style={{ maxWidth: '780px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-teal-dark)', fontWeight: 800, fontSize: '13px', textTransform: 'uppercase', marginBottom: '8px' }}>
                    <Shield size={18} />
                    LEGAL BACKING & FINANCIAL COMMITMENT
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', marginBottom: '8px' }}>
                    45-Day Move-In Guarantee or ₹2,500/Day Delay Penalty
                  </h4>
                  <p style={{ color: 'var(--text-body)', fontSize: '14.5px', lineHeight: 1.6 }}>
                    We treat your move-in date as sacred. If we exceed the promised handover schedule stated in your contract, we pay ₹2,500 per day of delay directly to you without excuses or loopholes.
                  </p>
                </div>

                <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 28px', whiteSpace: 'nowrap' }}>
                  Start Your 45-Day Project
                </button>
              </div>
            </div>
          )}

          {/* Team Leadership Section */}
          <div style={{ marginTop: '70px', paddingTop: '60px', borderTop: '1px solid var(--border-medium)' }}>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
              <span className="section-badge">LEADERSHIP & ACCOUNTABILITY</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--color-navy)' }}>
                Led by Seasoned Architects & Site Engineers
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '8px' }}>
                Every home is personally overseen by a senior design principal and a certified civil project lead.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '30px' }}>
              {TEAM_PROFILES.map((prof, idx) => (
                <div key={idx} className="card-luxury" style={{ padding: '30px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                  <img
                    src={prof.avatar}
                    alt={prof.name}
                    style={{ width: '90px', height: '90px', borderRadius: '16px', objectFit: 'cover', flexShrink: 0, border: '2px solid var(--color-teal)' }}
                  />
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>{prof.name}</h4>
                    <div style={{ fontSize: '13px', color: 'var(--color-teal-dark)', fontWeight: 700, marginTop: '2px' }}>{prof.role}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{prof.education} • {prof.experience}</div>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: '12px', lineHeight: 1.5 }}>
                      {prof.quote}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs Accordion */}
          <div style={{ marginTop: '70px', paddingTop: '60px', borderTop: '1px solid var(--border-medium)' }}>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
              <span className="section-badge">GOT QUESTIONS?</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--color-navy)' }}>
                Frequently Asked Questions About Our Offerings
              </h3>
            </div>

            <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {OFFERING_FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="card-luxury"
                  style={{ padding: '20px 24px', cursor: 'pointer' }}
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-navy)', paddingRight: '16px' }}>
                      {faq.q}
                    </h4>
                    <ChevronRight
                      size={18}
                      color="var(--color-teal)"
                      style={{
                        transform: openFaq === idx ? 'rotate(90deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                        flexShrink: 0
                      }}
                    />
                  </div>

                  {openFaq === idx && (
                    <p style={{ marginTop: '14px', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, borderTop: '1px solid var(--border-light)', paddingTop: '14px' }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default OfferingsPage;

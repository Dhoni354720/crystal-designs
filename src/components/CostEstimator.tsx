import React, { useState, useMemo } from 'react';
import { Calculator, ArrowRight, ArrowLeft, Check, Send, CheckCircle2 } from 'lucide-react';
import { BOQTier } from '../types';

export const CostEstimator: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [spaceType, setSpaceType] = useState<string>('3BHK Luxury Residence');
  const [carpetArea, setCarpetArea] = useState<number>(1850);
  const [possessionStatus, setPossessionStatus] = useState<string>('Ready to Move (Immediate)');
  const [finishTier, setFinishTier] = useState<BOQTier>('premium');
  
  const [scope, setScope] = useState({
    civilDemolition: true,
    customJoinery: true,
    mepRewiring: true,
    falseCeilingLighting: true,
    luxurySurfaces: true,
    smartAutomation: false,
  });

  const [contact, setContact] = useState({
    name: '',
    phone: '',
    city: 'Mumbai',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const calculatedEstimate = useMemo(() => {
    let baseRate = finishTier === 'executive' ? 1650 : finishTier === 'premium' ? 2450 : 3650;
    
    let scopeMultiplier = 0.55;
    if (scope.civilDemolition) scopeMultiplier += 0.08;
    if (scope.customJoinery) scopeMultiplier += 0.22;
    if (scope.mepRewiring) scopeMultiplier += 0.12;
    if (scope.falseCeilingLighting) scopeMultiplier += 0.10;
    if (scope.luxurySurfaces) scopeMultiplier += 0.12;
    if (scope.smartAutomation) scopeMultiplier += 0.08;

    const totalRate = Math.round(baseRate * scopeMultiplier);
    const lowEstimate = Math.round((carpetArea * totalRate * 0.95) / 100000) / 10;
    const highEstimate = Math.round((carpetArea * totalRate * 1.08) / 100000) / 10;

    let estimatedDays = 45;
    if (carpetArea > 2500) estimatedDays = 60;
    if (carpetArea > 4000) estimatedDays = 75;

    return {
      lowEstimate,
      highEstimate,
      ratePerSqFt: totalRate,
      estimatedDays,
      totalAvg: Math.round(carpetArea * totalRate),
    };
  }, [carpetArea, finishTier, scope]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.phone) return;
    setIsSubmitted(true);
  };

  return (
    <section id="estimator" style={{ padding: '80px 0', background: 'var(--bg-surface)', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="section-badge">
            <Calculator size={13} />
            <span>INSTANT PROJECT BUDGET QUALIFIER</span>
          </div>
          <h2 className="section-title">
            Interactive Cost & Scope Estimator
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Get an instant, data-backed turnkey contracting budget based on your carpet area, possession readiness, and certified finish tier.
          </p>
        </div>

        {/* Wizard Card Container */}
        <div
          className="glass-card"
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            background: 'rgba(9, 12, 18, 0.92)',
            border: '1px solid rgba(0, 210, 196, 0.25)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 210, 196, 0.08)',
            padding: '40px',
            position: 'relative',
          }}
        >
          {/* Step Progress Indicators */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '36px',
              position: 'relative',
            }}
          >
            {[
              { num: 1, label: 'Space Type' },
              { num: 2, label: 'Carpet Area' },
              { num: 3, label: 'Scope & Finish' },
              { num: 4, label: 'Get BOQ PDF' },
            ].map((s, idx) => (
              <div
                key={s.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background:
                      step >= s.num
                        ? 'linear-gradient(135deg, #00D2C4 0%, #D4AF37 100%)'
                        : 'rgba(255, 255, 255, 0.05)',
                    color: step >= s.num ? '#080B10' : 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '13px',
                    border: step === s.num ? '2px solid #FFF' : '1px solid var(--border-light)',
                    boxShadow: step >= s.num ? '0 0 15px rgba(0, 210, 196, 0.4)' : 'none',
                  }}
                >
                  {s.num}
                </div>
                <span
                  style={{
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    color: step >= s.num ? '#FFF' : 'var(--text-muted)',
                    fontWeight: step >= s.num ? 600 : 400,
                  }}
                  className="hidden-mobile-desc"
                >
                  {s.label}
                </span>
                {idx < 3 && (
                  <div
                    style={{
                      height: '2px',
                      width: '60px',
                      background: step > s.num ? 'var(--accent-cyan)' : 'var(--border-light)',
                      marginLeft: '8px',
                    }}
                    className="hidden-mobile-desc"
                  />
                )}
              </div>
            ))}
          </div>

          {!isSubmitted ? (
            <div>
              {/* STEP 1: Space Type & Possession */}
              {step === 1 && (
                <div>
                  <h3 style={{ fontSize: '22px', fontWeight: 600, color: '#FFF', marginBottom: '8px' }}>
                    Step 1: Select Space Configuration & Possession
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                    What type of property are you planning to execute?
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '28px' }}>
                    {[
                      '2BHK Luxury Apartment',
                      '3BHK Luxury Residence',
                      '4BHK / Penthouse Shell',
                      'Independent Villa',
                      'Corporate Office / Workspace',
                      'Complete Renovation Overhaul',
                    ].map((type) => (
                      <div
                        key={type}
                        onClick={() => setSpaceType(type)}
                        style={{
                          padding: '18px',
                          borderRadius: '12px',
                          border: '1px solid',
                          borderColor: spaceType === type ? 'var(--accent-cyan)' : 'var(--border-light)',
                          background: spaceType === type ? 'rgba(0, 210, 196, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          boxShadow: spaceType === type ? '0 0 15px rgba(0, 210, 196, 0.2)' : 'none',
                        }}
                      >
                        <div style={{ fontWeight: 600, fontSize: '14px', color: spaceType === type ? '#FFF' : 'var(--text-secondary)' }}>
                          {type}
                        </div>
                      </div>
                    ))}
                  </div>

                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    Possession Status:
                  </h4>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
                    {[
                      'Ready to Move (Immediate)',
                      'Under Construction (<3 Months)',
                      'Handover in 6+ Months',
                    ].map((status) => (
                      <button
                        key={status}
                        onClick={() => setPossessionStatus(status)}
                        style={{
                          padding: '10px 18px',
                          borderRadius: '8px',
                          border: '1px solid',
                          borderColor: possessionStatus === status ? 'var(--accent-cyan)' : 'var(--border-light)',
                          background: possessionStatus === status ? 'rgba(0, 210, 196, 0.15)' : 'transparent',
                          color: possessionStatus === status ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                          fontSize: '13px',
                          fontWeight: possessionStatus === status ? 700 : 500,
                          cursor: 'pointer',
                        }}
                      >
                        {status}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={() => setStep(2)} className="btn-primary" style={{ padding: '12px 28px' }}>
                      <span>Next: Carpet Area</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Carpet Area Slider */}
              {step === 2 && (
                <div>
                  <h3 style={{ fontSize: '22px', fontWeight: 600, color: '#FFF', marginBottom: '8px' }}>
                    Step 2: Define Usable Carpet Area
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                    Move the slider to match your property's net carpet area (sq.ft).
                  </p>

                  <div
                    style={{
                      background: 'rgba(9, 12, 18, 0.8)',
                      padding: '36px 28px',
                      borderRadius: '16px',
                      border: '1px solid rgba(0, 210, 196, 0.2)',
                      marginBottom: '32px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
                      ESTIMATED NET CARPET AREA
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '52px',
                        fontWeight: 800,
                        color: 'var(--accent-cyan)',
                        margin: '10px 0',
                        textShadow: '0 0 20px rgba(0, 210, 196, 0.3)',
                      }}
                    >
                      {carpetArea.toLocaleString()} <span style={{ fontSize: '22px', color: 'var(--text-secondary)' }}>sq.ft</span>
                    </div>

                    <input
                      type="range"
                      min="800"
                      max="6000"
                      step="50"
                      value={carpetArea}
                      onChange={(e) => setCarpetArea(Number(e.target.value))}
                      style={{
                        width: '100%',
                        maxWidth: '640px',
                        accentColor: 'var(--accent-cyan)',
                        height: '8px',
                        cursor: 'pointer',
                      }}
                    />

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        maxWidth: '640px',
                        margin: '10px auto 0',
                        fontSize: '11px',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span>800 sq.ft</span>
                      <span>3,000 sq.ft</span>
                      <span>6,000 sq.ft</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <button onClick={() => setStep(1)} className="btn-secondary">
                      <ArrowLeft size={16} />
                      <span>Back</span>
                    </button>
                    <button onClick={() => setStep(3)} className="btn-primary" style={{ padding: '12px 28px' }}>
                      <span>Next: Scope & Finish Tier</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Finish Tier & Scope Checklist */}
              {step === 3 && (
                <div>
                  <h3 style={{ fontSize: '22px', fontWeight: 600, color: '#FFF', marginBottom: '8px' }}>
                    Step 3: Specification Tier & Inclusions
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                    Choose your material finish grade and toggle contracting scope items.
                  </p>

                  {/* Tier Cards */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '28px' }}>
                    {[
                      {
                        id: 'executive',
                        title: 'Executive Standard',
                        subtitle: 'BWP Ply + Laminates + Hettich/Hafele hardware',
                        rate: '₹1,650/sq.ft',
                      },
                      {
                        id: 'premium',
                        title: 'Architectural Premium',
                        subtitle: 'Calibrated BWP + Veneer/PU + Flos Lighting Architecture',
                        rate: '₹2,450/sq.ft',
                      },
                      {
                        id: 'bespoke',
                        title: 'Ultra-Luxury Italian',
                        subtitle: 'Italian Calacatta + Senosan Acrylic + Smart Automation',
                        rate: '₹3,650/sq.ft',
                      },
                    ].map((t) => (
                      <div
                        key={t.id}
                        onClick={() => setFinishTier(t.id as BOQTier)}
                        style={{
                          padding: '20px',
                          borderRadius: '14px',
                          border: '1px solid',
                          borderColor: finishTier === t.id ? 'var(--accent-cyan)' : 'var(--border-light)',
                          background: finishTier === t.id ? 'rgba(0, 210, 196, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                          cursor: 'pointer',
                          boxShadow: finishTier === t.id ? '0 0 20px rgba(0, 210, 196, 0.2)' : 'none',
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: '16px', color: '#FFF' }}>{t.title}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px', minHeight: '34px' }}>
                          {t.subtitle}
                        </div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', color: 'var(--accent-cyan)', marginTop: '8px', fontWeight: 800 }}>
                          {t.rate}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Scope Checkboxes */}
                  <h4 style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '12px' }}>
                    INCLUDED CONTRACTING SERVICES:
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', marginBottom: '32px' }}>
                    {[
                      { key: 'civilDemolition', label: 'Civil Demolition & Wall Alterations' },
                      { key: 'customJoinery', label: 'In-House Factory Modular Joinery' },
                      { key: 'mepRewiring', label: 'Complete MEP, Wiring & Plumbing Overhaul' },
                      { key: 'falseCeilingLighting', label: 'Saint-Gobain False Ceiling & Linear Lighting' },
                      { key: 'luxurySurfaces', label: 'Italian Marble / Fluted Veneer Surfacing' },
                      { key: 'smartAutomation', label: 'Integrated Smart Home Automation' },
                    ].map((item) => {
                      const isChecked = scope[item.key as keyof typeof scope];
                      return (
                        <div
                          key={item.key}
                          onClick={() => setScope({ ...scope, [item.key]: !isChecked })}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            background: isChecked ? 'rgba(0, 210, 196, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                            border: '1px solid',
                            borderColor: isChecked ? 'rgba(0, 210, 196, 0.4)' : 'var(--border-light)',
                            cursor: 'pointer',
                            fontSize: '13px',
                            color: isChecked ? '#FFF' : 'var(--text-secondary)',
                          }}
                        >
                          <div
                            style={{
                              width: '18px',
                              height: '18px',
                              borderRadius: '4px',
                              background: isChecked ? 'var(--accent-cyan)' : 'transparent',
                              border: '1px solid',
                              borderColor: isChecked ? 'var(--accent-cyan)' : 'var(--text-muted)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {isChecked && <Check size={12} color="#080B10" strokeWidth={3} />}
                          </div>
                          <span>{item.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <button onClick={() => setStep(2)} className="btn-secondary">
                      <ArrowLeft size={16} />
                      <span>Back</span>
                    </button>
                    <button onClick={() => setStep(4)} className="btn-primary" style={{ padding: '12px 28px' }}>
                      <span>Next: Review & Download PDF</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Live Estimate Result & Lead Dispatch */}
              {step === 4 && (
                <div>
                  <h3 style={{ fontSize: '22px', fontWeight: 600, color: '#FFF', marginBottom: '8px' }}>
                    Step 4: Your Turnkey Estimate Breakdown
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                    Here is your calculated projection based on {carpetArea} sq.ft under {finishTier.toUpperCase()} tier.
                  </p>

                  {/* Calculated Investment Highlight */}
                  <div
                    style={{
                      background: 'rgba(0, 210, 196, 0.08)',
                      border: '1px solid rgba(0, 210, 196, 0.35)',
                      borderRadius: '16px',
                      padding: '28px 36px',
                      marginBottom: '28px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '20px',
                      boxShadow: '0 0 30px rgba(0, 210, 196, 0.1)',
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-cyan)', letterSpacing: '0.12em', fontWeight: 700 }}>
                        PROJECTED INVESTMENT BRACKET
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '36px', fontWeight: 800, color: '#FFF', marginTop: '4px' }}>
                        ₹{calculatedEstimate.lowEstimate}L - ₹{calculatedEstimate.highEstimate}L
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        Approx. ₹{calculatedEstimate.ratePerSqFt.toLocaleString('en-IN')}/sq.ft turnkey including all materials, labor & GST.
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                        GUARANTEED TIMELINE
                      </div>
                      <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--accent-gold)', marginTop: '4px' }}>
                        {calculatedEstimate.estimatedDays} Days Move-in
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--accent-cyan)' }}>
                        ₹2,500/day penalty clause backed
                      </div>
                    </div>
                  </div>

                  {/* Contact Input */}
                  <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                          Your Full Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Mehta"
                          value={contact.name}
                          onChange={(e) => setContact({ ...contact, name: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            background: '#090C12',
                            border: '1px solid rgba(0, 210, 196, 0.25)',
                            borderRadius: '8px',
                            color: '#FFF',
                            fontSize: '13px',
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                          WhatsApp / Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98200 XXXXX"
                          value={contact.phone}
                          onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            background: '#090C12',
                            border: '1px solid rgba(0, 210, 196, 0.25)',
                            borderRadius: '8px',
                            color: '#FFF',
                            fontSize: '13px',
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                          Project City / Location
                        </label>
                        <select
                          value={contact.city}
                          onChange={(e) => setContact({ ...contact, city: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            background: '#090C12',
                            border: '1px solid rgba(0, 210, 196, 0.25)',
                            borderRadius: '8px',
                            color: '#FFF',
                            fontSize: '13px',
                          }}
                        >
                          <option value="Mumbai">Mumbai & MMR</option>
                          <option value="Thane">Thane & Navi Mumbai</option>
                          <option value="Pune">Pune</option>
                          <option value="Alibaug">Alibaug / Coastal</option>
                          <option value="Other">Other Metro</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                      <button type="button" onClick={() => setStep(3)} className="btn-secondary">
                        <ArrowLeft size={16} />
                        <span>Back</span>
                      </button>

                      <button type="submit" className="btn-primary" style={{ padding: '15px 32px' }}>
                        <Send size={16} />
                        <span>Send Instant Estimate & BOQ to WhatsApp</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(0, 210, 196, 0.15)',
                  border: '1px solid var(--accent-cyan)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-cyan)',
                  margin: '0 auto 20px',
                  boxShadow: '0 0 25px rgba(0, 210, 196, 0.4)',
                }}
              >
                <CheckCircle2 size={36} />
              </div>

              <h3 style={{ fontSize: '26px', fontWeight: 600, color: '#FFF', marginBottom: '8px' }}>
                Estimate Dispatched to WhatsApp!
              </h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '540px', margin: '0 auto 24px', fontSize: '14px' }}>
                Thank you <b>{contact.name || 'Valued Client'}</b>. We have generated your preliminary scope checklist for <b>{spaceType} ({carpetArea} sq.ft)</b>.
                Our Senior Contracting Lead will connect with you on <b>{contact.phone}</b> within 15 minutes.
              </p>

              <div
                style={{
                  display: 'inline-block',
                  background: 'rgba(0, 210, 196, 0.08)',
                  border: '1px solid rgba(0, 210, 196, 0.3)',
                  padding: '16px 28px',
                  borderRadius: '12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  color: 'var(--accent-cyan)',
                }}
              >
                Estimate Ref: #CD-EST-{Math.floor(1000 + Math.random() * 9000)} • Projected: ₹{calculatedEstimate.lowEstimate}L - ₹{calculatedEstimate.highEstimate}L
              </div>

              <div style={{ marginTop: '32px' }}>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setStep(1);
                  }}
                  className="btn-secondary"
                >
                  Calculate Another Property
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

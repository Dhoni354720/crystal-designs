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
    const baseRate = finishTier === 'executive' ? 1650 : finishTier === 'premium' ? 2450 : 3650;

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
    <section id="estimator" style={{ padding: '88px 0', background: 'var(--bg-primary)', width: '100%' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="section-badge">
            <Calculator size={13} />
            <span>INSTANT PROJECT BUDGET QUALIFIER</span>
          </div>
          <h2 className="section-title">
            Interactive Cost & Scope Estimator
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Receive an instant, data-backed turnkey budget based on your carpet area, possession readiness, and certified finish tier.
          </p>
        </div>

        {/* Wizard Card Container */}
        <div
          className="card-luxury"
          style={{
            maxWidth: '1060px',
            margin: '0 auto',
            padding: '40px',
            borderTop: '3px solid var(--color-gold)',
          }}
        >
          {/* Step Progress Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '36px',
              paddingBottom: '24px',
              borderBottom: '1px solid var(--border-light)',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            {[
              { num: 1, label: 'Space Type' },
              { num: 2, label: 'Carpet Area' },
              { num: 3, label: 'Scope & Finish' },
              { num: 4, label: 'Get BOQ PDF' },
            ].map((s, idx) => {
              const active = step >= s.num;
              return (
                <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: active ? 'var(--gradient-teal)' : 'var(--bg-secondary)',
                      color: active ? '#FFFFFF' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '13px',
                      border: step === s.num ? '2px solid var(--color-gold)' : '1px solid var(--border-light)',
                      boxShadow: active ? 'var(--shadow-teal)' : 'none',
                    }}
                  >
                    {s.num}
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      fontFamily: 'var(--font-mono)',
                      color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontWeight: active ? 700 : 500,
                    }}
                    className="hidden-mobile-desc"
                  >
                    {s.label}
                  </span>
                  {idx < 3 && (
                    <div
                      style={{
                        height: '2px',
                        width: '48px',
                        background: step > s.num ? 'var(--color-teal)' : 'var(--border-light)',
                        marginLeft: '6px',
                      }}
                      className="hidden-mobile-desc"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {!isSubmitted ? (
            <div>
              {/* STEP 1 */}
              {step === 1 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                    Step 1: Select Space Configuration & Possession
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                    What type of property are you planning to design and execute?
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '28px' }}>
                    {[
                      '2BHK Luxury Apartment',
                      '3BHK Luxury Residence',
                      '4BHK / Penthouse Shell',
                      'Independent Villa',
                      'Corporate Office / Workspace',
                      'Complete Renovation Overhaul',
                    ].map((type) => {
                      const active = spaceType === type;
                      return (
                        <div
                          key={type}
                          onClick={() => setSpaceType(type)}
                          style={{
                            padding: '18px 20px',
                            borderRadius: '14px',
                            border: '1.5px solid',
                            borderColor: active ? 'var(--color-teal)' : 'var(--border-light)',
                            background: active ? 'var(--color-teal-tint)' : 'var(--bg-primary)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                          }}
                        >
                          <div style={{ fontWeight: 700, fontSize: '14px', color: active ? 'var(--color-teal-dark)' : 'var(--text-primary)' }}>
                            {type}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <h4 style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    POSSESSION STATUS
                  </h4>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '32px' }}>
                    {[
                      'Ready to Move (Immediate)',
                      'Under Construction (<3 Months)',
                      'Handover in 6+ Months',
                    ].map((status) => {
                      const active = possessionStatus === status;
                      return (
                        <button
                          key={status}
                          onClick={() => setPossessionStatus(status)}
                          style={{
                            padding: '10px 18px',
                            borderRadius: '9999px',
                            border: '1px solid',
                            borderColor: active ? 'var(--color-teal)' : 'var(--border-medium)',
                            background: active ? 'var(--color-teal)' : 'var(--bg-primary)',
                            color: active ? '#FFFFFF' : 'var(--text-body)',
                            fontSize: '13px',
                            fontWeight: active ? 700 : 500,
                            cursor: 'pointer',
                          }}
                        >
                          {status}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={() => setStep(2)} className="btn-primary" style={{ padding: '13px 28px' }}>
                      <span>Next: Carpet Area</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                    Step 2: Define Usable Carpet Area
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '28px' }}>
                    Adjust the slider to match your property's net carpet area (sq.ft).
                  </p>

                  <div
                    style={{
                      background: 'var(--bg-secondary)',
                      padding: '38px 28px',
                      borderRadius: '18px',
                      border: '1px solid var(--border-light)',
                      marginBottom: '32px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
                      ESTIMATED NET CARPET AREA
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '56px',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        margin: '8px 0 16px',
                        lineHeight: 1,
                      }}
                    >
                      {carpetArea.toLocaleString()}{' '}
                      <span style={{ fontSize: '22px', color: 'var(--color-teal-dark)', fontFamily: 'var(--font-mono)' }}>sq.ft</span>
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
                        accentColor: 'var(--color-teal)',
                        height: '8px',
                        cursor: 'pointer',
                      }}
                    />

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        maxWidth: '640px',
                        margin: '12px auto 0',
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
                    <button onClick={() => setStep(3)} className="btn-primary" style={{ padding: '13px 28px' }}>
                      <span>Next: Scope & Finish Tier</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                    Step 3: Specification Tier & Inclusions
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                    Choose your material finish grade and toggle turnkey contracting scope items.
                  </p>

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
                        subtitle: 'Calibrated BWP + Veneer/PU + Linear Lighting',
                        rate: '₹2,450/sq.ft',
                      },
                      {
                        id: 'bespoke',
                        title: 'Ultra-Luxury Italian',
                        subtitle: 'Italian Calacatta + Senosan Acrylic + Automation',
                        rate: '₹3,650/sq.ft',
                      },
                    ].map((t) => {
                      const active = finishTier === t.id;
                      return (
                        <div
                          key={t.id}
                          onClick={() => setFinishTier(t.id as BOQTier)}
                          style={{
                            padding: '22px',
                            borderRadius: '16px',
                            border: '1.5px solid',
                            borderColor: active ? 'var(--color-teal)' : 'var(--border-light)',
                            background: active ? 'var(--color-teal-tint)' : 'var(--bg-primary)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                          }}
                        >
                          <div style={{ fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)' }}>{t.title}</div>
                          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '5px', minHeight: '36px', lineHeight: 1.45 }}>
                            {t.subtitle}
                          </div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', color: 'var(--color-teal-dark)', marginTop: '10px', fontWeight: 800 }}>
                            {t.rate}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <h4 style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '12px', fontWeight: 700, letterSpacing: '0.1em' }}>
                    INCLUDED CONTRACTING SERVICES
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
                            padding: '13px 16px',
                            borderRadius: '10px',
                            background: isChecked ? 'var(--color-teal-tint)' : 'var(--bg-primary)',
                            border: '1px solid',
                            borderColor: isChecked ? 'var(--border-teal)' : 'var(--border-light)',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: isChecked ? 600 : 500,
                            color: isChecked ? 'var(--text-primary)' : 'var(--text-secondary)',
                          }}
                        >
                          <div
                            style={{
                              width: '18px',
                              height: '18px',
                              borderRadius: '5px',
                              background: isChecked ? 'var(--color-teal)' : 'var(--bg-surface)',
                              border: '1px solid',
                              borderColor: isChecked ? 'var(--color-teal)' : 'var(--border-medium)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {isChecked && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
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
                    <button onClick={() => setStep(4)} className="btn-primary" style={{ padding: '13px 28px' }}>
                      <span>Next: Review & Get BOQ</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                    Step 4: Your Turnkey Estimate Breakdown
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                    Calculated projection for {carpetArea.toLocaleString()} sq.ft under {finishTier.toUpperCase()} specification tier.
                  </p>

                  {/* Deep Navy Investment Summary Plaque */}
                  <div
                    style={{
                      background: '#0B1F3A',
                      color: '#FAF7F2',
                      border: '1px solid rgba(201, 166, 107, 0.45)',
                      borderRadius: '18px',
                      padding: '28px 32px',
                      marginBottom: '28px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '20px',
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#48D1CB', letterSpacing: '0.14em', fontWeight: 700 }}>
                        PROJECTED INVESTMENT BRACKET
                      </div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '42px', fontWeight: 600, color: '#FAF7F2', marginTop: '4px', lineHeight: 1.05 }}>
                        ₹{calculatedEstimate.lowEstimate}L – ₹{calculatedEstimate.highEstimate}L
                      </div>
                      <div style={{ fontSize: '13px', color: 'rgba(250, 247, 242, 0.78)', marginTop: '6px' }}>
                        Approx. ₹{calculatedEstimate.ratePerSqFt.toLocaleString('en-IN')}/sq.ft turnkey including materials, labor & GST.
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'rgba(250, 247, 242, 0.65)', letterSpacing: '0.1em' }}>
                        GUARANTEED TIMELINE
                      </div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 600, color: 'var(--color-gold-light)', marginTop: '4px' }}>
                        {calculatedEstimate.estimatedDays} Days Move-in
                      </div>
                      <div style={{ fontSize: '12px', color: '#48D1CB', marginTop: '2px' }}>
                        ₹2,500/day penalty clause backed
                      </div>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                          Your Full Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Mehta"
                          value={contact.name}
                          onChange={(e) => setContact({ ...contact, name: e.target.value })}
                          className="input-luxury"
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                          WhatsApp / Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98200 XXXXX"
                          value={contact.phone}
                          onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                          className="input-luxury"
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                          Project City / Location
                        </label>
                        <select
                          value={contact.city}
                          onChange={(e) => setContact({ ...contact, city: e.target.value })}
                          className="input-luxury"
                        >
                          <option value="Mumbai">Mumbai & MMR</option>
                          <option value="Thane">Thane & Navi Mumbai</option>
                          <option value="Pune">Pune</option>
                          <option value="Bengaluru">Bengaluru</option>
                          <option value="Delhi NCR">Delhi NCR</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Other">Other Metro</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                      <button type="button" onClick={() => setStep(3)} className="btn-secondary">
                        <ArrowLeft size={16} />
                        <span>Back</span>
                      </button>

                      <button type="submit" className="btn-primary" style={{ padding: '14px 30px' }}>
                        <Send size={15} />
                        <span>Send Instant Estimate & BOQ to WhatsApp</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '36px 20px' }}>
              <div
                style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  background: 'var(--color-teal-tint)',
                  border: '1.5px solid var(--color-teal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-teal-dark)',
                  margin: '0 auto 20px',
                }}
              >
                <CheckCircle2 size={34} />
              </div>

              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '30px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>
                Estimate Dispatched to WhatsApp!
              </h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto 24px', fontSize: '14px', lineHeight: 1.65 }}>
                Thank you <b>{contact.name || 'Valued Client'}</b>. We generated your preliminary scope checklist for <b>{spaceType} ({carpetArea} sq.ft)</b>. Our Senior Contracting Lead will reach out on <b>{contact.phone}</b> within 15 minutes.
              </p>

              <div
                style={{
                  display: 'inline-block',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-gold)',
                  padding: '14px 26px',
                  borderRadius: '12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                }}
              >
                Estimate Ref: #CD-EST-{Math.floor(1000 + Math.random() * 9000)} • Projected: ₹{calculatedEstimate.lowEstimate}L – ₹{calculatedEstimate.highEstimate}L
              </div>

              <div style={{ marginTop: '28px' }}>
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

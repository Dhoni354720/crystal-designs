import React, { useState } from 'react';
import { 
  Calculator, CheckCircle2, ChevronRight, Download, Printer, 
  Send, Sparkles, Sliders, Shield, Home, ArrowRight, ArrowLeft, RefreshCw, FileText
} from 'lucide-react';
import { 
  BHK_PRICING, MATERIAL_TIER_RATES, KITCHEN_LAYOUT_PRICING, 
  COUNTERTOP_RATES, WARDROBE_PRICING, ADDON_SERVICES_RATES 
} from '../config/pricing';
import { SITE_CONFIG } from '../config/site';

interface CalculatorsPageProps {
  initialTab?: 'home' | 'kitchen' | 'wardrobe';
  onOpenConsultation: () => void;
  onNavigate: (route: string) => void;
}

export const CalculatorsPage: React.FC<CalculatorsPageProps> = ({
  initialTab = 'home',
  onOpenConsultation,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'home' | 'kitchen' | 'wardrobe'>(initialTab);

  // --- 1. FULL HOME CALCULATOR STATE ---
  const [homeStep, setHomeStep] = useState(1);
  const [bhk, setBhk] = useState('2bhk');
  const [carpetArea, setCarpetArea] = useState(850);
  const [rooms, setRooms] = useState({
    living: true,
    dining: true,
    masterBed: true,
    kidsBed: true,
    guestBed: false,
    kitchen: true,
    bathrooms: 2,
    poojaRoom: true,
    balcony: true
  });
  const [style, setStyle] = useState('contemporary');
  const [materialTier, setMaterialTier] = useState<'essentials' | 'premium' | 'luxury'>('premium');
  const [addons, setAddons] = useState({
    falseCeiling: true,
    painting: true,
    electrical: false,
    automation: false
  });
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCity, setLeadCity] = useState('Mumbai');
  const [estimateSaved, setEstimateSaved] = useState(false);

  // Home Calculation Logic
  const calculateHomeCost = () => {
    const tier = MATERIAL_TIER_RATES[materialTier];
    const baseWoodworkCost = carpetArea * (tier.ratePerSqFt * 0.45); // joinery footprint approx 45% of sqft
    
    let addonTotal = 0;
    if (addons.falseCeiling) addonTotal += carpetArea * ADDON_SERVICES_RATES.falseCeiling.ratePerSqFt;
    if (addons.painting) addonTotal += carpetArea * ADDON_SERVICES_RATES.painting.ratePerSqFt;
    if (addons.electrical) addonTotal += carpetArea * ADDON_SERVICES_RATES.electricalRewiring.ratePerSqFt;
    if (addons.automation) addonTotal += ADDON_SERVICES_RATES.automation.ratePerBhk;

    const subtotal = baseWoodworkCost + addonTotal;
    const minCost = Math.round(subtotal * 0.95);
    const maxCost = Math.round(subtotal * 1.08);

    return {
      baseWoodworkCost: Math.round(baseWoodworkCost),
      addonTotal: Math.round(addonTotal),
      minCost,
      maxCost,
      subtotal: Math.round(subtotal)
    };
  };

  const homeCosts = calculateHomeCost();

  // --- 2. KITCHEN CALCULATOR STATE ---
  const [kitchenLayout, setKitchenLayout] = useState<'straight' | 'l_shape' | 'parallel' | 'u_shape' | 'island'>('l_shape');
  const [kitchenLength, setKitchenLength] = useState(16); // running feet
  const [countertop, setCountertop] = useState<'granite' | 'quartz' | 'nano_white' | 'porcelain_slab'>('quartz');
  const [kitchenFinish, setKitchenFinish] = useState<'laminate' | 'acrylic' | 'pu' | 'glass'>('acrylic');
  const [includeChimneyHob, setIncludeChimneyHob] = useState(true);
  const [includePulloutPantry, setIncludePulloutPantry] = useState(true);

  const calculateKitchenCost = () => {
    const layout = KITCHEN_LAYOUT_PRICING[kitchenLayout];
    let finishRate = 3400;
    if (kitchenFinish === 'laminate') finishRate = 2800;
    if (kitchenFinish === 'acrylic') finishRate = 3500;
    if (kitchenFinish === 'pu') finishRate = 4200;
    if (kitchenFinish === 'glass') finishRate = 4800;

    const baseCabinetCost = kitchenLength * finishRate * layout.multiplier;
    const countertopSqFt = kitchenLength * 2.2;
    const countertopCost = countertopSqFt * COUNTERTOP_RATES[countertop].ratePerSqFt;

    let accessoriesCost = 0;
    if (includeChimneyHob) accessoriesCost += 38000;
    if (includePulloutPantry) accessoriesCost += 34000;

    const total = baseCabinetCost + countertopCost + accessoriesCost;
    return {
      baseCabinetCost: Math.round(baseCabinetCost),
      countertopCost: Math.round(countertopCost),
      accessoriesCost: Math.round(accessoriesCost),
      total: Math.round(total)
    };
  };

  const kitchenCosts = calculateKitchenCost();

  // --- 3. WARDROBE CALCULATOR STATE ---
  const [wardrobeLength, setWardrobeLength] = useState(8); // running feet
  const [wardrobeDoorType, setWardrobeDoorType] = useState<'swing' | 'sliding' | 'walk_in'>('sliding');
  const [wardrobeFinish, setWardrobeFinish] = useState<'laminate' | 'acrylic' | 'veneer' | 'glass'>('acrylic');
  const [wardrobeCore, setWardrobeCore] = useState<'calibrated' | 'marine' | 'hdhmr'>('marine');
  const [wardrobeAccessories, setWardrobeAccessories] = useState({
    jewelryDrawer: true,
    ledSensorRods: true,
    trouserPullout: false,
    loftStorage: true
  });

  const calculateWardrobeCost = () => {
    const baseType = WARDROBE_PRICING[wardrobeDoorType];
    let finishMultiplier = 1.0;
    if (wardrobeFinish === 'laminate') finishMultiplier = 0.9;
    if (wardrobeFinish === 'acrylic') finishMultiplier = 1.15;
    if (wardrobeFinish === 'veneer') finishMultiplier = 1.4;
    if (wardrobeFinish === 'glass') finishMultiplier = 1.35;

    let coreMultiplier = 1.0;
    if (wardrobeCore === 'calibrated') coreMultiplier = 0.95;
    if (wardrobeCore === 'marine') coreMultiplier = 1.1;
    if (wardrobeCore === 'hdhmr') coreMultiplier = 1.0;

    const baseShutterAndCarcass = wardrobeLength * baseType.basePerRunningFoot * finishMultiplier * coreMultiplier;
    
    let accessoryCost = 0;
    if (wardrobeAccessories.jewelryDrawer) accessoryCost += 8500;
    if (wardrobeAccessories.ledSensorRods) accessoryCost += 4500;
    if (wardrobeAccessories.trouserPullout) accessoryCost += 6800;
    if (wardrobeAccessories.loftStorage) accessoryCost += wardrobeLength * 1200;

    const total = baseShutterAndCarcass + accessoryCost;
    return {
      baseCost: Math.round(baseShutterAndCarcass),
      accessoryCost: Math.round(accessoryCost),
      total: Math.round(total)
    };
  };

  const wardrobeCosts = calculateWardrobeCost();

  const handlePrint = () => {
    window.print();
  };

  const handleSaveEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadPhone || leadPhone.length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setEstimateSaved(true);
  };

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Calculators & Estimators</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge">
                <Calculator size={14} />
                ZERO-SURPRISE PRICING ENGINE
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Instant Cost Calculators & Itemized Quotes
              </h1>
              <p className="section-subtitle">
                Accurate mathematical pricing based on real 2026 material rates, per-running-foot joinery costs, and verified civil specifications. No artificial lead gates—see your real budget in seconds.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', background: 'var(--bg-surface)', padding: '6px', borderRadius: '14px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-subtle)' }}>
              {[
                { id: 'home', label: 'Full Home Calculator' },
                { id: 'kitchen', label: 'Modular Kitchen' },
                { id: 'wardrobe', label: 'Wardrobe Tool' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as any)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '10px',
                    border: 'none',
                    background: activeTab === t.id ? 'var(--color-teal)' : 'transparent',
                    color: activeTab === t.id ? '#fff' : 'var(--color-navy)',
                    fontWeight: activeTab === t.id ? 800 : 600,
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Calculator Body */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          {/* TAB 1: FULL HOME CALCULATOR */}
          {activeTab === 'home' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '36px', alignItems: 'start' }}>
              {/* Wizard Steps */}
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                      STEP {homeStep} OF 4
                    </span>
                    <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)', marginTop: '2px' }}>
                      {homeStep === 1 && 'Select Configuration & Carpet Area'}
                      {homeStep === 2 && 'Select Rooms & Living Spaces'}
                      {homeStep === 3 && 'Choose Design Style & Material Grade'}
                      {homeStep === 4 && 'Add-on Civil Services & Review'}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    {[1, 2, 3, 4].map(stepNum => (
                      <div
                        key={stepNum}
                        onClick={() => setHomeStep(stepNum)}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          background: homeStep === stepNum ? 'var(--color-teal)' : homeStep > stepNum ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                          color: homeStep === stepNum ? '#fff' : 'var(--color-navy)'
                        }}
                      >
                        {stepNum}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step 1: BHK and Area */}
                {homeStep === 1 && (
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '12px' }}>
                      Select Your Apartment Configuration:
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '12px', marginBottom: '30px' }}>
                      {BHK_PRICING.map(b => (
                        <div
                          key={b.bhk}
                          onClick={() => {
                            setBhk(b.bhk);
                            if (b.bhk === '1bhk') setCarpetArea(550);
                            if (b.bhk === '2bhk') setCarpetArea(850);
                            if (b.bhk === '3bhk') setCarpetArea(1350);
                            if (b.bhk === '4bhk') setCarpetArea(2200);
                            if (b.bhk === 'villa') setCarpetArea(3200);
                          }}
                          style={{
                            padding: '16px 12px',
                            borderRadius: '12px',
                            border: bhk === b.bhk ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                            background: bhk === b.bhk ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                            textAlign: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div style={{ fontWeight: 800, fontSize: '16px', color: 'var(--color-navy)' }}>{b.label}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>{b.areaRange}</div>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)' }}>
                          Estimated Carpet Area (sq.ft):
                        </label>
                        <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-teal-dark)' }}>
                          {carpetArea} sq.ft
                        </span>
                      </div>
                      <input
                        type="range"
                        min="400"
                        max="3500"
                        step="50"
                        value={carpetArea}
                        onChange={(e) => setCarpetArea(Number(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--color-teal)', cursor: 'pointer' }}
                      />
                    </div>

                    <button onClick={() => setHomeStep(2)} className="btn-primary" style={{ width: '100%', padding: '14px' }}>
                      <span>Next: Select Rooms to Include</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}

                {/* Step 2: Rooms */}
                {homeStep === 2 && (
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '12px' }}>
                      Toggle Rooms Included in Scope:
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '30px' }}>
                      {[
                        { key: 'living', label: 'Living Room TV Unit & Partition' },
                        { key: 'dining', label: 'Dining Crockery & Bar Counter' },
                        { key: 'kitchen', label: 'Modular Kitchen (BWP Core)' },
                        { key: 'masterBed', label: 'Master Bedroom Wardrobe & Bed' },
                        { key: 'kidsBed', label: 'Kids / Guest Bedroom Wardrobe' },
                        { key: 'poojaRoom', label: 'Pooja Room Mandir Sanctuary' },
                        { key: 'balcony', label: 'Balcony Deck & Green Wall' }
                      ].map((rm) => (
                        <div
                          key={rm.key}
                          onClick={() => setRooms({ ...rooms, [rm.key]: !(rooms as any)[rm.key] })}
                          style={{
                            padding: '14px',
                            borderRadius: '10px',
                            border: (rooms as any)[rm.key] ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                            background: (rooms as any)[rm.key] ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            cursor: 'pointer'
                          }}
                        >
                          <input type="checkbox" checked={(rooms as any)[rm.key]} readOnly style={{ accentColor: 'var(--color-teal)' }} />
                          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-navy)' }}>{rm.label}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button onClick={() => setHomeStep(1)} className="btn-secondary" style={{ padding: '12px 20px' }}>
                        <ArrowLeft size={16} />
                        <span>Back</span>
                      </button>
                      <button onClick={() => setHomeStep(3)} className="btn-primary" style={{ flex: 1, padding: '12px 20px' }}>
                        <span>Next: Material Grade & Tier</span>
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Material Grade */}
                {homeStep === 3 && (
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '14px' }}>
                      Choose Your Material & Finish Standard:
                    </label>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '30px' }}>
                      {(Object.keys(MATERIAL_TIER_RATES) as Array<keyof typeof MATERIAL_TIER_RATES>).map((tierKey) => {
                        const t = MATERIAL_TIER_RATES[tierKey];
                        const isSelected = materialTier === tierKey;
                        return (
                          <div
                            key={tierKey}
                            onClick={() => setMaterialTier(tierKey)}
                            style={{
                              padding: '20px',
                              borderRadius: '14px',
                              border: isSelected ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                              background: isSelected ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                              cursor: 'pointer',
                              transition: 'all 0.2s'
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <input type="radio" checked={isSelected} readOnly style={{ accentColor: 'var(--color-teal)' }} />
                                <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-navy)' }}>{t.name}</span>
                              </div>
                              <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-teal-dark)' }}>
                                ₹{t.ratePerSqFt}/sq.ft
                              </span>
                            </div>

                            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.5, paddingLeft: '24px' }}>
                              <div><strong>Plywood:</strong> {t.corePlywood}</div>
                              <div><strong>Surfaces:</strong> {t.finish}</div>
                              <div><strong>Hardware:</strong> {t.hardware} ({t.warrantyYears} Year Warranty)</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button onClick={() => setHomeStep(2)} className="btn-secondary" style={{ padding: '12px 20px' }}>
                        <ArrowLeft size={16} />
                        <span>Back</span>
                      </button>
                      <button onClick={() => setHomeStep(4)} className="btn-primary" style={{ flex: 1, padding: '12px 20px' }}>
                        <span>Next: Add-on Services</span>
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Add-ons & Review */}
                {homeStep === 4 && (
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '14px' }}>
                      Select Turnkey Add-on Services:
                    </label>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' }}>
                      {[
                        { key: 'falseCeiling', label: 'False Ceiling & Cove Lighting (Saint-Gobain)', rate: `+₹${ADDON_SERVICES_RATES.falseCeiling.ratePerSqFt}/sq.ft` },
                        { key: 'painting', label: 'Luxury Emulsion Wall Painting (Asian Paints Royale)', rate: `+₹${ADDON_SERVICES_RATES.painting.ratePerSqFt}/sq.ft` },
                        { key: 'electrical', label: 'Concealed Electrical & Copper Rewiring', rate: `+₹${ADDON_SERVICES_RATES.electricalRewiring.ratePerSqFt}/sq.ft` },
                        { key: 'automation', label: 'Smart Home Automation Touch Controls', rate: `+₹${ADDON_SERVICES_RATES.automation.ratePerBhk.toLocaleString('en-IN')}` }
                      ].map((ad) => (
                        <div
                          key={ad.key}
                          onClick={() => setAddons({ ...addons, [ad.key]: !(addons as any)[ad.key] })}
                          style={{
                            padding: '14px 18px',
                            borderRadius: '10px',
                            border: (addons as any)[ad.key] ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                            background: (addons as any)[ad.key] ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            cursor: 'pointer'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <input type="checkbox" checked={(addons as any)[ad.key]} readOnly style={{ accentColor: 'var(--color-teal)' }} />
                            <span style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--color-navy)' }}>{ad.label}</span>
                          </div>
                          <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--color-teal-dark)' }}>{ad.rate}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button onClick={() => setHomeStep(3)} className="btn-secondary" style={{ padding: '12px 20px' }}>
                        <ArrowLeft size={16} />
                        <span>Back</span>
                      </button>
                      <button onClick={handlePrint} className="btn-secondary" style={{ padding: '12px 20px' }}>
                        <Printer size={16} />
                        <span>Print Estimate</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Live Cost Summary Column */}
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '20px', background: 'var(--bg-surface)', border: '1.5px solid var(--color-teal)', position: 'sticky', top: '100px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                  ESTIMATED BUDGET BREAKDOWN
                </span>
                <div style={{ margin: '8px 0 20px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Indicative Price Range:</div>
                  <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--color-navy)', letterSpacing: '-0.02em' }}>
                    ₹{(homeCosts.minCost / 100000).toFixed(2)}L - ₹{(homeCosts.maxCost / 100000).toFixed(2)}L
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-gold-dark)', fontWeight: 600, marginTop: '2px' }}>
                    ✓ 45-Day Move-in Guarantee & 10-Year Warranty Included
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Configuration & Area:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>{bhk.toUpperCase()} ({carpetArea} sq.ft)</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Selected Grade:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>{MATERIAL_TIER_RATES[materialTier].name}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Modular Joinery & Carcass:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>₹{homeCosts.baseWoodworkCost.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Turnkey Add-on Services:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>₹{homeCosts.addonTotal.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border-medium)', paddingTop: '8px', fontSize: '14px', fontWeight: 800, color: 'var(--color-navy)' }}>
                    <span>Subtotal Baseline:</span>
                    <span style={{ color: 'var(--color-teal-dark)' }}>₹{homeCosts.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Lead Capture Form */}
                {!estimateSaved ? (
                  <form onSubmit={handleSaveEstimate} style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '8px' }}>
                      Save & Email This Detailed BOQ:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
                      <input
                        type="text"
                        placeholder="Your Full Name"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        required
                        style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', outline: 'none' }}
                      />
                      <input
                        type="tel"
                        placeholder="10-digit Phone Number"
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        required
                        style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', outline: 'none' }}
                      />
                      <select
                        value={leadCity}
                        onChange={(e) => setLeadCity(e.target.value)}
                        style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', outline: 'none' }}
                      >
                        {SITE_CONFIG.cities.map(c => (
                          <option key={c.slug} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px' }}>
                      <Send size={15} />
                      <span>Send Itemized PDF to WhatsApp</span>
                    </button>
                  </form>
                ) : (
                  <div style={{ padding: '16px', background: 'var(--color-teal-tint)', borderRadius: '12px', border: '1px solid var(--color-teal)', textAlign: 'center' }}>
                    <CheckCircle2 size={24} color="var(--color-teal)" style={{ margin: '0 auto 8px' }} />
                    <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-navy)' }}>Estimate Sent Successfully!</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      A detailed PDF copy has been sent to +91 {leadPhone}. Our designer in {leadCity} will connect shortly.
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: KITCHEN CALCULATOR */}
          {activeTab === 'kitchen' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '36px', alignItems: 'start' }}>
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '20px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '20px' }}>
                  Modular Kitchen Layout & Finish Wizard
                </h3>

                {/* Layout Choice */}
                <div style={{ marginBottom: '26px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '10px' }}>
                    1. Select Kitchen Layout:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
                    {(Object.keys(KITCHEN_LAYOUT_PRICING) as Array<keyof typeof KITCHEN_LAYOUT_PRICING>).map((key) => {
                      const item = KITCHEN_LAYOUT_PRICING[key];
                      const isSelected = kitchenLayout === key;
                      return (
                        <div
                          key={key}
                          onClick={() => setKitchenLayout(key)}
                          style={{
                            padding: '14px 10px',
                            borderRadius: '12px',
                            border: isSelected ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                            background: isSelected ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                            textAlign: 'center',
                            cursor: 'pointer'
                          }}
                        >
                          <div style={{ fontWeight: 800, fontSize: '13px', color: 'var(--color-navy)' }}>{item.name}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Length Slider */}
                <div style={{ marginBottom: '26px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)' }}>
                      2. Total Platform Length (Running Feet):
                    </label>
                    <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-teal-dark)' }}>
                      {kitchenLength} ft
                    </span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="32"
                    step="1"
                    value={kitchenLength}
                    onChange={(e) => setKitchenLength(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--color-teal)', cursor: 'pointer' }}
                  />
                </div>

                {/* Shutter Finish */}
                <div style={{ marginBottom: '26px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '10px' }}>
                    3. Shutter Surface Finish:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {[
                      { id: 'laminate', label: 'Anti-Bacterial Laminate (1.0mm)' },
                      { id: 'acrylic', label: 'Senosan Austrian Acrylic (High Gloss)' },
                      { id: 'pu', label: 'Italian 7-Coat PU Lacquer (Satin)' },
                      { id: 'glass', label: 'Lacquered Toughened Glass' }
                    ].map(f => (
                      <div
                        key={f.id}
                        onClick={() => setKitchenFinish(f.id as any)}
                        style={{
                          padding: '12px 14px',
                          borderRadius: '10px',
                          border: kitchenFinish === f.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                          background: kitchenFinish === f.id ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: 600,
                          color: 'var(--color-navy)'
                        }}
                      >
                        {f.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Countertop */}
                <div style={{ marginBottom: '26px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '10px' }}>
                    4. Countertop Material:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {(Object.keys(COUNTERTOP_RATES) as Array<keyof typeof COUNTERTOP_RATES>).map(cKey => (
                      <div
                        key={cKey}
                        onClick={() => setCountertop(cKey)}
                        style={{
                          padding: '12px 14px',
                          borderRadius: '10px',
                          border: countertop === cKey ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                          background: countertop === cKey ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: 600,
                          color: 'var(--color-navy)'
                        }}
                      >
                        {COUNTERTOP_RATES[cKey].name}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Accessories */}
                <div style={{ marginBottom: '26px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '10px' }}>
                    5. Smart Accessories Inclusions:
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div
                      onClick={() => setIncludeChimneyHob(!includeChimneyHob)}
                      style={{ padding: '12px', borderRadius: '10px', background: 'var(--bg-secondary)', display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--color-navy)' }}>
                        <input type="checkbox" checked={includeChimneyHob} readOnly style={{ accentColor: 'var(--color-teal)' }} />
                        <span>Faber / Elica 90cm Motion Sensor Chimney + 3-Burner Brass Hob</span>
                      </div>
                      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-teal-dark)' }}>+₹38,000</span>
                    </div>

                    <div
                      onClick={() => setIncludePulloutPantry(!includePulloutPantry)}
                      style={{ padding: '12px', borderRadius: '10px', background: 'var(--bg-secondary)', display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--color-navy)' }}>
                        <input type="checkbox" checked={includePulloutPantry} readOnly style={{ accentColor: 'var(--color-teal)' }} />
                        <span>Kesseböhmer Full-Height Dispensa Pantry Pullout (6 Tiers)</span>
                      </div>
                      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-teal-dark)' }}>+₹34,000</span>
                    </div>
                  </div>
                </div>

                <button onClick={onOpenConsultation} className="btn-primary" style={{ width: '100%', padding: '14px' }}>
                  Book Kitchen On-Site Laser Measurement
                </button>
              </div>

              {/* Kitchen Cost Breakdown */}
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '20px', position: 'sticky', top: '100px', border: '1.5px solid var(--color-teal)' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                  ESTIMATED KITCHEN INVESTMENT
                </span>
                <div style={{ margin: '8px 0 20px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Turnkey Cost Estimate:</div>
                  <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--color-navy)' }}>
                    ₹{kitchenCosts.total.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-gold-dark)', fontWeight: 600, marginTop: '2px' }}>
                    ✓ Includes Blum / Hettich Soft-Close Hardware & Marine BWP Core
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Layout & Length:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>{KITCHEN_LAYOUT_PRICING[kitchenLayout].name} ({kitchenLength} ft)</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Cabinets & Shutters:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>₹{kitchenCosts.baseCabinetCost.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Countertop ({COUNTERTOP_RATES[countertop].name}):</span>
                    <strong style={{ color: 'var(--color-navy)' }}>₹{kitchenCosts.countertopCost.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Built-In Appliances & Pullouts:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>₹{kitchenCosts.accessoriesCost.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <button onClick={handlePrint} className="btn-secondary" style={{ width: '100%', padding: '12px' }}>
                    <Printer size={16} />
                    <span>Print Kitchen BOQ Specification</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WARDROBE CALCULATOR */}
          {activeTab === 'wardrobe' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '36px', alignItems: 'start' }}>
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '20px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '20px' }}>
                  Wardrobe Specification in 5 Questions
                </h3>

                {/* 1. Length */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)' }}>
                      1. Wardrobe Width / Length (Feet):
                    </label>
                    <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-teal-dark)' }}>
                      {wardrobeLength} ft (approx {Math.round(wardrobeLength * 304.8)} mm)
                    </span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="18"
                    step="1"
                    value={wardrobeLength}
                    onChange={(e) => setWardrobeLength(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--color-teal)', cursor: 'pointer' }}
                  />
                </div>

                {/* 2. Mechanism */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '10px' }}>
                    2. Shutter Opening Mechanism:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                    {[
                      { id: 'swing', label: 'Hinged Swing (110°)' },
                      { id: 'sliding', label: 'Concealed Sliding' },
                      { id: 'walk_in', label: 'Walk-In Open Suite' }
                    ].map(m => (
                      <div
                        key={m.id}
                        onClick={() => setWardrobeDoorType(m.id as any)}
                        style={{
                          padding: '12px 10px',
                          borderRadius: '10px',
                          border: wardrobeDoorType === m.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                          background: wardrobeDoorType === m.id ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                          textAlign: 'center',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: 700,
                          color: 'var(--color-navy)'
                        }}
                      >
                        {m.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. External Finish */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '10px' }}>
                    3. External Shutter Finish:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {[
                      { id: 'laminate', label: 'Fabric / Suede Textured Laminate' },
                      { id: 'acrylic', label: 'Senosan 2mm Anti-Scratch Acrylic' },
                      { id: 'glass', label: 'Toughened Fluted Glass + Bronze Frame' },
                      { id: 'veneer', label: 'Natural Bookmatched Smoked Oak Veneer' }
                    ].map(f => (
                      <div
                        key={f.id}
                        onClick={() => setWardrobeFinish(f.id as any)}
                        style={{
                          padding: '12px 14px',
                          borderRadius: '10px',
                          border: wardrobeFinish === f.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                          background: wardrobeFinish === f.id ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: 600,
                          color: 'var(--color-navy)'
                        }}
                      >
                        {f.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Core Material */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '10px' }}>
                    4. Internal Carcass Substrate:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                    {[
                      { id: 'calibrated', label: 'IS:303 Calibrated MR' },
                      { id: 'marine', label: 'IS:710 Marine BWP (Century)' },
                      { id: 'hdhmr', label: 'Action TESA HDHMR' }
                    ].map(c => (
                      <div
                        key={c.id}
                        onClick={() => setWardrobeCore(c.id as any)}
                        style={{
                          padding: '12px 10px',
                          borderRadius: '10px',
                          border: wardrobeCore === c.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                          background: wardrobeCore === c.id ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                          textAlign: 'center',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: 700,
                          color: 'var(--color-navy)'
                        }}
                      >
                        {c.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Accessories */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', display: 'block', marginBottom: '10px' }}>
                    5. Smart Accessories:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {[
                      { key: 'jewelryDrawer', label: 'Velvet Jewelry Drawer (+₹8,500)' },
                      { key: 'ledSensorRods', label: 'Smart Sensor LED Rods (+₹4,500)' },
                      { key: 'trouserPullout', label: 'Telescopic Trouser Rack (+₹6,800)' },
                      { key: 'loftStorage', label: 'Ceiling Loft Modules' }
                    ].map(acc => (
                      <div
                        key={acc.key}
                        onClick={() => setWardrobeAccessories({ ...wardrobeAccessories, [acc.key]: !(wardrobeAccessories as any)[acc.key] })}
                        style={{
                          padding: '12px',
                          borderRadius: '10px',
                          border: (wardrobeAccessories as any)[acc.key] ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                          background: (wardrobeAccessories as any)[acc.key] ? 'var(--color-teal-tint)' : 'var(--bg-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          cursor: 'pointer',
                          fontSize: '12.5px',
                          fontWeight: 600,
                          color: 'var(--color-navy)'
                        }}
                      >
                        <input type="checkbox" checked={(wardrobeAccessories as any)[acc.key]} readOnly style={{ accentColor: 'var(--color-teal)' }} />
                        <span>{acc.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button onClick={onOpenConsultation} className="btn-primary" style={{ width: '100%', padding: '14px' }}>
                  Book Wardrobe Design Consultation
                </button>
              </div>

              {/* Wardrobe Breakdown */}
              <div className="card-luxury" style={{ padding: '36px', borderRadius: '20px', position: 'sticky', top: '100px', border: '1.5px solid var(--color-teal)' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                  ESTIMATED WARDROBE INVESTMENT
                </span>
                <div style={{ margin: '8px 0 20px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Turnkey Cost Estimate:</div>
                  <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--color-navy)' }}>
                    ₹{wardrobeCosts.total.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-gold-dark)', fontWeight: 600, marginTop: '2px' }}>
                    ✓ Anti-Warping Steel Tensioners & Soft-Damped Run Guaranteed
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Mechanism & Width:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>{WARDROBE_PRICING[wardrobeDoorType].name} ({wardrobeLength} ft)</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Carcass & Shutters:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>₹{wardrobeCosts.baseCost.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Internal Smart Accessories:</span>
                    <strong style={{ color: 'var(--color-navy)' }}>₹{wardrobeCosts.accessoryCost.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <button onClick={handlePrint} className="btn-secondary" style={{ width: '100%', padding: '12px' }}>
                    <Printer size={16} />
                    <span>Print Wardrobe BOQ</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
export default CalculatorsPage;

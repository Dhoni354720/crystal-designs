import React, { useMemo, useState } from 'react';
import { CheckCircle2, Download, MessageSquare, Printer } from 'lucide-react';
import {
  BHK_PRESETS,
  COUNTERTOPS,
  formatINR,
  formatLakhs,
  HOME_ADDONS,
  KITCHEN_FINISHES,
  KITCHEN_LAYOUTS,
  TIER_CONFIG,
  WARDROBE_FINISHES,
  WARDROBE_TYPES,
} from '../config/pricing';
import { SITE_CONFIG } from '../config/site';
import { submitLead, validateIndianPhone } from '../services/leads';
import { LeadReceipt, TierKey } from '../types';

type CalculatorMode = 'home' | 'kitchen' | 'wardrobe';

export const EstimatePage: React.FC = () => {
  const [mode, setMode] = useState<CalculatorMode>('home');

  // Full Home State
  const [bhkId, setBhkId] = useState('2bhk');
  const [carpetArea, setCarpetArea] = useState(900);
  const [tier, setTier] = useState<TierKey>('complete');
  const [addons, setAddons] = useState({
    falseCeiling: true,
    painting: true,
    electrical: false,
    bathroomsCount: 0,
    automation: false,
  });

  // Kitchen State
  const [kitchenLayout, setKitchenLayout] = useState<keyof typeof KITCHEN_LAYOUTS>('l_shape');
  const [kitchenRft, setKitchenRft] = useState<number>(KITCHEN_LAYOUTS.l_shape.defaultRft);
  const [kitchenFinish, setKitchenFinish] = useState<keyof typeof KITCHEN_FINISHES>('acrylic');
  const [countertop, setCountertop] = useState<keyof typeof COUNTERTOPS>('quartz');
  const [includeTallPantry, setIncludeTallPantry] = useState(true);
  const [includeChimneyHob, setIncludeChimneyHob] = useState(false);

  // Wardrobe State
  const [wardrobeType, setWardrobeType] = useState<keyof typeof WARDROBE_TYPES>('sliding');
  const [wardrobeRft, setWardrobeRft] = useState(8);
  const [wardrobeFinish, setWardrobeFinish] = useState<keyof typeof WARDROBE_FINISHES>('acrylic');
  const [wardrobeHeightFt, setWardrobeHeightFt] = useState(7);
  const [includeOrganizers, setIncludeOrganizers] = useState(true);

  // Lead Capture State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(SITE_CONFIG.serviceCities[0]);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<LeadReceipt | null>(null);

  const selectedBhk = BHK_PRESETS.find((b) => b.id === bhkId) ?? BHK_PRESETS[1];

  const calculation = useMemo(() => {
    if (mode === 'home') {
      // Modular joinery typically covers ~45% of carpet area across kitchen, wardrobes & consoles
      const woodworkArea = Math.round(carpetArea * 0.45);
      const joineryCost = woodworkArea * TIER_CONFIG[tier].joineryRatePerSqFt;
      const ceilingCost = addons.falseCeiling ? carpetArea * HOME_ADDONS.falseCeiling.rate : 0;
      const paintCost = addons.painting ? carpetArea * HOME_ADDONS.painting.rate : 0;
      const electricalCost = addons.electrical ? carpetArea * HOME_ADDONS.electrical.rate : 0;
      const bathroomCost = addons.bathroomsCount * HOME_ADDONS.bathrooms.rate;
      const automationCost = addons.automation ? HOME_ADDONS.automation.rate : 0;

      const total = joineryCost + ceilingCost + paintCost + electricalCost + bathroomCost + automationCost;
      const lines = [
        { label: `Modular Joinery (~${woodworkArea} sq.ft · ${TIER_CONFIG[tier].name})`, amount: joineryCost },
        ...(ceilingCost > 0 ? [{ label: `False Ceiling & Recessed Lights (${carpetArea} sq.ft)`, amount: ceilingCost }] : []),
        ...(paintCost > 0 ? [{ label: `Luxury Interior Emulsion (${carpetArea} sq.ft)`, amount: paintCost }] : []),
        ...(electricalCost > 0 ? [{ label: `FRLS Rewiring & Switchgear (${carpetArea} sq.ft)`, amount: electricalCost }] : []),
        ...(bathroomCost > 0 ? [{ label: `Bathroom Civil Renovation (${addons.bathroomsCount} bath)`, amount: bathroomCost }] : []),
        ...(automationCost > 0 ? [{ label: 'Smart Lighting & Touch Panels', amount: automationCost }] : []),
      ];

      return {
        title: `Full Home Estimate (${selectedBhk.label} · ${carpetArea} sq.ft)`,
        min: Math.round(total * 0.94),
        max: Math.round(total * 1.08),
        timeline: carpetArea > 2200 ? '60 – 75 Days' : '45 – 60 Days',
        lines,
      };
    }

    if (mode === 'kitchen') {
      const layoutCfg = KITCHEN_LAYOUTS[kitchenLayout];
      const finishCfg = KITCHEN_FINISHES[kitchenFinish];
      const counterCfg = COUNTERTOPS[countertop];

      const cabinetCost = Math.round(kitchenRft * finishCfg.ratePerRft * layoutCfg.multiplier);
      const counterSqFt = Math.round(kitchenRft * 2.2);
      const counterCost = Math.round(counterSqFt * counterCfg.ratePerSqFt);
      const pantryCost = includeTallPantry ? 34000 : 0;
      const applianceCost = includeChimneyHob ? 38000 : 0;
      const total = cabinetCost + counterCost + pantryCost + applianceCost;

      const lines = [
        { label: `${layoutCfg.label} Cabinets (${kitchenRft} r.ft · ${finishCfg.label})`, amount: cabinetCost },
        { label: `${counterCfg.label} Countertop (~${counterSqFt} sq.ft)`, amount: counterCost },
        ...(pantryCost > 0 ? [{ label: 'Tall Pull-out Pantry Unit', amount: pantryCost }] : []),
        ...(applianceCost > 0 ? [{ label: 'Built-in Hob & Chimney Provision', amount: applianceCost }] : []),
      ];

      return {
        title: `Modular Kitchen Estimate (${layoutCfg.label} · ${kitchenRft} r.ft)`,
        min: Math.round(total * 0.95),
        max: Math.round(total * 1.07),
        timeline: '25 – 35 Days',
        lines,
      };
    }

    // Wardrobe Mode
    const typeCfg = WARDROBE_TYPES[wardrobeType];
    const finishCfg = WARDROBE_FINISHES[wardrobeFinish];
    const heightFactor = wardrobeHeightFt > 7 ? 1.2 : 1.0;

    const carcassCost = Math.round(wardrobeRft * typeCfg.basePerRft * finishCfg.multiplier * heightFactor);
    const organizerCost = includeOrganizers ? 14500 : 0;
    const total = carcassCost + organizerCost;

    const lines = [
      {
        label: `${typeCfg.label} (${wardrobeRft} r.ft × ${wardrobeHeightFt} ft height · ${finishCfg.label})`,
        amount: carcassCost,
      },
      ...(organizerCost > 0 ? [{ label: 'Velvet Jewelry Drawer, Trouser & Loft Organizers', amount: organizerCost }] : []),
    ];

    return {
      title: `Wardrobe Estimate (${typeCfg.label} · ${wardrobeRft} r.ft)`,
      min: Math.round(total * 0.95),
      max: Math.round(total * 1.06),
      timeline: '20 – 30 Days',
      lines,
    };
  }, [
    mode,
    carpetArea,
    tier,
    addons,
    selectedBhk.label,
    kitchenLayout,
    kitchenRft,
    kitchenFinish,
    countertop,
    includeTallPantry,
    includeChimneyHob,
    wardrobeType,
    wardrobeRft,
    wardrobeFinish,
    wardrobeHeightFt,
    includeOrganizers,
  ]);

  const handleDownloadCSV = () => {
    const rows = [
      ['Crystal Designs — Indicative Cost Estimate'],
      ['Scope', calculation.title],
      ['Estimated Timeline', calculation.timeline],
      ['Estimated Range (Ex-GST)', `${formatINR(calculation.min)} to ${formatINR(calculation.max)}`],
      [],
      ['Line Item', 'Indicative Amount (INR)'],
      ...calculation.lines.map((l) => [l.label, String(l.amount)]),
    ];
    const csv = rows.map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crystal-designs-estimate-${mode}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (name.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!validateIndianPhone(phone)) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitLead({
        kind: 'estimate',
        name: name.trim(),
        phone: phone.trim(),
        city,
        propertyType: calculation.title,
        carpetAreaSqFt: mode === 'home' ? carpetArea : undefined,
        estimatedRange: `${formatLakhs(calculation.min)} – ${formatLakhs(calculation.max)} (Ex-GST)`,
        notes: calculation.lines.map((l) => `${l.label}: ${formatINR(l.amount)}`).join(' | '),
      });
      setReceipt(result);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="container">
        {/* Header */}
        <div className="no-print" style={{ maxWidth: '680px', marginBottom: '32px' }}>
          <span className="eyebrow">Transparent Estimator</span>
          <h1 className="heading-lg" style={{ marginTop: '10px' }}>
            Project Cost & BOQ Estimator
          </h1>
          <p className="lead-copy" style={{ marginTop: '10px' }}>
            Configure your apartment, modular kitchen, or wardrobe dimensions for an itemized
            indicative range. Download a printable PDF summary or send it directly to our team.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="no-print" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
          {[
            { id: 'home' as const, label: 'Full Home Interiors' },
            { id: 'kitchen' as const, label: 'Modular Kitchen' },
            { id: 'wardrobe' as const, label: 'Custom Wardrobe' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id);
                setReceipt(null);
              }}
              className={`btn btn-sm ${mode === tab.id ? 'btn-navy' : 'btn-surface'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Split Layout */}
        <div
          className="no-print"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            alignItems: 'start',
          }}
        >
          {/* Left Configuration Panel */}
          <div className="panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {mode === 'home' && (
              <>
                <div>
                  <span className="field-label">1. Configuration</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {BHK_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setBhkId(preset.id);
                          setCarpetArea(preset.defaultSqFt);
                        }}
                        className={`btn btn-sm ${bhkId === preset.id ? 'btn-teal' : 'btn-outline'}`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="field-label" style={{ marginBottom: 0 }}>2. Carpet Area</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)' }}>
                      {carpetArea} sq.ft
                    </span>
                  </div>
                  <input
                    type="range"
                    className="ivory-range"
                    min={selectedBhk.minSqFt}
                    max={selectedBhk.maxSqFt}
                    step={25}
                    value={carpetArea}
                    onChange={(e) => setCarpetArea(Number(e.target.value))}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>
                    <span>{selectedBhk.minSqFt} sq.ft</span>
                    <span>{selectedBhk.maxSqFt} sq.ft</span>
                  </div>
                </div>

                <div>
                  <span className="field-label">3. Material & Finish Tier</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {(Object.keys(TIER_CONFIG) as TierKey[]).map((key) => {
                      const cfg = TIER_CONFIG[key];
                      const active = tier === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTier(key)}
                          style={{
                            textAlign: 'left',
                            padding: '14px 16px',
                            borderRadius: '12px',
                            border: active ? '1.5px solid var(--color-teal-dark)' : '1px solid var(--border-light)',
                            background: active ? 'var(--color-teal-tint)' : 'var(--bg-primary)',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <strong style={{ fontSize: '14.5px', color: 'var(--color-navy)' }}>{cfg.name}</strong>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                              {formatINR(cfg.joineryRatePerSqFt)}/sq.ft
                            </span>
                          </div>
                          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                            {cfg.coreSpec} · {cfg.finishSpec}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="field-label">4. Turnkey Civil & MEP Scope</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                      { key: 'falseCeiling' as const, label: HOME_ADDONS.falseCeiling.label },
                      { key: 'painting' as const, label: HOME_ADDONS.painting.label },
                      { key: 'electrical' as const, label: HOME_ADDONS.electrical.label },
                      { key: 'automation' as const, label: HOME_ADDONS.automation.label },
                    ].map((opt) => (
                      <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={addons[opt.key]}
                          onChange={(e) => setAddons((prev) => ({ ...prev, [opt.key]: e.target.checked }))}
                          style={{ accentColor: 'var(--color-teal-dark)', width: '16px', height: '16px' }}
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '6px' }}>
                      <span style={{ fontSize: '13.5px' }}>Bathrooms to Renovate</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          style={{ padding: '4px 10px' }}
                          onClick={() => setAddons((p) => ({ ...p, bathroomsCount: Math.max(0, p.bathroomsCount - 1) }))}
                        >
                          −
                        </button>
                        <span style={{ fontFamily: 'var(--font-mono)', minWidth: '18px', textAlign: 'center' }}>
                          {addons.bathroomsCount}
                        </span>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          style={{ padding: '4px 10px' }}
                          onClick={() => setAddons((p) => ({ ...p, bathroomsCount: Math.min(6, p.bathroomsCount + 1) }))}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {mode === 'kitchen' && (
              <>
                <div>
                  <span className="field-label">1. Kitchen Layout</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {(Object.keys(KITCHEN_LAYOUTS) as (keyof typeof KITCHEN_LAYOUTS)[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setKitchenLayout(key);
                          setKitchenRft(KITCHEN_LAYOUTS[key].defaultRft);
                        }}
                        className={`btn btn-sm ${kitchenLayout === key ? 'btn-teal' : 'btn-outline'}`}
                      >
                        {KITCHEN_LAYOUTS[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span className="field-label" style={{ marginBottom: 0 }}>2. Total Counter Length</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '14px' }}>{kitchenRft} running ft</span>
                  </div>
                  <input
                    type="range"
                    className="ivory-range"
                    min={8}
                    max={36}
                    value={kitchenRft}
                    onChange={(e) => setKitchenRft(Number(e.target.value))}
                  />
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div>
                    <label className="field-label" htmlFor="kitchen-finish">3. Shutter Finish</label>
                    <select
                      id="kitchen-finish"
                      className="field-input"
                      value={kitchenFinish}
                      onChange={(e) => setKitchenFinish(e.target.value as keyof typeof KITCHEN_FINISHES)}
                    >
                      {(Object.keys(KITCHEN_FINISHES) as (keyof typeof KITCHEN_FINISHES)[]).map((k) => (
                        <option key={k} value={k}>{KITCHEN_FINISHES[k].label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="field-label" htmlFor="kitchen-counter">4. Countertop Stone</label>
                    <select
                      id="kitchen-counter"
                      className="field-input"
                      value={countertop}
                      onChange={(e) => setCountertop(e.target.value as keyof typeof COUNTERTOPS)}
                    >
                      {(Object.keys(COUNTERTOPS) as (keyof typeof COUNTERTOPS)[]).map((k) => (
                        <option key={k} value={k}>{COUNTERTOPS[k].label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={includeTallPantry}
                      onChange={(e) => setIncludeTallPantry(e.target.checked)}
                      style={{ accentColor: 'var(--color-teal-dark)', width: '16px', height: '16px' }}
                    />
                    <span>Include Tall Pull-Out Pantry Unit (+₹34,000)</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={includeChimneyHob}
                      onChange={(e) => setIncludeChimneyHob(e.target.checked)}
                      style={{ accentColor: 'var(--color-teal-dark)', width: '16px', height: '16px' }}
                    />
                    <span>Include Built-in Hob & Chimney Package (+₹38,000)</span>
                  </label>
                </div>
              </>
            )}

            {mode === 'wardrobe' && (
              <>
                <div>
                  <span className="field-label">1. Wardrobe Configuration</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {(Object.keys(WARDROBE_TYPES) as (keyof typeof WARDROBE_TYPES)[]).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setWardrobeType(k)}
                        className={`btn btn-sm ${wardrobeType === k ? 'btn-teal' : 'btn-outline'}`}
                      >
                        {WARDROBE_TYPES[k].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span className="field-label" style={{ marginBottom: 0 }}>2. Wardrobe Width</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '14px' }}>{wardrobeRft} running ft</span>
                  </div>
                  <input
                    type="range"
                    className="ivory-range"
                    min={4}
                    max={24}
                    value={wardrobeRft}
                    onChange={(e) => setWardrobeRft(Number(e.target.value))}
                  />
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div>
                    <label className="field-label" htmlFor="wardrobe-finish">3. Shutter Finish</label>
                    <select
                      id="wardrobe-finish"
                      className="field-input"
                      value={wardrobeFinish}
                      onChange={(e) => setWardrobeFinish(e.target.value as keyof typeof WARDROBE_FINISHES)}
                    >
                      {(Object.keys(WARDROBE_FINISHES) as (keyof typeof WARDROBE_FINISHES)[]).map((k) => (
                        <option key={k} value={k}>{WARDROBE_FINISHES[k].label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="field-label" htmlFor="wardrobe-height">4. Height (incl. Loft)</label>
                    <select
                      id="wardrobe-height"
                      className="field-input"
                      value={wardrobeHeightFt}
                      onChange={(e) => setWardrobeHeightFt(Number(e.target.value))}
                    >
                      <option value={7}>7 ft (Standard Height)</option>
                      <option value={9}>9 ft (Floor-to-Ceiling + Loft)</option>
                    </select>
                  </div>
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={includeOrganizers}
                    onChange={(e) => setIncludeOrganizers(e.target.checked)}
                    style={{ accentColor: 'var(--color-teal-dark)', width: '16px', height: '16px' }}
                  />
                  <span>Include Velvet Jewelry Drawer & Accessory Organizers (+₹14,500)</span>
                </label>
              </>
            )}
          </div>

          {/* Right Summary + Export + Lead Submission */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="panel" style={{ padding: '28px', borderTop: '3px solid var(--color-navy)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-dark)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Indicative Budget Range (Ex-GST)
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', fontWeight: 600, color: 'var(--color-navy)', marginTop: '6px', lineHeight: 1.1 }}>
                {formatLakhs(calculation.min)} – {formatLakhs(calculation.max)}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                Estimated execution window: <strong>{calculation.timeline}</strong> after design freeze
              </div>

              {/* Itemized Breakdown */}
              <div style={{ marginTop: '22px', paddingTop: '18px', borderTop: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {calculation.lines.map((line) => (
                  <div key={line.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '13.5px' }}>
                    <span style={{ color: 'var(--text-body)' }}>{line.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-navy)', whiteSpace: 'nowrap' }}>
                      {formatINR(line.amount)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Export Actions */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '22px', paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
                <button type="button" onClick={() => window.print()} className="btn btn-outline btn-sm">
                  <Printer size={14} />
                  <span>Print / Save PDF</span>
                </button>
                <button type="button" onClick={handleDownloadCSV} className="btn btn-outline btn-sm">
                  <Download size={14} />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Request Formal BOQ */}
            <div className="panel" style={{ padding: '28px' }}>
              {!receipt ? (
                <form onSubmit={handleSubmitQuote} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3 className="heading-md">Request Detailed Itemized BOQ</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    Send this configuration to our design desk to schedule a site measurement and
                    receive a formal room-wise quotation.
                  </p>

                  <input
                    type="text"
                    className="field-input"
                    placeholder="Your Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <div className="grid-2" style={{ gap: '10px' }}>
                    <input
                      type="tel"
                      className="field-input"
                      placeholder="Mobile / WhatsApp"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                    <select className="field-input" value={city} onChange={(e) => setCity(e.target.value)}>
                      {SITE_CONFIG.serviceCities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                      <option value="Other">Other City</option>
                    </select>
                  </div>

                  {formError && <p className="field-error">{formError}</p>}

                  <button type="submit" disabled={submitting} className="btn btn-navy" style={{ marginTop: '4px' }}>
                    {submitting ? 'Generating Request...' : 'Send Estimate for Formal BOQ'}
                  </button>
                </form>
              ) : (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                    <CheckCircle2 size={20} />
                    <span>Estimate Saved ({receipt.referenceId})</span>
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
                    {receipt.deliveredViaWebhook
                      ? 'Your configuration has been sent to our studio team. You can also share it directly on WhatsApp below.'
                      : 'Your configuration is saved locally with this reference ID. Click below to send the itemized summary to our WhatsApp desk.'}
                  </p>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '16px' }}>
                    <a href={receipt.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-teal btn-sm">
                      <MessageSquare size={14} />
                      <span>Send on WhatsApp</span>
                    </a>
                    <button type="button" onClick={() => setReceipt(null)} className="btn btn-outline btn-sm">
                      Edit Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dedicated Print / PDF Quotation Sheet */}
        <div className="print-only" style={{ padding: '20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #0B1F3A', paddingBottom: '16px', marginBottom: '24px' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: '#0B1F3A' }}>
                {SITE_CONFIG.brandName} — Indicative Project Estimate
              </h1>
              <p style={{ fontSize: '13px', color: '#58687D' }}>{SITE_CONFIG.studio.addressLine1}, {SITE_CONFIG.studio.addressLine2}</p>
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px', fontFamily: 'var(--font-mono)' }}>
              <div>Date: {new Date().toLocaleDateString('en-IN')}</div>
              <div>{SITE_CONFIG.contact.phoneDisplay}</div>
            </div>
          </div>

          <h2 style={{ fontSize: '18px', marginBottom: '6px' }}>{calculation.title}</h2>
          <p style={{ fontSize: '14px', marginBottom: '20px' }}>
            Estimated Range (Ex-GST): <strong>{formatLakhs(calculation.min)} – {formatLakhs(calculation.max)}</strong> · Timeline: {calculation.timeline}
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #0B1F3A', textAlign: 'left' }}>
                <th style={{ padding: '10px 0' }}>Scope Item</th>
                <th style={{ padding: '10px 0', textAlign: 'right' }}>Indicative Amount</th>
              </tr>
            </thead>
            <tbody>
              {calculation.lines.map((line) => (
                <tr key={line.label} style={{ borderBottom: '1px solid #E2E8F0' }}>
                  <td style={{ padding: '10px 0', fontSize: '13.5px' }}>{line.label}</td>
                  <td style={{ padding: '10px 0', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
                    {formatINR(line.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p style={{ fontSize: '11.5px', color: '#58687D', lineHeight: 1.6 }}>
            Note: This is an indicative budget estimate based on standard architectural measurements. Final itemized BOQ pricing is frozen after on-site laser survey and material swatch selection. GST (18%) and loose furniture/appliances unless noted are additional.
          </p>
        </div>
      </div>
    </div>
  );
};

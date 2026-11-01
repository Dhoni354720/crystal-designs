import React, { useState, useMemo } from 'react';
import { FileSpreadsheet, Download, Search } from 'lucide-react';
import { BOQ_ITEMS } from '../data/mockData';
import { BOQTier } from '../types';

export const BOQExplorer: React.FC = () => {
  const [tier, setTier] = useState<BOQTier>('premium');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const categories = ['all', 'Custom Joinery', 'Civil & Structural', 'MEP & Lighting', 'Finishes & Surfaces', 'Hardware & Fittings'];

  const filteredItems = useMemo(() => {
    return BOQ_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchSearch =
        item.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.specification.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalCalculated = useMemo(() => {
    return filteredItems.reduce((acc, item) => {
      return acc + item.rates[tier] * item.quantity;
    }, 0);
  }, [filteredItems, tier]);

  const handleDownloadBOQ = () => {
    const headers = ['Category,Item Name,Exact Specification,Brand / Partner,Unit,Quantity,Unit Rate (INR),Total Amount (INR)\n'];
    const rows = filteredItems.map((i) =>
      `"${i.category}","${i.item}","${i.specification}","${i.brand}","${i.unit}",${i.quantity},${i.rates[tier]},${i.rates[tier] * i.quantity}`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + headers.concat(rows).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Crystal_Designs_Sample_BOQ_${tier.toUpperCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  return (
    <section id="boq-demo" style={{ padding: '80px 0', position: 'relative', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="section-badge">
            <FileSpreadsheet size={13} />
            <span>TRANSPARENCY BENCHMARK</span>
          </div>
          <h2 className="section-title">
            The "Zero-Surprise" Transparent BOQ
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            We kill the 30% contractor cost-creep by publishing itemized specifications upfront.
            Inspect exact OEM brands, certified calibrated thicknesses, labor rates, and export our production BOQ demo.
          </p>
        </div>

        {/* Tier Switcher & Filter Controls */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '24px',
            background: 'var(--bg-surface)',
            padding: '18px 28px',
            borderRadius: '16px',
            border: '1px solid rgba(0, 210, 196, 0.2)',
          }}
        >
          {/* Finish Tier Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)' }}>
              SPECIFICATION TIER:
            </span>
            <div
              style={{
                display: 'inline-flex',
                background: 'rgba(9, 12, 18, 0.8)',
                padding: '4px',
                borderRadius: '9999px',
                border: '1px solid var(--border-light)',
              }}
            >
              {(['executive', 'premium', 'bespoke'] as BOQTier[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTier(t)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '9999px',
                    border: 'none',
                    background: tier === t ? 'linear-gradient(135deg, #00D2C4 0%, #D4AF37 100%)' : 'transparent',
                    color: tier === t ? '#080B10' : 'var(--text-secondary)',
                    fontWeight: tier === t ? 800 : 500,
                    fontSize: '12px',
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                    transition: 'all 0.2s',
                  }}
                >
                  {t === 'executive' ? 'Executive (Standard)' : t === 'premium' ? 'Architectural (Premium)' : 'Bespoke (Luxury)'}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input & Export Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(9, 12, 18, 0.8)',
                border: '1px solid rgba(0, 210, 196, 0.2)',
                borderRadius: '9999px',
                padding: '8px 16px',
              }}
            >
              <Search size={14} color="var(--accent-cyan)" />
              <input
                type="text"
                placeholder="Search brand, ply, hinge..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                  width: '180px',
                }}
              />
            </div>

            <button
              onClick={handleDownloadBOQ}
              className="btn-primary"
              style={{ padding: '10px 22px', fontSize: '13px' }}
            >
              <Download size={14} />
              <span>{downloadSuccess ? 'Downloaded!' : 'Export BOQ (.CSV)'}</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '16px' }}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: '1px solid',
                borderColor: selectedCategory === c ? 'var(--accent-cyan)' : 'var(--border-light)',
                background: selectedCategory === c ? 'rgba(0, 210, 196, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                color: selectedCategory === c ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: '12px',
                fontWeight: selectedCategory === c ? 700 : 500,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}
            >
              {c === 'all' ? 'All Scope Items' : c}
            </button>
          ))}
        </div>

        {/* Itemized Table */}
        <div
          style={{
            background: 'var(--bg-surface)',
            borderRadius: '18px',
            border: '1px solid rgba(0, 210, 196, 0.2)',
            overflow: 'hidden',
          }}
        >
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '820px' }}>
              <thead>
                <tr style={{ background: 'rgba(9, 12, 18, 0.95)', borderBottom: '1px solid var(--border-medium)' }}>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    ITEM & SCOPE
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    CERTIFIED MATERIAL SPECIFICATION
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    OEM BRAND
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', textAlign: 'right' }}>
                    QTY / UNIT
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', textAlign: 'right' }}>
                    RATE (₹)
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', textAlign: 'right' }}>
                    TOTAL AMOUNT
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, idx) => {
                  const unitRate = item.rates[tier];
                  const total = unitRate * item.quantity;
                  return (
                    <tr
                      key={item.id}
                      style={{
                        borderBottom: '1px solid var(--border-light)',
                        background: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.015)',
                        transition: 'background 0.2s',
                      }}
                    >
                      <td style={{ padding: '18px 22px', verticalAlign: 'top' }}>
                        <div style={{ fontWeight: 600, fontSize: '14px', color: '#FFF' }}>{item.item}</div>
                        <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', marginTop: '2px' }}>
                          {item.category}
                        </div>
                      </td>
                      <td style={{ padding: '18px 22px', fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '340px' }}>
                        {item.specification}
                      </td>
                      <td style={{ padding: '18px 22px', verticalAlign: 'top' }}>
                        <span
                          style={{
                            background: 'rgba(0, 210, 196, 0.08)',
                            border: '1px solid rgba(0, 210, 196, 0.25)',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '11px',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--accent-cyan)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.brand}
                        </span>
                      </td>
                      <td style={{ padding: '18px 22px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '13px', color: '#FFF', verticalAlign: 'top' }}>
                        {item.quantity} {item.unit}
                      </td>
                      <td style={{ padding: '18px 22px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-secondary)', verticalAlign: 'top' }}>
                        ₹{unitRate.toLocaleString('en-IN')}
                      </td>
                      <td style={{ padding: '18px 22px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 700, color: 'var(--accent-gold)', verticalAlign: 'top' }}>
                        ₹{total.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Bottom Fixed Total Banner */}
          <div
            style={{
              padding: '22px 28px',
              background: 'rgba(9, 12, 18, 0.98)',
              borderTop: '1px solid var(--border-medium)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--accent-cyan)',
                  boxShadow: '0 0 10px var(--accent-cyan)',
                }}
              />
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Showing {filteredItems.length} verified itemized specifications. All labor, transport & handling included.
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                  ESTIMATED FIXED TOTAL ({tier.toUpperCase()})
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '24px',
                    fontWeight: 800,
                    color: 'var(--accent-cyan)',
                    textShadow: '0 0 15px rgba(0, 210, 196, 0.3)',
                  }}
                >
                  ₹{totalCalculated.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

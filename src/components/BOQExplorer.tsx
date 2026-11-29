import React, { useState, useMemo } from 'react';
import { FileSpreadsheet, Download, Search, CheckCircle2 } from 'lucide-react';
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
    return filteredItems.reduce((acc, item) => acc + item.rates[tier] * item.quantity, 0);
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
    <section
      id="boq-demo"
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
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="section-badge">
            <FileSpreadsheet size={13} />
            <span>TRANSPARENCY BENCHMARK</span>
          </div>
          <h2 className="section-title">
            The "Zero-Surprise" Transparent BOQ
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            We eliminate the 30% contractor cost-creep by publishing itemized specifications upfront. Inspect OEM brands, calibrated thicknesses, and export our production BOQ.
          </p>
        </div>

        {/* Tier Switcher & Controls Bar */}
        <div
          className="card-luxury"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '20px',
            padding: '18px 24px',
          }}
        >
          {/* Finish Tier Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--text-muted)', letterSpacing: '0.1em', fontWeight: 700 }}>
              SPECIFICATION TIER:
            </span>
            <div
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                gap: '4px',
                background: 'var(--bg-secondary)',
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
                    background: tier === t ? '#0B1F3A' : 'transparent',
                    color: tier === t ? '#FAF7F2' : 'var(--text-secondary)',
                    fontWeight: tier === t ? 700 : 600,
                    fontSize: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {t === 'executive' ? 'Executive (Standard)' : t === 'premium' ? 'Architectural (Premium)' : 'Bespoke (Luxury)'}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Export */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-medium)',
                borderRadius: '9999px',
                padding: '9px 16px',
              }}
            >
              <Search size={14} color="var(--color-teal-dark)" />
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
                  fontSize: '12.5px',
                  width: '190px',
                }}
              />
            </div>

            <button
              onClick={handleDownloadBOQ}
              className="btn-primary"
              style={{ padding: '10px 22px', fontSize: '12.5px' }}
            >
              {downloadSuccess ? <CheckCircle2 size={14} /> : <Download size={14} />}
              <span>{downloadSuccess ? 'BOQ Exported!' : 'Export BOQ (.CSV)'}</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '16px' }}>
          {categories.map((c) => {
            const active = selectedCategory === c;
            return (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  border: '1px solid',
                  borderColor: active ? 'var(--color-teal)' : 'var(--border-medium)',
                  background: active ? 'var(--color-teal)' : 'var(--bg-surface)',
                  color: active ? '#FFFFFF' : 'var(--text-body)',
                  fontSize: '12px',
                  fontWeight: active ? 700 : 500,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {c === 'all' ? 'All Scope Items' : c}
              </button>
            );
          })}
        </div>

        {/* Itemized Ledger Table */}
        <div className="card-luxury" style={{ overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '840px' }}>
              <thead>
                <tr style={{ background: '#0B1F3A', color: '#FAF7F2' }}>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.1em', color: 'rgba(250, 247, 242, 0.78)' }}>
                    ITEM & SCOPE
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.1em', color: 'rgba(250, 247, 242, 0.78)' }}>
                    CERTIFIED MATERIAL SPECIFICATION
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.1em', color: 'rgba(250, 247, 242, 0.78)' }}>
                    OEM BRAND
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.1em', color: 'rgba(250, 247, 242, 0.78)', textAlign: 'right' }}>
                    QTY / UNIT
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.1em', color: 'rgba(250, 247, 242, 0.78)', textAlign: 'right' }}>
                    RATE (₹)
                  </th>
                  <th style={{ padding: '16px 22px', fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.1em', color: 'var(--color-gold-light)', textAlign: 'right' }}>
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
                        background: idx % 2 === 0 ? 'var(--bg-surface)' : 'var(--bg-primary)',
                      }}
                    >
                      <td style={{ padding: '18px 22px', verticalAlign: 'top' }}>
                        <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)' }}>{item.item}</div>
                        <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-teal-dark)', marginTop: '3px', fontWeight: 700 }}>
                          {item.category}
                        </div>
                      </td>
                      <td style={{ padding: '18px 22px', fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '340px', lineHeight: 1.55 }}>
                        {item.specification}
                      </td>
                      <td style={{ padding: '18px 22px', verticalAlign: 'top' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            background: 'var(--color-teal-tint)',
                            border: '1px solid var(--border-teal)',
                            padding: '4px 10px',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--color-teal-dark)',
                            fontWeight: 700,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.brand}
                        </span>
                      </td>
                      <td style={{ padding: '18px 22px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-primary)', fontWeight: 600, verticalAlign: 'top' }}>
                        {item.quantity} {item.unit}
                      </td>
                      <td style={{ padding: '18px 22px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-secondary)', verticalAlign: 'top' }}>
                        ₹{unitRate.toLocaleString('en-IN')}
                      </td>
                      <td style={{ padding: '18px 22px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 800, color: 'var(--color-gold-dark)', verticalAlign: 'top' }}>
                        ₹{total.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Bottom Fixed Summary Banner */}
          <div
            style={{
              padding: '22px 28px',
              background: '#0B1F3A',
              color: '#FAF7F2',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#48D1CB',
                  boxShadow: '0 0 10px #48D1CB',
                }}
              />
              <span style={{ fontSize: '13px', color: 'rgba(250, 247, 242, 0.85)' }}>
                Showing {filteredItems.length} verified itemized specifications. All labor, transport & handling included.
              </span>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--color-gold-light)', letterSpacing: '0.12em' }}>
                ESTIMATED FIXED TOTAL ({tier.toUpperCase()})
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '30px',
                  fontWeight: 600,
                  color: '#48D1CB',
                  lineHeight: 1.1,
                  marginTop: '2px',
                }}
              >
                ₹{totalCalculated.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

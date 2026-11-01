import React, { useState } from 'react';
import { 
  Sparkles, ChevronRight, Heart, Filter, Eye, X, 
  ArrowRight, Check, Share2, Download, SlidersHorizontal, MapPin
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface DesignIdeasPageProps {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate: (route: string) => void;
  onAddToWishlist?: (item: any) => void;
  wishlist?: string[];
}

export const DesignIdeasPage: React.FC<DesignIdeasPageProps> = ({
  onOpenConsultation,
  onOpenEstimator,
  onNavigate,
  onAddToWishlist,
  wishlist = []
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [selectedBudget, setSelectedBudget] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<any | null>(null);

  // Gallery items across the 27 categories with verified rich design metadata
  const GALLERY_ITEMS = SITE_CONFIG.designCategories.map((cat, idx) => ({
    id: `design-${cat.slug}`,
    categorySlug: cat.slug,
    categoryName: cat.name,
    title: `${cat.name} in Contemporary Elegance`,
    description: cat.description,
    image: cat.featuredImage,
    style: idx % 3 === 0 ? 'Contemporary' : idx % 3 === 1 ? 'Modern Minimalist' : 'Scandinavian',
    budgetBand: idx % 3 === 0 ? 'Luxury Atelier' : idx % 3 === 1 ? 'Crystal Complete' : 'Crystal Essentials',
    costEstimate: idx % 3 === 0 ? '₹4.5L - ₹6.5L' : idx % 3 === 1 ? '₹2.8L - ₹3.8L' : '₹1.5L - ₹2.2L',
    dimensions: '14 x 16 ft (approx 224 sq.ft)',
    palette: ['#0B1F3A', '#2BB6B0', '#FAF7F2', '#C9A66B'],
    tags: [cat.roomType, 'BWP Marine Ply', 'Soft Close', 'Custom Lighting']
  }));

  // "Homes by Crystal" Showcases
  const HOMES_BY_CRYSTAL = [
    {
      id: 'hbc-01',
      title: 'The Skyline Haven: 3BHK Turnkey Transformation',
      location: 'Oberoi Springs, Andheri West, Mumbai',
      bhk: '3 BHK (1,450 sq.ft)',
      style: 'Modern Coastal Luxury',
      budget: '₹14.85 Lakhs (Turnkey Complete)',
      designer: 'Lead Architect: Ananya Deshmukh',
      designerNote: 'The client wanted an open-plan entertainment hub with acoustic dampening for late-night family gatherings. We removed a non-structural partition between kitchen and dining, creating an expansive island kitchen and concealed dry pantry.',
      image: '/images/after_luxury_penthouse.jpg',
      rooms: ['Open Island Kitchen', 'Fluted TV Louver Wall', 'Master Suite Walk-In', 'Mandir Shrine']
    },
    {
      id: 'hbc-02',
      title: 'The Courtyard Villa: 4BHK Scandinavian Sanctuary',
      location: 'Prestige Golfshire, Bengaluru',
      bhk: '4 BHK Independent Villa (3,200 sq.ft)',
      style: 'Warm Japandi & Smoked Teak',
      budget: '₹26.40 Lakhs (Turnkey Complete)',
      designer: 'Lead Architect: Vikramaditya Rathore',
      designerNote: 'Designed around central skylight courtyards with natural light filtering onto chevron oak wood floors and floating glass stairs. 100% moisture-proof cabinetry survived heavy monsoon testing with flying colors.',
      image: '/images/hero_sanctuary.jpg',
      rooms: ['Double-Height Living', 'Wine Display Bar', 'Chef Modular Pantry', 'Kids Study Pod']
    },
    {
      id: 'hbc-03',
      title: 'The Urban Minimalist: 2BHK Smart City Living',
      location: 'DLF Phase 5, Gurugram',
      bhk: '2 BHK (980 sq.ft)',
      style: 'Clean Contemporary Minimalist',
      budget: '₹8.75 Lakhs (Crystal Complete)',
      designer: 'Lead Architect: Priyadarshini Iyer',
      designerNote: 'Every cubic inch was optimized using floor-to-ceiling sliding wardrobes with anti-warping steel tensioners and a hidden fold-out home-office workstation.',
      image: '/images/project_villa.jpg',
      rooms: ['Compact Parallel Kitchen', 'Inline Sliding Wardrobes', 'Acoustic Study Wall', 'Balcony Sit-Out']
    }
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchCat = selectedCategory === 'all' || item.categorySlug === selectedCategory;
    const matchStyle = selectedStyle === 'all' || item.style.toLowerCase().includes(selectedStyle.toLowerCase());
    const matchBudget = selectedBudget === 'all' || item.budgetBand.toLowerCase().includes(selectedBudget.toLowerCase());
    return matchCat && matchStyle && matchBudget;
  });

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Design Ideas (27 Categories)</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge">
                <Sparkles size={14} />
                THE CRYSTAL LOOKBOOK
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Curated Design Ideas Across 27 Categories
              </h1>
              <p className="section-subtitle">
                Explore thousands of real, executed design possibilities for Indian homes. Filter by room, budget band, and architectural style, and get an immediate itemized cost estimate for any look.
              </p>
            </div>

            <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 26px', fontSize: '14px' }}>
              Book Free Site Consultation
            </button>
          </div>
        </div>
      </section>

      {/* 27 Categories Horizontal Scroller */}
      <section style={{ padding: '24px 0 10px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '8px' }}>
            <button
              onClick={() => setSelectedCategory('all')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: selectedCategory === 'all' ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                background: selectedCategory === 'all' ? 'var(--color-teal-tint)' : 'transparent',
                color: selectedCategory === 'all' ? 'var(--color-navy)' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '12.5px',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              All Categories (27)
            </button>

            {SITE_CONFIG.designCategories.map((c) => (
              <button
                key={c.slug}
                onClick={() => setSelectedCategory(c.slug)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: selectedCategory === c.slug ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                  background: selectedCategory === c.slug ? 'var(--color-teal-tint)' : 'transparent',
                  color: selectedCategory === c.slug ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: selectedCategory === c.slug ? 800 : 600,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary Filters Bar */}
      <section style={{ padding: '20px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <SlidersHorizontal size={14} color="var(--color-teal)" />
                Filter By:
              </span>

              {/* Style Filter */}
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', background: 'var(--bg-surface)', fontSize: '12.5px', color: 'var(--color-navy)', fontWeight: 600 }}
              >
                <option value="all">All Styles</option>
                <option value="contemporary">Contemporary</option>
                <option value="minimalist">Modern Minimalist</option>
                <option value="scandinavian">Scandinavian</option>
              </select>

              {/* Budget Filter */}
              <select
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', background: 'var(--bg-surface)', fontSize: '12.5px', color: 'var(--color-navy)', fontWeight: 600 }}
              >
                <option value="all">All Budget Tiers</option>
                <option value="essentials">Crystal Essentials (Value)</option>
                <option value="complete">Crystal Complete (Turnkey)</option>
                <option value="atelier">Crystal Atelier (Luxury)</option>
              </select>
            </div>

            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Showing <strong>{filteredItems.length}</strong> verified interior designs
            </div>
          </div>
        </div>
      </section>

      {/* Masonry Design Grid */}
      <section style={{ padding: '10px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '28px' }}>
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="card-luxury"
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s'
                }}
              >
                <div>
                  <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', top: '14px', right: '14px', display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => onAddToWishlist && onAddToWishlist(item)}
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.92)',
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                        }}
                        title="Add to Wishlist"
                      >
                        <Heart
                          size={18}
                          color={wishlist.includes(item.id) ? '#EF4444' : 'var(--color-navy)'}
                          fill={wishlist.includes(item.id) ? '#EF4444' : 'none'}
                        />
                      </button>
                    </div>

                    <div style={{ position: 'absolute', bottom: '12px', left: '12px', display: 'flex', gap: '6px' }}>
                      <span style={{ background: 'rgba(11, 31, 58, 0.88)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>
                        {item.style}
                      </span>
                      <span style={{ background: 'rgba(43, 182, 176, 0.9)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>
                        {item.budgetBand}
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: '24px' }}>
                    <div style={{ fontSize: '11.5px', color: 'var(--color-teal-dark)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>
                      {item.categoryName}
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '8px', lineHeight: 1.3 }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                      {item.description}
                    </p>

                    {/* Color Palette Swatches */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Palette:</span>
                      {item.palette.map((color, idx) => (
                        <div
                          key={idx}
                          style={{ width: '16px', height: '16px', borderRadius: '50%', background: color, border: '1px solid rgba(0,0,0,0.1)' }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 24px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Est. Scope Rate</span>
                    <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--color-navy)' }}>{item.costEstimate}</div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => setLightboxItem(item)}
                      className="btn-secondary"
                      style={{ padding: '8px 14px', fontSize: '12px' }}
                    >
                      <Eye size={14} />
                      <span>Inspect</span>
                    </button>
                    <button
                      onClick={onOpenConsultation}
                      className="btn-primary"
                      style={{ padding: '8px 14px', fontSize: '12px' }}
                    >
                      <span>Get This Look</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "Homes by Crystal" Full Showcase Section */}
      <section style={{ padding: '60px 0', background: 'var(--bg-surface)', borderTop: '1px solid var(--border-medium)', borderBottom: '1px solid var(--border-medium)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 50px' }}>
            <span className="section-badge">VERIFIED CLIENT HOMES</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', color: 'var(--color-navy)' }}>
              "Homes by Crystal": Room-by-Room Walkthroughs
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '10px' }}>
              Real apartments delivered with zero-cost creep, 45-day guaranteed timelines, and our 10-year warranty.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {HOMES_BY_CRYSTAL.map((h) => (
              <div
                key={h.id}
                className="card-luxury"
                style={{
                  padding: '36px',
                  borderRadius: '24px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1.2fr',
                  gap: '40px',
                  alignItems: 'center'
                }}
              >
                <div style={{ position: 'relative' }}>
                  <img
                    src={h.image}
                    alt={h.title}
                    style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '18px', boxShadow: 'var(--shadow-elevation)' }}
                  />
                  <div style={{ position: 'absolute', bottom: '16px', left: '16px', background: 'rgba(11, 31, 58, 0.92)', color: '#fff', padding: '6px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={13} color="var(--color-teal)" />
                    {h.location}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-teal-dark)', background: 'var(--color-teal-tint)', padding: '4px 12px', borderRadius: '6px' }}>
                      {h.bhk}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-gold-dark)', background: 'var(--color-gold-tint)', padding: '4px 12px', borderRadius: '6px' }}>
                      {h.style}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: 'var(--color-navy)', marginBottom: '8px' }}>
                    {h.title}
                  </h3>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-teal-dark)', marginBottom: '16px' }}>
                    Delivered Budget: {h.budget}
                  </div>

                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
                    {h.designerNote}
                  </p>

                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                    <strong>{h.designer}</strong>
                  </div>

                  {/* Room tags */}
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                    {h.rooms.map((rm, idx) => (
                      <span key={idx} style={{ padding: '6px 12px', borderRadius: '8px', background: 'var(--bg-secondary)', fontSize: '12px', fontWeight: 600, color: 'var(--color-navy)' }}>
                        ✓ {rm}
                      </span>
                    ))}
                  </div>

                  <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '12px 24px' }}>
                    Get Similar Layout for My Home
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.75)',
            backdropFilter: 'blur(10px)',
            zIndex: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setLightboxItem(null)}
        >
          <div
            style={{
              background: 'var(--bg-surface)',
              borderRadius: '24px',
              maxWidth: '850px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 30px 70px rgba(0,0,0,0.3)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxItem(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}
            >
              <X size={20} />
            </button>

            <div style={{ height: '380px', position: 'relative' }}>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                    {lightboxItem.categoryName} • {lightboxItem.style}
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', marginTop: '4px' }}>
                    {lightboxItem.title}
                  </h2>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Estimated Investment</span>
                  <div style={{ fontSize: '22px', fontWeight: 900, color: 'var(--color-teal-dark)' }}>{lightboxItem.costEstimate}</div>
                </div>
              </div>

              <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                {lightboxItem.description} All finishes adhere to our Century IS:710 Marine Calibrated standard with German Hettich Sensys soft-close damping and 2mm PUR waterproof hot-melt edge banding.
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {lightboxItem.tags.map((t: string, idx: number) => (
                    <span key={idx} style={{ padding: '4px 10px', background: 'var(--bg-secondary)', borderRadius: '6px', fontSize: '11.5px', color: 'var(--color-navy)', fontWeight: 600 }}>
                      ✓ {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => {
                      onAddToWishlist && onAddToWishlist(lightboxItem);
                      setLightboxItem(null);
                    }}
                    className="btn-secondary"
                    style={{ padding: '10px 18px' }}
                  >
                    <Heart size={16} />
                    <span>Save to Wishlist</span>
                  </button>
                  <button
                    onClick={() => {
                      setLightboxItem(null);
                      onOpenConsultation();
                    }}
                    className="btn-primary"
                    style={{ padding: '10px 22px' }}
                  >
                    Get This Look For My Flat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default DesignIdeasPage;

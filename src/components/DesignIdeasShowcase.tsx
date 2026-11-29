import React, { useState } from 'react';
import { Heart, X, Sparkles, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface DesignItem {
  id: string;
  category: string;
  title: string;
  style: string;
  budget: string;
  roomSize: string;
  image: string;
  description: string;
}

const DESIGN_ITEMS: DesignItem[] = [
  { id: 'd-1', category: 'modular-kitchen', title: 'Minimalist Sage & Gold L-Kitchen', style: 'Contemporary', budget: '₹2.8L', roomSize: '120 sq.ft', image: '/images/kitchen/kitchen_l_shape.jpg', description: 'Anti-fingerprint acrylic shutters with seamless gola profiles, Caesarstone quartz, and soft warm cove illumination.' },
  { id: 'd-2', category: 'wardrobe', title: 'Monochrome Sliding Wardrobe with Bronze Glass', style: 'Modern Luxury', budget: '₹1.65L', roomSize: '8x9 ft', image: '/images/wardrobe/wardrobe_sliding.jpg', description: 'Concealed ceiling-mounted sliding track with integrated motion-sensor LED rails and velvet jewelry organizing drawers.' },
  { id: 'd-3', category: 'living-room', title: 'The Horizon Calacatta Living Suite', style: 'Neo-Classical', budget: '₹4.5L', roomSize: '350 sq.ft', image: '/images/after_luxury_penthouse.jpg', description: 'Bookmatched Italian Calacatta marble flooring, fluted American walnut acoustic wall paneling, and architectural magnetic track lighting.' },
  { id: 'd-4', category: 'master-bedroom', title: 'Japandi Sanctuary Master Suite', style: 'Japandi', budget: '₹3.2L', roomSize: '240 sq.ft', image: '/images/hero/hero_ivory_sanctuary.jpg', description: 'Curved sculptural plaster alcove with recessed 2700K warm strip lighting, upholstered boucle platform bed, and teak floating nightstands.' },
  { id: 'd-5', category: 'bathroom', title: 'Spa Sanctuary with Backlit Niche', style: 'Minimalist', budget: '₹1.95L', roomSize: '65 sq.ft', image: '/images/after_luxury_penthouse.jpg', description: 'Concealed thermostatic divertors, terrazzo floor tiles, and floating quartz vanity with anti-fog smart mirror.' },
  { id: 'd-6', category: 'pooja-room', title: 'Sacred Mandir with Laser Brass Jali', style: 'Traditional Fusion', budget: '₹1.4L', roomSize: '40 sq.ft', image: '/images/hero/hero_ivory_sanctuary.jpg', description: 'Backlit natural white onyx altar with brass inlays, customized temple bells, and concealed drawer for puja samagri.' },
  { id: 'd-7', category: 'tv-unit', title: 'Floating Fluted Media Wall', style: 'Modern', budget: '₹85,000', roomSize: '10x8 ft', image: '/images/after_luxury_penthouse.jpg', description: 'Concealed cable routing conduits, matte black aluminum display frame, and Italian stone veneer backdrop.' },
  { id: 'd-8', category: 'false-ceiling', title: 'Architectural Shadow-Gap Gyproc Ceiling', style: 'Minimalist', budget: '₹75,000', roomSize: '220 sq.ft', image: '/images/project_office.jpg', description: 'Level-5 skimmed plaster with continuous perimeter cove and zero-glare recessed architectural micro-spots.' },
  { id: 'd-9', category: 'dining-room', title: 'Travertine Monolithic Dining Court', style: 'Organic Modern', budget: '₹2.4L', roomSize: '160 sq.ft', image: '/images/project_villa.jpg', description: 'Custom-carved travertine oval dining table with fluted oak legs and acoustic pendant drop lights.' },
  { id: 'd-10', category: 'home-office', title: 'Executive Acoustic Study Suite', style: 'Modern Corporate', budget: '₹1.85L', roomSize: '110 sq.ft', image: '/images/project_office.jpg', description: 'Acoustic timber wall baffles, ergonomic dual-monitor floating desk, and concealed high-speed data ducts.' },
  { id: 'd-11', category: 'balcony', title: 'Urban Sit-Out with WPC Decking', style: 'Tropical Modern', budget: '₹95,000', roomSize: '75 sq.ft', image: '/images/project_villa.jpg', description: 'Weatherproof wood-polymer composite flooring with pebble borders, vertical planter trellis, and waterproof sconces.' },
  { id: 'd-12', category: 'foyer', title: 'Grand Entryway with Credenza & Mirror', style: 'Contemporary', budget: '₹70,000', roomSize: '50 sq.ft', image: '/images/after_luxury_penthouse.jpg', description: 'Fluted veneer wall cladding with full-height arched bronze mirror and shoe storage with ventilation louvers.' }
];

interface DesignIdeasShowcaseProps {
  onOpenConsultation: () => void;
  onNavigate?: (route: string) => void;
  onAddToWishlist?: (item: any) => void;
  wishlist?: string[];
}

export const DesignIdeasShowcase: React.FC<DesignIdeasShowcaseProps> = ({
  onOpenConsultation,
  onNavigate,
  onAddToWishlist,
  wishlist: externalWishlist
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<DesignItem | null>(null);
  const [internalWishlist, setInternalWishlist] = useState<string[]>([]);
  const currentWishlist = externalWishlist || internalWishlist;

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToWishlist) {
      const item = DESIGN_ITEMS.find((i) => i.id === id);
      if (item) onAddToWishlist(item);
    }
    if (internalWishlist.includes(id)) {
      setInternalWishlist(internalWishlist.filter((item) => item !== id));
    } else {
      setInternalWishlist([...internalWishlist, id]);
    }
  };

  const filteredItems = DESIGN_ITEMS.filter((item) => {
    const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchStyle = selectedStyle === 'all' || item.style.toLowerCase().includes(selectedStyle.toLowerCase());
    return matchCat && matchStyle;
  });

  const styleOptions = ['all', 'Contemporary', 'Minimalist', 'Neo-Classical', 'Japandi', 'Modern'];

  return (
    <section
      id="ideas"
      style={{
        padding: '88px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
        width: '100%',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '20px',
            marginBottom: '36px',
          }}
        >
          <div>
            <div className="section-badge">
              <Sparkles size={13} />
              <span>27 DESIGN CATEGORIES</span>
            </div>
            <h2 className="section-title">
              Curated Interior Lookbook
            </h2>
            <p className="section-subtitle">
              Filter by room, layout, and aesthetic. Every look is backed by real engineering specs, OEM material codes, and fixed timelines.
            </p>
          </div>

          {onNavigate && (
            <button
              onClick={() => onNavigate('design-ideas')}
              className="btn-secondary"
              style={{ padding: '11px 22px', fontSize: '13px' }}
            >
              <span>Browse All 27 Categories</span>
              <ArrowRight size={15} />
            </button>
          )}
        </div>

        {/* 27 Categories Horizontal Scroller */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '14px',
            marginBottom: '16px',
            scrollbarWidth: 'thin',
          }}
        >
          <button
            onClick={() => setSelectedCategory('all')}
            style={{
              padding: '8px 18px',
              borderRadius: '9999px',
              border: '1px solid',
              borderColor: selectedCategory === 'all' ? 'var(--color-teal)' : 'var(--border-medium)',
              background: selectedCategory === 'all' ? 'var(--color-teal)' : 'var(--bg-surface)',
              color: selectedCategory === 'all' ? '#FFF' : 'var(--text-body)',
              fontSize: '12.5px',
              fontWeight: selectedCategory === 'all' ? 700 : 500,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: selectedCategory === 'all' ? 'var(--shadow-teal)' : 'none',
            }}
          >
            All Categories ({DESIGN_ITEMS.length})
          </button>

          {SITE_CONFIG.designCategories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              style={{
                padding: '8px 18px',
                borderRadius: '9999px',
                border: '1px solid',
                borderColor: selectedCategory === cat.slug ? 'var(--color-teal)' : 'var(--border-medium)',
                background: selectedCategory === cat.slug ? 'var(--color-teal)' : 'var(--bg-surface)',
                color: selectedCategory === cat.slug ? '#FFF' : 'var(--text-body)',
                fontSize: '12.5px',
                fontWeight: selectedCategory === cat.slug ? 700 : 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s',
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Style Filter Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--text-muted)', letterSpacing: '0.12em', marginRight: '4px' }}>
            STYLE:
          </span>
          {styleOptions.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStyle(st)}
              style={{
                padding: '5px 14px',
                borderRadius: '9999px',
                border: '1px solid',
                borderColor: selectedStyle === st ? 'var(--color-gold)' : 'var(--border-light)',
                background: selectedStyle === st ? 'var(--color-gold-tint)' : 'transparent',
                color: selectedStyle === st ? 'var(--color-gold-dark)' : 'var(--text-secondary)',
                fontSize: '12px',
                fontWeight: selectedStyle === st ? 700 : 500,
                cursor: 'pointer',
              }}
            >
              {st === 'all' ? 'All Aesthetics' : st}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div
            className="card-luxury"
            style={{
              padding: '48px 24px',
              textAlign: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <p style={{ marginBottom: '14px' }}>No lookbook entries match this exact filter combination yet.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedStyle('all');
              }}
              className="btn-secondary"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
              gap: '26px',
            }}
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="card-luxury"
                style={{
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      background: 'rgba(11, 31, 58, 0.85)',
                      backdropFilter: 'blur(8px)',
                      color: '#FAF7F2',
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      fontSize: '10.5px',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                      border: '1px solid rgba(201, 166, 107, 0.35)',
                    }}
                  >
                    {item.style}
                  </div>

                  <button
                    onClick={(e) => toggleWishlist(item.id, e)}
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '14px',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.94)',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: currentWishlist.includes(item.id) ? '#EF4444' : '#0B1F3A',
                      boxShadow: '0 4px 12px rgba(11, 31, 58, 0.2)',
                      cursor: 'pointer',
                    }}
                    title={currentWishlist.includes(item.id) ? 'Saved to Wishlist' : 'Save to Wishlist'}
                  >
                    <Heart size={15} fill={currentWishlist.includes(item.id) ? '#EF4444' : 'none'} />
                  </button>
                </div>

                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: '8px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '18px' }}>
                      {item.description}
                    </p>
                  </div>

                  <div
                    style={{
                      paddingTop: '14px',
                      borderTop: '1px solid var(--border-light)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '12px',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      Est: <b style={{ color: 'var(--text-primary)' }}>{item.budget}</b> • {item.roomSize}
                    </span>

                    <span style={{ color: 'var(--color-teal-dark)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span>Get Look</span>
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox Modal */}
        {lightboxItem && (
          <div className="modal-overlay" onClick={() => setLightboxItem(null)}>
            <div
              className="card-luxury"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '780px',
                width: '100%',
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <button
                onClick={() => setLightboxItem(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(11, 31, 58, 0.78)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10,
                }}
              >
                <X size={18} />
              </button>

              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                style={{ width: '100%', height: '360px', objectFit: 'cover' }}
              />

              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                    {lightboxItem.style.toUpperCase()} • {lightboxItem.roomSize}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', color: 'var(--text-primary)', fontWeight: 800 }}>
                    Est. Budget: {lightboxItem.budget}
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>
                  {lightboxItem.title}
                </h3>

                <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.65, marginBottom: '24px' }}>
                  {lightboxItem.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => {
                      setLightboxItem(null);
                      onOpenConsultation();
                    }}
                    className="btn-primary"
                    style={{ padding: '13px 28px' }}
                  >
                    <span>Get This Exact Design For Your Home</span>
                    <ArrowRight size={15} />
                  </button>

                  <button
                    onClick={(e) => toggleWishlist(lightboxItem.id, e)}
                    className="btn-secondary"
                    style={{ padding: '12px 20px' }}
                  >
                    <Heart size={16} fill={currentWishlist.includes(lightboxItem.id) ? '#EF4444' : 'none'} color={currentWishlist.includes(lightboxItem.id) ? '#EF4444' : 'currentColor'} />
                    <span>{currentWishlist.includes(lightboxItem.id) ? 'Saved' : 'Save to Wishlist'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

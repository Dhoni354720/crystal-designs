import React, { useState } from 'react';
import { 
  Sparkles, ChevronRight, Heart, Info, Check, Filter, 
  Maximize2, X, ArrowRight, ShieldCheck, Layers, Grid
} from 'lucide-react';

interface WardrobeHubProps {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate: (route: string) => void;
  onAddToWishlist?: (item: any) => void;
  wishlist?: string[];
}

export const WardrobeHub: React.FC<WardrobeHubProps> = ({
  onOpenConsultation,
  onOpenEstimator,
  onNavigate,
  onAddToWishlist,
  wishlist = []
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'swing' | 'sliding' | 'walkin' | 'organizers'>('all');
  const [selectedWardrobeModal, setSelectedWardrobeModal] = useState<any | null>(null);

  const WARDROBE_ITEMS = [
    {
      id: 'w-swing-01',
      category: 'swing',
      title: 'Floor-to-Ceiling Fluted Glass Swing Wardrobe',
      doorType: 'Hinged Swing (110° Opening)',
      dimensions: 'W: 2400mm x H: 2700mm x D: 600mm',
      hardware: 'Hettich Sensys 8645i concealed hinges + Integrated Damper',
      core: 'IS:710 Marine Calibrated Plywood with Champagne Gold Aluminum Profiles',
      features: 'Full-height 4mm toughened fluted glass with vertical warm 3000K LED profiles and velvet jewelry organizer.',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop&q=80',
      price: '₹1,15,000'
    },
    {
      id: 'w-swing-02',
      category: 'swing',
      title: 'Minimalist Matte PU Lacquer Swing Wardrobe',
      doorType: 'J-Pull Integrated Beveled Edge',
      dimensions: 'W: 1800mm x H: 2400mm x D: 600mm',
      hardware: 'Blum Clip-Top BLUMOTION soft-close with zero-sag steel pins',
      core: 'E0 High-Density Calibrated Core with Italian PU coating',
      features: 'Silk touch anti-fingerprint surface, integrated full-length vanity mirror inside door, and 3 soft-close drawers.',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop&q=80',
      price: '₹84,000'
    },
    {
      id: 'w-sliding-01',
      category: 'sliding',
      title: 'Top-Hung Soft-Closing Inline Sliding Wardrobe',
      doorType: 'Coplanar Flush Sliding (Doors close into one plane)',
      dimensions: 'W: 3000mm x H: 2700mm x D: 650mm',
      hardware: 'Hettich InLine XL / Hafele Slido top-running mechanism',
      core: 'Century Marine BWP with Anti-Warping Steel Tensioners',
      features: 'Zero floor track to accumulate dust. When closed, doors sit completely flush like an architectural feature wall.',
      image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600&auto=format&fit=crop&q=80',
      price: '₹1,45,000'
    },
    {
      id: 'w-sliding-02',
      category: 'sliding',
      title: 'Smoked Grey Mirror 2-Door Sliding Wardrobe',
      doorType: 'Dual Soft-Damped Bottom Rolling',
      dimensions: 'W: 2100mm x H: 2400mm x D: 620mm',
      hardware: 'Heavy-Duty 80kg Aluminum Track with dust-proof felt sweeps',
      core: 'Calibrated Plywood carcass with safety shatter-proof mirror backing',
      features: 'Visually doubles the bedroom floor space while serving as an expansive full-height dressing mirror.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&auto=format&fit=crop&q=80',
      price: '₹98,000'
    },
    {
      id: 'w-walkin-01',
      category: 'walkin',
      title: 'Master Suite Walk-In Closet with Center Island',
      doorType: 'Open-Boutique Architecture with Glass Vitrines',
      dimensions: 'Room Area: 120 sq.ft (Bespoke L & U Configuration)',
      hardware: 'Concealed shelf supports, remote dimmable lighting, Blum Legrabox',
      core: 'Smoked European Walnut Veneer with bronze brushed accents',
      features: 'Central accessory island with glass top for luxury watches, belts, cufflinks, and concealed pullout laundry hampers.',
      image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&auto=format&fit=crop&q=80',
      price: '₹2,65,000'
    },
    {
      id: 'w-org-01',
      category: 'organizers',
      title: 'Velvet-Lined Jewelry & Watch Display Drawer',
      doorType: 'Modular Internal Accessory',
      dimensions: 'W: 600mm / 900mm x H: 120mm x D: 500mm',
      hardware: 'Under-mount synchronized soft-close runners with glass top front',
      core: 'Microfiber suede / velvet compartments',
      features: 'Custom slots for rings, sunglasses, bracelets, and watches with transparent tempered glass inspection cover.',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop&q=80',
      price: '₹9,500'
    },
    {
      id: 'w-org-02',
      category: 'organizers',
      title: 'Telescopic Non-Slip Trouser Pullout Rack',
      doorType: 'Modular Internal Accessory',
      dimensions: 'W: 600mm / 900mm (holds 18 trousers)',
      hardware: 'Damped full extension slide with anti-skid silicone grips',
      core: 'Anodized aluminum bars with ABS spacers',
      features: 'Prevents creasing of formal trousers while allowing instant top-down visibility and effortless retrieval.',
      image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600&auto=format&fit=crop&q=80',
      price: '₹7,200'
    },
    {
      id: 'w-org-03',
      category: 'organizers',
      title: 'Dual-Tier Pull-Down Wardrobe Lift (Hang-Down)',
      doorType: 'High-Ceiling Vertical Storage',
      dimensions: 'W: 750mm - 1150mm adjustable width',
      hardware: 'Hydraulic damper mechanism (holds up to 15 kg of coats/shirts)',
      core: 'Steel chrome arm with ergonomic pull wand',
      features: 'Allows easy access to ceiling-height hanging space without needing stepladders or stools.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&auto=format&fit=crop&q=80',
      price: '₹11,400'
    }
  ];

  const filteredItems = activeTab === 'all'
    ? WARDROBE_ITEMS
    : WARDROBE_ITEMS.filter(w => w.category === activeTab);

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(201, 166, 107, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 50px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Wardrobe Hub: Know Your Wardrobe</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge" style={{ background: 'var(--color-gold-tint)', color: 'var(--color-gold-dark)', borderColor: 'var(--color-gold)' }}>
                <Sparkles size={14} />
                WARDROBE ARCHITECTURE & ERGONOMICS
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Know Your Wardrobe: Swing, Sliding & Walk-In
              </h1>
              <p className="section-subtitle">
                Designed for Indian wardrobes with dedicated sari hanging zones, deep quilt/blanket lofts, concealed safe boxes, and velvet-lined jewelry drawers. Built with anti-warping steel tensioners to ensure 2.7m tall doors stay arrow-straight forever.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => onNavigate('tool-wardrobe-calc')} className="btn-primary" style={{ padding: '14px 24px', fontSize: '13.5px' }}>
                Launch Wardrobe Pricing Tool
              </button>
              <button onClick={onOpenConsultation} className="btn-secondary" style={{ padding: '14px 22px', fontSize: '13.5px' }}>
                Book Wardrobe Designer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Guide: Swing vs Sliding */}
      <section style={{ padding: '40px 0 20px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            <div className="card-luxury" style={{ padding: '30px', borderTop: '4px solid var(--color-teal)' }}>
              <span style={{ fontSize: '11.5px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>Hinged Swing Doors</span>
              <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)', margin: '8px 0 12px' }}>Maximum Visibility & Depth Economy</h3>
              <ul style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '18px' }}>
                <li><strong>100% Visual Access:</strong> Open all doors at once to see your entire wardrobe collection together.</li>
                <li><strong>Internal Door Utility:</strong> Mount accessory mirrors, tie racks, and scarf hangers directly inside.</li>
                <li><strong>Cabinet Depth:</strong> Requires only 600mm external depth since hinges take zero internal space.</li>
                <li><strong>Ideal Room Size:</strong> Requires at least 900mm aisle clearance in front of the bed for door swing.</li>
              </ul>
            </div>

            <div className="card-luxury" style={{ padding: '30px', borderTop: '4px solid var(--color-gold)' }}>
              <span style={{ fontSize: '11.5px', fontWeight: 800, color: 'var(--color-gold-dark)', textTransform: 'uppercase' }}>Soft-Glide Sliding Doors</span>
              <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)', margin: '8px 0 12px' }}>Zero Aisle Encroachment for Compact Rooms</h3>
              <ul style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '18px' }}>
                <li><strong>Zero Space Intrusion:</strong> Doors slide sideways, ideal when bed or nightstand is close.</li>
                <li><strong>Grand Architectural Scale:</strong> Single sliding shutter can span up to 1.5 meters in width.</li>
                <li><strong>Cabinet Depth:</strong> Requires 650mm depth to accommodate the dual aluminum runner tracks.</li>
                <li><strong>Anti-Warping Assurance:</strong> Built-in concealed steel straightening tensioners inside every door.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section style={{ padding: '30px 0 10px' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px' }}>
            {[
              { id: 'all', label: 'All Designs' },
              { id: 'swing', label: 'Swing Door Wardrobes' },
              { id: 'sliding', label: 'Sliding Door Wardrobes' },
              { id: 'walkin', label: 'Walk-In Closets & Islands' },
              { id: 'organizers', label: 'Internal Smart Organizers' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  border: activeTab === tab.id ? '2px solid var(--color-gold)' : '1px solid var(--border-medium)',
                  background: activeTab === tab.id ? 'var(--bg-surface)' : 'rgba(255,255,255,0.6)',
                  color: activeTab === tab.id ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: activeTab === tab.id ? 800 : 600,
                  fontSize: '13px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: activeTab === tab.id ? '0 4px 15px rgba(201, 166, 107, 0.15)' : 'none'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Wardrobes Grid */}
      <section style={{ padding: '20px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '26px' }}>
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
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
              >
                <div>
                  <div style={{ position: 'relative', height: '230px', overflow: 'hidden' }}>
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
                          background: 'rgba(255,255,255,0.9)',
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

                    <div style={{ position: 'absolute', bottom: '12px', left: '12px', background: 'rgba(11, 31, 58, 0.85)', backdropFilter: 'blur(8px)', color: '#fff', padding: '4px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>
                      {item.doorType}
                    </div>
                  </div>

                  <div style={{ padding: '24px' }}>
                    <div style={{ fontSize: '11.5px', color: 'var(--color-gold-dark)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>
                      {item.category.toUpperCase()} CONFIGURATION
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '8px', lineHeight: 1.3 }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                      {item.features}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '18px' }}>
                      <div><strong>Dim:</strong> {item.dimensions}</div>
                      <div><strong>Hardware:</strong> {item.hardware}</div>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 24px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Typical Layout Price</span>
                    <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>{item.price}</div>
                  </div>

                  <button
                    onClick={() => setSelectedWardrobeModal(item)}
                    className="btn-secondary"
                    style={{ padding: '8px 16px', fontSize: '12.5px' }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wardrobe Detail Modal */}
      {selectedWardrobeModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.65)',
            backdropFilter: 'blur(8px)',
            zIndex: 110,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setSelectedWardrobeModal(null)}
        >
          <div
            style={{
              background: 'var(--bg-surface)',
              borderRadius: '20px',
              maxWidth: '650px',
              width: '100%',
              padding: '36px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedWardrobeModal(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            >
              <X size={24} />
            </button>

            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-gold-dark)', textTransform: 'uppercase' }}>
              WARDROBE ARCHITECTURAL SPECIFICATION
            </span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', marginTop: '4px', marginBottom: '16px' }}>
              {selectedWardrobeModal.title}
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '24px' }}>
              <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Door Type</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{selectedWardrobeModal.doorType}</div>
              </div>
              <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Dimensions</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{selectedWardrobeModal.dimensions}</div>
              </div>
              <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Core Substrate</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{selectedWardrobeModal.core}</div>
              </div>
              <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Hardware Specification</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{selectedWardrobeModal.hardware}</div>
              </div>
            </div>

            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
              {selectedWardrobeModal.features} Includes anti-termite guarantee, anti-warp internal steel tension rods, and German soft-close dampening tested for 100,000 smooth cycles.
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Estimated Specification Rate</span>
                <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--color-gold-dark)' }}>{selectedWardrobeModal.price}</div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => {
                    onAddToWishlist && onAddToWishlist(selectedWardrobeModal);
                    setSelectedWardrobeModal(null);
                  }}
                  className="btn-secondary"
                  style={{ padding: '12px 20px' }}
                >
                  <Heart size={16} />
                  <span>Save to Wishlist</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedWardrobeModal(null);
                    onOpenConsultation();
                  }}
                  className="btn-primary"
                  style={{ padding: '12px 22px' }}
                >
                  Request Custom Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default WardrobeHub;

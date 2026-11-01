import React, { useState } from 'react';
import { 
  Sparkles, ChevronRight, Heart, Info, Check, Filter, 
  Maximize2, X, ArrowRight, ShieldCheck, Flame, Droplets, Layers
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface KitchenHubProps {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate: (route: string) => void;
  onAddToWishlist?: (item: any) => void;
  wishlist?: string[];
}

export const KitchenHub: React.FC<KitchenHubProps> = ({
  onOpenConsultation,
  onOpenEstimator,
  onNavigate,
  onAddToWishlist,
  wishlist = []
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'base' | 'wall' | 'tall' | 'corner' | 'handles' | 'finishes'>('all');
  const [selectedFinish, setSelectedFinish] = useState<string>('acrylic');
  const [selectedItemModal, setSelectedItemModal] = useState<any | null>(null);

  // Finishes List
  const FINISHES = [
    {
      id: 'acrylic',
      name: 'Senosan 2mm High-Gloss Acrylic',
      origin: 'Austria',
      features: 'Mirror-like glass finish, UV-resistant, scratch-buffable',
      colorSwatch: '#1A365D',
      texture: 'Gloss',
      warranty: '10 Years',
      startingPrice: '₹1,850/sq.ft'
    },
    {
      id: 'laminate',
      name: 'Merino 1.0mm Anti-Bacterial Laminate',
      origin: 'India',
      features: 'Heavy scratch resistance, heat tolerant up to 180°C, zero maintenance',
      colorSwatch: '#8C7A6B',
      texture: 'Matte / Suede',
      warranty: '10 Years',
      startingPrice: '₹1,200/sq.ft'
    },
    {
      id: 'pu',
      name: 'Sayerlack Italian 7-Coat PU Lacquer',
      origin: 'Italy',
      features: 'Seamless seamless routed profile, silky satin touch, no visible joints',
      colorSwatch: '#2BB6B0',
      texture: 'Satin Silk',
      warranty: '10 Years',
      startingPrice: '₹2,400/sq.ft'
    },
    {
      id: 'veneer',
      name: 'Natural Smoked Teak / Oak Veneer',
      origin: 'Germany / Burma',
      features: 'Hand-picked organic grain, open pore PU sealed, authentic architectural timber',
      colorSwatch: '#5C4033',
      texture: 'Open Pore Wood',
      warranty: '10 Years',
      startingPrice: '₹2,900/sq.ft'
    },
    {
      id: 'glass',
      name: 'Saint-Gobain Lacquered Toughened Glass',
      origin: 'France',
      features: '4mm toughened glass mounted on anodized aluminum frame, 100% waterproof',
      colorSwatch: '#0B1F3A',
      texture: 'High Reflective',
      warranty: '15 Years',
      startingPrice: '₹3,200/sq.ft'
    }
  ];

  // Component Catalog Items
  const COMPONENTS = [
    {
      id: 'k-base-01',
      category: 'base',
      title: 'Tandembox High-Capacity Cutlery Drawer',
      dimensions: 'W: 600mm x H: 720mm x D: 560mm',
      capacity: '40 kg Dynamic Load',
      hardware: 'Blum Tandembox / Hettich InnoTech with integrated soft-close',
      core: 'IS:710 Marine Calibrated Plywood (Club Prime)',
      description: 'Precision compartmentalized drawer for knives, spice jars, and silverware with anti-slip rubber matting.',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop&q=80',
      price: '₹14,500'
    },
    {
      id: 'k-base-02',
      category: 'base',
      title: 'Heavy-Duty Under-Sink Pullout & Waste Bin',
      dimensions: 'W: 900mm x H: 720mm x D: 560mm',
      capacity: '50 kg Dynamic Load',
      hardware: 'Corrosion-proof 304 Stainless Steel with U-shaped cutout',
      core: 'HydroShield™ 100% Waterproof Composite Marine Core',
      description: 'Engineered specifically around sink plumbing traps with twin segregated recycling bins and detergent caddy.',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
      price: '₹18,200'
    },
    {
      id: 'k-wall-01',
      category: 'wall',
      title: 'Aventos HF Bi-Fold Lift-Up Shutter Unit',
      dimensions: 'W: 900mm x H: 720mm x D: 350mm',
      capacity: 'Smooth Stop at Any Angle',
      hardware: 'Blum Aventos HF mechanical servo lift system',
      core: '18mm Calibrated BWP Plywood with off-white liner',
      description: 'Both shutters fold effortlessly upwards, staying completely out of your head space while cooking.',
      image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&auto=format&fit=crop&q=80',
      price: '₹22,800'
    },
    {
      id: 'k-wall-02',
      category: 'wall',
      title: 'Fluted Glass Display Cabinet with Warm LED',
      dimensions: 'W: 600mm x H: 900mm x D: 350mm',
      capacity: 'Tempered Glass Shelves',
      hardware: 'Slimline Champagne Gold aluminum frame with concealed hinges',
      core: 'E0 Moisture-Resistant Calibrated Carcass',
      description: 'Concealed 3000K warm vertical LED light channels illuminating fine dinnerware and crystal glasses.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
      price: '₹16,400'
    },
    {
      id: 'k-tall-01',
      category: 'tall',
      title: 'Full-Height Dispensa Chef Pantry Pullout',
      dimensions: 'W: 450mm x H: 2100mm x D: 560mm',
      capacity: '100 kg Total Dynamic Load',
      hardware: 'Kesseböhmer German synchronized heavy-duty runner',
      core: 'IS:710 Marine Grade structural column',
      description: 'The entire 2.1-meter pantry pulls out smoothly with a single finger touch, providing two-sided visual access to 6 tiers of groceries.',
      image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=600&auto=format&fit=crop&q=80',
      price: '₹48,000'
    },
    {
      id: 'k-tall-02',
      category: 'tall',
      title: 'Built-in Oven & Microwave Appliance Tower',
      dimensions: 'W: 600mm x H: 2100mm x D: 600mm',
      capacity: 'High-Thermal Heat Baffles',
      hardware: 'Reinforced heavy-duty base shelf with thermal ventilation duct',
      core: 'Fire-Retardant BWP Plywood with metal heat shields',
      description: 'Seamless integration for 60cm built-in microwave, convection oven, and lower deep warming drawer.',
      image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=600&auto=format&fit=crop&q=80',
      price: '₹26,500'
    },
    {
      id: 'k-corner-01',
      category: 'corner',
      title: 'LeMans II Blind Corner Swivel Trays',
      dimensions: 'W: 900mm Corner x H: 720mm x D: 560mm',
      capacity: '25 kg per shelf (50 kg total)',
      hardware: 'Kesseböhmer LeMans II fluid ergonomic curve mechanism',
      core: 'Marine Plywood corner cabinet with 2mm PUR edge banding',
      description: 'Each kidney-shaped tray swings out completely 85 degrees outside the cabinet carcass for 100% blind corner utilization.',
      image: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=600&auto=format&fit=crop&q=80',
      price: '₹34,000'
    },
    {
      id: 'k-corner-02',
      category: 'corner',
      title: 'Magic Corner Smart Pullout Basket System',
      dimensions: 'W: 1050mm Corner x H: 720mm x D: 560mm',
      capacity: '40 kg Total Load',
      hardware: 'Hafele / Hettich 4-Basket articulated linkage',
      core: 'Calibrated BWP Marine Core',
      description: 'Pulling the front door brings the front baskets outside while simultaneously sliding back-corner baskets forward into easy reach.',
      image: 'https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=600&auto=format&fit=crop&q=80',
      price: '₹38,500'
    },
    {
      id: 'k-handle-01',
      category: 'handles',
      title: 'Seamless Gola Aluminum Profile System',
      dimensions: 'Continuous J and C profiles',
      capacity: 'Zero Protrusions',
      hardware: 'Matte Black / Champagne Gold anodized aluminum extrusion',
      core: 'Recessed carcass channel groove',
      description: 'Modern handle-less aesthetic allowing hands to easily open doors from the top or bottom edge.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
      price: '₹1,200/meter'
    },
    {
      id: 'k-handle-02',
      category: 'handles',
      title: 'Knurled Solid Brass T-Bar Handle',
      dimensions: 'L: 160mm x Projection: 35mm',
      capacity: 'Solid Forged Brass',
      hardware: 'Anti-tarnish PVD coated brushed brass finish',
      core: 'Direct machine bolt fastening',
      description: 'Industrial luxury tactile knurled diamond pattern with comfortable ergonomic grip.',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
      price: '₹1,850/piece'
    }
  ];

  const filteredComponents = activeCategory === 'all' 
    ? COMPONENTS 
    : COMPONENTS.filter(c => c.category === activeCategory);

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 50px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Kitchen Hub: Know Your Kitchen</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge">
                <Sparkles size={14} />
                MODULAR KITCHEN ENGINEERING
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Know Your Kitchen: The Component Anatomy
              </h1>
              <p className="section-subtitle">
                An Indian kitchen endures extreme heat, turmeric staining, high humidity, and heavy pressure cooker cookware. Explore our millimeter-engineered cabinets, Austrian high-gloss acrylics, and German corner mechanisms.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => onNavigate('tool-kitchen-calc')} className="btn-primary" style={{ padding: '14px 24px', fontSize: '13.5px' }}>
                Launch Kitchen Cost Calculator
              </button>
              <button onClick={onOpenConsultation} className="btn-secondary" style={{ padding: '14px 22px', fontSize: '13.5px' }}>
                Book Kitchen Designer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Finishes & Swatches Interactive Strip */}
      <section style={{ padding: '40px 0 20px' }}>
        <div className="container">
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-medium)', borderRadius: '20px', padding: '32px', boxShadow: 'var(--shadow-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
              <div>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-teal-dark)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  SURFACE ARCHITECTURE
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--color-navy)', marginTop: '4px' }}>
                  5 Master Finishes for Indian Kitchens
                </h3>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Click any finish to view engineering specs & rates
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              {FINISHES.map((f) => (
                <div
                  key={f.id}
                  onClick={() => setSelectedFinish(f.id)}
                  style={{
                    padding: '20px',
                    borderRadius: '14px',
                    border: selectedFinish === f.id ? '2px solid var(--color-teal)' : '1px solid var(--border-light)',
                    background: selectedFinish === f.id ? 'rgba(43, 182, 176, 0.05)' : 'var(--bg-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: f.colorSwatch, border: '2px solid #fff', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }} />
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{f.origin}</span>
                  </div>
                  <h4 style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '6px' }}>{f.name}</h4>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' }}>{f.features}</div>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-teal-dark)' }}>{f.startingPrice}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section style={{ padding: '30px 0 10px' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px' }}>
            {[
              { id: 'all', label: 'All Components' },
              { id: 'base', label: 'Base Cabinets (Drawers & Sinks)' },
              { id: 'wall', label: 'Wall Cabinets & Lift-Ups' },
              { id: 'tall', label: 'Tall Units & Pantries' },
              { id: 'corner', label: 'Corner Solutions (LeMans & Carousel)' },
              { id: 'handles', label: 'Handles & Gola Profiles' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  border: activeCategory === tab.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                  background: activeCategory === tab.id ? 'var(--bg-surface)' : 'rgba(255,255,255,0.6)',
                  color: activeCategory === tab.id ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: activeCategory === tab.id ? 800 : 600,
                  fontSize: '13px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: activeCategory === tab.id ? '0 4px 15px rgba(43, 182, 176, 0.15)' : 'none'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Components Grid */}
      <section style={{ padding: '20px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '26px' }}>
            {filteredComponents.map((item) => (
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
                  <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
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
                      {item.capacity}
                    </div>
                  </div>

                  <div style={{ padding: '24px' }}>
                    <div style={{ fontSize: '11.5px', color: 'var(--color-teal-dark)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>
                      {item.category.toUpperCase()} UNIT
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '8px', lineHeight: 1.3 }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                      {item.description}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '18px' }}>
                      <div><strong>Dim:</strong> {item.dimensions}</div>
                      <div><strong>Hardware:</strong> {item.hardware}</div>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 24px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Typical Spec Price</span>
                    <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>{item.price}</div>
                  </div>

                  <button
                    onClick={() => setSelectedItemModal(item)}
                    className="btn-secondary"
                    style={{ padding: '8px 16px', fontSize: '12.5px' }}
                  >
                    View Engineering Specs
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Component Detail Modal */}
      {selectedItemModal && (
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
          onClick={() => setSelectedItemModal(null)}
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
              onClick={() => setSelectedItemModal(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            >
              <X size={24} />
            </button>

            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
              ENGINEERING SPECIFICATION SHEET
            </span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', marginTop: '4px', marginBottom: '16px' }}>
              {selectedItemModal.title}
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '24px' }}>
              <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Dimensions</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{selectedItemModal.dimensions}</div>
              </div>
              <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Load Capacity</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{selectedItemModal.capacity}</div>
              </div>
              <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Core Substrate</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{selectedItemModal.core}</div>
              </div>
              <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Hardware Specification</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>{selectedItemModal.hardware}</div>
              </div>
            </div>

            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
              {selectedItemModal.description} All carcasses include 2mm PUR waterproof edge banding, anti-bacterial off-white balance liner, and 100,000 continuous cycle opening certification.
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Estimated Component Rate</span>
                <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--color-teal-dark)' }}>{selectedItemModal.price}</div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => {
                    onAddToWishlist && onAddToWishlist(selectedItemModal);
                    setSelectedItemModal(null);
                  }}
                  className="btn-secondary"
                  style={{ padding: '12px 20px' }}
                >
                  <Heart size={16} />
                  <span>Save to Wishlist</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedItemModal(null);
                    onOpenConsultation();
                  }}
                  className="btn-primary"
                  style={{ padding: '12px 22px' }}
                >
                  Include in My Layout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default KitchenHub;

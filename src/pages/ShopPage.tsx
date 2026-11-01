import React, { useState } from 'react';
import { 
  ShoppingBag, Sparkles, ChevronRight, Heart, Filter, 
  Eye, X, Plus, Minus, Trash2, CheckCircle2, ArrowRight, ShieldCheck
} from 'lucide-react';

interface ShopProduct {
  id: string;
  name: string;
  category: 'furniture' | 'lighting' | 'rugs' | 'decor';
  categoryLabel: string;
  price: number;
  originalPrice: number;
  dimensions: string;
  materials: string;
  image: string;
  description: string;
  rating: number;
  inStock: boolean;
}

interface ShopPageProps {
  onOpenConsultation: () => void;
  onNavigate: (route: string) => void;
  onAddToWishlist?: (item: any) => void;
  wishlist?: string[];
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onOpenConsultation,
  onNavigate,
  onAddToWishlist,
  wishlist = []
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProductModal, setSelectedProductModal] = useState<ShopProduct | null>(null);
  const [cart, setCart] = useState<{ product: ShopProduct; quantity: number }[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // 24 Curated luxury furniture and decor products
  const PRODUCTS: ShopProduct[] = [
    // Furniture (6)
    {
      id: 'sp-01',
      name: 'The Aurelia Italian Bouclé Curved 3-Seater Sofa',
      category: 'furniture',
      categoryLabel: 'Living Furniture',
      price: 84500,
      originalPrice: 105000,
      dimensions: 'W: 2200mm x D: 950mm x H: 780mm',
      materials: 'Solid kiln-dried teak frame + High-resilience 45D foam + Ivory Bouclé',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80',
      description: 'Organic sculptural curve design with ultra-plush bouclé upholstery and concealed walnut plinth base.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-02',
      name: 'Monolithic Fluted Travertine Marble Coffee Table',
      category: 'furniture',
      categoryLabel: 'Living Furniture',
      price: 42000,
      originalPrice: 52000,
      dimensions: 'Dia: 900mm x H: 380mm',
      materials: 'Natural unfilled Roman Travertine stone + Honed matte finish',
      image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986b88?w=600&auto=format&fit=crop&q=80',
      description: 'Hand-carved fluted cylindrical base with chamfered circular travertine top. Pure architectural luxury.',
      rating: 4.8,
      inStock: true
    },
    {
      id: 'sp-03',
      name: 'The Hans Lounge Accent Chair in Cognac Leather',
      category: 'furniture',
      categoryLabel: 'Living Furniture',
      price: 36500,
      originalPrice: 45000,
      dimensions: 'W: 760mm x D: 820mm x H: 740mm',
      materials: 'Brushed Champagne Gold stainless steel + Top-grain aniline leather',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80',
      description: 'Mid-century cantilevered silhouette providing ergonomic lumbar support and statement living room character.',
      rating: 5.0,
      inStock: true
    },
    {
      id: 'sp-04',
      name: 'Smoked Oak Chevron 6-Seater Dining Table',
      category: 'furniture',
      categoryLabel: 'Dining Furniture',
      price: 72000,
      originalPrice: 88000,
      dimensions: 'L: 1800mm x W: 950mm x H: 760mm',
      materials: 'Solid American White Oak + Smoked natural oil PU seal',
      image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=600&auto=format&fit=crop&q=80',
      description: 'Chevron parquet tabletop with chamfered comfort edges and architectural angled trestle legs.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-05',
      name: 'The Kyoto Low-Profile Floating Bed Frame',
      category: 'furniture',
      categoryLabel: 'Bedroom Furniture',
      price: 68000,
      originalPrice: 82000,
      dimensions: 'King Size: 1800mm x 2000mm Mattress footprint',
      materials: 'Calibrated BWP Marine Ply + Walnut Veneer + Concealed LED base',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&auto=format&fit=crop&q=80',
      description: 'Japanese-inspired cantilevered floating plinth with built-in wireless phone charging nightstands.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-06',
      name: 'Upholstered Fluted Velvet Dining Chairs (Set of 2)',
      category: 'furniture',
      categoryLabel: 'Dining Furniture',
      price: 24500,
      originalPrice: 30000,
      dimensions: 'W: 520mm x D: 560mm x H: 840mm',
      materials: 'Pet-friendly velvet + Matte black steel legs with brass ferrule shoes',
      image: 'https://images.unsplash.com/photo-1580481077195-c266a21e6490?w=600&auto=format&fit=crop&q=80',
      description: 'Ergonomic curved backrest with vertical channel tufting for long, relaxed dinner conversations.',
      rating: 4.7,
      inStock: true
    },

    // Lighting (6)
    {
      id: 'sp-07',
      name: 'The Linear Constellation Dining Chandelier',
      category: 'lighting',
      categoryLabel: 'Architectural Lighting',
      price: 32000,
      originalPrice: 42000,
      dimensions: 'L: 1200mm x Drop: 1500mm adjustable',
      materials: 'Hand-blown frosted opal glass orbs + Brushed brass stem',
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80',
      description: 'Warm 2700K dimmable LED spheres radiating gentle, glare-free light over dining tables and islands.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-08',
      name: 'Brushed Brass Arc Minimalist Floor Lamp',
      category: 'lighting',
      categoryLabel: 'Architectural Lighting',
      price: 18500,
      originalPrice: 24000,
      dimensions: 'H: 2100mm x Reach: 1600mm',
      materials: 'Solid heavy Nero Marquina marble base + Anodized brass arm',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
      description: 'Sweeping architectural curve that projects downward lighting over sofas without ceiling drilling.',
      rating: 4.8,
      inStock: true
    },
    {
      id: 'sp-09',
      name: 'The Alabaster Stone Sconce (Set of 2)',
      category: 'lighting',
      categoryLabel: 'Wall Lights',
      price: 16800,
      originalPrice: 21000,
      dimensions: 'W: 160mm x H: 280mm x Projection: 90mm',
      materials: 'Natural carved Spanish Alabaster stone + Brass mounting plate',
      image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=600&auto=format&fit=crop&q=80',
      description: 'Translucent stone veins glow with golden candlelight warmth. Ideal for bedside or powder room.',
      rating: 5.0,
      inStock: true
    },
    {
      id: 'sp-10',
      name: 'Ceramic Ribbed Mushroom Table Lamp',
      category: 'lighting',
      categoryLabel: 'Ambient Lighting',
      price: 9200,
      originalPrice: 12500,
      dimensions: 'Dia: 320mm x H: 420mm',
      materials: 'Matte terracotta ceramic base + Pleated linen shade',
      image: 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?w=600&auto=format&fit=crop&q=80',
      description: 'Tactile earthy ceramic finish with tactile cord switch and ambient warm glow for nightstands.',
      rating: 4.7,
      inStock: true
    },
    {
      id: 'sp-11',
      name: 'Magnetic Track Linear Spot Light (Set of 4)',
      category: 'lighting',
      categoryLabel: 'Architectural Lighting',
      price: 14500,
      originalPrice: 18000,
      dimensions: 'L: 300mm per unit, 48V Low Voltage',
      materials: 'Die-cast black aluminum + Dark-light anti-glare lens',
      image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&auto=format&fit=crop&q=80',
      description: 'Click-in magnetic ceiling track spots with CRI 95+ museum-grade color rendering index.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-12',
      name: 'The Geometric Brass Pendant Trio',
      category: 'lighting',
      categoryLabel: 'Pendant Lights',
      price: 21000,
      originalPrice: 27000,
      dimensions: 'Dia: 250mm each, adjustable suspension',
      materials: 'Spun solid brass with anti-tarnish electroplating',
      image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=600&auto=format&fit=crop&q=80',
      description: 'Three distinct geometric silhouettes grouped for kitchen breakfast counters and foyer foyers.',
      rating: 4.8,
      inStock: true
    },

    // Rugs & Soft Furnishings (6)
    {
      id: 'sp-13',
      name: 'The Oushak Hand-Knotted Wool & Bamboo Silk Rug (8x10 ft)',
      category: 'rugs',
      categoryLabel: 'Rugs & Linens',
      price: 58000,
      originalPrice: 75000,
      dimensions: '2400mm x 3000mm (8x10 ft)',
      materials: '80% New Zealand Wool + 20% Hand-spun Bamboo Silk',
      image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=80',
      description: 'Subtle distressed geometric motif in soft ivory, muted sage, and warm gold. Hand-washed luster.',
      rating: 5.0,
      inStock: true
    },
    {
      id: 'sp-14',
      name: 'Pure Belgian Washed Linen Duvet & Pillow Set',
      category: 'rugs',
      categoryLabel: 'Rugs & Linens',
      price: 16500,
      originalPrice: 21000,
      dimensions: 'King Size (2700mm x 2400mm) + 2 Standard Shams',
      materials: '100% Organic European Flax Linen (180 GSM)',
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&auto=format&fit=crop&q=80',
      description: 'Naturally breathable, temperature-regulating washed linen in soothing warm ivory cream.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-15',
      name: 'Hand-Tufted Moroccan Berber High-Pile Rug (6x9 ft)',
      category: 'rugs',
      categoryLabel: 'Rugs & Linens',
      price: 34000,
      originalPrice: 44000,
      dimensions: '1800mm x 2700mm (6x9 ft)',
      materials: '100% Unbleached Virgin Wool + Cotton backing',
      image: 'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?w=600&auto=format&fit=crop&q=80',
      description: 'Plush 35mm pile height with classic charcoal diamond lines. Unrivaled bedroom barefoot comfort.',
      rating: 4.8,
      inStock: true
    },
    {
      id: 'sp-16',
      name: 'Raw Mulberry Silk Cushion Covers (Set of 4)',
      category: 'rugs',
      categoryLabel: 'Rugs & Linens',
      price: 7800,
      originalPrice: 9800,
      dimensions: '450mm x 450mm (18x18 in)',
      materials: '100% Hand-woven Bhagalpur Matka Silk',
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&auto=format&fit=crop&q=80',
      description: 'Rich slub texture in peacock teal, burnt sienna, antique gold, and deep midnight navy.',
      rating: 4.8,
      inStock: true
    },
    {
      id: 'sp-17',
      name: 'Cashmere Wool Throw Blanket with Fringe',
      category: 'rugs',
      categoryLabel: 'Rugs & Linens',
      price: 12500,
      originalPrice: 16000,
      dimensions: '1300mm x 1800mm',
      materials: 'Ultra-fine Himalayan Cashmere blend',
      image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=600&auto=format&fit=crop&q=80',
      description: 'Lightweight cloud-soft warmth draped effortlessly over armchair backrests and master beds.',
      rating: 5.0,
      inStock: true
    },
    {
      id: 'sp-18',
      name: 'Jute & Recycled Cotton Textured Runner (2.5x8 ft)',
      category: 'rugs',
      categoryLabel: 'Rugs & Linens',
      price: 8900,
      originalPrice: 11500,
      dimensions: '750mm x 2400mm',
      materials: 'Natural braided jute fibers with woven ivory cotton',
      image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=80',
      description: 'Durable, high-traffic entryway corridor runner with natural earthy tactile charm.',
      rating: 4.7,
      inStock: true
    },

    // Wall Art & Decor (6)
    {
      id: 'sp-19',
      name: 'Handcrafted Solid Brass Floating Urli Bowl',
      category: 'decor',
      categoryLabel: 'Art & Decor',
      price: 14800,
      originalPrice: 19000,
      dimensions: 'Dia: 460mm x H: 140mm',
      materials: 'Cast pure bell metal brass with brushed satin lacquer',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80',
      description: 'Traditional artisanal vessel for floating marigolds and jasmine petals at entrance foyers.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-20',
      name: 'The Architectural Arch Wall Vanity Mirror',
      category: 'decor',
      categoryLabel: 'Art & Decor',
      price: 18500,
      originalPrice: 24000,
      dimensions: 'W: 800mm x H: 1800mm full height',
      materials: 'Champagne Gold anodized metal frame + Saint-Gobain 5mm mirror',
      image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=600&auto=format&fit=crop&q=80',
      description: 'Full-length arched statement mirror designed to lean elegantly or mount securely flush to drywall.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-21',
      name: 'Minimalist Textured Plaster Relief Art (Set of 2)',
      category: 'decor',
      categoryLabel: 'Art & Decor',
      price: 22000,
      originalPrice: 28000,
      dimensions: 'W: 600mm x H: 900mm each',
      materials: 'Italian lime plaster on canvas + Natural oak float frame',
      image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
      description: 'Three-dimensional wave ridges creating shifting shadow gradients under ambient lighting.',
      rating: 4.8,
      inStock: true
    },
    {
      id: 'sp-22',
      name: 'Hand-Thrown Ceramic Sculptural Vases (Trio)',
      category: 'decor',
      categoryLabel: 'Art & Decor',
      price: 9500,
      originalPrice: 12500,
      dimensions: 'H: 380mm, 280mm, 180mm',
      materials: 'Matte stoneware with reactive oatmeal glaze',
      image: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=600&auto=format&fit=crop&q=80',
      description: 'Asymmetric organic vessels curated for dried eucalyptus and pampas grass consoles.',
      rating: 4.7,
      inStock: true
    },
    {
      id: 'sp-23',
      name: 'Solid Nero Marquina Marble Bookends',
      category: 'decor',
      categoryLabel: 'Art & Decor',
      price: 7400,
      originalPrice: 9500,
      dimensions: 'W: 100mm x D: 80mm x H: 180mm (Pair)',
      materials: 'Honed black Spanish marble with striking white calcite veins',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
      description: 'Heavy 4.2 kg stone pair to anchor your study bookshelf collection with monolithic gravity.',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'sp-24',
      name: 'Concealed Scent Diffuser & Stone Oil Burner',
      category: 'decor',
      categoryLabel: 'Art & Decor',
      price: 5800,
      originalPrice: 7500,
      dimensions: 'Dia: 120mm x H: 160mm',
      materials: 'Solid soapstone vessel with brass tea-light cradle',
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&auto=format&fit=crop&q=80',
      description: 'Diffuses Mysore sandalwood and Kerala vetiver essential oils without harsh artificial smoke.',
      rating: 4.8,
      inStock: true
    }
  ];

  const filteredProducts = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const addToCart = (product: ShopProduct) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    setCartDrawerOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as any);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Furnishings & Decor Shop (24 Items)</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge">
                <ShoppingBag size={14} />
                THE CRYSTAL CURATED ATELIER
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Handpicked Furniture, Lighting & Luxury Decor
              </h1>
              <p className="section-subtitle">
                Designed to harmonize with our interior projects. Manufactured with solid kilned hardwoods, natural travertine, hand-spun silks, and pure brass. White-glove free delivery in all 19 cities.
              </p>
            </div>

            <button
              onClick={() => setCartDrawerOpen(true)}
              className="btn-primary"
              style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <ShoppingBag size={18} />
              <span>Cart ({totalCartCount}) • ₹{subtotal.toLocaleString('en-IN')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section style={{ padding: '20px 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '6px' }}>
            {[
              { id: 'all', label: 'All Products (24)' },
              { id: 'furniture', label: 'Living & Dining Furniture' },
              { id: 'lighting', label: 'Chandelier & Wall Lighting' },
              { id: 'rugs', label: 'Hand-Knotted Rugs & Linens' },
              { id: 'decor', label: 'Wall Mirrors & Brass Decor' }
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '8px',
                  border: selectedCategory === c.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                  background: selectedCategory === c.id ? 'var(--color-teal-tint)' : 'transparent',
                  color: selectedCategory === c.id ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="card-luxury"
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s'
                }}
              >
                <div>
                  <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', top: '14px', right: '14px' }}>
                      <button
                        onClick={() => onAddToWishlist && onAddToWishlist(product)}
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
                      >
                        <Heart
                          size={18}
                          color={wishlist.includes(product.id) ? '#EF4444' : 'var(--color-navy)'}
                          fill={wishlist.includes(product.id) ? '#EF4444' : 'none'}
                        />
                      </button>
                    </div>

                    <div style={{ position: 'absolute', bottom: '12px', left: '12px', background: 'rgba(11, 31, 58, 0.88)', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>
                      {product.categoryLabel}
                    </div>
                  </div>

                  <div style={{ padding: '24px' }}>
                    <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--color-navy)', lineHeight: 1.35, marginBottom: '8px' }}>
                      {product.name}
                    </h3>

                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                      {product.description}
                    </p>

                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                      <strong>Materials:</strong> {product.materials}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 24px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                      <span style={{ fontSize: '20px', fontWeight: 900, color: 'var(--color-navy)' }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                      Free White-Glove Shipping
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => setSelectedProductModal(product)}
                      className="btn-secondary"
                      style={{ padding: '8px 12px', fontSize: '12px' }}
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => addToCart(product)}
                      className="btn-primary"
                      style={{ padding: '8px 16px', fontSize: '12.5px' }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Drawer */}
      {cartDrawerOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 130,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
          onClick={() => setCartDrawerOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '460px',
              height: '100%',
              background: 'var(--bg-surface)',
              padding: '30px',
              boxShadow: '-10px 0 40px rgba(0,0,0,0.2)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShoppingBag size={20} color="var(--color-teal)" />
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>
                    Your Furnishings Cart ({totalCartCount})
                  </h3>
                </div>
                <button onClick={() => setCartDrawerOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  <X size={20} />
                </button>
              </div>

              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px 0', color: 'var(--text-muted)' }}>
                  <ShoppingBag size={48} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '55vh', overflowY: 'auto', paddingRight: '6px' }}>
                  {cart.map((item) => (
                    <div key={item.product.id} style={{ display: 'flex', gap: '14px', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '14px' }}>
                      <img src={item.product.image} alt={item.product.name} style={{ width: '64px', height: '64px', borderRadius: '10px', objectFit: 'cover' }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--color-navy)', lineHeight: 1.3 }}>{item.product.name}</h4>
                        <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-teal-dark)', marginTop: '2px' }}>₹{item.product.price.toLocaleString('en-IN')}</div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button onClick={() => updateQuantity(item.product.id, -1)} style={{ width: '26px', height: '26px', borderRadius: '50%', border: '1px solid var(--border-medium)', background: 'var(--bg-secondary)', cursor: 'pointer' }}>-</button>
                        <span style={{ fontSize: '13px', fontWeight: 700 }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, 1)} style={{ width: '26px', height: '26px', borderRadius: '50%', border: '1px solid var(--border-medium)', background: 'var(--bg-secondary)', cursor: 'pointer' }}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  <span>Subtotal:</span>
                  <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  <span>White-Glove Delivery (19 Cities):</span>
                  <strong style={{ color: 'var(--color-teal-dark)' }}>FREE</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900, color: 'var(--color-navy)', marginBottom: '20px' }}>
                  <span>Total Amount:</span>
                  <span style={{ color: 'var(--color-teal-dark)' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <button
                  onClick={() => {
                    setCartDrawerOpen(false);
                    setCheckoutModalOpen(true);
                  }}
                  className="btn-primary"
                  style={{ width: '100%', padding: '14px', fontSize: '14px' }}
                >
                  Proceed to Mock Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mock Checkout Modal */}
      {checkoutModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 140,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setCheckoutModalOpen(false)}
        >
          <div
            style={{
              background: 'var(--bg-surface)',
              borderRadius: '24px',
              maxWidth: '520px',
              width: '100%',
              padding: '36px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                setCheckoutModalOpen(false);
                setCheckoutSuccess(false);
              }}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            >
              <X size={22} />
            </button>

            {!checkoutSuccess ? (
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                  SECURE MOCK CHECKOUT
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--color-navy)', margin: '4px 0 16px' }}>
                  Confirm Delivery Details
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                  <input type="text" placeholder="Full Delivery Name" defaultValue="Vikramaditya Deshmukh" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                  <input type="tel" placeholder="10-digit Phone" defaultValue="9820144820" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                  <input type="text" placeholder="Delivery Address" defaultValue="Apartment 1402, Tower B, Oberoi Springs" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }} />
                  <select style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }}>
                    <option>Mumbai (Free White-Glove Delivery)</option>
                    <option>Bengaluru</option>
                    <option>Delhi NCR</option>
                    <option>Hyderabad</option>
                    <option>Pune</option>
                  </select>
                </div>

                <div style={{ padding: '14px', background: 'var(--bg-secondary)', borderRadius: '12px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Payment Mode:</div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)' }}>Mock UPI / Net Banking (Sandbox)</div>
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--color-teal-dark)' }}>₹{subtotal.toLocaleString('en-IN')}</div>
                </div>

                <button
                  onClick={() => {
                    setCheckoutSuccess(true);
                    setCart([]);
                  }}
                  className="btn-primary"
                  style={{ width: '100%', padding: '14px' }}
                >
                  Confirm & Simulate Payment
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <CheckCircle2 size={54} color="var(--color-teal)" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '8px' }}>
                  Order Confirmed! #CD-ORD-9941
                </h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
                  Thank you! Your luxury furnishings have been scheduled for white-glove inspection and delivery by our regional team.
                </p>
                <button
                  onClick={() => {
                    setCheckoutModalOpen(false);
                    setCheckoutSuccess(false);
                  }}
                  className="btn-secondary"
                  style={{ padding: '12px 24px' }}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProductModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setSelectedProductModal(null)}
        >
          <div
            style={{
              background: 'var(--bg-surface)',
              borderRadius: '24px',
              maxWidth: '650px',
              width: '100%',
              padding: '36px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProductModal(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            >
              <X size={22} />
            </button>

            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
              {selectedProductModal.categoryLabel}
            </span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--color-navy)', margin: '4px 0 16px' }}>
              {selectedProductModal.name}
            </h2>

            <div style={{ height: '260px', borderRadius: '14px', overflow: 'hidden', marginBottom: '20px' }}>
              <img src={selectedProductModal.image} alt={selectedProductModal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div style={{ padding: '10px 14px', background: 'var(--bg-secondary)', borderRadius: '8px', fontSize: '12.5px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Dimensions:</span>
                <strong style={{ display: 'block', color: 'var(--color-navy)' }}>{selectedProductModal.dimensions}</strong>
              </div>
              <div style={{ padding: '10px 14px', background: 'var(--bg-secondary)', borderRadius: '8px', fontSize: '12.5px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Materials:</span>
                <strong style={{ display: 'block', color: 'var(--color-navy)' }}>{selectedProductModal.materials}</strong>
              </div>
            </div>

            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
              {selectedProductModal.description}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Price:</span>
                <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--color-navy)' }}>
                  ₹{selectedProductModal.price.toLocaleString('en-IN')}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => {
                    addToCart(selectedProductModal);
                    setSelectedProductModal(null);
                  }}
                  className="btn-primary"
                  style={{ padding: '12px 24px' }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default ShopPage;

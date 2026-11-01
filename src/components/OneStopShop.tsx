import React from 'react';
import { ArrowRight, Layers, Home, Crown, Tag, Wrench, Check } from 'lucide-react';

interface OneStopShopProps {
  onNavigate: (route: string) => void;
  onOpenConsultation?: () => void;
}

export const OneStopShop: React.FC<OneStopShopProps> = ({ onNavigate, onOpenConsultation }) => {
  const offerings = [
    {
      id: 'modular-interiors',
      line: 'Crystal Core',
      title: 'Modular Interiors',
      tagline: 'Kitchens, Wardrobes & Storage Systems',
      priceStarting: 'Starting at ₹1,450/sq.ft',
      image: '/images/offerings/offering_modular.jpg',
      icon: <Layers size={22} color="var(--color-teal)" />,
      badge: '45-DAY MOVE-IN',
      features: [
        'IS:710 Marine BWP calibrated ply core',
        '2.0mm high-temp PUR hot-melt edge banding',
        'Hettich & Hafele 100,000-cycle soft-close hinges',
        'Flat-pack pre-drilled precision assembly'
      ],
      route: 'offerings-modular'
    },
    {
      id: 'full-home-interiors',
      line: 'Crystal Complete',
      title: 'Full Home Interiors',
      tagline: 'Turnkey Design to Move-in Handover',
      priceStarting: 'Starting at ₹5.99L (2BHK)',
      image: '/images/offerings/offering_full_home.jpg',
      icon: <Home size={22} color="var(--color-navy)" />,
      badge: 'END-TO-END TURNKEY',
      features: [
        'Dedicated Interior Designer & Site Ops Lead',
        'Saint-Gobain false ceiling & architectural lighting',
        'Civil alterations, MEP overhaul & tile laying',
        'Zero cost creep — itemized BOQ guarantee'
      ],
      route: 'offerings-full-home'
    },
    {
      id: 'luxury-interiors',
      line: 'Crystal Atelier',
      title: 'Luxury Bespoke Interiors',
      tagline: 'Architectural Opulence for High-End Penthouses',
      priceStarting: 'Starting at ₹3,450/sq.ft',
      image: '/images/offerings/offering_luxury.jpg',
      icon: <Crown size={22} color="var(--color-gold)" />,
      badge: 'BESPOKE OPULENCE',
      features: [
        'Imported bookmatched Italian Calacatta marble',
        'Natural fluted American walnut veneers + ICA PU',
        'Blum motorized Servo-Drive touch cabinetry',
        'Smart Lutron/Schneider lighting automation'
      ],
      route: 'offerings-luxury'
    },
    {
      id: 'value-interiors',
      line: 'Crystal Essentials',
      title: 'Value Packages',
      tagline: 'Designer Quality with Predictable Budgets',
      priceStarting: '1BHK ₹3.49L • 2BHK ₹5.99L',
      image: '/images/offerings/offering_value.jpg',
      icon: <Tag size={22} color="var(--color-teal)" />,
      badge: 'FIXED PACKAGES',
      features: [
        'Pre-designed space-saving layouts',
        'Anti-scratch, stain-resistant matte laminates',
        '5-Year warranty backed by institutional QA',
        'Quick 30-day turnaround delivery'
      ],
      route: 'offerings-value'
    },
    {
      id: 'renovation',
      line: 'Crystal Renovate',
      title: 'Coordinated Renovation',
      tagline: 'Civil, Electrical, Plumbing & Finishes',
      priceStarting: 'Full Overhaul Packages',
      image: '/images/offerings/offering_renovation.jpg',
      icon: <Wrench size={22} color="var(--color-navy)" />,
      badge: 'COMPLETE CIVILS',
      features: [
        'Laser-guided RCC demolition & debris disposal',
        'Astral Silencio sound-damped plumbing lines',
        'Polycab FRLS-H fire-retardant electrical conduits',
        '10-Bar hydro-pressure plumbing testing'
      ],
      route: 'offerings-renovation'
    }
  ];

  return (
    <section id="offerings" style={{ padding: '80px 0', background: 'var(--bg-primary)', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-badge">
            <span>THE CRYSTAL PRODUCT LINES</span>
          </div>
          <h2 className="section-title">
            Your One-Stop Interior & Contracting Destination
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            From single modular kitchens to multi-crore penthouse restorations, choose the exact service tier engineered for your home and budget.
          </p>
        </div>

        {/* 5 Offering Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {offerings.map((offering) => (
            <div
              key={offering.id}
              onClick={() => onNavigate(offering.route)}
              className="glass-card"
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                background: '#FFFFFF',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(11, 31, 58, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
              }}
            >
              {/* Card Image Banner */}
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img
                  src={offering.image}
                  alt={offering.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />

                <div
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '14px',
                    background: 'rgba(11, 31, 58, 0.9)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFF',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    fontSize: '10.5px',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                  }}
                >
                  {offering.badge}
                </div>

                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    background: 'var(--color-teal)',
                    color: '#FFF',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                  }}
                >
                  {offering.priceStarting}
                </div>
              </div>

              {/* Card Content */}
              <div style={{ padding: '26px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    {offering.icon}
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-teal-dark)', fontWeight: 700, textTransform: 'uppercase' }}>
                      {offering.line}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '4px' }}>
                    {offering.title}
                  </h3>

                  <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                    {offering.tagline}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border-light)', paddingTop: '14px', marginBottom: '20px' }}>
                    {offering.features.map((f, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', color: 'var(--text-body)' }}>
                        <Check size={14} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border-light)',
                    color: 'var(--color-teal-dark)',
                    fontWeight: 700,
                    fontSize: '13px',
                  }}
                >
                  <span>Explore Offering Details</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

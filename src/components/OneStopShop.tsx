import React from 'react';
import { ArrowRight, Layers, Home, Crown, Tag, Wrench, Check } from 'lucide-react';

interface OneStopShopProps {
  onNavigate: (route: string) => void;
  onOpenConsultation?: () => void;
}

export const OneStopShop: React.FC<OneStopShopProps> = ({ onNavigate }) => {
  const offerings = [
    {
      id: 'modular-interiors',
      line: 'Crystal Core',
      title: 'Modular Interiors',
      tagline: 'Kitchens, Wardrobes & Engineered Storage Systems',
      priceStarting: 'From ₹1,450/sq.ft',
      image: '/images/offerings/offering_modular.jpg',
      icon: <Layers size={20} color="var(--color-teal-dark)" />,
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
      tagline: 'Turnkey Architectural Design to Move-In Handover',
      priceStarting: 'From ₹5.99L (2BHK)',
      image: '/images/offerings/offering_full_home.jpg',
      icon: <Home size={20} color="var(--color-gold-dark)" />,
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
      tagline: 'Architectural Opulence for Penthouses & Villas',
      priceStarting: 'From ₹3,450/sq.ft',
      image: '/images/offerings/offering_luxury.jpg',
      icon: <Crown size={20} color="var(--color-gold-dark)" />,
      badge: 'BESPOKE ATELIER',
      features: [
        'Imported bookmatched Italian Calacatta marble',
        'Natural fluted American walnut veneers + ICA PU',
        'Blum motorized Servo-Drive touch cabinetry',
        'Smart Lutron & Schneider lighting automation'
      ],
      route: 'offerings-luxury'
    },
    {
      id: 'value-interiors',
      line: 'Crystal Essentials',
      title: 'Value Packages',
      tagline: 'Designer Quality with Predictable Fixed Budgets',
      priceStarting: '1BHK ₹3.49L • 2BHK ₹5.99L',
      image: '/images/offerings/offering_value.jpg',
      icon: <Tag size={20} color="var(--color-teal-dark)" />,
      badge: 'FIXED PACKAGES',
      features: [
        'Pre-designed space-saving modular layouts',
        'Anti-scratch, stain-resistant matte laminates',
        '5-Year warranty backed by institutional QA',
        'Fast 30-day factory turnaround delivery'
      ],
      route: 'offerings-value'
    },
    {
      id: 'renovation',
      line: 'Crystal Renovate',
      title: 'Coordinated Renovation',
      tagline: 'Civil, Electrical, Plumbing & Surface Overhaul',
      priceStarting: 'Full Overhaul Packages',
      image: '/images/offerings/offering_renovation.jpg',
      icon: <Wrench size={20} color="var(--text-primary)" />,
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

  const flagshipTier = offerings.slice(0, 2);
  const specializedTier = offerings.slice(2);

  const renderCard = (offering: typeof offerings[number], featured = false) => (
    <div
      key={offering.id}
      onClick={() => onNavigate(offering.route)}
      className="card-luxury"
      style={{
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Card Image Banner */}
      <div style={{ position: 'relative', height: featured ? '260px' : '210px', overflow: 'hidden' }}>
        <img
          src={offering.image}
          alt={offering.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(11, 31, 58, 0.55) 0%, transparent 50%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            background: 'rgba(11, 31, 58, 0.86)',
            backdropFilter: 'blur(8px)',
            color: '#FAF7F2',
            padding: '5px 13px',
            borderRadius: '9999px',
            fontSize: '10px',
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            letterSpacing: '0.1em',
            border: '1px solid rgba(201, 166, 107, 0.35)',
          }}
        >
          {offering.badge}
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '14px',
            right: '14px',
            background: 'rgba(250, 247, 242, 0.94)',
            backdropFilter: 'blur(8px)',
            color: '#0B1F3A',
            padding: '6px 12px',
            borderRadius: '9999px',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            boxShadow: '0 4px 14px rgba(11, 31, 58, 0.2)',
          }}
        >
          {offering.priceStarting}
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: featured ? '28px 30px' : '24px 26px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            {offering.icon}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--color-teal-dark)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {offering.line}
            </span>
          </div>

          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: featured ? '28px' : '24px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.15, marginBottom: '6px' }}>
            {offering.title}
          </h3>

          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '18px', lineHeight: 1.5 }}>
            {offering.tagline}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', borderTop: '1px solid var(--border-light)', paddingTop: '16px', marginBottom: '22px' }}>
            {offering.features.map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', fontSize: '12.5px', color: 'var(--text-body)' }}>
                <Check size={14} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '3px' }} />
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
          <ArrowRight size={15} />
        </div>
      </div>
    </div>
  );

  return (
    <section id="offerings" style={{ padding: '88px 0', background: 'var(--bg-primary)', width: '100%' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div className="section-badge">
            <span>THE CRYSTAL PRODUCT LINES</span>
          </div>
          <h2 className="section-title">
            Your One-Stop Interior & Contracting Destination
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            From precision modular kitchens to multi-crore penthouse restorations, select the architectural tier engineered for your residence.
          </p>
        </div>

        {/* Row 1: 2 Flagship Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '26px',
            marginBottom: '26px',
          }}
        >
          {flagshipTier.map((o) => renderCard(o, true))}
        </div>

        {/* Row 2: 3 Specialized Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '24px',
          }}
        >
          {specializedTier.map((o) => renderCard(o, false))}
        </div>
      </div>
    </section>
  );
};

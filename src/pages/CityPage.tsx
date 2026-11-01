import React, { useState } from 'react';
import { 
  MapPin, Phone, Clock, Sparkles, ChevronRight, CheckCircle2, 
  HelpCircle, Search, Building2, ArrowRight, Calendar, Calculator
} from 'lucide-react';
import { SITE_CONFIG, CityInfo } from '../config/site';

interface CityPageProps {
  citySlug?: string;
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate: (route: string) => void;
}

export const CityPage: React.FC<CityPageProps> = ({
  citySlug = 'mumbai',
  onOpenConsultation,
  onOpenEstimator,
  onNavigate
}) => {
  const [currentCitySlug, setCurrentCitySlug] = useState<string>(citySlug);
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Find selected city or fallback to Mumbai
  const currentCity = SITE_CONFIG.cities.find(c => c.slug === currentCitySlug) || SITE_CONFIG.cities[0];

  // Filter cities by search query
  const filteredCities = SITE_CONFIG.cities.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.neighborhoods.some(n => n.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 50px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ cursor: 'pointer' }} onClick={() => setSearchQuery('')}>Interiors in India</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>{currentCity.name}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
            <div style={{ maxWidth: '850px' }}>
              <span className="section-badge">
                <MapPin size={14} />
                EXPERIENCE CENTRE & SITE OPERATIONS
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Interior Design & Renovation in {currentCity.name}
              </h1>
              <p className="section-subtitle">
                {currentCity.introCopy} Backed by our local Experience Centre, in-house site supervisors, and guaranteed 45-day move-in timeline across {currentCity.name}.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 26px', fontSize: '14px' }}>
                Book Consultation in {currentCity.name}
              </button>
              <button onClick={onOpenEstimator} className="btn-secondary" style={{ padding: '14px 22px', fontSize: '14px' }}>
                Calculate {currentCity.name} Rates
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Centre Card & Local Neighborhoods */}
      <section style={{ padding: '50px 0 30px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '36px', alignItems: 'start' }}>
            {/* Experience Centre Details */}
            <div className="card-luxury" style={{ padding: '36px', borderRadius: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <Building2 size={24} color="var(--color-teal)" />
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)' }}>
                  {currentCity.experienceCentre.name}
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14.5px', color: 'var(--text-secondary)', marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <MapPin size={18} color="var(--color-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong>Address:</strong> {currentCity.experienceCentre.address}, {currentCity.name} - {currentCity.experienceCentre.pincode}, {currentCity.state}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Phone size={18} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Direct Studio Phone:</strong> <a href={`tel:${currentCity.experienceCentre.phone}`} style={{ color: 'var(--color-navy)', fontWeight: 700 }}>{currentCity.experienceCentre.phone}</a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Clock size={18} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Opening Hours:</strong> {currentCity.experienceCentre.timings} (Open 7 Days a Week)
                  </div>
                </div>
              </div>

              {/* What you can experience */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '24px', marginBottom: '28px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '14px' }}>
                  What You Can Touch & Test in This Studio:
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px', color: 'var(--color-navy)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--color-teal)" />
                    <span>4 Full-scale Modular Kitchen Mockups</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--color-teal)" />
                    <span>3 Walk-In & Sliding Wardrobes</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--color-teal)" />
                    <span>180+ Material & Swatch Bar</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--color-teal)" />
                    <span>3D Virtual Reality (VR) Immersion Lounge</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={onOpenConsultation} className="btn-primary" style={{ flex: 1, padding: '14px' }}>
                  Schedule Studio Walkthrough
                </button>
              </div>
            </div>

            {/* Neighborhoods & Local Metrics */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="card-luxury" style={{ padding: '30px', borderRadius: '20px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                  LOCAL TRACK RECORD
                </span>
                <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--color-navy)', margin: '8px 0 4px' }}>
                  {currentCity.localProjectsCount}+ Homes
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Successfully delivered across {currentCity.name} with certified 45-day timelines and zero budget escalation.
                </p>
              </div>

              <div className="card-luxury" style={{ padding: '30px', borderRadius: '20px' }}>
                <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '14px' }}>
                  Key Service Areas in {currentCity.name}:
                </h3>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {currentCity.neighborhoods.map((n, idx) => (
                    <span key={idx} style={{ padding: '6px 12px', borderRadius: '8px', background: 'var(--bg-secondary)', fontSize: '12.5px', fontWeight: 600, color: 'var(--color-navy)' }}>
                      📍 {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* City-Specific FAQs */}
      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
            <span className="section-badge">LOCAL FAQ</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--color-navy)' }}>
              Frequently Asked Questions for {currentCity.name}
            </h2>
          </div>

          <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {currentCity.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="card-luxury"
                style={{ padding: '22px 28px', cursor: 'pointer' }}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-navy)' }}>
                    {faq.q}
                  </h4>
                  <ChevronRight
                    size={18}
                    color="var(--color-teal)"
                    style={{ transform: openFaq === idx ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s', flexShrink: 0 }}
                  />
                </div>

                {openFaq === idx && (
                  <p style={{ marginTop: '14px', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, borderTop: '1px solid var(--border-light)', paddingTop: '14px' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All 19 Cities Directory with Search */}
      <section style={{ padding: '60px 0', background: 'var(--bg-surface)', borderTop: '1px solid var(--border-medium)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '36px' }}>
            <div>
              <span className="section-badge">PAN-INDIA FOOTPRINT</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--color-navy)', marginTop: '4px' }}>
                All 19 Cities with Crystal Experience Studios
              </h2>
            </div>

            <div style={{ position: 'relative', width: '320px' }}>
              <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search city, state or pincode..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px 10px 38px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-medium)',
                  fontSize: '13px',
                  outline: 'none',
                  background: 'var(--bg-primary)'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {filteredCities.map((c) => (
              <div
                key={c.slug}
                onClick={() => {
                  setCurrentCitySlug(c.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="card-luxury"
                style={{
                  padding: '24px',
                  cursor: 'pointer',
                  border: currentCitySlug === c.slug ? '2px solid var(--color-teal)' : '1px solid var(--border-light)',
                  background: currentCitySlug === c.slug ? 'var(--color-teal-tint)' : 'var(--bg-surface)',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>{c.name}</h3>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{c.state}</div>
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', background: 'var(--color-teal-tint)', padding: '2px 8px', borderRadius: '6px' }}>
                    {c.tier.toUpperCase()}
                  </span>
                </div>

                <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                  {c.experienceCentre.name} ({c.localProjectsCount}+ homes)
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: 'var(--color-teal-dark)' }}>
                  <span>View Local Studio</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default CityPage;

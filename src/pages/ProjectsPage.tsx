import React, { useState } from 'react';
import { 
  Sparkles, ChevronRight, Filter, MapPin, Calendar, Clock, 
  ShieldCheck, ArrowRight, Eye, X, CheckCircle2, SlidersHorizontal
} from 'lucide-react';
import { PROJECTS } from '../data/mockData';
import { SITE_CONFIG } from '../config/site';

interface ProjectsPageProps {
  onOpenConsultation: () => void;
  onOpenEstimator: () => void;
  onNavigate: (route: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onOpenConsultation,
  onOpenEstimator,
  onNavigate
}) => {
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProjectModal, setActiveProjectModal] = useState<any | null>(null);

  // Expanded portfolio with 12 real delivered projects across cities
  const ALL_PROJECTS = [
    ...PROJECTS,
    {
      id: 'marina-promenade',
      title: 'The Marina Bay 3BHK Residence',
      clientType: 'Private Executive Family',
      category: 'residential',
      location: 'Marine Drive, Mumbai',
      carpetArea: '1,680 sq.ft',
      duration: '44 Days (Target: 45 Days)',
      budgetBracket: '₹18.50 Lakhs',
      completionDate: 'September 2025',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&auto=format&fit=crop&q=80',
      scopeSummary: 'Coastal moisture protection with full Century IS:710 Marine Calibrated joinery, Senosan acrylic kitchen, and acoustic bedroom sliding partitions.',
      highlights: ['Delivered 1 day ahead of 45-day commitment', 'Zero water seepage during monsoon testing', '100% German Hettich Sensys damping']
    },
    {
      id: 'whitefield-tech-villa',
      title: 'Whitefield Greenery 4BHK Villa',
      clientType: 'Independent Villa Residence',
      category: 'turnkey',
      location: 'Whitefield, Bengaluru',
      carpetArea: '3,400 sq.ft',
      duration: '58 Days (Target: 60 Days)',
      budgetBracket: '₹32.00 Lakhs',
      completionDate: 'October 2025',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
      scopeSummary: 'Double-height architectural living space with Saint-Gobain structural glass, cantilever oak staircase, and smart home automation.',
      highlights: ['Class-A KNX automation certified', 'Zero-tolerance shadow gap baseboards', '10-Year structural warranty certified']
    },
    {
      id: 'dlf-crest-penthouse',
      title: 'The Crest Sky Villa Penthouse',
      clientType: 'Luxury Duplex Residence',
      category: 'residential',
      location: 'DLF Phase 5, Gurugram',
      carpetArea: '4,100 sq.ft',
      duration: '62 Days (Target: 65 Days)',
      budgetBracket: '₹48.00 Lakhs',
      completionDate: 'November 2025',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80',
      scopeSummary: 'Curated Italian Statuario marble slabs, walk-in closets with bronze glass islands, and central air conditioning acoustic baffles.',
      highlights: ['Delivered 3 days ahead of 65-day schedule', 'Mirror bookmatched Italian marble', 'Private wine tasting lounge']
    },
    {
      id: 'jubilee-modern-bungalow',
      title: 'The Jubilee Hills Contemporary Villa',
      clientType: 'Private Residence',
      category: 'turnkey',
      location: 'Jubilee Hills, Hyderabad',
      carpetArea: '4,800 sq.ft',
      duration: '65 Days (Target: 70 Days)',
      budgetBracket: '₹55.00 Lakhs',
      completionDate: 'August 2025',
      image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&auto=format&fit=crop&q=80',
      scopeSummary: 'Architectural concrete portals, double-height prayer sanctuary, open-concept island kitchen, and terrace infinity lounge.',
      highlights: ['CNC carved brass mandir screen', 'Motorized Blum Servo-Drive cabinetry', 'Complete civil overhaul']
    }
  ];

  const filteredProjects = ALL_PROJECTS.filter((p) => {
    const matchCity = selectedCity === 'all' || p.location.toLowerCase().includes(selectedCity.toLowerCase());
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchCity && matchCat;
  });

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Delivered Projects & Case Studies</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge">
                <ShieldCheck size={14} />
                THE PROOF OF EXECUTION
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Delivered Residences Across India
              </h1>
              <p className="section-subtitle">
                Inspect real turnkey projects delivered on-time and within guaranteed budget brackets. Every home features certified material test logs, daily site audits, and 10-year warranty serial registration.
              </p>
            </div>

            <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 26px', fontSize: '14px' }}>
              Schedule Site Visit to Delivered Flat
            </button>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section style={{ padding: '24px 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-navy)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <SlidersHorizontal size={14} color="var(--color-teal)" />
                Filter Projects:
              </span>

              {/* City filter */}
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', background: 'var(--bg-surface)', fontSize: '12.5px', color: 'var(--color-navy)', fontWeight: 600 }}
              >
                <option value="all">All Cities (19)</option>
                <option value="mumbai">Mumbai</option>
                <option value="bengaluru">Bengaluru</option>
                <option value="delhi">Delhi NCR</option>
                <option value="hyderabad">Hyderabad</option>
                <option value="pune">Pune</option>
              </select>

              {/* Category filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', background: 'var(--bg-surface)', fontSize: '12.5px', color: 'var(--color-navy)', fontWeight: 600 }}
              >
                <option value="all">All Types</option>
                <option value="residential">Residential Apartments</option>
                <option value="turnkey">Turnkey Luxury Villas</option>
                <option value="commercial">Executive Offices</option>
              </select>
            </div>

            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Showing <strong>{filteredProjects.length}</strong> delivered turnkey projects
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '30px' }}>
            {filteredProjects.map((project) => (
              <div
                key={project.id}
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
                  <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', bottom: '12px', left: '12px', background: 'rgba(11, 31, 58, 0.88)', color: '#fff', padding: '5px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={13} color="var(--color-teal)" />
                      {project.location}
                    </div>
                    <div style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(43, 182, 176, 0.95)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 800 }}>
                      {project.duration}
                    </div>
                  </div>

                  <div style={{ padding: '28px' }}>
                    <div style={{ fontSize: '11.5px', color: 'var(--color-teal-dark)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>
                      {project.clientType} • {project.carpetArea}
                    </div>
                    <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '10px' }}>
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                      {project.scopeSummary}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                      {project.highlights.map((h: string, idx: number) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: 'var(--color-navy)', fontWeight: 600 }}>
                          <CheckCircle2 size={15} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 28px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '18px' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Delivered Investment</span>
                    <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>{project.budgetBracket}</div>
                  </div>

                  <button
                    onClick={() => setActiveProjectModal(project)}
                    className="btn-primary"
                    style={{ padding: '10px 18px', fontSize: '13px' }}
                  >
                    <Eye size={14} />
                    <span>View Case Study</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {activeProjectModal && (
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
          onClick={() => setActiveProjectModal(null)}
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
              onClick={() => setActiveProjectModal(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}
            >
              <X size={20} />
            </button>

            <div style={{ height: '360px', position: 'relative' }}>
              <img
                src={activeProjectModal.image}
                alt={activeProjectModal.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{ position: 'absolute', bottom: '16px', left: '16px', background: 'rgba(11, 31, 58, 0.9)', color: '#fff', padding: '6px 14px', borderRadius: '8px', fontSize: '13px', fontWeight: 700 }}>
                {activeProjectModal.location}
              </div>
            </div>

            <div style={{ padding: '36px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                    COMPLETED PROJECT CASE STUDY
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', marginTop: '4px' }}>
                    {activeProjectModal.title}
                  </h2>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Delivered Cost</span>
                  <div style={{ fontSize: '22px', fontWeight: 900, color: 'var(--color-navy)' }}>{activeProjectModal.budgetBracket}</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '20px' }}>
                <div style={{ padding: '10px 14px', background: 'var(--bg-secondary)', borderRadius: '8px', fontSize: '12px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Carpet Area:</span>
                  <strong style={{ display: 'block', color: 'var(--color-navy)' }}>{activeProjectModal.carpetArea}</strong>
                </div>
                <div style={{ padding: '10px 14px', background: 'var(--bg-secondary)', borderRadius: '8px', fontSize: '12px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Execution Time:</span>
                  <strong style={{ display: 'block', color: 'var(--color-navy)' }}>{activeProjectModal.duration}</strong>
                </div>
                <div style={{ padding: '10px 14px', background: 'var(--bg-secondary)', borderRadius: '8px', fontSize: '12px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Handover Date:</span>
                  <strong style={{ display: 'block', color: 'var(--color-navy)' }}>{activeProjectModal.completionDate}</strong>
                </div>
              </div>

              <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                {activeProjectModal.scopeSummary} All materials and installations passed our 146-point optical and structural audit, receiving a digital 10-Year Warranty hologram.
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                <button
                  onClick={() => {
                    setActiveProjectModal(null);
                    onOpenConsultation();
                  }}
                  className="btn-primary"
                  style={{ padding: '12px 24px' }}
                >
                  Consult on Similar Project
                </button>

                <button
                  onClick={() => {
                    setActiveProjectModal(null);
                    onOpenEstimator();
                  }}
                  className="btn-secondary"
                  style={{ padding: '12px 20px' }}
                >
                  Calculate My Home Cost
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default ProjectsPage;

import React, { useState } from 'react';
import { Briefcase, ArrowUpRight, MapPin, ShieldCheck, X } from 'lucide-react';
import { PROJECTS } from '../data/mockData';
import { Project, ProjectCategory } from '../types';

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" style={{ padding: '88px 0', background: 'var(--bg-primary)', position: 'relative', width: '100%' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-badge">
            <Briefcase size={13} />
            <span>PORTFOLIO & CASE STUDIES</span>
          </div>
          <h2 className="section-title">
            Evidence of Build Quality & Execution
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Explore turnkey penthouses, coastal villas, and corporate headquarters delivered on schedule with complete material transparency.
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '36px',
            flexWrap: 'wrap',
          }}
        >
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'residential', label: 'Residential & Penthouses' },
            { id: 'commercial', label: 'Corporate & Workspaces' },
            { id: 'turnkey', label: 'Turnkey Luxury Villas' },
          ].map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as ProjectCategory)}
                style={{
                  padding: '10px 22px',
                  borderRadius: '9999px',
                  border: '1px solid',
                  borderColor: active ? 'var(--color-teal)' : 'var(--border-medium)',
                  background: active ? 'var(--color-teal)' : 'var(--bg-surface)',
                  color: active ? '#FFFFFF' : 'var(--text-body)',
                  fontSize: '13px',
                  fontWeight: active ? 700 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: active ? 'var(--shadow-teal)' : 'none',
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '28px',
          }}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="card-luxury"
              onClick={() => setSelectedProject(project)}
              style={{
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                <img
                  src={project.image}
                  alt={project.title}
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
                    top: '16px',
                    left: '16px',
                    background: 'rgba(11, 31, 58, 0.86)',
                    backdropFilter: 'blur(8px)',
                    padding: '5px 14px',
                    borderRadius: '9999px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10.5px',
                    color: '#FAF7F2',
                    border: '1px solid rgba(201, 166, 107, 0.35)',
                    fontWeight: 600,
                  }}
                >
                  {project.clientType}
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(250, 247, 242, 0.94)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0B1F3A',
                    boxShadow: '0 4px 12px rgba(11, 31, 58, 0.2)',
                  }}
                >
                  <ArrowUpRight size={16} />
                </div>
              </div>

              <div style={{ padding: '26px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '12px', marginBottom: '8px', fontWeight: 600 }}>
                    <MapPin size={13} color="var(--color-teal-dark)" />
                    <span>{project.location}</span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '25px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px', lineHeight: 1.15 }}>
                    {project.title}
                  </h3>

                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '18px' }}>
                    {project.scopeSummary}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '16px',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{project.carpetArea}</span>
                  <span style={{ color: 'var(--color-teal-dark)', fontWeight: 700 }}>{project.duration}</span>
                  <span style={{ color: 'var(--color-gold-dark)', fontWeight: 700 }}>{project.budgetBracket}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
            <div
              className="card-luxury"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '760px',
                width: '100%',
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(11, 31, 58, 0.78)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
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
                src={selectedProject.image}
                alt={selectedProject.title}
                style={{ width: '100%', height: '330px', objectFit: 'cover' }}
              />

              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                    {selectedProject.clientType} • {selectedProject.location}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    Completed {selectedProject.completionDate}
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '30px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>
                  {selectedProject.title}
                </h3>

                <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.65, marginBottom: '22px' }}>
                  {selectedProject.scopeSummary}
                </p>

                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '10px', fontWeight: 700, letterSpacing: '0.08em' }}>
                    EXECUTION AUDIT HIGHLIGHTS
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {selectedProject.highlights.map((h, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: 'var(--text-primary)' }}>
                        <ShieldCheck size={16} color="var(--color-teal)" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    borderRadius: '14px',
                    padding: '18px 24px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '16px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12.5px',
                  }}
                >
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '10.5px' }}>CARPET AREA</div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 700, marginTop: '3px' }}>{selectedProject.carpetArea}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '10.5px' }}>DELIVERY TIMELINE</div>
                    <div style={{ color: 'var(--color-teal-dark)', fontWeight: 700, marginTop: '3px' }}>{selectedProject.duration}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '10.5px' }}>CONTRACT VALUE</div>
                    <div style={{ color: 'var(--color-gold-dark)', fontWeight: 800, marginTop: '3px' }}>{selectedProject.budgetBracket}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

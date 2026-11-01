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
    <section id="projects" style={{ padding: '80px 0', position: 'relative', width: '100%' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="section-badge">
            <Briefcase size={13} />
            <span>PORTFOLIO & CASE STUDIES</span>
          </div>
          <h2 className="section-title">
            Evidence of Build Quality & Execution
          </h2>
          <p className="section-subtitle" style={{ margin: '14px auto 0' }}>
            Explore turnkey penthouses, luxury coastal villas, and high-spec corporate headquarters delivered with zero timeline slippage and complete material transparency.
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
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as ProjectCategory)}
              style={{
                padding: '10px 22px',
                borderRadius: '9999px',
                border: '1px solid',
                borderColor: filter === cat.id ? 'var(--accent-cyan)' : 'var(--border-light)',
                background: filter === cat.id ? 'rgba(0, 210, 196, 0.18)' : 'rgba(255, 255, 255, 0.03)',
                color: filter === cat.id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: '13px',
                fontWeight: filter === cat.id ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: filter === cat.id ? '0 0 15px rgba(0, 210, 196, 0.25)' : 'none',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '32px',
          }}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              onClick={() => setSelectedProject(project)}
              style={{
                overflow: 'hidden',
                background: 'var(--bg-surface)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(0, 210, 196, 0.4)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)')}
            >
              {/* Image with zoom on hover */}
              <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />

                {/* Top Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: 'rgba(9, 12, 18, 0.9)',
                    backdropFilter: 'blur(8px)',
                    padding: '4px 14px',
                    borderRadius: '9999px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--accent-cyan)',
                    border: '1px solid rgba(0, 210, 196, 0.3)',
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
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'rgba(9, 12, 18, 0.85)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)',
                    border: '1px solid rgba(0, 210, 196, 0.3)',
                  }}
                >
                  <ArrowUpRight size={17} />
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '12px', marginBottom: '8px' }}>
                    <MapPin size={13} color="var(--accent-cyan)" />
                    <span>{project.location}</span>
                  </div>

                  <h3 style={{ fontSize: '22px', fontWeight: 600, color: '#FFF', marginBottom: '8px' }}>
                    {project.title}
                  </h3>

                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '18px' }}>
                    {project.scopeSummary}
                  </p>
                </div>

                {/* Metadata Row */}
                <div
                  style={{
                    paddingTop: '18px',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                  }}
                >
                  <span style={{ color: '#FFF' }}>{project.carpetArea}</span>
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{project.duration}</span>
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>{project.budgetBracket}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
            <div
              className="glass-card"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '760px',
                width: '100%',
                background: '#0E131C',
                border: '1px solid rgba(0, 210, 196, 0.3)',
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
                  background: 'rgba(9, 12, 18, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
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
                style={{ width: '100%', height: '340px', objectFit: 'cover' }}
              />

              <div style={{ padding: '36px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                    {selectedProject.clientType} • {selectedProject.location}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    Completed {selectedProject.completionDate}
                  </span>
                </div>

                <h3 style={{ fontSize: '28px', fontWeight: 600, color: '#FFF', marginBottom: '12px' }}>
                  {selectedProject.title}
                </h3>

                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
                  {selectedProject.scopeSummary}
                </p>

                {/* Highlights */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    EXECUTION AUDIT HIGHLIGHTS:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {selectedProject.highlights.map((h, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#FFF' }}>
                        <ShieldCheck size={16} color="var(--accent-cyan)" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics bar */}
                <div
                  style={{
                    background: 'rgba(0, 210, 196, 0.05)',
                    border: '1px solid rgba(0, 210, 196, 0.2)',
                    borderRadius: '12px',
                    padding: '18px 24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                  }}
                >
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>Carpet Area</div>
                    <div style={{ color: '#FFF', fontWeight: 700, marginTop: '2px' }}>{selectedProject.carpetArea}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>Delivery Timeline</div>
                    <div style={{ color: 'var(--accent-cyan)', fontWeight: 700, marginTop: '2px' }}>{selectedProject.duration}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>Contract Value</div>
                    <div style={{ color: 'var(--accent-gold)', fontWeight: 800, marginTop: '2px' }}>{selectedProject.budgetBracket}</div>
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

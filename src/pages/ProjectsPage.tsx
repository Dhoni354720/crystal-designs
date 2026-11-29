import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Check, X } from 'lucide-react';
import { useShortlist } from '../context/useShortlist';
import { PROJECTS } from '../data/catalog';
import { Project, ProjectCategory } from '../types';

interface ProjectsPageProps {
  onOpenConsultation: () => void;
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'turnkey', label: 'Turnkey' },
  { id: 'residential', label: 'Residential' },
  { id: 'kitchen-wardrobe', label: 'Kitchen & Wardrobe' },
  { id: 'commercial', label: 'Commercial' },
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onOpenConsultation }) => {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const { isSaved, toggleItem } = useShortlist();

  const selectedProject: Project | undefined = slug
    ? PROJECTS.find((p) => p.slug === slug)
    : undefined;

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [slug]);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="section">
      <div className="container">
        <div style={{ maxWidth: '640px', marginBottom: '32px' }}>
          <span className="eyebrow">Portfolio</span>
          <h1 className="heading-lg" style={{ marginTop: '10px' }}>
            Completed Residences & Workspaces
          </h1>
          <p className="lead-copy" style={{ marginTop: '10px' }}>
            Browse recent handovers with real carpet areas, execution durations, and material
            specifications. Bookmark references to include them in your consultation.
          </p>
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`btn btn-sm ${filter === cat.id ? 'btn-navy' : 'btn-surface'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid-2" style={{ gap: '28px' }}>
          {visibleProjects.map((project) => {
            const saved = isSaved(project.id);
            return (
              <article key={project.id} className="panel-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      toggleItem({
                        id: project.id,
                        title: project.title,
                        subtitle: `${project.location} · ${project.carpetArea}`,
                        image: project.coverImage,
                        route: `/projects/${project.slug}`,
                      })
                    }
                    aria-label={saved ? `Remove ${project.title} from shortlist` : `Save ${project.title}`}
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '14px',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: '1px solid var(--border-light)',
                      background: saved ? 'var(--color-navy)' : 'rgba(255, 255, 255, 0.92)',
                      color: saved ? '#FAF7F2' : 'var(--color-navy)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div style={{ padding: '26px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-dark)' }}>
                      {project.clientType} · {project.location}
                    </div>
                    <h2 className="heading-md" style={{ marginTop: '6px' }}>
                      {project.title}
                    </h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.65 }}>
                      {project.summary}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '12px',
                      marginTop: '20px',
                      paddingTop: '16px',
                      borderTop: '1px solid var(--border-light)',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                      {project.carpetArea} · {project.duration}
                    </div>
                    <Link
                      to={`/projects/${project.slug}`}
                      onClick={() => setActivePhotoIndex(0)}
                      className="btn btn-outline btn-sm"
                    >
                      View Case Study
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Project Detail Modal when URL has :slug */}
        {selectedProject && (
          <div
            className="modal-backdrop"
            onClick={() => navigate('/projects')}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <div
              className="panel"
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '880px',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: 'clamp(20px, 3vw, 34px)',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="btn btn-outline btn-sm"
                >
                  <ArrowLeft size={14} />
                  <span>All Projects</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  aria-label="Close case study"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    border: '1px solid var(--border-light)',
                    background: 'var(--bg-primary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Active Photo */}
              <div style={{ aspectRatio: '16 / 9', borderRadius: '14px', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
                <img
                  src={selectedProject.gallery[activePhotoIndex] ?? selectedProject.coverImage}
                  alt={selectedProject.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Gallery Thumbnails */}
              {selectedProject.gallery.length > 1 && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '12px', overflowX: 'auto' }}>
                  {selectedProject.gallery.map((img, idx) => (
                    <button
                      key={img + idx}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      style={{
                        width: '88px',
                        height: '58px',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        border: activePhotoIndex === idx ? '2px solid var(--color-teal-dark)' : '1px solid var(--border-light)',
                        padding: 0,
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}

              <div style={{ marginTop: '24px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-dark)' }}>
                  {selectedProject.location} · Completed {selectedProject.completionDate}
                </div>
                <h2 className="heading-lg" style={{ marginTop: '6px' }}>
                  {selectedProject.title}
                </h2>
                <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.7 }}>
                  {selectedProject.summary}
                </p>

                <div className="grid-3" style={{ gap: '14px', marginTop: '22px', padding: '16px', borderRadius: '12px', background: 'var(--bg-secondary)' }}>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Carpet Area</div>
                    <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{selectedProject.carpetArea}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Execution Duration</div>
                    <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{selectedProject.duration}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Budget Bracket</div>
                    <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{selectedProject.budgetBracket}</div>
                  </div>
                </div>

                <div className="grid-2" style={{ marginTop: '24px', gap: '24px' }}>
                  <div>
                    <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '10px' }}>
                      Execution Highlights
                    </h3>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {selectedProject.highlights.map((h) => (
                        <li key={h} style={{ display: 'flex', gap: '8px', fontSize: '13.5px' }}>
                          <Check size={15} color="var(--color-teal-dark)" style={{ marginTop: '3px', flexShrink: 0 }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '10px' }}>
                      Materials Specified
                    </h3>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {selectedProject.materialsUsed.map((m) => (
                        <li key={m} style={{ display: 'flex', gap: '8px', fontSize: '13.5px' }}>
                          <Check size={15} color="var(--color-gold-dark)" style={{ marginTop: '3px', flexShrink: 0 }} />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button type="button" onClick={onOpenConsultation} className="btn btn-navy">
                    Request Similar Scope Quote
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      toggleItem({
                        id: selectedProject.id,
                        title: selectedProject.title,
                        subtitle: `${selectedProject.location} · ${selectedProject.carpetArea}`,
                        image: selectedProject.coverImage,
                        route: `/projects/${selectedProject.slug}`,
                      })
                    }
                    className="btn btn-outline"
                  >
                    <Bookmark size={14} />
                    <span>{isSaved(selectedProject.id) ? 'Saved to Shortlist' : 'Save to Shortlist'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

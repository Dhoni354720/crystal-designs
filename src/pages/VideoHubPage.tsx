import React, { useState } from 'react';
import { 
  Tv, Sparkles, ChevronRight, Play, Eye, Clock, 
  Filter, X, ArrowRight, CheckCircle2
} from 'lucide-react';

interface VideoHubPageProps {
  onOpenConsultation: () => void;
  onNavigate: (route: string) => void;
}

export const VideoHubPage: React.FC<VideoHubPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeVideoModal, setActiveVideoModal] = useState<any | null>(null);

  const VIDEOS = [
    {
      id: 'vid-01',
      title: 'Full 3BHK Turnkey Transformation: Oberoi Springs Mumbai',
      category: '3bhk',
      categoryLabel: '3 BHK Tour',
      duration: '11:42',
      views: '48.2K views',
      thumbnail: '/images/after_luxury_penthouse.jpg',
      description: 'Step inside a complete 1,450 sq.ft home transformation featuring an island acrylic kitchen, concealed mandir screen, and fluted panel acoustic ceiling.',
      takeaways: ['How an open kitchen layout added 120 sq.ft of perceived space', 'Century Club Prime BWP plywood testing on-site', '45-Day delivery schedule milestone walkthrough']
    },
    {
      id: 'vid-02',
      title: 'How German Homag CNC Machinery Cuts Cabinet Carcasses',
      category: 'factory',
      categoryLabel: 'Factory Craft',
      duration: '08:15',
      views: '32.1K views',
      thumbnail: '/images/factory_craftsmanship.jpg',
      description: 'Behind-the-scenes inside our automated manufacturing facility. Watch 190°C PUR hot-melt edge banding and optical flatness inspection tables in action.',
      takeaways: ['Why hand-cut carpenter edges chip after 2 monsoons', 'MicroAir™ zero-joint waterproof sealing explained', '146-point optical flatness verification']
    },
    {
      id: 'vid-03',
      title: '4BHK Courtyard Villa Walkthrough: Prestige Golfshire Bengaluru',
      category: '4bhk',
      categoryLabel: '4 BHK / Villa',
      duration: '14:20',
      views: '64.8K views',
      thumbnail: '/images/hero_sanctuary.jpg',
      description: 'An architectural villa tour with natural travertine portals, double-height acoustic ceilings, cantilevered oak staircase, and smart KNX lighting.',
      takeaways: ['Travertine stone acoustic absorption techniques', 'Concealed LED light channels with zero glare', '10-Year structural warranty certificate issuance']
    },
    {
      id: 'vid-04',
      title: 'Modular Kitchen Layout Masterclass: Work Triangle & Storage',
      category: 'kitchen',
      categoryLabel: 'Kitchen Guide',
      duration: '09:50',
      views: '88.4K views',
      thumbnail: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80',
      description: 'Avoid costly kitchen mistakes! Learn how to configure base tandem drawers, pullout spice racks, and blind corner LeMans carousels for Indian cooking.',
      takeaways: ['Tandem drawers vs traditional wire baskets', 'Under-sink water-proof composite carcass test', 'Granite vs Quartz countertop durability']
    },
    {
      id: 'vid-05',
      title: 'Small Bedroom Wardrobe Optimization: 2BHK Smart Solutions',
      category: '2bhk',
      categoryLabel: '2 BHK Smart',
      duration: '07:35',
      views: '51.3K views',
      thumbnail: '/images/cabinet_anatomy.jpg',
      description: 'Designing compact bedrooms without clutter. Top-hung coplanar sliding wardrobes, velvet jewelry drawers, and integrated dressing mirrors.',
      takeaways: ['Sliding vs swing clearance requirements', 'Concealed anti-warping steel tensioners', 'High loft storage ergonomics']
    },
    {
      id: 'vid-06',
      title: 'Vastu Shastra for Apartment Interiors: Common Myths vs Real Harmony',
      category: 'vastu',
      categoryLabel: 'Vastu Advice',
      duration: '12:10',
      views: '95.1K views',
      thumbnail: '/images/project_villa.jpg',
      description: 'Dr. Radheshyam Sharma breaks down practical elemental remedies for fixed high-rise floor plans without structural civil demolition.',
      takeaways: ['Balancing the Northeast Ishanya sanctuary', 'Remedies for non-Vastu kitchen placements', 'Master bed orientation for deep sleep']
    }
  ];

  const filteredVideos = selectedFilter === 'all'
    ? VIDEOS
    : VIDEOS.filter(v => v.category === selectedFilter);

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Crystal TV: Video Hub</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge">
                <Tv size={14} />
                CRYSTAL TV & HOME TOURS
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Video Walkthroughs & Expert Masterclasses
              </h1>
              <p className="section-subtitle">
                Watch actual delivered home tours, automated factory demonstrations, and architectural design advice curated for Indian homeowners.
              </p>
            </div>

            <button onClick={onOpenConsultation} className="btn-primary" style={{ padding: '14px 26px', fontSize: '14px' }}>
              Book Site Video Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section style={{ padding: '20px 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '6px' }}>
            {[
              { id: 'all', label: 'All Videos (6)' },
              { id: '2bhk', label: '2 BHK Smart Tours' },
              { id: '3bhk', label: '3 BHK Luxury Tours' },
              { id: '4bhk', label: '4 BHK & Villa Tours' },
              { id: 'kitchen', label: 'Kitchen Guides' },
              { id: 'factory', label: 'Factory Craft' },
              { id: 'vastu', label: 'Vastu Harmony' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: selectedFilter === f.id ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                  background: selectedFilter === f.id ? 'var(--color-teal-tint)' : 'transparent',
                  color: selectedFilter === f.id ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video Cards Grid */}
      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '30px' }}>
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                className="card-luxury"
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onClick={() => setActiveVideoModal(video)}
              >
                <div>
                  <div style={{ position: 'relative', height: '230px', overflow: 'hidden' }}>
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {/* Play button overlay */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(11, 31, 58, 0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background 0.2s'
                      }}
                    >
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '50%',
                          background: 'var(--color-teal)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 8px 25px rgba(43, 182, 176, 0.4)'
                        }}
                      >
                        <Play size={24} color="#fff" fill="#fff" style={{ marginLeft: '4px' }} />
                      </div>
                    </div>

                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(0,0,0,0.8)', color: '#fff', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>
                      {video.duration}
                    </div>

                    <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(11, 31, 58, 0.88)', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>
                      {video.categoryLabel}
                    </div>
                  </div>

                  <div style={{ padding: '24px' }}>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      {video.views} • Verified Client Handover
                    </div>

                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)', lineHeight: 1.35, marginBottom: '10px' }}>
                      {video.title}
                    </h3>

                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {video.description}
                    </p>
                  </div>
                </div>

                <div style={{ padding: '0 24px 20px', borderTop: '1px solid var(--border-light)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-teal-dark)' }}>
                    Watch Episode & Breakdown
                  </span>
                  <ArrowRight size={14} color="var(--color-teal)" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      {activeVideoModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.8)',
            backdropFilter: 'blur(10px)',
            zIndex: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setActiveVideoModal(null)}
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
              onClick={() => setActiveVideoModal(null)}
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(0,0,0,0.6)', color: '#fff', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}
            >
              <X size={20} />
            </button>

            {/* Video Player Placeholder */}
            <div style={{ height: '400px', background: '#000', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={activeVideoModal.thumbnail}
                alt={activeVideoModal.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
              />
              <div style={{ position: 'absolute', textAlign: 'center', color: '#fff' }}>
                <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--color-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', boxShadow: '0 8px 30px rgba(43, 182, 176, 0.5)' }}>
                  <Play size={32} color="#fff" fill="#fff" style={{ marginLeft: '4px' }} />
                </div>
                <div style={{ fontSize: '16px', fontWeight: 700 }}>Stream Crystal TV Episode ({activeVideoModal.duration})</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>4K Ultra-HD • Dolby Audio</div>
              </div>
            </div>

            <div style={{ padding: '32px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
                {activeVideoModal.categoryLabel} • {activeVideoModal.views}
              </span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--color-navy)', marginTop: '4px', marginBottom: '14px' }}>
                {activeVideoModal.title}
              </h2>

              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                {activeVideoModal.description}
              </p>

              <div style={{ background: 'var(--bg-secondary)', padding: '18px 24px', borderRadius: '14px', marginBottom: '24px' }}>
                <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '10px' }}>
                  Key Architectural Takeaways in This Tour:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {activeVideoModal.takeaways.map((t: string, idx: number) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: 'var(--color-navy)', fontWeight: 600 }}>
                      <CheckCircle2 size={15} color="var(--color-teal)" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                <button
                  onClick={() => {
                    setActiveVideoModal(null);
                    onOpenConsultation();
                  }}
                  className="btn-primary"
                  style={{ padding: '12px 24px' }}
                >
                  Book Consultation For This Layout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default VideoHubPage;

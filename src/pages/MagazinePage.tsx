import React, { useState } from 'react';
import { 
  BookOpen, Sparkles, ChevronRight, Search, Clock, 
  User, Calendar, Share2, Bookmark, ArrowRight, X
} from 'lucide-react';

interface MagazinePageProps {
  onOpenConsultation: () => void;
  onNavigate: (route: string) => void;
}

export const MagazinePage: React.FC<MagazinePageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<any | null>(null);

  const ARTICLES = [
    {
      id: 'art-01',
      title: 'The Ultimate Vastu Shastra Guide for Modern Indian Apartments',
      category: 'Vastu & Harmony',
      slug: 'vastu-guide-modern-apartments',
      author: 'Dr. Radheshyam Sharma (Vastu Consultant & Architect)',
      date: 'October 24, 2025',
      readTime: '7 min read',
      image: '/images/hero_sanctuary.jpg',
      excerpt: 'How to harmonize the Ishanya (Northeast) corner for meditation and the Agneya (Southeast) corner for kitchen fire without compromising contemporary aesthetic flow.',
      content: `In high-rise Indian apartments where walls and structural columns cannot be relocated, traditional Vastu principles must be adapted intelligently through material selection, lighting orientation, and elemental balancing.

### 1. The Agneya Corner (Southeast Kitchen Placement)
The fire element (Agni) governs metabolic vitality and prosperity. If your builder has placed the kitchen in the North or Northeast, counteract the cold water energy by introducing warm copper hardware, natural terracotta backsplash tiles, and a concealed warm 2700K LED wash beneath upper cabinets. Avoid dark black granite in North kitchens; opt instead for warm ivory or pearl engineered quartz.

### 2. The Ishanya Corner (Northeast Pooja & Clarity Sanctuary)
Keep the Northeast sector as light and open as possible. This is the ideal quadrant for your sacred pooja mandir. Use pure white Makrana marble or light teak wood with CNC brass jali screens. Ensure prayer idols face East or West so the worshipper faces East or North during meditation. Never place heavy floor-to-ceiling lofts or storage cabinets against the Northeast wall.

### 3. The Nairutya Corner (Southwest Master Bedroom & Stability)
The Earth element rules the Southwest, providing emotional grounding and marital stability. The master bed should have a solid wooden headboard placed against the South or West wall, allowing you to sleep with your head pointing South. Avoid mirrored wardrobe shutters directly reflecting the bed, as reflected movement disrupts deep REM sleep cycles.`
    },
    {
      id: 'art-02',
      title: 'Diwali Home Makeover: 9 Sophisticated Design Ideas for Indian Festive Living',
      category: 'Festive & Decor',
      slug: 'diwali-home-makeover-ideas',
      author: 'Ananya Deshmukh (Principal Architect)',
      date: 'October 18, 2025',
      readTime: '6 min read',
      image: '/images/after_luxury_penthouse.jpg',
      excerpt: 'Move beyond tacky plastic garlands. Discover refined festive styling using brushed brass urli bowls, concealed cove dimmers, and marigold velvet accents.',
      content: `Festive Indian design should evoke warmth, hospitality, and serene celebration rather than visual clutter. Here are our nine architectural styling rules for a refined Diwali home:

1. **Layered Indirect Ambient Glow:** Replace glaring ceiling downlights with dimmable perimeter warm coves (2700K). Floor-standing architectural brass uplighters create gentle shadow gradients across lime-washed textured walls.
2. **The Water & Metal Welcome Foyer:** Place a wide handcrafted solid brass urli bowl filled with fresh water, floating marigolds, and aromatic sandalwood oil right at the entrance console to greet guests with calming olfactory elegance.
3. **Raw Silk & Rich Velvet Soft Furnishings:** Swap lightweight summer cottons for heavy jewel-toned jewel accents: deep peacock teal, burnt turmeric orange, and antique gold silk cushions on neutral ivory linen sofas.
4. **Concealed Brass Jali Night Lights:** Integrate soft backlight panels behind perforated MDF or CNC brass jali screens in your dining corridor for an ethereal play of festive shadows.`
    },
    {
      id: 'art-03',
      title: 'The Complete Modular Kitchen Layout Playbook: L-Shape, Parallel, or Island?',
      category: 'Kitchen Engineering',
      slug: 'modular-kitchen-layout-playbook',
      author: 'Vikramaditya Rathore',
      date: 'October 10, 2025',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80',
      excerpt: 'A comprehensive ergonomic comparison of the 5 classic kitchen shapes, the golden work triangle, and ventilation strategies for heavy Indian tadka cooking.',
      content: `Indian cooking involves high-temperature oil splattering, heavy spice grinding, and intense steam. Choosing the right layout determines whether your kitchen is a joyous culinary studio or an ergonomic bottleneck.

- **The Parallel Kitchen:** Considered by master chefs to be the most efficient layout for compact apartments. The separation of wet zone (sink) and hot zone (hob) on opposite counters minimizes footsteps while maintaining a clear central aisle.
- **The L-Shaped Kitchen:** Ideal for open-concept homes where the kitchen connects to the living or dining room. Allows for an integrated breakfast counter and fluid conversational cooking.
- **The Island Layout:** Requires at least 150 sq.ft of dedicated kitchen space. Provides a central social gathering hub, additional induction prep hob, and hidden under-counter wine storage.`
    },
    {
      id: 'art-04',
      title: 'Wardrobe Ergonomics: Swing vs Sliding Doors for Compact Bedrooms',
      category: 'Furniture & Storage',
      slug: 'wardrobe-ergonomics-swing-vs-sliding',
      author: 'Priyadarshini Iyer',
      date: 'September 28, 2025',
      readTime: '5 min read',
      image: '/images/cabinet_anatomy.jpg',
      excerpt: 'How to calculate clearance aisles, internal sari hanging drops, and why 2.7m tall doors require anti-warping steel tensioners.',
      content: `When designing a master bedroom in urban apartments with 10x12 ft dimensions, every millimeter between the bed frame and the wardrobe face matters. 

If your aisle clearance is less than 900mm, a hinged swing door will collide with your nightstand or bed edge. In such spaces, top-hung coplanar sliding doors are mandatory. However, ensure your designer specifies internal steel tension straightening rods inside the 18mm plywood core to prevent vertical warping over humid seasons.`
    },
    {
      id: 'art-05',
      title: 'False Ceiling Design & Concealed Architectural Lighting in 2026',
      category: 'Ceiling & Lighting',
      slug: 'false-ceiling-architectural-lighting-2026',
      author: 'Ananya Deshmukh',
      date: 'September 20, 2025',
      readTime: '7 min read',
      image: '/images/project_office.jpg',
      excerpt: 'Say goodbye to heavy multi-tiered POP ceilings. 2026 is the era of minimal shadow lines, magnetic track spots, and anti-glare architectural COB lights.',
      content: `Modern luxury false ceilings are no longer decorative sculptures hanging overhead; they are invisible technical channels designed to distribute light, sound, and air conditioning with zero visual glare.

We recommend Saint-Gobain Gyproc moisture-resistant plasterboards with 15mm perimeter shadow reveals. Combine continuous magnetic track rails with 3000K dark-light COB downlights that hide the light source deep within a black baffle, illuminating your art and surfaces without blinding your eyes.`
    },
    {
      id: 'art-06',
      title: 'BWP Marine Plywood vs HDHMR: Which Core Material Survives Indian Monsoons?',
      category: 'Materials Guide',
      slug: 'bwp-marine-plywood-vs-hdhmr-guide',
      author: 'Suresh Patil (QA Lead)',
      date: 'September 12, 2025',
      readTime: '6 min read',
      image: '/images/factory_craftsmanship.jpg',
      excerpt: 'A chemical and structural breakdown of IS:710 boiling water proof plywood versus high-density moisture-resistant fiberboards in wet zones.',
      content: `The debate between Plywood and HDHMR is one of the most critical decisions for homeowners in Mumbai, Chennai, and coastal belts.

While HDHMR offers excellent surface flatness for laser-cut CNC routing and PU painting, it is still wood fiber bound with resins. Under prolonged continuous pipe leaks, it will eventually swell irreversibly. For under-sink cabinets, bathroom vanities, and kitchen wet zones, nothing beats cross-laminated IS:710 Marine Calibrated Plywood bonded with unextended phenol formaldehyde synthetic resin.`
    },
    {
      id: 'art-07',
      title: 'Traditional Pooja Room Sanctuaries in Modern High-Rise Flats',
      category: 'Vastu & Harmony',
      slug: 'pooja-room-sanctuaries-high-rise-flats',
      author: 'Dr. Radheshyam Sharma',
      date: 'September 05, 2025',
      readTime: '5 min read',
      image: '/images/hero_sanctuary.jpg',
      excerpt: 'Creating an intimate, sacred spiritual sanctuary even in a 2BHK flat using backlit alabaster, brass jaali, and carved teakwood.',
      content: `You do not need a dedicated 100 sq.ft room to create a profoundly sacred mandir. An alcove or wall niche in the Northeast corner can be transformed into an architectural jewel box with warm backlit Italian alabaster, CNC cut sacred geometry, and concealed storage for incense and pooja thalis.`
    },
    {
      id: 'art-08',
      title: 'Acoustic Insulation & Noise Reduction for City Dwellers',
      category: 'Renovation Ideas',
      slug: 'acoustic-insulation-noise-reduction-cities',
      author: 'Vikramaditya Rathore',
      date: 'August 28, 2025',
      readTime: '6 min read',
      image: '/images/project_office.jpg',
      excerpt: 'Traffic honking, construction noise, and street rumble: how multi-chamber DGU glass and acoustic timber baffles restore peace.',
      content: `Urban stress is directly correlated with environmental noise pollution. Using double-glazed acoustic laminated windows with PVB interlayers reduces external decibel levels by up to 42dB. Pairing this with acoustic fluted wall louvers behind your bed ensures restful restorative sleep.`
    },
    {
      id: 'art-09',
      title: 'Balcony Garden Lounges: Creating an Urban Oasis',
      category: 'Room Ideas',
      slug: 'balcony-garden-lounges-urban-oasis',
      author: 'Ananya Deshmukh',
      date: 'August 20, 2025',
      readTime: '5 min read',
      image: '/images/project_villa.jpg',
      excerpt: 'Turn unloved narrow balconies into personal outdoor cafes using weather-resistant WPC deck tiles, vertical drip irrigation, and outdoor LED scones.',
      content: `Balconies are the lungs of Indian apartments. Replace slippery ceramic floor tiles with interlocking WPC composite wooden deck tiles. Add automated drip-irrigation vertical planter walls with fragrant night-blooming jasmine (Raat ki Rani) and durable outdoor synthetic wicker seating.`
    },
    {
      id: 'art-10',
      title: 'Color Psychology in Modern Indian Homes: Teal, Ivory, and Muted Terracotta',
      category: 'Decor & Styling',
      slug: 'color-psychology-modern-indian-homes',
      author: 'Priyadarshini Iyer',
      date: 'August 14, 2025',
      readTime: '6 min read',
      image: '/images/after_luxury_penthouse.jpg',
      excerpt: 'Why stark hospital-white fails in intense Indian sunlight and how warm ivory bases with crystal teal accents create comforting balance.',
      content: `Bright tropical sunlight in India causes stark pure white walls to produce harsh, blinding glare. Modern Indian homes flourish with warm ivory, cream, and soft almond backdrops paired with grounding jewel accents: deep navy, crystal teal, and soft gold highlights.`
    },
    {
      id: 'art-11',
      title: 'Smart Home Automation: What Is a Gimmick vs What Truly Adds Value',
      category: 'Expert Advice',
      slug: 'smart-home-automation-value-vs-gimmick',
      author: 'Vikramaditya Rathore',
      date: 'August 05, 2025',
      readTime: '7 min read',
      image: '/images/project_office.jpg',
      excerpt: 'Cut through the tech marketing hype. We evaluate motorized curtains, smart water leak detectors, mood scenes, and voice assistants.',
      content: `Many smart home gadgets end up frustrating homeowners due to Wi-Fi drops and app confusion. What truly adds daily value are hardwired, neutral-wire smart switches that still function like normal switches when the internet is down, paired with automated geo-fenced air conditioning and water overflow shutoff valves.`
    },
    {
      id: 'art-12',
      title: 'Zero-Surprise Interior Budgeting: How to Prevent 30% BOQ Creep',
      category: 'Expert Advice',
      slug: 'zero-surprise-interior-budgeting-prevent-cost-creep',
      author: 'Suresh Patil (QA & BOQ Lead)',
      date: 'July 28, 2025',
      readTime: '8 min read',
      image: '/images/factory_craftsmanship.jpg',
      excerpt: 'The 7 hidden loopholes traditional interior contractors use to inflate costs mid-way and how Crystal Designs guarantees locked contract pricing.',
      content: `It is an open secret in the contracting industry that initial quotes are artificially suppressed by 25-30% by omitting basic necessities like hardware damping, drawer internals, electrical rewiring, and debris disposal. Learn how our transparent BOQ itemizes every unit rate upfront to eliminate surprise variations.`
    }
  ];

  const filteredArticles = ARTICLES.filter(a => {
    const matchCat = selectedCategory === 'all' || a.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'linear-gradient(180deg, rgba(43, 182, 176, 0.08) 0%, var(--bg-primary) 100%)', padding: '40px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('home')}>Home</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-navy)', fontWeight: 600 }}>Crystal Magazine (12 Editorial Articles)</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '820px' }}>
              <span className="section-badge">
                <BookOpen size={14} />
                ORIGINAL ARCHITECTURAL ESSAYS
              </span>
              <h1 className="section-title" style={{ marginTop: '8px' }}>
                Crystal Magazine: Insights on Indian Living
              </h1>
              <p className="section-subtitle">
                Expert deep-dives written by our principal architects, civil supervisors, and Vastu consultants. Real advice on materials, layouts, festive styling, and cost certainty.
              </p>
            </div>

            <div style={{ position: 'relative', width: '320px' }}>
              <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search articles by topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px 10px 38px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-medium)',
                  fontSize: '13px',
                  outline: 'none',
                  background: 'var(--bg-surface)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section style={{ padding: '20px 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '6px' }}>
            {['all', 'Vastu', 'Kitchen', 'Festive', 'Furniture', 'Ceiling', 'Materials', 'Expert'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: selectedCategory === cat ? '2px solid var(--color-teal)' : '1px solid var(--border-medium)',
                  background: selectedCategory === cat ? 'var(--color-teal-tint)' : 'transparent',
                  color: selectedCategory === cat ? 'var(--color-navy)' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  textTransform: 'capitalize'
                }}
              >
                {cat === 'all' ? 'All Articles (12)' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '30px' }}>
            {filteredArticles.map((article) => (
              <div
                key={article.id}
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
                  <div style={{ position: 'relative', height: '230px', overflow: 'hidden' }}>
                    <img
                      src={article.image}
                      alt={article.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', top: '14px', left: '14px', background: 'rgba(11, 31, 58, 0.88)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 800 }}>
                      {article.category}
                    </div>
                  </div>

                  <div style={{ padding: '28px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={13} /> {article.date}
                      </span>
                      <span>•</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={13} /> {article.readTime}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--color-navy)', lineHeight: 1.35, marginBottom: '12px' }}>
                      {article.title}
                    </h3>

                    <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                      {article.excerpt}
                    </p>

                    <div style={{ fontSize: '12px', color: 'var(--color-teal-dark)', fontWeight: 700 }}>
                      By {article.author}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 28px 24px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                  <button
                    onClick={() => setReadingArticle(article)}
                    className="btn-secondary"
                    style={{ width: '100%', padding: '10px', fontSize: '13px' }}
                  >
                    <span>Read Full Article</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Reading Modal */}
      {readingArticle && (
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
            padding: '20px',
            overflowY: 'auto'
          }}
          onClick={() => setReadingArticle(null)}
        >
          <div
            style={{
              background: 'var(--bg-surface)',
              borderRadius: '24px',
              maxWidth: '820px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '40px',
              boxShadow: '0 30px 70px rgba(0,0,0,0.3)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setReadingArticle(null)}
              style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            >
              <X size={24} />
            </button>

            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-teal-dark)', textTransform: 'uppercase' }}>
              {readingArticle.category} • {readingArticle.readTime}
            </span>

            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--color-navy)', marginTop: '8px', marginBottom: '14px', lineHeight: 1.25 }}>
              {readingArticle.title}
            </h1>

            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
              By <strong>{readingArticle.author}</strong> • Published on {readingArticle.date}
            </div>

            <div style={{ height: '320px', borderRadius: '16px', overflow: 'hidden', marginBottom: '28px' }}>
              <img src={readingArticle.image} alt={readingArticle.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div style={{ fontSize: '15px', color: 'var(--text-body)', lineHeight: 1.8, whiteSpace: 'pre-line', marginBottom: '36px' }}>
              {readingArticle.content}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '24px', flexWrap: 'wrap', gap: '14px' }}>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Loved this architectural perspective?
              </div>

              <button
                onClick={() => {
                  setReadingArticle(null);
                  onOpenConsultation();
                }}
                className="btn-primary"
                style={{ padding: '12px 24px' }}
              >
                Discuss This Idea With Our Architect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default MagazinePage;

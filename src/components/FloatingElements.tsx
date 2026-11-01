import React, { useState } from 'react';
import { 
  Calendar, MessageSquare, X, Heart, Shield, Check, 
  ArrowRight, Sparkles, Scale
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface FloatingElementsProps {
  onOpenConsultation: () => void;
  wishlist: any[];
  onRemoveFromWishlist: (id: string) => void;
  onClearWishlist: () => void;
}

export const FloatingElements: React.FC<FloatingElementsProps> = ({
  onOpenConsultation,
  wishlist,
  onRemoveFromWishlist,
  onClearWishlist
}) => {
  const [cookieBannerVisible, setCookieBannerVisible] = useState(true);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);

  return (
    <>
      {/* Floating Action Button (Mobile & Desktop) */}
      <div
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 90,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '12px'
        }}
      >
        {/* Wishlist Pill if items exist */}
        {wishlist.length > 0 && (
          <button
            onClick={() => setWishlistDrawerOpen(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '9999px',
              background: 'var(--bg-surface)',
              border: '1.5px solid var(--color-teal)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
              color: 'var(--color-navy)',
              fontWeight: 800,
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            <Heart size={16} color="#EF4444" fill="#EF4444" />
            <span>Wishlist ({wishlist.length})</span>
          </button>
        )}

        {/* WhatsApp Direct Chat Trigger */}
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20Crystal%20Designs,%20I%20would%20like%20to%20discuss%20an%20interior%20design%20consultation.`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: '#25D366',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 25px rgba(37, 211, 102, 0.4)',
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}
          title="Chat on WhatsApp"
        >
          <MessageSquare size={24} />
        </a>

        {/* Floating Consultation Pill */}
        <button
          onClick={onOpenConsultation}
          className="btn-primary"
          style={{
            padding: '12px 20px',
            borderRadius: '9999px',
            boxShadow: '0 10px 30px rgba(43, 182, 176, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13.5px'
          }}
        >
          <Calendar size={16} />
          <span>Book Consultation</span>
        </button>
      </div>

      {/* Wishlist Drawer */}
      {wishlistDrawerOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 135,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
          onClick={() => setWishlistDrawerOpen(false)}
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
                  <Heart size={20} color="#EF4444" fill="#EF4444" />
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>
                    Saved Designs & Wishlist ({wishlist.length})
                  </h3>
                </div>
                <button onClick={() => setWishlistDrawerOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  <X size={20} />
                </button>
              </div>

              {wishlist.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                  <Heart size={44} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  <p>Your wishlist is empty. Tap the heart on any kitchen or wardrobe component to save it.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '60vh', overflowY: 'auto' }}>
                  {wishlist.map((item) => (
                    <div key={item.id} style={{ display: 'flex', gap: '12px', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
                      {item.image && <img src={item.image} alt={item.title || item.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />}
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--color-navy)' }}>{item.title || item.name}</h4>
                        <div style={{ fontSize: '12.5px', color: 'var(--color-teal-dark)', fontWeight: 800 }}>{item.price}</div>
                      </div>
                      <button onClick={() => onRemoveFromWishlist(item.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {wishlist.length > 0 && (
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                <button
                  onClick={() => {
                    setWishlistDrawerOpen(false);
                    onOpenConsultation();
                  }}
                  className="btn-primary"
                  style={{ width: '100%', padding: '14px' }}
                >
                  Request Combined Estimate for Wishlist ({wishlist.length} Items)
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cookie / Privacy Consent Banner */}
      {cookieBannerVisible && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '24px',
            maxWidth: '420px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-medium)',
            borderRadius: '16px',
            padding: '20px 24px',
            boxShadow: '0 15px 45px rgba(11, 31, 58, 0.15)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={16} color="var(--color-teal)" />
              <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-navy)' }}>Privacy & Transparent Cookies</span>
            </div>
            <button onClick={() => setCookieBannerVisible(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={16} />
            </button>
          </div>

          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            We use essential local storage to remember your interior calculator estimates, city preferences, and saved design wishlists. No third-party data selling.
          </p>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setCookieBannerVisible(false)} className="btn-primary" style={{ padding: '6px 14px', fontSize: '12px' }}>
              Accept All
            </button>
            <button onClick={() => setCookieBannerVisible(false)} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '12px' }}>
              Essential Only
            </button>
          </div>
        </div>
      )}
    </>
  );
};
export default FloatingElements;

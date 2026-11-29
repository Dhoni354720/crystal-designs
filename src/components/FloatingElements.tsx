import React, { useState } from 'react';
import {
  Calendar, MessageSquare, X, Heart, Shield, Trash2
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
      {/* Sleek Bottom-Right Action Dock */}
      <div
        style={{
          position: 'fixed',
          bottom: '22px',
          right: '22px',
          zIndex: 90,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '10px',
        }}
      >
        {wishlist.length > 0 && (
          <button
            onClick={() => setWishlistDrawerOpen(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '9px 16px',
              borderRadius: '9999px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-gold)',
              boxShadow: 'var(--shadow-elevation)',
              color: 'var(--text-primary)',
              fontWeight: 700,
              fontSize: '12.5px',
              cursor: 'pointer',
            }}
          >
            <Heart size={14} color="#EF4444" fill="#EF4444" />
            <span>Saved ({wishlist.length})</span>
          </button>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a
            href={`https://wa.me/${SITE_CONFIG.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20Crystal%20Designs,%20I%20would%20like%20to%20discuss%20an%20interior%20design%20consultation.`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#25D366',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(37, 211, 102, 0.38)',
              textDecoration: 'none',
              transition: 'transform 0.2s ease',
            }}
            title="Chat on WhatsApp"
            aria-label="Chat on WhatsApp"
          >
            <MessageSquare size={21} />
          </a>

          <button
            onClick={onOpenConsultation}
            className="btn-navy"
            style={{
              padding: '12px 20px',
              borderRadius: '9999px',
              fontSize: '13px',
            }}
          >
            <Calendar size={15} color="var(--color-gold-light)" />
            <span>Book Consultation</span>
          </button>
        </div>
      </div>

      {/* Wishlist Slide-Over Drawer */}
      {wishlistDrawerOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.56)',
            backdropFilter: 'blur(6px)',
            zIndex: 135,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
          onClick={() => setWishlistDrawerOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '440px',
              height: '100%',
              background: 'var(--bg-surface)',
              padding: '28px',
              boxShadow: '-12px 0 40px rgba(11, 31, 58, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '22px',
                  borderBottom: '1px solid var(--border-light)',
                  paddingBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Heart size={18} color="#EF4444" fill="#EF4444" />
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Saved Designs ({wishlist.length})
                  </h3>
                </div>
                <button
                  onClick={() => setWishlistDrawerOpen(false)}
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: 'var(--bg-secondary)',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {wishlist.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                  <Heart size={42} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  <p style={{ fontSize: '13.5px' }}>
                    Your wishlist is empty. Tap the heart on any lookbook design or modular component to save it.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '62vh', overflowY: 'auto' }}>
                  {wishlist.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'center',
                        padding: '10px',
                        borderRadius: '12px',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title || item.name}
                          style={{ width: '58px', height: '58px', borderRadius: '8px', objectFit: 'cover' }}
                        />
                      )}
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {item.title || item.name}
                        </h4>
                        <div style={{ fontSize: '12px', color: 'var(--color-teal-dark)', fontWeight: 700, fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                          {item.price || item.budget}
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveFromWishlist(item.id)}
                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
                        aria-label="Remove item"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {wishlist.length > 0 && (
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button
                  onClick={() => {
                    setWishlistDrawerOpen(false);
                    onOpenConsultation();
                  }}
                  className="btn-primary"
                  style={{ width: '100%', padding: '13px' }}
                >
                  Request Combined Estimate ({wishlist.length} Items)
                </button>
                <button
                  onClick={onClearWishlist}
                  className="btn-secondary"
                  style={{ width: '100%', padding: '10px', fontSize: '12.5px' }}
                >
                  <Trash2 size={14} />
                  <span>Clear Wishlist</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Compact Privacy Consent Card */}
      {cookieBannerVisible && (
        <div
          className="hidden-mobile-desc"
          style={{
            position: 'fixed',
            bottom: '22px',
            left: '22px',
            maxWidth: '370px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-medium)',
            borderRadius: '18px',
            padding: '18px 20px',
            boxShadow: 'var(--shadow-elevation)',
            zIndex: 95,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={15} color="var(--color-teal-dark)" />
              <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
                Privacy & Local Preferences
              </span>
            </div>
            <button
              onClick={() => setCookieBannerVisible(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              aria-label="Dismiss privacy notice"
            >
              <X size={15} />
            </button>
          </div>

          <p style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Essential local storage remembers your calculator estimates, city selection, and saved wishlist. Zero third-party tracking.
          </p>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setCookieBannerVisible(false)} className="btn-primary" style={{ padding: '6px 14px', fontSize: '11.5px' }}>
              Accept
            </button>
            <button onClick={() => setCookieBannerVisible(false)} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '11.5px' }}>
              Essential Only
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingElements;

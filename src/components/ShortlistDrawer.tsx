import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, X } from 'lucide-react';
import { useShortlist } from '../context/useShortlist';

interface ShortlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onBookWithShortlist: () => void;
}

export const ShortlistDrawer: React.FC<ShortlistDrawerProps> = ({
  isOpen,
  onClose,
  onBookWithShortlist,
}) => {
  const { items, removeItem, clearAll } = useShortlist();

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      style={{ justifyContent: 'flex-end', padding: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved project references"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '400px',
          height: '100%',
          background: 'var(--bg-surface)',
          borderLeft: '1px solid var(--border-light)',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <span className="eyebrow">Shortlist</span>
              <h3 className="heading-md" style={{ marginTop: '4px' }}>
                Saved References ({items.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shortlist"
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

          {items.length === 0 ? (
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '24px' }}>
              Bookmark projects you like from the portfolio to include them in your consultation brief.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: 'calc(100vh - 230px)' }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px',
                    borderRadius: '12px',
                    border: '1px solid var(--border-light)',
                    background: 'var(--bg-primary)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '58px', height: '58px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link
                      to={item.route}
                      onClick={onClose}
                      style={{
                        fontWeight: 600,
                        fontSize: '13.5px',
                        color: 'var(--color-navy)',
                        textDecoration: 'none',
                        display: 'block',
                      }}
                    >
                      {item.title}
                    </Link>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.subtitle}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.title}`}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '6px',
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookWithShortlist();
              }}
              className="btn btn-navy"
              style={{ width: '100%' }}
            >
              Book Consultation with These References
            </button>
            <button type="button" onClick={clearAll} className="btn btn-outline btn-sm" style={{ width: '100%' }}>
              Clear Shortlist
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

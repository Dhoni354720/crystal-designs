import React from 'react';
import { MessageSquare, PhoneCall } from 'lucide-react';

interface MobileActionDockProps {
  onOpenConsultation: () => void;
}

export const MobileActionDock: React.FC<MobileActionDockProps> = () => {
  return (
    <div
      className="mobile-action-dock"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: 'rgba(9, 12, 18, 0.95)',
        backdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(0, 210, 196, 0.25)',
        padding: '12px 16px',
        display: 'none',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.7)',
      }}
    >
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919820144820?text=Hi%20Crystal%20Designs,%20I%20would%20like%20to%20discuss%20a%20turnkey%20interior%20project."
        target="_blank"
        rel="noopener noreferrer"
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          background: '#25D366',
          color: '#FFF',
          padding: '12px',
          borderRadius: '9999px',
          fontWeight: 700,
          fontSize: '13px',
          textDecoration: 'none',
          boxShadow: '0 4px 15px rgba(37, 211, 102, 0.3)',
        }}
      >
        <MessageSquare size={16} fill="white" />
        <span>WhatsApp Chat</span>
      </a>

      {/* Call Contractor Button */}
      <a
        href="tel:+919820144820"
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          background: 'linear-gradient(135deg, #00D2C4 0%, #D4AF37 100%)',
          color: '#080B10',
          padding: '12px',
          borderRadius: '9999px',
          fontWeight: 800,
          fontSize: '13px',
          textDecoration: 'none',
          boxShadow: '0 4px 15px rgba(0, 210, 196, 0.3)',
        }}
      >
        <PhoneCall size={16} />
        <span>Call Contractor</span>
      </a>

      <style>{`
        @media (max-width: 768px) {
          .mobile-action-dock {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
};

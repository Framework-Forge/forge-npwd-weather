import React from 'react';

interface PhoneBottomNavProps {
  onBack: () => void;
  onHome: () => void;
  onClosePhone: () => void;
}

export const PhoneBottomNav: React.FC<PhoneBottomNavProps> = ({
  onBack,
  onHome,
  onClosePhone,
}) => {
  return (
    <div
      style={{
        position: 'sticky',
        bottom: 0,
        left: 0,
        right: 0,
        height: '46px',
        background: '#090d16',
        borderTop: '1px solid rgba(255, 255, 255, 0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 16px',
        zIndex: 999,
        boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.5)',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* Botão Voltar */}
      <button
        onClick={onBack}
        title="Voltar"
        style={{
          background: 'transparent',
          border: 'none',
          color: '#cbd5e1',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 14px',
          borderRadius: '10px',
          cursor: 'pointer',
          fontSize: '12px',
          fontWeight: 700,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        <span>Voltar</span>
      </button>

      {/* Botão Fechar App (Home) */}
      <button
        onClick={onHome}
        title="Fechar App / Início"
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          color: '#f8fafc',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 14px',
          borderRadius: '16px',
          cursor: 'pointer',
          fontSize: '12px',
          fontWeight: 700,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
        </svg>
        <span>Fechar App</span>
      </button>

      {/* Botão Fechar Celular */}
      <button
        onClick={onClosePhone}
        title="Fechar Celular"
        style={{
          background: 'rgba(239, 68, 68, 0.15)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          color: '#f87171',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 12px',
          borderRadius: '10px',
          cursor: 'pointer',
          fontSize: '11px',
          fontWeight: 700,
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
          <line x1="12" y1="2" x2="12" y2="12" />
        </svg>
        <span>Fechar Celular</span>
      </button>
    </div>
  );
};

import React from 'react';
import { RegionKey, PlayerRegionInfo } from '../types';

interface RegionSelectorProps {
  selectedRegion: RegionKey;
  onChangeRegion: (region: RegionKey) => void;
  splitRegions: boolean;
  playerRegion?: PlayerRegionInfo;
}

export const RegionSelector: React.FC<RegionSelectorProps> = ({
  selectedRegion,
  onChangeRegion,
  splitRegions,
  playerRegion,
}) => {
  return (
    <div style={{ marginBottom: '16px', flexShrink: 0 }}>
      {/* Status da Sincronização Regional */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px',
          padding: '0 4px',
        }}
      >
        <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px' }}>
          Seletor de Região
        </span>

        <span
          style={{
            fontSize: '10px',
            padding: '2px 8px',
            borderRadius: '12px',
            fontWeight: 600,
            background: splitRegions ? 'rgba(56, 189, 248, 0.15)' : 'rgba(148, 163, 184, 0.15)',
            color: splitRegions ? '#38bdf8' : '#94a3b8',
            border: `1px solid ${splitRegions ? 'rgba(56, 189, 248, 0.3)' : 'rgba(148, 163, 184, 0.25)'}`,
          }}
        >
          {splitRegions ? '⚡ Clima Bi-Regional' : '🌐 Clima Unificado'}
        </span>
      </div>

      {/* Botões das Regiões */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          background: 'rgba(15, 23, 42, 0.65)',
          padding: '4px',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        {/* Botão Região Sul */}
        <button
          onClick={() => onChangeRegion('south')}
          style={{
            background: selectedRegion === 'south' ? '#0284c7' : 'transparent',
            color: selectedRegion === 'south' ? '#ffffff' : '#94a3b8',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 8px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2px',
            boxShadow: selectedRegion === 'south' ? '0 4px 12px rgba(2, 132, 199, 0.35)' : 'none',
          }}
        >
          <span>Região Sul</span>
          <span style={{ fontSize: '10px', opacity: 0.8, fontWeight: 400 }}>
            Los Santos {playerRegion?.key === 'south' && '📍'}
          </span>
        </button>

        {/* Botão Região Norte */}
        <button
          onClick={() => onChangeRegion('north')}
          style={{
            background: selectedRegion === 'north' ? '#0284c7' : 'transparent',
            color: selectedRegion === 'north' ? '#ffffff' : '#94a3b8',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 8px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2px',
            boxShadow: selectedRegion === 'north' ? '0 4px 12px rgba(2, 132, 199, 0.35)' : 'none',
          }}
        >
          <span>Região Norte</span>
          <span style={{ fontSize: '10px', opacity: 0.8, fontWeight: 400 }}>
            Blaine / Paleto {playerRegion?.key === 'north' && '📍'}
          </span>
        </button>
      </div>
    </div>
  );
};

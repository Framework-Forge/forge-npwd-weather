import React, { useState } from 'react';
import { RegionWeather, WeatherUnit, RegionKey, PlayerRegionInfo } from '../types';
import { getWeatherIconComponent } from './WeatherIcons';
import mapImage from '../assets/san_andreas_map.jpg';

interface SanAndreasMapProps {
  southWeather: RegionWeather;
  northWeather: RegionWeather;
  selectedRegion: RegionKey;
  onSelectRegion: (region: RegionKey) => void;
  unit: WeatherUnit;
  playerRegion?: PlayerRegionInfo;
}

export const SanAndreasMap: React.FC<SanAndreasMapProps> = ({
  southWeather,
  northWeather,
  selectedRegion,
  onSelectRegion,
  unit,
  playerRegion,
}) => {
  const southTemp = unit === 'C' ? southWeather.tempC ?? southWeather.maxC : southWeather.tempF ?? southWeather.maxF;
  const northTemp = unit === 'C' ? northWeather.tempC ?? northWeather.maxC : northWeather.tempF ?? northWeather.maxF;

  // No mapa 1024x1024 do GTA V:
  // X: de -4000 a 4500 (centro ~500)
  // Y: de -4000 a 7500 (centro ~550)
  // Latitude de divisa Y = 850.0 fica exatamente em Y_svg = 575px
  const calculatePlayerPin = () => {
    if (!playerRegion?.coords) return null;
    const { x, y } = playerRegion.coords;

    // Normalização X: [-4000, 4500] -> [0, 1024]
    const clampedX = Math.max(-4000, Math.min(4500, x));
    const svgX = ((clampedX + 4000) / 8500) * 1024;

    // Normalização Y: FiveM Y cresce para o norte (cima). No SVG Y=0 é topo.
    const clampedY = Math.max(-4000, Math.min(7500, y));
    const svgY = 1024 - (((clampedY + 4000) / 11500) * 1024);

    return { x: svgX, y: svgY };
  };

  const playerPin = calculatePlayerPin();

  return (
    <div
      style={{
        background: '#0f172a',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '16px',
        marginBottom: '24px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
        flexShrink: 0,
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* Header do Mapa (Sempre Expandido) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: 700, color: '#f8fafc' }}>
            🗺️ Divisão Climática do Estado
          </span>
          <span
            style={{
              fontSize: '10px',
              color: '#38bdf8',
              background: '#082f49',
              border: '1px solid #0284c7',
              borderRadius: '6px',
              padding: '2px 6px',
              fontWeight: 700,
            }}
          >
            Satélite
          </span>
        </div>
      </div>

      {/* Container com a Imagem de Satélite e Corte SVG das Regiões (Expandido) */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '380px',
          background: '#081021',
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <svg
          viewBox="0 0 1024 1024"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <defs>
            {/* Máscara Região Norte: de Y=0 até Y=575 (acima da latitude 850) */}
            <clipPath id="northRegionClip">
              <rect x="0" y="0" width="1024" height="575" />
            </clipPath>

            {/* Máscara Região Sul: de Y=575 até Y=1024 (abaixo da latitude 850) */}
            <clipPath id="southRegionClip">
              <rect x="0" y="575" width="1024" height="449" />
            </clipPath>

            {/* Filtro de brilho sutil para a linha divisória */}
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Imagem de Satélite Real da Ilha de San Andreas */}
          <image
            href={mapImage}
            x="0"
            y="0"
            width="1024"
            height="1024"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* 2. Destaque Visual / Corte da Região Norte (Y < 575) */}
          <rect
            x="0"
            y="0"
            width="1024"
            height="575"
            fill={selectedRegion === 'north' ? 'rgba(56, 189, 248, 0.18)' : 'rgba(0, 0, 0, 0.42)'}
            stroke={selectedRegion === 'north' ? '#38bdf8' : 'transparent'}
            strokeWidth="3"
            style={{ cursor: 'pointer', transition: 'all 0.25s' }}
            onClick={() => onSelectRegion('north')}
          />

          {/* 3. Destaque Visual / Corte da Região Sul (Y > 575) */}
          <rect
            x="0"
            y="575"
            width="1024"
            height="449"
            fill={selectedRegion === 'south' ? 'rgba(2, 132, 199, 0.22)' : 'rgba(0, 0, 0, 0.42)'}
            stroke={selectedRegion === 'south' ? '#38bdf8' : 'transparent'}
            strokeWidth="3"
            style={{ cursor: 'pointer', transition: 'all 0.25s' }}
            onClick={() => onSelectRegion('south')}
          />

          {/* 4. Linha Divisória de Clima Neon (Latitude Y = 850) */}
          <line
            x1="30"
            y1="575"
            x2="994"
            y2="575"
            stroke="#f59e0b"
            strokeWidth="4"
            strokeDasharray="14 10"
            filter="url(#neonGlow)"
          />

          {/* Etiqueta na Linha Divisória */}
          <rect x="362" y="555" width="300" height="38" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
          <text
            x="512"
            y="579"
            fill="#fbbf24"
            fontSize="18"
            fontWeight="bold"
            textAnchor="middle"
            letterSpacing="1"
          >
            DIVISA DE CLIMA (Y = 850)
          </text>

          {/* Rótulo Geográfico Região Norte */}
          <rect x="42" y="42" width="260" height="42" rx="8" fill="#090d16" stroke="#38bdf8" strokeWidth="2" opacity="0.9" />
          <text x="172" y="69" fill="#e0f2fe" fontSize="20" fontWeight="bold" textAnchor="middle">
            REGIÃO NORTE
          </text>

          {/* Rótulo Geográfico Região Sul */}
          <rect x="42" y="940" width="260" height="42" rx="8" fill="#090d16" stroke="#38bdf8" strokeWidth="2" opacity="0.9" />
          <text x="172" y="967" fill="#e0f2fe" fontSize="20" fontWeight="bold" textAnchor="middle">
            REGIÃO SUL
          </text>

          {/* 5. Pin do Jogador em Tempo Real na Coordenada Exata */}
          {playerPin && (
            <g transform={`translate(${playerPin.x}, ${playerPin.y})`}>
              <circle cx="0" cy="0" r="32" fill="#22c55e" fillOpacity="0.35">
                <animate attributeName="r" values="16;40;16" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0;0.8" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="0" cy="0" r="14" fill="#22c55e" stroke="#ffffff" strokeWidth="4" />
            </g>
          )}
        </svg>

        {/* Floating Pill - Região Norte (Sem blur para evitar embaçado no FiveM) */}
        <div
          onClick={() => onSelectRegion('north')}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: selectedRegion === 'north' ? '#0369a1' : '#0f172a',
            border: `2px solid ${selectedRegion === 'north' ? '#38bdf8' : '#334155'}`,
            borderRadius: '12px',
            padding: '8px 12px',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(0,0,0,0.6)',
            transition: 'all 0.2s',
          }}
        >
          <div>{getWeatherIconComponent(northWeather.icon, 24)}</div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.5px' }}>NORTE</div>
            <div style={{ fontSize: '15px', fontWeight: 800, lineHeight: 1 }}>{northTemp}°{unit}</div>
          </div>
        </div>

        {/* Floating Pill - Região Sul (Sem blur para evitar embaçado no FiveM) */}
        <div
          onClick={() => onSelectRegion('south')}
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: selectedRegion === 'south' ? '#0369a1' : '#0f172a',
            border: `2px solid ${selectedRegion === 'south' ? '#38bdf8' : '#334155'}`,
            borderRadius: '12px',
            padding: '8px 12px',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(0,0,0,0.6)',
            transition: 'all 0.2s',
          }}
        >
          <div>{getWeatherIconComponent(southWeather.icon, 24)}</div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.5px' }}>SUL</div>
            <div style={{ fontSize: '15px', fontWeight: 800, lineHeight: 1 }}>{southTemp}°{unit}</div>
          </div>
        </div>
      </div>

      {/* Indicador de Seleção Ativa no Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
        <span style={{ fontSize: '12px', color: '#cbd5e1' }}>
          Exibindo: <strong style={{ color: '#38bdf8' }}>{selectedRegion === 'north' ? 'Região Norte (Blaine / Paleto)' : 'Região Sul (Los Santos)'}</strong>
        </span>
        <span style={{ fontSize: '11px', color: '#94a3b8' }}>
          Toque no mapa para alternar
        </span>
      </div>
    </div>
  );
};

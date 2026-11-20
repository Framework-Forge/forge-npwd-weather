import React from 'react';
import { DayForecast, WeatherUnit } from '../types';
import { getWeatherIconComponent } from './WeatherIcons';

interface DayForecastCardProps {
  day: DayForecast;
  unit: WeatherUnit;
  onClick: () => void;
}

export const DayForecastCard: React.FC<DayForecastCardProps> = ({
  day,
  unit,
  onClick,
}) => {
  // Na listagem principal, exibe o clima geral (usando Sul como referência ou ambas)
  const weatherInfo = day.south;
  const minTemp = unit === 'C' ? weatherInfo.minC : weatherInfo.minF;
  const maxTemp = unit === 'C' ? weatherInfo.maxC : weatherInfo.maxF;

  return (
    <div
      onClick={onClick}
      style={{
        background: day.isToday ? 'rgba(2, 132, 199, 0.22)' : '#0f172a',
        border: `1.5px solid ${day.isToday ? '#0284c7' : 'rgba(255, 255, 255, 0.08)'}`,
        borderRadius: '18px',
        padding: '14px 16px',
        marginBottom: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'pointer',
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
        transition: 'all 0.2s ease',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* Coluna 1: Nome do Dia e Data */}
      <div style={{ minWidth: '110px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '14px', fontWeight: 700, color: day.isToday ? '#38bdf8' : '#ffffff' }}>
            {day.day}
          </span>
        </div>
        <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
          {day.date} {day.eventName ? `• ${day.eventName}` : ''}
        </div>
      </div>

      {/* Coluna 2: Ícone e Descrição do Clima */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, padding: '0 8px' }}>
        <div>{getWeatherIconComponent(weatherInfo.icon, 28)}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#f8fafc' }}>
            {weatherInfo.label}
          </span>
          {day.splitRegions && day.south.weather !== day.north.weather ? (
            <span style={{ fontSize: '10px', color: '#fbbf24', fontWeight: 600 }}>
              ⚡ Clima varia por região
            </span>
          ) : (
            <span style={{ fontSize: '10px', color: '#64748b' }}>
              {day.eventName ? `Evento: ${day.eventName}` : 'Previsão de San Andreas'}
            </span>
          )}
        </div>
      </div>

      {/* Coluna 3: Temperaturas Mín / Máx e Seta */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
        <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 600, minWidth: '26px', textAlign: 'right' }}>
          {minTemp}°
        </span>

        {/* Barra de Gradiente Térmico */}
        <div
          style={{
            width: '32px',
            height: '4px',
            borderRadius: '2px',
            background: 'linear-gradient(90deg, #38bdf8 0%, #ea580c 100%)',
          }}
        />

        <span style={{ fontSize: '14px', fontWeight: 800, color: '#ffffff', minWidth: '26px' }}>
          {maxTemp}°
        </span>

        <span style={{ fontSize: '16px', color: '#38bdf8', marginLeft: '4px', fontWeight: 'bold' }}>
          ›
        </span>
      </div>
    </div>
  );
};

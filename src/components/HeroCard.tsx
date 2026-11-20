import React from 'react';
import { RegionWeather, WeatherUnit, RegionKey } from '../types';
import { getWeatherIconComponent, WindIcon, MapPinIcon } from './WeatherIcons';

interface HeroCardProps {
  weather: RegionWeather;
  regionKey: RegionKey;
  regionTitle: string;
  isPlayerHere: boolean;
  unit: WeatherUnit;
  onToggleUnit: () => void;
  dayLabel?: string;
}

export const HeroCard: React.FC<HeroCardProps> = ({
  weather,
  regionKey,
  regionTitle,
  isPlayerHere,
  unit,
  onToggleUnit,
  dayLabel,
}) => {
  const currentTemp = unit === 'C' ? weather.tempC ?? weather.maxC : weather.tempF ?? weather.maxF;
  const minTemp = unit === 'C' ? weather.minC : weather.minF;
  const maxTemp = unit === 'C' ? weather.maxC : weather.maxF;

  const getGradient = (code: string) => {
    switch (code) {
      case 'EXTRASUNNY':
      case 'CLEAR':
        return 'linear-gradient(135deg, #ea580c 0%, #c2410c 45%, #7c2d12 100%)';
      case 'CLEARING':
      case 'NEUTRAL':
        return 'linear-gradient(135deg, #0284c7 0%, #0369a1 50%, #0c4a6e 100%)';
      case 'RAIN':
      case 'THUNDER':
        return 'linear-gradient(135deg, #1e3a8a 0%, #172554 60%, #020617 100%)';
      case 'SNOW':
      case 'BLIZZARD':
      case 'SNOWLIGHT':
      case 'XMAS':
        return 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 45%, #082f49 100%)';
      case 'CLOUDS':
      case 'OVERCAST':
      case 'FOGGY':
      case 'SMOG':
      default:
        return 'linear-gradient(135deg, #334155 0%, #1e293b 60%, #0f172a 100%)';
    }
  };

  return (
    <div
      style={{
        background: getGradient(weather.weather),
        borderRadius: '22px',
        padding: '20px',
        color: '#ffffff',
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        marginBottom: '16px',
        flexShrink: 0,
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* Top Bar with Region & Day */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPinIcon size={15} color={isPlayerHere ? '#22c55e' : '#bae6fd'} />
            <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.4px', textTransform: 'uppercase', color: '#f8fafc' }}>
              {regionTitle}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
            {dayLabel && (
              <span
                style={{
                  fontSize: '11px',
                  background: 'rgba(0, 0, 0, 0.3)',
                  color: '#e2e8f0',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  fontWeight: 600,
                }}
              >
                {dayLabel}
              </span>
            )}
            {isPlayerHere && (
              <span
                style={{
                  fontSize: '10px',
                  background: 'rgba(34, 197, 94, 0.35)',
                  color: '#86efac',
                  border: '1px solid rgba(34, 197, 94, 0.5)',
                  borderRadius: '6px',
                  padding: '2px 6px',
                  fontWeight: 700,
                }}
              >
                📍 Sua Localização
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Temperature & Weather Icon */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '8px 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', cursor: 'pointer' }} onClick={onToggleUnit} title="Toque para alternar °C / °F">
          <span style={{ fontSize: '56px', fontWeight: 800, lineHeight: 1, letterSpacing: '-1.5px', color: '#ffffff' }}>
            {currentTemp}
          </span>
          <span style={{ fontSize: '26px', fontWeight: 700, color: '#f8fafc', marginLeft: '4px' }}>
            °{unit}
          </span>
          <span
            style={{
              fontSize: '10px',
              marginLeft: '10px',
              background: 'rgba(255, 255, 255, 0.25)',
              color: '#ffffff',
              padding: '2px 7px',
              borderRadius: '6px',
              fontWeight: 600,
            }}
          >
            Trocar
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '70px' }}>
          <div style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.4))' }}>
            {getWeatherIconComponent(weather.icon, 52)}
          </div>
        </div>
      </div>

      {/* Condition Description */}
      <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '14px', color: '#ffffff', letterSpacing: '-0.3px' }}>
        {weather.label}
      </div>

      {/* Footer Info: Min/Max, Wind, Rain (SEM BLUR para evitar embaçado no FiveM) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.75)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '12px',
          padding: '10px 14px',
          fontSize: '12px',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', color: '#f8fafc' }}>
          <span>
            Máx: <strong style={{ color: '#ffffff', fontWeight: 700 }}>{maxTemp}°</strong>
          </span>
          <span style={{ color: '#64748b' }}>|</span>
          <span>
            Mín: <strong style={{ color: '#e2e8f0', fontWeight: 700 }}>{minTemp}°</strong>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {weather.windSpeed !== undefined && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#e2e8f0' }}>
              <WindIcon size={14} color="#38bdf8" />
              <span style={{ fontWeight: 600 }}>{Math.round(weather.windSpeed * 3.6)} km/h</span>
            </div>
          )}

          {weather.hasRain && (
            <span style={{ color: '#60a5fa', fontWeight: 700, fontSize: '11px' }}>
              🌧️ Chuva
            </span>
          )}

          {weather.hasSnow && (
            <span style={{ color: '#93c5fd', fontWeight: 700, fontSize: '11px' }}>
              ❄️ Neve
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

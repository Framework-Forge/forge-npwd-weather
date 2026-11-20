import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
}

export const SunIcon: React.FC<IconProps> = ({ size = 28, color = '#f59e0b' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" fill={color} fillOpacity="0.3" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

export const CloudSunIcon: React.FC<IconProps> = ({ size = 28, color = '#38bdf8' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41" stroke="#f59e0b" />
    <path d="M15.5 8.5a4.5 4.5 0 0 0-4.5 4.5" stroke="#f59e0b" />
    <path d="M17.5 19H9a5 5 0 0 1-1.3-9.83A6 6 0 0 1 19 11.5 4 4 0 0 1 17.5 19Z" fill={color} fillOpacity="0.25" />
  </svg>
);

export const CloudIcon: React.FC<IconProps> = ({ size = 28, color = '#94a3b8' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19H9a5 5 0 0 1-1.3-9.83A6 6 0 0 1 19 11.5 4 4 0 0 1 17.5 19Z" fill={color} fillOpacity="0.3" />
  </svg>
);

export const CloudsIcon: React.FC<IconProps> = ({ size = 28, color = '#cbd5e1' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 16h4.5a3.5 3.5 0 0 0 0-7h-.5A5 5 0 0 0 10 9" strokeOpacity="0.6" />
    <path d="M17.5 19H7a4.5 4.5 0 0 1-1.2-8.8A5.5 5.5 0 0 1 16.5 12 3.5 3.5 0 0 1 17.5 19Z" fill={color} fillOpacity="0.25" />
  </svg>
);

export const RainIcon: React.FC<IconProps> = ({ size = 28, color = '#60a5fa' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 14H9a5 5 0 0 1-1.3-9.83A6 6 0 0 1 19 8.5 4 4 0 0 1 17.5 14Z" fill={color} fillOpacity="0.2" />
    <line x1="8" y1="17" x2="6" y2="21" />
    <line x1="12" y1="17" x2="10" y2="21" />
    <line x1="16" y1="17" x2="14" y2="21" />
  </svg>
);

export const ThunderIcon: React.FC<IconProps> = ({ size = 28, color = '#facc15' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 12H9a5 5 0 0 1-1.3-9.83A6 6 0 0 1 19 6.5 4 4 0 0 1 17.5 12Z" stroke="#94a3b8" fill="#64748b" fillOpacity="0.3" />
    <polygon points="13 10 9 17 14 17 11 23 19 14 14 14 16 10" fill={color} />
  </svg>
);

export const SnowIcon: React.FC<IconProps> = ({ size = 28, color = '#e0f2fe' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="2" x2="12" y2="22" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
    <circle cx="12" cy="12" r="2" fill={color} />
  </svg>
);

export const FogIcon: React.FC<IconProps> = ({ size = 28, color = '#94a3b8' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="8" x2="20" y2="8" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <line x1="5" y1="16" x2="19" y2="16" />
    <line x1="8" y1="20" x2="16" y2="20" />
  </svg>
);

export const WindIcon: React.FC<IconProps> = ({ size = 18, color = '#94a3b8' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
    <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
    <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
  </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({ size = 18, color = '#ef4444' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" fill="#ffffff" />
  </svg>
);

export const NavigationIcon: React.FC<IconProps> = ({ size = 16, color = '#38bdf8' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11" fill={color} fillOpacity="0.4" />
  </svg>
);

export const RefreshIcon: React.FC<IconProps & { spinning?: boolean }> = ({ size = 20, color = '#94a3b8', spinning }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{
      transition: 'transform 0.5s ease',
      transform: spinning ? 'rotate(360deg)' : 'none',
    }}
  >
    <path d="M21.5 2v6h-6M2.5 22v-6h6" />
    <path d="M21.5 15.5a9 9 0 0 1-15.5 3.5L2.5 16M2.5 8.5A9 9 0 0 1 18 5l3.5 3" />
  </svg>
);

export const getWeatherIconComponent = (iconKey?: string, size = 28) => {
  switch (iconKey) {
    case 'sun':
      return <SunIcon size={size} />;
    case 'cloud-sun':
      return <CloudSunIcon size={size} />;
    case 'clouds':
      return <CloudsIcon size={size} />;
    case 'cloud':
      return <CloudIcon size={size} />;
    case 'cloud-rain':
      return <RainIcon size={size} />;
    case 'cloud-bolt':
      return <ThunderIcon size={size} />;
    case 'snowflake':
      return <SnowIcon size={size} />;
    case 'fog':
    case 'smog':
      return <FogIcon size={size} />;
    default:
      return <SunIcon size={size} />;
  }
};

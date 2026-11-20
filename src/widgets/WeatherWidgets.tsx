import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { getWeatherIconComponent } from '../components/WeatherIcons';
import { fetchNui } from '../utils/fetchNui';
import { ForecastNuiResponse, RegionKey, RegionWeather, WeeklyForecastData } from '../types';

interface WidgetProps {
  width: number;
  height: number;
}

const useWidgetForecast = () => {
  const [forecast, setForecast] = useState<WeeklyForecastData | null>(null);
  const [region, setRegion] = useState<RegionKey>('south');
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const response = await fetchNui<ForecastNuiResponse>('getForecast');
      if (response?.status === 'ok' && response.data) {
        setForecast(response.data);
        setRegion(response.playerRegion?.key || 'south');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = window.setInterval(refresh, 60000);
    const onWeatherUpdate = (event: MessageEvent) => {
      const message = event.data;
      if (
        message?.action === 'weatherUpdated' ||
        message?.type === 'weatherUpdated' ||
        (message?.method === 'weatherUpdated' && (!message?.app || message.app === 'forge-npwd-weather'))
      ) refresh();
    };
    window.addEventListener('message', onWeatherUpdate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('message', onWeatherUpdate);
    };
  }, [refresh]);

  const current = useMemo<RegionWeather | null>(() => {
    if (!forecast) return null;
    return forecast.current?.[region] || forecast.days?.[0]?.[region] || null;
  }, [forecast, region]);

  return { forecast, region, current, loading };
};

const widgetBackground = (weather?: string) => {
  if (weather === 'RAIN' || weather === 'THUNDER') return 'linear-gradient(145deg, #334155, #0f172a)';
  if (weather === 'SNOW' || weather === 'BLIZZARD') return 'linear-gradient(145deg, #e0f2fe, #64748b)';
  if (weather === 'CLOUDS' || weather === 'OVERCAST') return 'linear-gradient(145deg, #64748b, #1e293b)';
  return 'linear-gradient(145deg, #0ea5e9, #1d4ed8)';
};

const Shell: React.FC<React.PropsWithChildren<{ weather?: string }>> = ({ weather, children }) => (
  <div
    style={{
      background: widgetBackground(weather),
      display: 'flex',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      borderRadius: 16,
      border: '1px solid rgba(255,255,255,.2)',
      color: '#fff',
      boxShadow: '0 10px 24px rgba(0,0,0,.28)',
      fontFamily: 'inherit',
    }}
  >
    {children}
  </div>
);

export const CurrentWeatherWidget: React.FC<WidgetProps> = ({ width, height }) => {
  const { current, region, loading } = useWidgetForecast();
  if (loading && !current) return <Shell><div style={{ margin: 'auto', fontSize: 12, opacity: .7 }}>Atualizando clima…</div></Shell>;
  if (!current) return <Shell><div style={{ margin: 'auto', fontSize: 12, opacity: .7 }}>Clima indisponível</div></Shell>;
  const temperature = Math.round(current.tempC ?? current.maxC);
  const compact = height === 1;

  return (
    <Shell weather={current.weather}>
      <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px' }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: width >= 4 ? 30 : 24, fontWeight: 300, lineHeight: 1 }}>{temperature}°</div>
          <div style={{ marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 11, fontWeight: 600 }}>{current.label}</div>
          <div style={{ marginTop: 2, fontSize: 9, fontWeight: 600, opacity: .72 }}>{region === 'north' ? 'Região Norte' : 'Região Sul'}</div>
          {!compact && <div style={{ marginTop: 4, fontSize: 10, opacity: .7 }}>Min {current.minC}° · Máx {current.maxC}°</div>}
        </div>
        <div style={{ flexShrink: 0, filter: 'drop-shadow(0 3px 5px rgba(0,0,0,.25))' }}>{getWeatherIconComponent(current.icon, compact ? 34 : 48)}</div>
      </div>
    </Shell>
  );
};

export const ForecastWeatherWidget: React.FC<WidgetProps> = () => {
  const { forecast, region, current, loading } = useWidgetForecast();
  if (loading && !forecast) return <Shell><div style={{ margin: 'auto', fontSize: 12, opacity: .7 }}>Carregando previsão…</div></Shell>;
  if (!forecast || !current) return <Shell><div style={{ margin: 'auto', fontSize: 12, opacity: .7 }}>Previsão indisponível</div></Shell>;
  const days = (forecast.days || []).slice(0, 3);

  return (
    <Shell weather={current.weather}>
      <div style={{ display: 'flex', width: '100%', height: '100%', flexDirection: 'column', padding: '8px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em', opacity: .7 }}>Agora</div>
            <div style={{ fontSize: 24, fontWeight: 300, lineHeight: 1 }}>{Math.round(current.tempC ?? current.maxC)}°</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, fontWeight: 600 }}>{current.label}</div>
            <div style={{ fontSize: 10, opacity: .7 }}>{region === 'north' ? 'Norte' : 'Los Santos'}</div>
          </div>
          {getWeatherIconComponent(current.icon, 38)}
        </div>
        <div style={{ display: 'grid', flex: 1, gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 4, marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,.15)' }}>
          {days.map((day) => {
            const weather = day[region];
            return (
              <div key={day.index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: 8, background: 'rgba(0,0,0,.1)' }}>
                <span style={{ fontSize: 9, fontWeight: 600, textAlign: 'center', overflowWrap: 'anywhere', padding: '0 2px' }}>{day.dayShort}</span>
                {getWeatherIconComponent(weather.icon, 20)}
                <span style={{ fontSize: 9 }}>{weather.minC}°/{weather.maxC}°</span>
              </div>
            );
          })}
        </div>
      </div>
    </Shell>
  );
};

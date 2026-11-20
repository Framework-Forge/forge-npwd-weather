import React, { useEffect, useState, useCallback } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { WeeklyForecastData, PlayerRegionInfo, RegionKey, WeatherUnit, ForecastNuiResponse, DayForecast } from './types';
import { fetchNui } from './utils/fetchNui';
import { HeroCard } from './components/HeroCard';
import { RegionSelector } from './components/RegionSelector';
import { SanAndreasMap } from './components/SanAndreasMap';
import { DayForecastCard } from './components/DayForecastCard';
import { RefreshIcon } from './components/WeatherIcons';

const MOCK_DATA: WeeklyForecastData = {
  splitRegions: true,
  currentTime: { hour: 14, minute: 30 },
  currentDay: 'Hoje',
  current: {
    south: {
      weather: 'CLEAR',
      label: 'Céu Limpo',
      icon: 'sun',
      tempC: 25,
      tempF: 77,
      minC: 19,
      maxC: 28,
      minF: 66,
      maxF: 82,
      hasRain: false,
      hasSnow: false,
      windSpeed: 2.2,
      windDirection: 90,
    },
    north: {
      weather: 'EXTRASUNNY',
      label: 'Muito Ensolarado',
      icon: 'sun',
      tempC: 31,
      tempF: 88,
      minC: 18,
      maxC: 34,
      minF: 64,
      maxF: 93,
      hasRain: false,
      hasSnow: false,
      windSpeed: 3.5,
      windDirection: 110,
    },
  },
  days: [
    {
      index: 1,
      day: 'Hoje',
      dayShort: 'Hoje',
      date: '22/09',
      isToday: true,
      splitRegions: true,
      south: { weather: 'CLEAR', label: 'Céu Limpo', icon: 'sun', minC: 19, maxC: 28, minF: 66, maxF: 82, hasRain: false, hasSnow: false },
      north: { weather: 'EXTRASUNNY', label: 'Muito Ensolarado', icon: 'sun', minC: 18, maxC: 34, minF: 64, maxF: 93, hasRain: false, hasSnow: false },
    },
    {
      index: 2,
      day: 'Amanhã',
      dayShort: 'Amanhã',
      date: '23/09',
      isToday: false,
      splitRegions: true,
      south: { weather: 'CLOUDS', label: 'Nublado', icon: 'clouds', minC: 17, maxC: 23, minF: 63, maxF: 73, hasRain: false, hasSnow: false },
      north: { weather: 'CLEAR', label: 'Céu Limpo', icon: 'sun', minC: 18, maxC: 30, minF: 64, maxF: 86, hasRain: false, hasSnow: false },
    },
    {
      index: 3,
      day: 'Depois de amanhã',
      dayShort: 'Depois de amanhã',
      date: '24/09',
      isToday: false,
      splitRegions: true,
      south: { weather: 'RAIN', label: 'Chuva', icon: 'cloud-rain', minC: 15, maxC: 20, minF: 59, maxF: 68, hasRain: true, hasSnow: false },
      north: { weather: 'OVERCAST', label: 'Encoberto', icon: 'cloud', minC: 16, maxC: 22, minF: 61, maxF: 72, hasRain: false, hasSnow: false },
    },
    {
      index: 4,
      day: 'Daqui a 3 dias',
      dayShort: 'Daqui a 3 dias',
      date: '25/09',
      isToday: false,
      splitRegions: false,
      south: { weather: 'THUNDER', label: 'Tempestade', icon: 'cloud-bolt', minC: 14, maxC: 18, minF: 57, maxF: 64, hasRain: true, hasSnow: false },
      north: { weather: 'THUNDER', label: 'Tempestade', icon: 'cloud-bolt', minC: 14, maxC: 18, minF: 57, maxF: 64, hasRain: true, hasSnow: false },
    },
  ],
};

const MOCK_PLAYER_REGION: PlayerRegionInfo = {
  id: 1,
  key: 'south',
  label: 'Sul (Los Santos)',
  coords: { x: 215.5, y: -900.2, z: 30.5 },
};

export const App: React.FC = () => {
  let history: any = null;
  let location: any = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    history = useHistory();
    // eslint-disable-next-line react-hooks/rules-of-hooks
    location = useLocation();
  } catch {
    // fallback se executado fora do contexto de router
  }

  const [forecast, setForecast] = useState<WeeklyForecastData | null>(null);
  const [playerRegion, setPlayerRegion] = useState<PlayerRegionInfo | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>('south');
  const [hasManuallySelectedRegion, setHasManuallySelectedRegion] = useState<boolean>(false);
  const [unit, setUnit] = useState<WeatherUnit>(() => {
    try {
      return (localStorage.getItem('npwd_weather_unit') as WeatherUnit) || 'C';
    } catch {
      return 'C';
    }
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Navegação: se houver router (NPWD), baseia-se na URL; se não, usa estado local
  const [internalView, setInternalView] = useState<'home' | 'details'>('home');
  const [internalDayIndex, setInternalDayIndex] = useState<number>(0);

  const isDetailsRoute = Boolean(location?.pathname && location.pathname.includes('/details'));
  const currentView = (history && location) ? (isDetailsRoute ? 'details' : 'home') : internalView;

  const queryDayParam = location ? new URLSearchParams(location.search).get('day') : null;
  const selectedDayIndex = queryDayParam !== null
    ? Math.max(0, Math.min(3, parseInt(queryDayParam, 10) || 0))
    : internalDayIndex;

  const handleToggleUnit = () => {
    const nextUnit: WeatherUnit = unit === 'C' ? 'F' : 'C';
    setUnit(nextUnit);
    try {
      localStorage.setItem('npwd_weather_unit', nextUnit);
    } catch {
      // ignore
    }
  };

  const handleSelectRegion = (region: RegionKey) => {
    setHasManuallySelectedRegion(true);
    setSelectedRegion(region);
  };

  const loadForecast = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const response = await fetchNui<ForecastNuiResponse>('getForecast');

      if (response && response.status === 'ok' && response.data) {
        setForecast(response.data);
        if (response.playerRegion) {
          setPlayerRegion(response.playerRegion);
          if (!hasManuallySelectedRegion) {
            setSelectedRegion(response.playerRegion.key);
          }
        }
      } else {
        setForecast((prev) => prev || MOCK_DATA);
        setPlayerRegion((prev) => prev || MOCK_PLAYER_REGION);
      }
    } catch (err) {
      console.warn('[forge-npwd-weather] Erro ao carregar previsão:', err);
      setForecast((prev) => prev || MOCK_DATA);
      setPlayerRegion((prev) => prev || MOCK_PLAYER_REGION);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [hasManuallySelectedRegion]);

  // Atualização em tempo real: ao abrir, no foco, por mensagem NUI e por polling a cada 3s
  useEffect(() => {
    loadForecast(false);

    const handleMessage = (event: MessageEvent) => {
      const msg = event.data;
      if (
        msg?.action === 'weatherUpdated' ||
        msg?.type === 'weatherUpdated' ||
        (msg?.method === 'weatherUpdated' && (msg?.app === 'forge-npwd-weather' || !msg?.app))
      ) {
        loadForecast(true);
      }
    };

    const handleFocus = () => {
      loadForecast(true);
    };

    const interval = setInterval(() => {
      loadForecast(true);
    }, 3000);

    window.addEventListener('message', handleMessage);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('focus', handleFocus);
      clearInterval(interval);
    };
  }, [loadForecast]);

  const handleOpenDayDetails = (dayIdx: number) => {
    setInternalDayIndex(dayIdx);
    if (history && history.push) {
      history.push(`/forge-npwd-weather/details?day=${dayIdx}`);
    } else {
      setInternalView('details');
    }
  };

  if (loading && !forecast) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          maxHeight: '100%',
          background: '#090d16',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <div style={{ filter: 'drop-shadow(0 4px 12px rgba(56,189,248,0.5))' }}>
          <RefreshIcon size={36} color="#38bdf8" spinning />
        </div>
        <p style={{ marginTop: '14px', fontSize: '13px', color: '#94a3b8' }}>Sincronizando clima em tempo real...</p>
      </div>
    );
  }

  const activeForecast = forecast || MOCK_DATA;
  const fourDays: DayForecast[] = (activeForecast.days || []).slice(0, 4);
  const selectedDay: DayForecast = fourDays[selectedDayIndex] || fourDays[0];

  const currentRegionWeather = selectedRegion === 'north'
    ? (selectedDay ? selectedDay.north : (activeForecast.current?.north || MOCK_DATA.current!.north))
    : (selectedDay ? selectedDay.south : (activeForecast.current?.south || MOCK_DATA.current!.south));

  const regionTitle = selectedRegion === 'north' ? 'Norte • Blaine County & Paleto' : 'Sul • Los Santos & Região';
  const isPlayerHere = playerRegion?.key === selectedRegion;

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        height: '100%',
        maxHeight: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: '#090d16',
        color: '#f8fafc',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* Conteúdo com Scroll Interno (ajustado exatamente à moldura do celular) */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          padding: '14px 14px 20px 14px',
          maxHeight: '100%',
          overflowY: 'auto',
        }}
      >
        {/* ========================================================= */}
        {/* TELA 1: PREVISÃO DOS 4 DIAS (PÁGINA INICIAL)              */}
        {/* ========================================================= */}
        {currentView === 'home' && (
          <>
            {/* Header Principal (Sem botão X) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexShrink: 0 }}>
              <div>
                <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px', color: '#ffffff' }}>
                  Clima Tempo
                </h1>
                <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#94a3b8' }}>
                  {activeForecast.currentDay || 'Hoje'} • San Andreas
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {/* Botão Unidade (°C / °F) */}
                <button
                  onClick={handleToggleUnit}
                  style={{
                    background: '#1e293b',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#ffffff',
                    borderRadius: '10px',
                    padding: '6px 10px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  °{unit}
                </button>

                {/* Botão Atualizar */}
                <button
                  onClick={() => loadForecast(true)}
                  style={{
                    background: '#1e293b',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#ffffff',
                    borderRadius: '10px',
                    padding: '6px 8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <RefreshIcon size={16} color="#ffffff" spinning={refreshing} />
                </button>
              </div>
            </div>

            {/* Card Destaque: Clima Atual de Hoje */}
            {fourDays[0] && (
              <div style={{ marginBottom: '18px' }}>
                <HeroCard
                  weather={playerRegion?.key === 'north' ? fourDays[0].north : fourDays[0].south}
                  regionKey={playerRegion?.key || 'south'}
                  regionTitle={playerRegion?.key === 'north' ? 'Norte • Blaine County & Paleto' : 'Sul • Los Santos & Região'}
                  isPlayerHere={true}
                  unit={unit}
                  onToggleUnit={handleToggleUnit}
                  dayLabel="Clima de Hoje"
                />
              </div>
            )}

            {/* Seção dos Próximos 4 Dias da Ordem de Eventos */}
            <div style={{ marginTop: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: 800, color: '#f8fafc' }}>
                  📅 Próximos 4 Dias
                </span>
                <span style={{ fontSize: '11px', color: '#38bdf8', fontWeight: 600 }}>
                  Toque para ver detalhes e mapa
                </span>
              </div>

              <div>
                {fourDays.map((day, idx) => (
                  <DayForecastCard
                    key={day.index || idx}
                    day={day}
                    unit={unit}
                    onClick={() => handleOpenDayDetails(idx)}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* TELA 2: DETALHES DO DIA SELECIONADO (COM MAPA DE SATÉLITE) */}
        {/* ========================================================= */}
        {currentView === 'details' && (
          <>
            {/* Header da Tela de Detalhes (Sem botão no topo - navegação de voltar é pela seta nativa inferior do NPWD) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexShrink: 0 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
                  {selectedDay.day} • {selectedDay.date}
                </h2>
                <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#94a3b8' }}>
                  {selectedDay.eventName ? `Evento: ${selectedDay.eventName} • ` : ''}Previsão detalhada por região
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={handleToggleUnit}
                  style={{
                    background: '#1e293b',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#ffffff',
                    borderRadius: '10px',
                    padding: '6px 10px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  °{unit}
                </button>
              </div>
            </div>

            {/* Seletor de Regiões (Sul x Norte) */}
            <RegionSelector
              selectedRegion={selectedRegion}
              onChangeRegion={handleSelectRegion}
              splitRegions={selectedDay.splitRegions}
              playerRegion={playerRegion || undefined}
            />

            {/* Hero Card do Dia Selecionado */}
            <HeroCard
              weather={currentRegionWeather}
              regionKey={selectedRegion}
              regionTitle={regionTitle}
              isPlayerHere={isPlayerHere}
              unit={unit}
              onToggleUnit={handleToggleUnit}
              dayLabel={`Previsão: ${selectedDay.day}`}
            />

            {/* Mapa de Satélite Real com Divisão Climática Y = 850 */}
            <SanAndreasMap
              southWeather={selectedDay.south}
              northWeather={selectedDay.north}
              selectedRegion={selectedRegion}
              onSelectRegion={handleSelectRegion}
              unit={unit}
              playerRegion={playerRegion || undefined}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;

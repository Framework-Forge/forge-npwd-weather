export type RegionKey = 'south' | 'north';
export type WeatherUnit = 'C' | 'F';

export interface RegionWeather {
  weather: string;
  label: string;
  icon: string;
  tempC?: number;
  tempF?: number;
  minC: number;
  maxC: number;
  minF: number;
  maxF: number;
  hasRain: boolean;
  hasSnow: boolean;
  windSpeed?: number;
  windDirection?: number;
}

export interface DayForecast {
  index: number;
  day: string;
  dayShort: string;
  date: string;
  isToday: boolean;
  eventName?: string;
  splitRegions: boolean;
  south: RegionWeather;
  north: RegionWeather;
}

export interface WeeklyForecastData {
  splitRegions: boolean;
  currentTime?: { hour: number; minute: number };
  currentDay?: string;
  current?: {
    south: RegionWeather;
    north: RegionWeather;
  };
  days?: DayForecast[];
}

export interface PlayerRegionInfo {
  id: 1 | 2;
  key: RegionKey;
  label: string;
  coords?: { x: number; y: number; z: number };
}

export interface ForecastNuiResponse {
  status: 'ok' | 'error';
  data?: WeeklyForecastData;
  playerRegion?: PlayerRegionInfo;
  message?: string;
}

import App from './src/App';
import { WeatherAppIcon, NotificationIcon } from './icon';
import { CurrentWeatherWidget, ForecastWeatherWidget } from './src/widgets/WeatherWidgets';

export const path = '/forge-npwd-weather';

export default () => ({
  id: 'forge-npwd-weather',
  nameLocale: 'Clima Tempo',
  color: '#ffffff',
  backgroundColor: '#0284c7',
  path,
  icon: WeatherAppIcon,
  app: App,
  notificationIcon: NotificationIcon,
  homeWidgets: [
    {
      id: 'current',
      name: 'Clima atual',
      description: 'Temperatura e condição da região em tempo real.',
      sizes: [
        { width: 2, height: 1, label: 'Compacto 2×1' },
        { width: 4, height: 1, label: 'Largo 4×1' },
        { width: 2, height: 2, label: 'Quadrado 2×2' },
      ],
      Component: CurrentWeatherWidget,
      path,
    },
    {
      id: 'forecast',
      name: 'Previsão do tempo',
      description: 'Condição atual e previsão dos próximos dias.',
      sizes: [{ width: 4, height: 2, label: 'Previsão 4×2' }],
      Component: ForecastWeatherWidget,
      path,
    },
  ],
});

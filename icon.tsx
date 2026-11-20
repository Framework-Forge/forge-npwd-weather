import React from 'react';

const WeatherSvg = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="21" cy="21" r="10" fill="#f59e0b" />
    <path
      d="M21 5v4m0 24v4M5 21h4m24 0h4m-5.1-11.3 2.8-2.8M10.3 31.7l2.8-2.8m0-15.8-2.8-2.8m21.2 21.2-2.8-2.8"
      stroke="#fbbf24"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M37 36H19a8 8 0 0 1-1.6-15.8A10 10 0 0 1 36 17.5a7 7 0 0 1 1 18.5Z"
      fill="#38bdf8"
      fillOpacity="0.92"
      stroke="#e0f2fe"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const WeatherAppIcon = () => <WeatherSvg size={40} />;
export const NotificationIcon = () => <WeatherSvg size={32} />;

export default WeatherAppIcon;

import { j as e, C as a, F as r, A as s, __tla as __tla_0 } from "./WeatherWidgets-DAQTFMVA.js";
let c, o;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  let i, n, d;
  i = ({ size: t = 40 }) => e.jsxs("svg", {
    width: t,
    height: t,
    viewBox: "0 0 48 48",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      e.jsx("circle", {
        cx: "21",
        cy: "21",
        r: "10",
        fill: "#f59e0b"
      }),
      e.jsx("path", {
        d: "M21 5v4m0 24v4M5 21h4m24 0h4m-5.1-11.3 2.8-2.8M10.3 31.7l2.8-2.8m0-15.8-2.8-2.8m21.2 21.2-2.8-2.8",
        stroke: "#fbbf24",
        strokeWidth: "2.5",
        strokeLinecap: "round"
      }),
      e.jsx("path", {
        d: "M37 36H19a8 8 0 0 1-1.6-15.8A10 10 0 0 1 36 17.5a7 7 0 0 1 1 18.5Z",
        fill: "#38bdf8",
        fillOpacity: "0.92",
        stroke: "#e0f2fe",
        strokeWidth: "2",
        strokeLinejoin: "round"
      })
    ]
  });
  n = () => e.jsx(i, {
    size: 40
  });
  d = () => e.jsx(i, {
    size: 32
  });
  o = "/forge-npwd-weather";
  c = () => ({
    id: "forge-npwd-weather",
    nameLocale: "Clima Tempo",
    color: "#ffffff",
    backgroundColor: "#0284c7",
    path: o,
    icon: n,
    app: s,
    notificationIcon: d,
    homeWidgets: [
      {
        id: "current",
        name: "Clima atual",
        description: "Temperatura e condi\xE7\xE3o da regi\xE3o em tempo real.",
        sizes: [
          {
            width: 2,
            height: 1,
            label: "Compacto 2\xD71"
          },
          {
            width: 4,
            height: 1,
            label: "Largo 4\xD71"
          },
          {
            width: 2,
            height: 2,
            label: "Quadrado 2\xD72"
          }
        ],
        Component: a,
        path: o
      },
      {
        id: "forecast",
        name: "Previs\xE3o do tempo",
        description: "Condi\xE7\xE3o atual e previs\xE3o dos pr\xF3ximos dias.",
        sizes: [
          {
            width: 4,
            height: 2,
            label: "Previs\xE3o 4\xD72"
          }
        ],
        Component: r,
        path: o
      }
    ]
  });
});
export {
  __tla,
  c as default,
  o as path
};

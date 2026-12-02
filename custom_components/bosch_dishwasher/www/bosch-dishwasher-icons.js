// Bosch Dishwasher icon set for Home Assistant — use as "bdw:dishwasher".
// Loaded on every page by the integration (frontend.add_extra_js_url), so it
// also works in the sidebar, entity icons and any card. Single-colour 24x24,
// the same dial as the integration logo: bezel, progress arc, spray arm.
const ICONS = {
  dishwasher: "M1.000 12.000A11 11 0 1 1 23.000 12.000A11 11 0 1 1 1.000 12.000ZM2.350 12.000A9.65 9.65 0 1 0 21.650 12.000A9.65 9.65 0 1 0 2.350 12.000ZM12.000 3.650A8.35 8.35 0 1 1 3.650 12.000A0.625 0.625 0 0 1 4.900 12.000A7.1 7.1 0 1 0 12.000 4.900A0.625 0.625 0 0 1 12.000 3.650ZM8.105 15.765L16.870 9.628A0.85 0.85 0 0 0 15.895 8.235L7.130 14.372A0.85 0.85 0 0 0 8.105 15.765ZM9.900 12.000A2.1 2.1 0 1 1 14.100 12.000A2.1 2.1 0 1 1 9.900 12.000ZM11.150 12.000A0.85 0.85 0 1 0 12.850 12.000A0.85 0.85 0 1 0 11.150 12.000ZM14.164 7.928A0.6 0.6 0 1 1 15.364 7.928A0.6 0.6 0 1 1 14.164 7.928ZM12.831 8.321A0.5 0.5 0 1 1 13.831 8.321A0.5 0.5 0 1 1 12.831 8.321ZM13.107 7.207A0.42 0.42 0 1 1 13.947 7.207A0.42 0.42 0 1 1 13.107 7.207ZM8.636 16.072A0.6 0.6 0 1 1 9.836 16.072A0.6 0.6 0 1 1 8.636 16.072ZM10.169 15.679A0.5 0.5 0 1 1 11.169 15.679A0.5 0.5 0 1 1 10.169 15.679ZM10.053 16.793A0.42 0.42 0 1 1 10.893 16.793A0.42 0.42 0 1 1 10.053 16.793Z",
};
window.customIcons = window.customIcons || {};
window.customIcons.bdw = {
  getIcon: async (name) => (ICONS[name] ? { path: ICONS[name], viewBox: "0 0 24 24" } : undefined),
  getIconList: async () => Object.keys(ICONS).map((name) => ({ name })),
};

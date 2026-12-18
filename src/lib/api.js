// Server functions live on Vercel. The website calls them on its own origin (/api/...);
// the Android app runs from https://localhost inside the phone, so it must call the
// deployed site instead. Override with VITE_API_BASE if the domain ever changes.
const PRODUCTION_ORIGIN = 'https://adpulse-agency-os-omwami.vercel.app';

const isNativeApp = () => Boolean(window.Capacitor?.isNativePlatform?.());

export const apiUrl = (path) => {
  const base = import.meta.env.VITE_API_BASE || (isNativeApp() ? PRODUCTION_ORIGIN : '');
  return `${base}${path}`;
};

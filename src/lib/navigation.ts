// Navigation helper for jumping from the landing site to the frontend app.
// Dev defaults to the frontend dev server; in production both apps are served
// from the same domain so paths stay relative. Override via VITE_FRONTEND_URL.
const FRONTEND_URL = (
  import.meta.env.VITE_FRONTEND_URL ??
  (import.meta.env.DEV ? 'https://access.orbito.space' : '')
).replace(/\/$/, '');

// Drop-in replacement for react-router's useNavigate so components can keep
// calling navigate('/login') while performing a full-page navigation.
export function useAppNavigate(): (path: string) => void {
  return (path: string) => {
    window.location.href = `${FRONTEND_URL}${path}`;
  };
}

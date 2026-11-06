// Navigation helper for jumping from the landing site to the frontend app.
// Defaults to the production frontend; set VITE_FRONTEND_URL to override
// (e.g. http://localhost:5173 when testing against a local frontend).
const FRONTEND_URL = (
  import.meta.env.VITE_FRONTEND_URL ?? 'https://access.orbito.space'
).replace(/\/$/, '');

// Drop-in replacement for react-router's useNavigate so components can keep
// calling navigate('/login') while performing a full-page navigation.
export function useAppNavigate(): (path: string) => void {
  return (path: string) => {
    window.location.href = `${FRONTEND_URL}${path}`;
  };
}

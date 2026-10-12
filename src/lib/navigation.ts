// Navigation helper for jumping from the landing site to the frontend app.
// In development the frontend runs on its own dev server (see .env.development).
// In production both apps are served from the same domain, so paths are relative.
const FRONTEND_URL = (import.meta.env.VITE_FRONTEND_URL ?? '').replace(/\/$/, '');

// Drop-in replacement for react-router's useNavigate so components can keep
// calling navigate('/login') while performing a full-page navigation.
export function useAppNavigate(): (path: string) => void {
  return (path: string) => {
    window.location.href = `${FRONTEND_URL}${path}`;
  };
}

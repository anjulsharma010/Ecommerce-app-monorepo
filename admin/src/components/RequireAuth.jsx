import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function RequireAuth({ children }) {
  const { ready, isAdmin } = useAuth();
  const location = useLocation();

  if (!ready) {
    return (
      <div className="auth-standalone">
        <p className="status">Loading…</p>
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
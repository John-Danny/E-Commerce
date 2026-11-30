import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

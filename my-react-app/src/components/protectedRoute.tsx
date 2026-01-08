import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import type { ReactNode } from "react"; // ✅ Using React.ReactNode instead instead of using JSX
import type { Role } from "../auth/types";

function ProtectedRoute({ children, allowedRoles }: { children: ReactNode, allowedRoles?: Role[]; }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <h3>Access Denied</h3>;
  }

  return <>{children}</>;
}

export default ProtectedRoute;

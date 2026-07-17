import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  // Agar user login nahi hai, to use main page par wapas bhej do
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Agar user galat portal open karne ki koshish kare, to block kar do
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

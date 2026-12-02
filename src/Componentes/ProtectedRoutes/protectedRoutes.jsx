import { Navigate } from "react-router-dom";
import { useAuth } from "../../Context/authContext";

const ProtectedRoute = ({ children, rolesPermitidos = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Verificando sesión...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(user.rol)) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return children;
};

export default ProtectedRoute;

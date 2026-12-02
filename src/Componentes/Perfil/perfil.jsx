import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/authContext";

const Perfil = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <div style={{ maxWidth: "480px", margin: "2rem auto", padding: "1.5rem" }}>
      <h2>Mi Perfil</h2>
      <p>
        ¡Hola de nuevo, <strong>{user?.email}</strong>!
      </p>
      <p>
        Tu rol actual: <strong>{user?.rol}</strong>
      </p>

      {isAdmin && (
        <p>
          <Link to="/gestion">Ir al Panel de Gestión</Link>
        </p>
      )}

      <button type="button" onClick={handleLogout}>
        Cerrar sesión
      </button>
    </div>
  );
};

export default Perfil;

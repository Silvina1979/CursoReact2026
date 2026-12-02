import styles from "./Header.module.css";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext.jsx";
import { useAuth } from "../../Context/authContext.jsx";

function Header() {
  const { getCartQuantity } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const totalItems = getCartQuantity();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <header className={styles.header}>
      <h1 className={styles.titulo}>Bienvenidos a mi App React</h1>

      <nav>
        <ul className={styles.navList}>
          <li>
            <Link to="/" className={styles.navLink}>
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/productos" className={styles.navLink}>
              Productos
            </Link>
          </li>
          <li>
            <Link to="/destacados" className={styles.navLink}>
              Destacados
            </Link>
          </li>
          <li>
            <Link to="/nosotros" className={styles.navLink}>
              Nosotros
            </Link>
          </li>

          <li>
            <Link to="/carrito" className={styles.navLink}>
              🛒 Carrito
              {totalItems > 0 && (
                <span className={styles.badgeCarrito}>({totalItems})</span>
              )}
            </Link>
          </li>

          {user && user.rol === "admin" && (
            <>
              <li>
                <Link to="/cupones" className={styles.navLink}>
                  Cupones
                </Link>
              </li>
              <li>
                <Link to="/gestion" className={styles.navLink}>
                  Gestión
                </Link>
              </li>
            </>
          )}

          {user ? (
            <>
              <li>
                <Link to="/perfil" className={styles.navLink}>
                  Mi Perfil
                </Link>
              </li>
              <li>
                <span className={styles.saludoUsuario}>
                  ¡Hola, {user.displayName || user.email}!
                </span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={styles.botonLogout}
                >
                  Cerrar sesión
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login" className={styles.navLink}>
                Iniciar sesión
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;

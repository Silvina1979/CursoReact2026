import styles from "./Header.module.css";
import { Link } from "react-router-dom";
import { useCart } from "../../Context/CartContext.jsx";

function Header() {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();

  return (
    <header className={styles.header}>
      <h1>Bienvenidos a mi App React</h1>

      <nav>
        <ul
          style={{
            display: "flex",
            gap: "20px",
            listStyle: "none",
            justifyContent: "center",
            marginTop: "10px",
          }}
        >
          <li>
            <Link to="/">Inicio</Link>
          </li>
          <li>
            <Link to="/productos">Productos</Link>
          </li>
          <li>
            <Link to="/destacados">Destacados</Link>
          </li>
          <li>
            <Link to="/nosotros">Nosotros</Link>
          </li>

          <li>
            <Link to="/carrito">
              🛒 Carrito
              {totalItems > 0 && (
                <span style={{ fontWeight: "bold" }}>({totalItems})</span>
              )}
            </Link>
          </li>

          <li>
            <Link to="/cupones">Cupones</Link>
          </li>
          <li>
            <Link to="/gestion">Gestión</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
export default Header;

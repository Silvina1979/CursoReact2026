import { useCart } from "../../Context/CartContext.jsx";
import { Link } from "react-router-dom";
//import styles from "./Cart.module.css";

function Cart() {
  const { cart, removeFromCart, clearCart, getCartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h2>El carrito está vacío 🛒</h2>
        <p>Agregá productos para continuar la compra.</p>
        <Link
          to="/productos"
          style={{ display: "inline-block", marginTop: "15px" }}
        >
          Volver al Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px" }}>
      <h1>Carrito de Compras</h1>
      <div>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #ccc",
              padding: "10px 0",
            }}
          >
            <div>
              <h3>{item.nombre}</h3>
              <p>Cantidad: {item.quantity}</p>
              <p>Precio unitario: ${item.precio}</p>
            </div>
            <div>
              <p>
                <strong>Subtotal: ${item.precio * item.quantity}</strong>
              </p>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                aria-label={`Quitar ${item.nombre} del carrito`}
              >
                Quitar
              </button>
            </div>
          </div>
        ))}
      </div>
      <hr style={{ margin: "20px 0" }} />
      <h3>Total a pagar: ${getCartTotal()}</h3>
      <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
        <button
          onClick={clearCart}
          style={{ padding: "10px 15px", cursor: "pointer" }}
        >
          Vaciar Carrito
        </button>
      </div>
    </div>
  );
}

export default Cart;

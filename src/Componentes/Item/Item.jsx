import styles from "./Item.module.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../Context/CartContext";

function Item({ id, nombre, precio, imagen, stock }) {
  const [cantidad, setCantidad] = useState(0);

  const [esFavorito, setEsFavorito] = useState(false);
  const { addToCart } = useCart();

  const incrementar = () => {
    if (cantidad < stock) {
      setCantidad(cantidad + 1);
    }
  };
  const decrementar = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };
  const handleagregarAlCarrito = () => {
    if (cantidad > 0) {
      const agregado = addToCart(
        { id, nombre, precio, imagen, stock },
        cantidad,
      );
      if (agregado) {
        alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
      } else {
        alert("La cantidad solicitada supera el stock disponible.");
      }
    }
  };

  const marcarComoFavorito = () => {
    setEsFavorito(!esFavorito);
  };

  return (
    <div className={styles.card}>
      <img src={imagen} className={styles.imagen} alt="" />
      <div className={styles.cardTitle}>
        <h3>{nombre}</h3>
        <span className={styles.favorito} onClick={marcarComoFavorito}>
          {esFavorito ? "⭐" : "☆"}
        </span>
      </div>
      <p>Precio: ${precio}</p>
      <p>Stock: {stock}</p>
      <div className={styles.contador}>
        <button onClick={decrementar}>-</button>
        <p>{cantidad}</p>
        <button onClick={incrementar}> + </button>
      </div>
      <button onClick={handleagregarAlCarrito}>Agregar al Carrito</button>
      <Link to={`/productos/${id}`} className={styles.btnDetalle}>
        Ver Detalle
      </Link>
    </div>
  );
}

export default Item;

import { useEffect, useState } from "react";
import styles from "./ItemDetalle.module.css";
import { useParams, Link } from "react-router-dom";
import { readProductoById } from "../../Services/productosService";

function ItemDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    readProductoById(id)
      .then((encontrado) => {
        setProducto(encontrado);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, [id]);

  if (cargando) {
    return <p>Cargando producto...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!producto) {
    return (
      <div>
        <h2>Producto no encontrado</h2>
        <Link to="/productos">Volver a Productos</Link>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <img
        src={producto.imagen}
        className={styles.imagen}
        alt={producto.nombre}
      />
      <div className={styles.cardTitle}>
        <h2>{producto.nombre}</h2>
      </div>
      <h3>{producto.detalles}</h3>
      <p>Precio: ${producto.precio}</p>
      <p>Stock disponible: {producto.stock}</p>
      <Link to="/productos">Volver a Productos</Link>
    </div>
  );
}

export default ItemDetalle;

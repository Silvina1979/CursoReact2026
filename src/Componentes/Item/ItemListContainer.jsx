import styles from "./ItemListContainer.module.css";
import ItemList from "./ItemList";
import { useState, useEffect } from "react";
import { readProductos } from "../../Services/productosService";

function ItemListContainer({ Mensaje, soloOfertas = false }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    readProductos()
      .then((datos) => {
        if (soloOfertas) {
          setProductos(datos.filter((prod) => prod.oferta === true));
        } else {
          setProductos(datos);
        }
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, [soloOfertas]);

  if (cargando) {
    return <p>Cargando productos, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className={styles.container}>
      <ItemList
        productos={productos}
        mensaje={Mensaje || "Nuestros productos más vendidos"}
      />
    </div>
  );
}

export default ItemListContainer;

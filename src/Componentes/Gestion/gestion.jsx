import { useEffect, useState } from "react";
import {
  readProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../../Services/productosService.js";
import ListadoProductos from "../ListadoProductos/listadoProductos";
import FormularioProducto from "../FormularioProductos/formularioProductos.jsx";
import styles from "./gestion.module.css";

const estadoInicialForm = {
  id: "",
  nombre: "",
  precio: "",
  stock: "",
  imagen: "",
  detalles: "",
  oferta: false,
};

function Gestion() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [productoAEditar, setProductoAEditar] = useState(null);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const datos = await readProductos();
        setProductos(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;

    setDatosForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const manejarEditar = (producto) => {
    setProductoAEditar({ ...producto });
    setDatosForm({
      id: producto.id,
      nombre: producto.nombre ?? "",
      precio: String(producto.precio ?? ""),
      stock: String(producto.stock ?? ""),
      imagen: producto.imagen ?? "",
      detalles: producto.detalles ?? "",
      oferta: producto.oferta ?? false,
    });
  };

  const cancelarEdicion = () => {
    setProductoAEditar(null);
    setDatosForm(estadoInicialForm);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    const producto = {
      id: datosForm.id.trim(),
      nombre: datosForm.nombre.trim(),
      precio: Number(datosForm.precio),
      stock: Number(datosForm.stock),
      imagen: datosForm.imagen.trim(),
      detalles: datosForm.detalles.trim(),
      oferta: datosForm.oferta,
    };

    if (
      !producto.id ||
      !producto.nombre ||
      String(datosForm.precio).trim() === "" ||
      !Number.isFinite(producto.precio) ||
      producto.precio <= 0 ||
      String(datosForm.stock).trim() === "" ||
      !Number.isInteger(producto.stock) ||
      producto.stock < 0
    ) {
      alert("Verifique los datos ingresados.");
      return;
    }

    try {
      if (productoAEditar) {
        const actualizado = await actualizarProducto(producto);

        setProductos((prev) =>
          prev.map((prod) => (prod.id === actualizado.id ? actualizado : prod)),
        );

        setProductoAEditar(null);
        alert("Producto actualizado correctamente.");
      } else {
        const creado = await crearProducto(producto);

        if (!creado) {
          alert("Ya existe un producto con ese ID.");
          return;
        }

        setProductos((prev) => [...prev, creado]);
        alert("Producto creado correctamente.");
      }

      setDatosForm(estadoInicialForm);
    } catch (err) {
      console.error(err);
      alert("No se pudo guardar el producto.");
    }
  };

  const manejarEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Desea eliminar este producto? Esta acción no se puede deshacer.",
    );

    if (!confirmar) return;

    try {
      await eliminarProducto(id);

      setProductos((prev) => prev.filter((prod) => prod.id !== id));

      if (productoAEditar?.id === id) {
        cancelarEdicion();
      }

      alert("Producto eliminado correctamente.");
    } catch (err) {
      console.error(err);
      alert("No se pudo eliminar el producto.");
    }
  };

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>Error: {error}</p>;

  const modoEdicion = Boolean(productoAEditar);

  return (
    <div className={styles.container}>
      <h2>Gestión de Productos</h2>

      <FormularioProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        modoEdicion={modoEdicion}
        onCancelar={cancelarEdicion}
      />

      <ListadoProductos
        productos={productos}
        onEditar={manejarEditar}
        onEliminar={manejarEliminar}
      />
    </div>
  );
}

export default Gestion;

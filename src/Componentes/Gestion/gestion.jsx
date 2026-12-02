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
  const [aviso, setAviso] = useState(null); // { texto: "", tipo: "ok" | "error" }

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
    setAviso(null);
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
    setAviso(null);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setAviso(null);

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
      setAviso({
        texto: "Verifique los datos ingresados.",
        tipo: "error",
      });
      return;
    }

    try {
      if (productoAEditar) {
        const actualizado = await actualizarProducto(producto);

        setProductos((prev) =>
          prev.map((prod) => (prod.id === actualizado.id ? actualizado : prod)),
        );

        setProductoAEditar(null);
        setAviso({
          texto: "Producto actualizado correctamente.",
          tipo: "ok",
        });
      } else {
        const creado = await crearProducto(producto);

        if (!creado) {
          setAviso({
            texto: "Ya existe un producto con ese ID.",
            tipo: "error",
          });
          return;
        }

        setProductos((prev) => [...prev, creado]);
        setAviso({
          texto: "Producto creado correctamente.",
          tipo: "ok",
        });
      }

      setDatosForm(estadoInicialForm);
    } catch (err) {
      console.error(err);
      setAviso({
        texto: "No se pudo guardar el producto.",
        tipo: "error",
      });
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
        setProductoAEditar(null);
        setDatosForm(estadoInicialForm);
      }

      setAviso({
        texto: "Producto eliminado correctamente.",
        tipo: "ok",
      });
    } catch (err) {
      console.error(err);
      setAviso({
        texto: "No se pudo eliminar el producto.",
        tipo: "error",
      });
    }
  };

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>Error: {error}</p>;

  const modoEdicion = Boolean(productoAEditar);

  return (
    <div className={styles.container}>
      <h2>Gestión de Productos</h2>

      {aviso && (
        <p
          style={{
            padding: "0.65rem 1rem",
            borderRadius: "6px",
            color: "#ffffff",
            backgroundColor: aviso.tipo === "error" ? "#dc2626" : "#0d9488",
          }}
        >
          {aviso.texto}
        </p>
      )}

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

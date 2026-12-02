import { useEffect, useState } from "react";
import {
  readCupones,
  crearCupon,
  actualizarCupon,
  eliminarCupon,
} from "../../Services/cuponesService.js";
import styles from "./gestionCupones.module.css";

const estadoInicialForm = {
  id: "",
  descuento: "",
  activo: true,
};

function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [cuponAEditar, setCuponAEditar] = useState(null);
  const [aviso, setAviso] = useState(null); // { texto: "", tipo: "ok" | "error" }

  useEffect(() => {
    const cargarCupones = async () => {
      try {
        const datos = await readCupones();
        setCupones(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarCupones();
  }, []);

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;
    setDatosForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const manejarEditar = (cupon) => {
    setAviso(null);
    setCuponAEditar({ ...cupon });
    setDatosForm({
      id: cupon.id,
      descuento: String(cupon.descuento ?? ""),
      activo: Boolean(cupon.activo),
    });
  };

  const cancelarEdicion = () => {
    setCuponAEditar(null);
    setDatosForm(estadoInicialForm);
    setAviso(null);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setAviso(null);

    const cupon = {
      id: datosForm.id.trim().toUpperCase(),
      descuento: Number(datosForm.descuento),
      activo: datosForm.activo,
    };

    if (
      !cupon.id ||
      String(datosForm.descuento).trim() === "" ||
      !Number.isFinite(cupon.descuento) ||
      cupon.descuento <= 0 ||
      cupon.descuento > 100
    ) {
      setAviso({
        texto: "Ingrese un código válido y un descuento entre 1 y 100.",
        tipo: "error",
      });
      return;
    }

    try {
      if (cuponAEditar) {
        const actualizado = await actualizarCupon(cupon);
        setCupones((prev) =>
          prev.map((c) => (c.id === actualizado.id ? actualizado : c)),
        );
        setCuponAEditar(null);
        setAviso({
          texto: "Cupón actualizado correctamente.",
          tipo: "ok",
        });
      } else {
        const creado = await crearCupon(cupon);
        if (!creado) {
          setAviso({
            texto: "Ya existe un cupón con ese código.",
            tipo: "error",
          });
          return;
        }
        setCupones((prev) => [...prev, creado]);
        setAviso({
          texto: "Cupón creado correctamente.",
          tipo: "ok",
        });
      }
      setDatosForm(estadoInicialForm);
    } catch (err) {
      console.error(err);
      setAviso({
        texto: "No se pudo guardar el cupón.",
        tipo: "error",
      });
    }
  };

  const manejarEliminar = async (id) => {
    const confirmar = window.confirm(
      `¿Desea eliminar el cupón "${id}"? Esta acción no se puede deshacer.`,
    );
    if (!confirmar) return;

    try {
      await eliminarCupon(id);
      setCupones((prev) => prev.filter((c) => c.id !== id));
      if (cuponAEditar?.id === id) {
        setCuponAEditar(null);
        setDatosForm(estadoInicialForm);
      }
      setAviso({
        texto: "Cupón eliminado correctamente.",
        tipo: "ok",
      });
    } catch (err) {
      console.error(err);
      setAviso({
        texto: "No se pudo eliminar el cupón.",
        tipo: "error",
      });
    }
  };

  if (cargando) return <p>Cargando cupones...</p>;
  if (error) return <p>Error: {error}</p>;

  const modoEdicion = Boolean(cuponAEditar);

  return (
    <div className={styles.container}>
      <h2>Gestión de Cupones</h2>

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

      <form onSubmit={manejarEnvio} className={styles.formulario}>
        <h3>{modoEdicion ? "Editar cupón" : "Agregar nuevo cupón"}</h3>

        <div className={styles.campo}>
          <label htmlFor="codigo">Código (ej. PROMO10):</label>
          <input
            id="codigo"
            type="text"
            name="id"
            value={datosForm.id}
            onChange={manejarCambio}
            disabled={modoEdicion}
            placeholder="PROMO10"
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="descuento">Porcentaje de descuento (%):</label>
          <input
            id="descuento"
            type="number"
            name="descuento"
            value={datosForm.descuento}
            onChange={manejarCambio}
            min="1"
            max="100"
            step="1"
            required
          />
        </div>

        <div className={styles.checkboxRow}>
          <input
            id="activo"
            type="checkbox"
            name="activo"
            checked={datosForm.activo}
            onChange={manejarCambio}
          />
          <label htmlFor="activo">Cupón activo</label>
        </div>

        <div className={styles.botones}>
          <button type="submit" className={styles.btnGuardar}>
            {modoEdicion ? "Actualizar cupón" : "Guardar cupón"}
          </button>

          {modoEdicion && (
            <button
              type="button"
              className={styles.btnCancelar}
              onClick={cancelarEdicion}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {cupones.length === 0 ? (
        <p>No hay cupones cargados.</p>
      ) : (
        <ul className={styles.lista}>
          {cupones.map((cupon) => (
            <li key={cupon.id} className={styles.item}>
              <div className={styles.info}>
                <strong>[{cupon.id}]</strong>
                <span>Descuento: {cupon.descuento}%</span>
                <span>
                  Estado: {cupon.activo ? "Activo ✅" : "Inactivo ❌"}
                </span>
              </div>

              <div className={styles.acciones}>
                <button
                  type="button"
                  className={styles.editar}
                  onClick={() => manejarEditar(cupon)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className={styles.eliminar}
                  onClick={() => manejarEliminar(cupon.id)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GestionCupones;

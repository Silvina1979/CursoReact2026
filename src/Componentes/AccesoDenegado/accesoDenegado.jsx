import { Link } from "react-router-dom";

const AccesoDenegado = () => {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Acceso denegado</h2>
      <p>No tenés permisos de administrador para ingresar a esta sección.</p>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
};

export default AccesoDenegado;

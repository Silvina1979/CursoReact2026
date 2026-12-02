import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./Componentes/Layout/Layout.jsx";
import ItemListContainer from "./Componentes/Item/ItemListContainer.jsx";
import FormularioContainer from "./Componentes/Formulario/FormularioContainer/FormularioContainer.jsx";
import EquipoContainer from "./Componentes/Equipo/EquipoContainer.jsx";
import ItemDetalle from "./Componentes/Item/ItemDetalle.jsx";
import Cart from "./Componentes/Cart/Cart.jsx";
import Gestion from "./Componentes/Gestion/gestion.jsx";
import GestionCupones from "./Componentes/GestionCupones/gestionCupones.jsx";
import Login from "./Componentes/Login/login.jsx";
import Registro from "./Componentes/Registro/registro.jsx";
import Perfil from "./Componentes/Perfil/perfil.jsx";
import ProtectedRoutes from "./Componentes/ProtectedRoutes/protectedRoutes.jsx";
import AccesoDenegado from "./Componentes/AccesoDenegado/accesoDenegado.jsx";

function App() {
  return (
    <Routes>
      {/* Layout envuelve a todas las rutas hijas para mantener Header y Footer fijos */}
      <Route element={<Layout />}>
        {/* Página de Inicio (Filtra solo productos con oferta: true) */}
        <Route
          path="/"
          element={
            <ItemListContainer
              key="inicio"
              Mensaje="Productos en Oferta"
              soloOfertas={true}
            />
          }
        />
        <Route
          path="/inicio"
          element={
            <ItemListContainer
              key="inicio-alt"
              Mensaje="Productos en Oferta"
              soloOfertas={true}
            />
          }
        />

        {/* Catálogo completo de Productos */}
        <Route
          path="/productos"
          element={
            <ItemListContainer
              key="productos"
              Mensaje="Catálogo de Productos"
              soloOfertas={false}
            />
          }
        />

        {/* Ruta Dinámica: Detalle de un producto individual */}
        <Route path="/productos/:id" element={<ItemDetalle />} />

        {/* Carrito de compras */}
        <Route path="/carrito" element={<Cart />} />

        {/* Sección Nosotros */}
        <Route path="/nosotros" element={<EquipoContainer />} />

        {/* Autenticación pública */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/acceso-denegado" element={<AccesoDenegado />} />

        {/* Perfil protegido para cualquier usuario autenticado */}
        <Route
          path="/perfil"
          element={
            <ProtectedRoutes>
              <Perfil />
            </ProtectedRoutes>
          }
        />

        {/* Rutas de administración protegidas solo para rol "admin" */}
        <Route
          path="/gestion"
          element={
            <ProtectedRoutes rolesPermitidos={["admin"]}>
              <Gestion />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/nuevo"
          element={
            <ProtectedRoutes rolesPermitidos={["admin"]}>
              <FormularioContainer />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/cupones"
          element={
            <ProtectedRoutes rolesPermitidos={["admin"]}>
              <GestionCupones />
            </ProtectedRoutes>
          }
        />

        {/* Ruta para capturar cualquier enlace no existente */}
        <Route
          path="*"
          element={
            <div
              style={{ padding: "40px", textAlign: "center", color: "#fff" }}
            >
              <h2>Sección temporalmente desactivada o en construcción</h2>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;

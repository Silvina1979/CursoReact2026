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

function App() {
  return (
    <>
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

          {/* Formulario de alta de producto */}
          <Route path="/nuevo" element={<FormularioContainer />} />

          <Route path="/cupones" element={<GestionCupones />} />

          {/* Sección Nosotros */}
          <Route path="/nosotros" element={<EquipoContainer />} />

          <Route path="/gestion" element={<Gestion />} />
          <Route path="/cupones" element={<GestionCupones />} />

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
    </>
  );
}

export default App;

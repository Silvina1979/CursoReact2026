import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config"; 
import styles from "./Equipo.module.css";
import { TarjetaContacto } from "./TarjetaContacto/TarjetaContacto.jsx";

export function EquipoContainer() {
  const [equipoData, setEquipoData] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const equipoRef = collection(db, "equipo");

    getDocs(equipoRef)
      .then((resp) => {
        const datos = resp.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));
        setEquipoData(datos);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return (
      <p style={{ textAlign: "center", padding: "20px" }}>
        Cargando equipo... ⏳
      </p>
    );
  }

  if (error) {
    return (
      <p style={{ textAlign: "center", color: "red", padding: "20px" }}>
        Error: {error} ❌
      </p>
    );
  }

  return (
    <div className={styles.equipoColumn}>
      <h4 className={styles.columnTitle}>Nuestro Equipo</h4>
      <div className={styles.equipoList}>
        {equipoData.map((miembro) => (
          <TarjetaContacto
            key={miembro.id}
            nombre={miembro.nombre}
            puesto={miembro.rol}
            rol={miembro.rol}
            foto={miembro.fotoURL}
            fotoURL={miembro.fotoURL}
            linkedinURL={miembro.linkedinURL}
            email={miembro.email}
          />
        ))}
      </div>
    </div>
  );
}

export default EquipoContainer;

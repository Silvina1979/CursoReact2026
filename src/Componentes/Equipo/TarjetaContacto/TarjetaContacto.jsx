import styles from "./TarjetaContacto.module.css";

export function TarjetaContacto({ nombre, email, puesto, foto, linkedinURL }) {
  return (
    <div className={styles.tarjeta}>
      <img src={foto} alt={nombre} className={styles.avatar} />
      <h3 className={styles.nombre}>{nombre}</h3>
      <p className={styles.puesto}>{puesto}</p>

      {email && <p className={styles.email}>{email}</p>}

      {linkedinURL && (
        <a
          href={linkedinURL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.linkedin}
        >
          Ver LinkedIn
        </a>
      )}
    </div>
  );
}

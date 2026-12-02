import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../../Context/authContext";
import styles from "./login.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarEmail, setMostrarEmail] = useState(true);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setEnviando(true);

    try {
      await login(email.trim(), password);
      navigate("/");
    } catch (err) {
      console.error("Error en login:", err.code);
      setError("No se pudo iniciar sesión. Revisá el correo y la contraseña.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Iniciar sesión</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.campoGrupo}>
          <input
            type={mostrarEmail ? "email" : "password"}
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            required
          />
          <button
            type="button"
            onClick={() => setMostrarEmail((prev) => !prev)}
            className={styles.ojitoBtn}
            aria-label={mostrarEmail ? "Ocultar correo" : "Mostrar correo"}
            title={mostrarEmail ? "Ocultar correo" : "Mostrar correo"}
          >
            {mostrarEmail ? <FaEye /> : <FaEyeSlash />}
          </button>
        </div>

        <div className={styles.campoGrupo}>
          <input
            type={mostrarPassword ? "text" : "password"}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
            required
          />
          <button
            type="button"
            onClick={() => setMostrarPassword((prev) => !prev)}
            className={styles.ojitoBtn}
            aria-label={
              mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"
            }
            title={
              mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"
            }
          >
            {mostrarPassword ? <FaEye /> : <FaEyeSlash />}
          </button>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" disabled={enviando}>
          {enviando ? "Ingresando..." : "Iniciar sesión"}
        </button>
      </form>

      <p className={styles.registroTexto}>
        ¿No tenés una cuenta? <Link to="/registro">Registrate aquí</Link>
      </p>
    </div>
  );
};

export default Login;

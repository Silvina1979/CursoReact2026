import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../../Context/authContext";
import styles from "../Login/login.module.css";

const Registro = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarEmail, setMostrarEmail] = useState(true);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState("");
  const [yaRegistrado, setYaRegistrado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setYaRegistrado(false);
    setEnviando(true);

    try {
      await signup(email.trim(), password);
      navigate("/");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setYaRegistrado(true);
        setError("Este correo electrónico ya está registrado.");
      } else {
        setError(
          "No se pudo crear la cuenta. Verificá los datos (mínimo 6 caracteres).",
        );
      }
      console.error("Error en registro:", err);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Registrarse</h2>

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
            placeholder="Contraseña (mínimo 6 caracteres)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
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

        {error && (
          <p className={styles.error}>
            {error}{" "}
            {yaRegistrado && <Link to="/login">Ir a iniciar sesión</Link>}
          </p>
        )}

        <button type="submit" disabled={enviando}>
          {enviando ? "Creando cuenta..." : "Registrarse"}
        </button>
      </form>

      <p className={styles.registroTexto}>
        ¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión acá</Link>
      </p>
    </div>
  );
};

export default Registro;

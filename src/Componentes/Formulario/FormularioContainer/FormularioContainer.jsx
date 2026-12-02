import { useState } from "react";
import FormularioProducto from "../FormularioProducto/FormularioProducto.jsx";

function FormularioContainer() {
  const [datosForm, setDatosForm] = useState({
    id: "",
    nombre: "",
    precio: "",
    stock: "",
  });

  const [imagenFile, setImagenFile] = useState(null);
  const [aviso, setAviso] = useState(null); // { texto: "", tipo: "ok" | "error" }
  const [loading, setLoading] = useState(false);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;

    if ((name === "precio" || name === "stock") && value < 0) {
      return;
    }

    setDatosForm({
      ...datosForm,
      [name]: value,
    });
  };

  const manejarCambioImagen = (evento) => {
    if (evento.target.files && evento.target.files.length > 0) {
      setImagenFile(evento.target.files[0]);
    }
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setAviso(null);

    if (!imagenFile) {
      setAviso({
        texto: "Por favor, seleccioná una imagen para el producto.",
        tipo: "error",
      });
      return;
    }

    setLoading(true);

    const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
    const formData = new FormData();
    formData.append("image", imagenFile);

    try {
      const respuestaImgbb = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        {
          method: "POST",
          body: formData,
        },
      );

      const datosImgbb = await respuestaImgbb.json();
      if (datosImgbb.success) {
        const productoCompleto = {
          ...datosForm,
          urlImagen: datosImgbb.data.url,
        };
        console.log("¡Producto completo listo para la API!", productoCompleto);
        setAviso({
          texto: "Imagen subida con éxito y producto procesado.",
          tipo: "ok",
        });
      } else {
        throw new Error("La subida de la imagen a Imgbb falló.");
      }
    } catch (error) {
      console.error("Error en el proceso de envío:", error);
      setAviso({
        texto: "Hubo un error al subir la imagen. Intentá de nuevo.",
        tipo: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {aviso && (
        <p
          style={{
            maxWidth: "600px",
            margin: "1rem auto",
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
        manejarCambioImagen={manejarCambioImagen}
        loading={loading}
      />
    </div>
  );
}

export default FormularioContainer;

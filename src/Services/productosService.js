import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config"; // Verificá si tu carpeta es firebase o firestore

const productosRef = collection(db, "Productos");

// READ (Todos los productos)
export const readProductos = async () => {
  const resp = await getDocs(productosRef);
  return resp.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }));
};

// READ (Un producto por ID para ItemDetalle)
export const readProductoById = async (id) => {
  const docRef = doc(db, "Productos", id);
  const resp = await getDoc(docRef);
  if (!resp.exists()) {
    return null;
  }
  return { ...resp.data(), id: resp.id };
};

// CREATE (Con ID definido por el usuario)
export const crearProducto = async (producto) => {
  const { id, ...datosProducto } = producto;

  if (!id?.trim()) {
    throw new Error("El ID es obligatorio.");
  }

  const idLimpio = id.trim();
  const docRef = doc(db, "Productos", idLimpio);
  const documentoExistente = await getDoc(docRef);

  if (documentoExistente.exists()) {
    return null;
  }

  await setDoc(docRef, datosProducto);
  return { ...datosProducto, id: idLimpio };
};

// UPDATE
export const actualizarProducto = async (producto) => {
  const { id, ...datosProducto } = producto;

  if (!id?.trim()) {
    throw new Error("El ID es obligatorio.");
  }

  const idLimpio = id.trim();
  const docRef = doc(db, "Productos", idLimpio);

  await updateDoc(docRef, datosProducto);
  return { ...datosProducto, id: idLimpio };
};

// DELETE
export const eliminarProducto = async (id) => {
  const docRef = doc(db, "Productos", id);
  await deleteDoc(docRef);
};

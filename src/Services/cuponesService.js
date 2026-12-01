import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";

const cuponesRef = collection(db, "cupones");

// READ (Todos los cupones)
export const readCupones = async () => {
  const resp = await getDocs(cuponesRef);
  return resp.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }));
};

// READ (Un cupón por código/ID para validar en el carrito)
export const readCuponByCodigo = async (codigo) => {
  const idLimpio = codigo.trim().toUpperCase();
  const docRef = doc(db, "cupones", idLimpio);
  const resp = await getDoc(docRef);
  if (!resp.exists()) {
    return null;
  }
  return { ...resp.data(), id: resp.id };
};

// CREATE (Con el código en mayúsculas como ID)
export const crearCupon = async (cupon) => {
  const codigoLimpio = cupon.id.trim().toUpperCase();

  if (!codigoLimpio) {
    throw new Error("El código del cupón es obligatorio.");
  }

  const docRef = doc(db, "cupones", codigoLimpio);
  const existente = await getDoc(docRef);

  if (existente.exists()) {
    return null;
  }

  const datosCupon = {
    descuento: Number(cupon.descuento),
    activo: Boolean(cupon.activo),
  };

  await setDoc(docRef, datosCupon);
  return { ...datosCupon, id: codigoLimpio };
};

// UPDATE
export const actualizarCupon = async (cupon) => {
  const codigoLimpio = cupon.id.trim().toUpperCase();
  const docRef = doc(db, "cupones", codigoLimpio);

  const datosCupon = {
    descuento: Number(cupon.descuento),
    activo: Boolean(cupon.activo),
  };

  await updateDoc(docRef, datosCupon);
  return { ...datosCupon, id: codigoLimpio };
};

// DELETE
export const eliminarCupon = async (id) => {
  const docRef = doc(db, "cupones", id);
  await deleteDoc(docRef);
};

import {
  collection,
  addDoc,
  getDoc,
  getDocs,
  doc,
  deleteDoc,
  // updateDoc,
} from "firebase/firestore";
import { db } from "../config/firebase.js";

const productsCollection = collection(db, "products");

//devuelve todos los productos.
export const getAllProducts = async () => {
  const productsSnapshot = await getDocs(productsCollection);
  const products = productsSnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })); //recorro con el map cada producto

  return products;
};

//devuelve el producto con el ID indicado.
export const getProductById = async (id) => {
  const docRef = doc(productsCollection, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return { id: docSnap.id, ...docSnap.data() };
};

//recibe en el cuerpo (body) de la petición la información sobre el nuevo producto para ser guardado en el servicio de datos en la nube.
export const createProduct = async ({ name, price }) => {
  const productRef = await addDoc(productsCollection, {
    name,
    price,
  });

  //y devuelvo la referencia del producto creado
  return { id: productRef.id, name, price };
};

export const deleteProduct = async (id) => {
  const docRef = doc(productsCollection, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists) {
    return null;
  }

  await deleteDoc(docRef);

  return { id: docSnap.id, ...docSnap.data() }; //esto es simplemente para saber que producto borre
};

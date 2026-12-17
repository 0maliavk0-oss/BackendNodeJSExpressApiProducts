import { Router } from "express";

import {
  getProducts,
  getProductById,
  createProduct,
  removeProductById,
} from "../controllers/products-controller.js";

import { verifyToken } from "../middlewares/auth-middleware.js";

const router = Router();

//ruta privada, solo usuarios logueados pueden crear productos
router.post("/", verifyToken, createProduct);

//rutas publicas cualquiera las puede visitar
router.get("/", getProducts);
router.get("/:id", getProductById);

//ruta privada, solo usuarios logueados pueden borrar productos
router.delete("/:id", verifyToken, removeProductById);

export default router;

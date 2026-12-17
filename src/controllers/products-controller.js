import {
  findProduct,
  listProducts,
  addProduct,
  removeProduct,
} from "../services/products-service.js";

//controller llama al servicio

export const getProducts = async (req, res) => {
  try {
    const products = await listProducts();

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await findProduct(req.params.id);

    if (!product) {
      return res.status(404).json({
        error: "Producto no encontrado",
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener producto" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price } = req.body ?? {};

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof price !== "number" ||
      price <= 0
    ) {
      return res.status(400).json({
        error: "Debe ingresar nombre y precio válidos.",
      });
    }

    const product = await addProduct({ name, price });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({
      error: "Error al crear el producto",
    });
  }
};

export const removeProductById = async (req, res) => {
  try {
    const product = await removeProduct(req.params.id);

    if (!product) {
      return res.status(404).json({
        error: "Producto no encontrado",
      });
    }

    res.json({
      message: "Producto eliminado",
      product,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al eliminar el producto",
    });
  }
};

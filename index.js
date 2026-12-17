import express from "express";
import cors from "cors";

import productsRoutes from "./src/routes/products-routes.js";
import authRouter from "./src/routes/auth-router.js";

const app = express();

app.use(express.json()); // bodyParser middleware
app.use(cors()); // CORS middleware

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("API esta funcionando");
});

app.use("/api/products", productsRoutes);
app.use("/api/auth", authRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});

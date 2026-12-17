import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { create, findByEmail } from "../models/user-model.js";

export const register = async (req, res) => {
  const { email, password } = req.body || {};

  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password ||
    password.length < 6
  ) {
    return res
      .status(400)
      .send(
        "El Email y el Password son obligatorios, el password debe tener al menos 6 caracteres.",
      );
  }

  //voy a buscar en la base de datos si ya existe ese usuario
  const existingUser = await findByEmail(email);

  if (existingUser) {
    return res.status(400).send("El Email ya está registrado");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await create({ email, password: hashedPassword });

  res.status(201).send({ id: user.id, email: user.email });
};

export const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== "string" || !email.trim()) {
    return res.status(400).send("El Email o la Contraseña son inválidos");
  }

  const user = await findByEmail(email);

  //si no encuentra el usuario o la contraseña esta mal,no le doy pista cual de las dos por el tema de seguridad solo digo que es invalido lo que ingreso
  if (!user || typeof password !== "string" || !password) {
    return res
      .status(400)
      .send("El Email o la Contraseña son inválidos, por favor verifique");
  }

  //verifico la contraseña que ingreso el usuario con la que tengo guardada en la base de datos y si no coincide informo usuario invalido y si hace match lo dejo seguir
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(400).send(isPasswordValid);
  }

  //aca firmamos el token con la información del usuario y la contraseña secreta
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );
  res.send({ token });
};
//

import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const authorization = req.headers.authorization;

  //pregunto si esto existe
  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Token requerido",
    });
  }

  const token = authorization.split(" ")[1]; //separa de un lado el bearer en el indice [0] y del otro lado el texto del token o sea el codigo en el indice [1]

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);

    next();
  } catch (error) {
    return res.status(403).json({
      error: "Token inválido o vencido",
    });
  }
};

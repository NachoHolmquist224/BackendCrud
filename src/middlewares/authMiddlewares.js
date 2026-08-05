import jwt from "jsonwebtoken";

export const autenticador = (req, res, next) => {
  try {
    const token = req.cookies.token; // Obtén el token de las cookies
    if (!token) {
      return res.status(401).json({ message: "No se proporcionó un token" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded; // Almacena la información del usuario en la solicitud
    next(); // Continúa con la siguiente función de middleware o ruta
  } catch (error) {
    console.error(error);
    return res.status(403).json({ message: "Token inválido o expirado" });
  }
};

export const esAdmin = (req, res, next) => {
  // Verifica si el usuario tiene el rol de administrador
  if (!req.usuario || req.usuario.rol !== "Admin") {
    return res
      .status(403)
      .json({ message: "Acceso denegado. Permisos insuficientes" });
  }
  next()
};

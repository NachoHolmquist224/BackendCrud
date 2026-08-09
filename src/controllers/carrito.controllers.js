import Servicio from "../models/servicio.js";

export const agregarAlCarrito = async (req, res) => {
  try {
    const { servicio, cantidad } = req.body;
    const userId = req.usuario.id;
    const servicioBuscado = await Servicio.findbyid(servicio);
    if (!servicioBuscado) {
      return res
        .status(404)
        .json({ mensaje: "El servicio solicitado no existe" });
    }
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ mensaje: "Error al agregar el servicio al carrito" });
  }
};

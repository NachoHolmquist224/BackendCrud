import Servicio from "../models/servicio.js";
import buscarOCrearCarrito from "../utils/buscarCarrito.js";

export const agregarAlCarrito = async (req, res) => {
  try {
    const { servicio, cantidad } = req.body;
    const userId = req.usuario.id;
    const servicioBuscado = await Servicio.findById(servicio);
    if (!servicioBuscado) {
      return res
        .status(404)
        .json({ mensaje: "El servicio solicitado no existe" });
    }
    const carrito = await buscarOCrearCarrito(userId);
    const itemIndex = carrito.items.findIndex(
      (item) => item.servicio.toString() === servicio,
    );
    if (itemIndex > -1) {
      console.log("actualizar carrito");
      carrito.items[itemIndex].cantidad += parseInt(cantidad);
    } else {
      carrito.items.push({ servicio, cantidad });
    }

    await carrito.save();
    await carrito.populate("items.servicio", "nombreServicio precio");

    res.status(201).json({
      mensjae: "Servicio agregado al carrito correctamente",
      carrito: carrito,
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ mensaje: "Error al agregar el servicio al carrito" });
  }
};

export const obtenerCarrito = async (req, res) => {
  try {
    const userId = req.usuario.id;
    const carrito = await buscarOCrearCarrito(userId);
    await carrito.populate("items.servicio", "nombreServicio precio imagen");

    res.status(200).json(carrito);
  } catch (error) {
    console.log(error);
    res.status(500).json({ mensaje: "Error al obtener el carrito" });
  }
};

export const vaciarCarrito = async (req, res) => {
  try {
    const userId = req.usuario.id;
    const carrito = await buscarOCrearCarrito(userId);
    carrito.items = [];
    await carrito.save();

    res
      .status(200)
      .json({ mensaje: "El carrito fue vaciado con exito", carrito });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ mensaje: "Ocurrio un error al intentar vaciar el carrito" });
  }
};

export const restarCantidad = async (req, res) => {
  try {
    const userId = req.usuario.id;
    const { servicioId } = req.params;

    const carrito = await buscarOCrearCarrito(userId);
    const itemIndex = carrito.items.findIndex(
      (item) => item.servicio.toString() === servicioId,
    );

    if (itemIndex === -1) {
      return res
        .status(404)
        .json({ mensaje: "El servicio no existe en el carrito" });
    }

    carrito.items[itemIndex].cantidad -= 1;

    if (carrito.items[itemIndex].cantidad <= 0) {
      carrito.items.splice(itemIndex, 1);
    }

    await carrito.save()

    res.status(200).json({ mensaje: "El servicio fue restado con exito", carrito });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Ocurrio un error al intentar restar la cantidad de un servicio",
    });
  }
};

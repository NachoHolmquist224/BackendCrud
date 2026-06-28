import Servicio from "../models/servicio.js";

export const prueba = (req, res) => {
  res.json("Ruta de prueba funcionando correctamente🤩");
};

export const crearServicio = async (req, res) => {
  try {
    //console.log(req.body);
    const servicioNuevo = new Servicio(req.body);
    //aqui agregamos el servicio a la base de datos
    await servicioNuevo.save();
    res.status(201).json({ mensaje: "Servicio creado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear el servicio" });
  }
};

export const listarServicios = async (req, res) => {
  try {
    const servicios = await Servicio.find();
    res.status(200).json({ servicios });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al listar los servicios" });
  }
};

export const obtenerServicioId = async (req, res) => {
  try {
    //Deberia validar que el id que me pasan sea un id valido de mongo.
    const servicio = await Servicio.findById(req.params.id);
    if (!servicio) {
      return res.status(404).json({ error: "Servicio no encontrado" });
    }
    res.status(200).json({ servicio });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener el servicio" });
  }
};
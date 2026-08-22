import Servicio from "../models/servicio.js";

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
    const { termino, pagina, cantServicios } = req.query;
    const paginaNumero = parseInt(pagina) || 1;
    const limite = parseInt(cantServicios) || 10;
    const salto = (paginaNumero - 1) * limite;
    const query = {};

    if (termino) {
      query.nombreServicio = { $regex: termino, $options: "i" };
    }
    const [servicio, cantidadTotal] = await Promise.all([
      Servicio.find(query)
        .populate("categoria", "nombre descripcion")
        .skip(salto)
        .limit(limite),
      Servicio.countDocuments(query),
    ]);
    res
      .status(200)
      .json({
        servicio,
        cantidadTotal,
        paginaActual: paginaNumero,
        totalPaginas: Math.ceil(cantidadTotal / limite),
      });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al listar los servicios" });
  }
};

export const obtenerServicioId = async (req, res) => {
  try {
    //Deberia validar que el id que me pasan sea un id valido de mongo.
    const servicio = await Servicio.findById(req.params.id).populate(
      "categoria",
      "nombre descripcion",
    );
    if (!servicio) {
      return res.status(404).json({ error: "Servicio no encontrado" });
    }
    res.status(200).json(servicio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener el servicio" });
  }
};

export const borrarServicioPorID = async (req, res) => {
  try {
    //deberia validar que el id exista y sea un id de mongodb
    const servicioBorrado = await Servicio.findByIdAndDelete(req.params.id);
    if (!servicioBorrado) {
      return res
        .status(404)
        .json({ mensaje: "No se encontro un servicio con el id enviado" });
      Ñ;
    }
    res
      .status(200)
      .json({ mensaje: "El servicio fue eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Ocurrio un error al intentar borrar un servicio por id",
    });
  }
};
export const editarServicioPorID = async (req, res) => {
  try {
    //deberia validar que el id exista y sea un id de mongodb
    const servicioActualizado = await Servicio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (!servicioActualizado) {
      return res
        .status(404)
        .json({ mensaje: "No se encontro un servicio con el id enviado" });
    }
    res.status(200).json({
      mensaje: "El servicio fue editado correctamente",
      servicio: servicioActualizado,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Ocurrio un error al intentar editar un servicio por id",
    });
  }
};

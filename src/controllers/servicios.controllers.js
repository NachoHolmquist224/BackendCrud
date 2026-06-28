export const prueba = (req, res) => {
  res.json("Ruta de prueba funcionando correctamente🤩");
};

export const crearServicio = (req, res) => {
  try {
    //console.log(req.body);
    res.json("Servicio creado correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear el servicio" });
  }
};

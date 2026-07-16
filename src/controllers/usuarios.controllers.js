import Usuario from "../models/usuario.js";

export const crearUsuario = async (req, res) => {
  try {
    //console.log(req.body);
    const usuarioNuevo = new Usuario(req.body);
    //aqui agregamos el usuario a la base de datos
    await usuarioNuevo.save();
    res.status(201).json({ mensaje: "Usuario creado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear el usuario" });
  }
};

export const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.status(200).json({ usuarios });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al listar los usuarios" });
  }
};

export const obtenerUsuarioId = async (req, res) => {
  try {
    //Deberia validar que el id que me pasan sea un id valido de mongo.
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    res.status(200).json({ usuario });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener el usuario" });
  }
};

export const borrarUsuarioPorID = async (req, res) => {
  try {
    //deberia validar que el id exista y sea un id de mongodb
    const usuarioBorrado = await Usuario.findByIdAndDelete(req.params.id)
    if (!usuarioBorrado) {
      return res
        .status(404)
        .json({ mensaje: "No se encontro un usuario con el id enviado" });
    }
    res.status(200).json({mensaje: 'El usuario fue eliminado correctamente'});
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ mensaje: "Ocurrio un error al intentar borrar un usuario por id" });
  }
};
export const editarUsuarioPorID = async (req, res) => {
  try {
    //deberia validar que el id exista y sea un id de mongodb
    const usuarioActualizado = await Usuario.findByIdAndUpdate(req.params.id, req.body, {new:true})
    if (!usuarioActualizado) {
      return res
        .status(404)
        .json({ mensaje: "No se encontro un usuario con el id enviado" });
    }
    res.status(200).json({mensaje: 'El usuario fue editado correctamente', usuario: usuarioActualizado});
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ mensaje: "Ocurrio un error al intentar editar un usuario por id" });
  }
};
